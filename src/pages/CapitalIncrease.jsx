import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Alert,
  AlertTitle,
  Paper,
  Chip,
  ToggleButtonGroup,
  ToggleButton,
  Divider,
  CircularProgress,
} from '@mui/material';
import { 
  ArrowBack, 
  TrendingUp, 
  Calculate, 
  TrendingDown, 
  Warning,
  Wifi,
  WifiOff
} from '@mui/icons-material';
import { handleNumberInput, parseFormattedNumber, formatCurrency } from '../utils/numberFormat';
import { 
  FINNHUB_API_KEY,
  FINNHUB_WS_URL,
  FINNHUB_REST_URL,
  GOLD_SYMBOL, 
  FALLBACK_GOLD_PRICE, 
  USE_SIMULATED_PRICE,
  REST_FALLBACK_INTERVAL 
} from '../config/api';

function CapitalIncrease() {
  const navigate = useNavigate();
  
  // --- ESTADOS ---
  const [inputs, setInputs] = useState({
    initialInvestment: '',
    initialPrice: '',
    additionalInvestment: ''
  });
  
  // Precio del Oro
  const [marketData, setMarketData] = useState({
    price: null,
    lastUpdate: '--',
    changeDirection: null, // 'up' | 'down' | null
    isConnected: false,
    loading: true,
    error: false,
    usingFallback: USE_SIMULATED_PRICE
  });
  
  const [positionType, setPositionType] = useState('long');
  
  // Resultados
  const [results, setResults] = useState({
    show: false,
    newPrice: 0,
    totalInvestment: 0,
    priceUsed: 0,
    isApiPrice: false,
    error: ''
  });

  // Referencias
  const socketRef = useRef(null);
  const previousPriceRef = useRef(null);
  const restFallbackIntervalRef = useRef(null);

  // --- LÓGICA DE PRECIOS ---

  // Función segura para actualizar precio
  const updateGoldPrice = useCallback((rawPrice) => {
    const price = parseFloat(rawPrice);
    if (!price || isNaN(price)) return;

    setMarketData(prev => {
      const prevPrice = previousPriceRef.current;
      previousPriceRef.current = price;
      
      let direction = null;
      if (prevPrice && price !== prevPrice) {
        direction = price > prevPrice ? 'up' : 'down';
      }

      return {
        ...prev,
        price: price,
        lastUpdate: new Date().toLocaleTimeString('es-ES'),
        changeDirection: direction,
        loading: false,
        error: false
      };
    });

    // Limpiar indicador de cambio de precio después de 1s
    setTimeout(() => {
      setMarketData(prev => ({ ...prev, changeDirection: null }));
    }, 1000);

  }, []);

  // Fetch de precio inicial por REST (igual que en tu HTML)
  const fetchInitialPrice = useCallback(async () => {
    try {
      const response = await fetch(
        `${FINNHUB_REST_URL}/quote?symbol=${GOLD_SYMBOL}&token=${FINNHUB_API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (data.c && data.c > 0) {
        updateGoldPrice(data.c);
      } else {
        throw new Error('Precio inválido recibido');
      }
    } catch (error) {
      console.error('❌ Error al obtener precio inicial:', error);
      updateGoldPrice(FALLBACK_GOLD_PRICE);
      setMarketData(prev => ({ 
        ...prev, 
        error: true,
        usingFallback: true
      }));
    }
  }, [updateGoldPrice]);

  // Fetch de precio por REST (fallback cuando WebSocket no está conectado)
  const fetchLatestPrice = useCallback(async () => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      // WebSocket está conectado, no necesitamos REST
      return;
    }

    try {
      const response = await fetch(
        `${FINNHUB_REST_URL}/quote?symbol=${GOLD_SYMBOL}&token=${FINNHUB_API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.c && data.c > 0) {
        updateGoldPrice(data.c);
        setMarketData(prev => ({ 
          ...prev, 
          error: false,
          usingFallback: false
        }));
      }
    } catch (error) {
      console.error('❌ Error en REST API:', error);
    }
  }, [updateGoldPrice]);

  // Inicializar WebSocket con optimización de visibilidad
  useEffect(() => {
    if (USE_SIMULATED_PRICE) {
      console.log('🟡 Modo simulado activado');
      updateGoldPrice(FALLBACK_GOLD_PRICE);
      setMarketData(prev => ({ ...prev, isConnected: false, usingFallback: true, loading: false }));
      return;
    }

    let isPageVisible = !document.hidden;

    const initializeConnection = () => {
      console.log('🔄 Iniciando conexión con Finnhub WebSocket...');

      // Cerrar cualquier conexión existente
      if (socketRef.current) {
        socketRef.current.close();
      }

      // Establecer nueva conexión WebSocket
      const socket = new WebSocket(`${FINNHUB_WS_URL}?token=${FINNHUB_API_KEY}`);
      socketRef.current = socket;

      socket.onopen = () => {
        console.log('🟢 WebSocket conectado a Finnhub');
        setMarketData(prev => ({ ...prev, isConnected: true, error: false, loading: false }));
        
        // Suscribirse al símbolo
        socket.send(JSON.stringify({
          type: 'subscribe',
          symbol: GOLD_SYMBOL
        }));

        // Obtener precio inicial por REST
        fetchInitialPrice();
      };

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        
        // Procesar datos de trade
        if (data.type === 'trade' && data.data && data.data.length > 0) {
          updateGoldPrice(data.data[0].p);
        }
      };

      socket.onerror = (error) => {
        console.error('🔴 Error en WebSocket:', error);
        setMarketData(prev => ({ ...prev, isConnected: false, error: true }));
        
        // Intentar obtener datos por REST
        if (isPageVisible) {
          fetchLatestPrice();
        }
      };

      socket.onclose = () => {
        console.log('🔴 WebSocket desconectado');
        setMarketData(prev => ({ ...prev, isConnected: false }));
      };

      // Backup con REST cada 5 segundos (solo si WebSocket no está conectado Y la página es visible)
      restFallbackIntervalRef.current = setInterval(() => {
        if (isPageVisible) {
          fetchLatestPrice();
        }
      }, REST_FALLBACK_INTERVAL);
    };

    const closeConnection = () => {
      console.log('⏸️ Pausando conexión (página no visible)...');
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
      if (restFallbackIntervalRef.current) {
        clearInterval(restFallbackIntervalRef.current);
        restFallbackIntervalRef.current = null;
      }
    };

    // Manejar visibilidad de página (Page Visibility API)
    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      
      if (isPageVisible) {
        console.log('👁️ Página visible - Reconectando...');
        initializeConnection();
      } else {
        console.log('🙈 Página oculta - Pausando conexión para ahorrar API calls...');
        closeConnection();
      }
    };

    // Escuchar cambios de visibilidad
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Iniciar conexión solo si la página es visible
    if (isPageVisible) {
      initializeConnection();
    }

    // Cleanup
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      closeConnection();
    };
  }, [updateGoldPrice, fetchInitialPrice, fetchLatestPrice]);

  // --- LÓGICA DE CÁLCULO ---

  // Efecto para recalcular automáticamente si cambia el precio de mercado y ya hay resultados
  useEffect(() => {
    if (results.show && marketData.price && results.isApiPrice) {
      handleCalculate(true); // Recálculo silencioso
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [marketData.price]);

  const calculateWeightedAverage = (inv0, price0, invAdd, priceCurrent) => {
    // Fórmula: (Inversión Total) / (Acciones Totales)
    // Acciones = Inversión / Precio
    const shares0 = inv0 / price0;
    const sharesAdd = invAdd / priceCurrent;
    const totalShares = shares0 + sharesAdd;
    const totalInvestment = inv0 + invAdd;
    
    return totalShares > 0 ? totalInvestment / totalShares : 0;
  };

  const handleCalculate = (isAutoUpdate = false) => {
    const inv0 = parseFormattedNumber(inputs.initialInvestment);
    const price0 = parseFormattedNumber(inputs.initialPrice);
    const invAdd = parseFormattedNumber(inputs.additionalInvestment);

    // Validaciones
    if (inv0 <= 0 || price0 <= 0 || invAdd <= 0) {
      if (!isAutoUpdate) {
        setResults({ ...results, show: false, error: 'Por favor ingrese valores mayores a 0.' });
      }
      return;
    }

    // Decisión de qué precio usar para la nueva compra
    // Si tenemos precio de API, usamos ese. Si no, usamos el precio manual (fallback logic)
    // Nota: A veces el usuario quiere usar el precio manual obligatoriamente, 
    // pero aquí priorizamos la API si está disponible como pediste.
    let priceToUse = price0; // Default al manual
    let isApi = false;

    if (marketData.price && marketData.price > 0) {
      priceToUse = marketData.price;
      isApi = true;
    } else {
      // Si no hay API, asumimos que compra al mismo precio inicial o debería haber un campo extra
      // Para este ejemplo, usamos el precio inicial como fallback
      priceToUse = price0; 
      isApi = false;
    }

    const newAvgPrice = calculateWeightedAverage(inv0, price0, invAdd, priceToUse);
    const totalInv = inv0 + invAdd;

    setResults({
      show: true,
      newPrice: newAvgPrice,
      totalInvestment: totalInv,
      priceUsed: priceToUse,
      isApiPrice: isApi,
      error: ''
    });
  };

  // --- HANDLERS UI ---
  const handleInputChange = (field) => (e) => {
    setInputs({ ...inputs, [field]: handleNumberInput(e.target.value) });
  };

  return (
    <>
      <AppBar 
        position="sticky" 
        sx={{ bgcolor: '#1a1a1a', borderBottom: '1px solid #d4af37' }}
        elevation={0}
      >
        <Toolbar>
          <IconButton onClick={() => navigate('/')} sx={{ color: '#d4af37', mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold' }}>
            Calculadora de Aumento de Capital
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Card sx={{ bgcolor: '#1a1a1a', color: '#fff', border: '1px solid rgba(212, 175, 55, 0.3)', borderRadius: 4 }}>
          <CardContent sx={{ p: 4 }}>
            
            {/* --- SECCIÓN PRECIO --- */}
            <Paper sx={{ 
              p: 3, mb: 4, 
              bgcolor: 'rgba(212, 175, 55, 0.05)', 
              border: '1px solid rgba(212, 175, 55, 0.2)',
              borderRadius: 2 
            }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2 }}>
                    PRECIO MERCADO FINNHUB ({GOLD_SYMBOL})
                  </Typography>
                  <Box display="flex" alignItems="center" gap={2}>
                    {marketData.loading ? (
                       <CircularProgress size={24} sx={{ color: '#d4af37' }} />
                    ) : (
                      <Typography variant="h3" sx={{ 
                        fontWeight: 'bold',
                        color: marketData.changeDirection === 'up' ? '#00e676' : 
                               marketData.changeDirection === 'down' ? '#ff1744' : '#d4af37',
                        transition: 'color 0.3s'
                      }}>
                        {marketData.price ? formatCurrency(marketData.price) : '---'}
                      </Typography>
                    )}
                  </Box>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                    Actualizado: {marketData.lastUpdate}
                  </Typography>
                </Box>
                
                <Box textAlign="right">
                   {marketData.isConnected ? 
                     <Chip icon={<Wifi />} label="Conectado" color="success" variant="outlined" /> : 
                     <Chip icon={<WifiOff />} label="Desconectado" color="error" variant="outlined" />
                   }
                </Box>
              </Box>
            </Paper>

            {/* --- SECCIÓN ERROR API --- */}
            {marketData.error && (
              <Alert severity="warning" sx={{ mb: 3 }}>
                <AlertTitle>Problemas de Conexión con Finnhub</AlertTitle>
                {marketData.usingFallback ? (
                  <>No se pudo conectar a Finnhub. Usando precio simulado.</>
                ) : (
                  <>Error al obtener precio de Finnhub. Verificando conexión...</>
                )}
              </Alert>
            )}

            {/* --- FORMULARIO --- */}
            <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box display="flex" gap={2}>
                <TextField
                  fullWidth
                  label="Inversión Inicial ($)"
                  value={inputs.initialInvestment}
                  onChange={handleInputChange('initialInvestment')}
                  InputProps={{ style: { color: '#fff' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                  sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#444' } } }}
                />
                <TextField
                  fullWidth
                  label="Precio Compra Inicial"
                  value={inputs.initialPrice}
                  onChange={handleInputChange('initialPrice')}
                  InputProps={{ style: { color: '#fff' } }}
                  InputLabelProps={{ style: { color: '#aaa' } }}
                  sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#444' } } }}
                />
              </Box>

              <TextField
                fullWidth
                label="Nueva Inversión a agregar ($)"
                value={inputs.additionalInvestment}
                onChange={handleInputChange('additionalInvestment')}
                InputProps={{ style: { color: '#fff' } }}
                InputLabelProps={{ style: { color: '#aaa' } }}
                sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#d4af37' } } }}
              />

              <Button 
                variant="contained" 
                size="large"
                onClick={() => handleCalculate(false)}
                sx={{ 
                  bgcolor: '#d4af37', 
                  color: '#000', 
                  fontWeight: 'bold',
                  '&:hover': { bgcolor: '#b5952f' }
                }}
                startIcon={<Calculate />}
              >
                Calcular Promedio
              </Button>
            </Box>

            {/* --- RESULTADOS --- */}
            {results.error && (
              <Alert severity="error" sx={{ mt: 2 }}>{results.error}</Alert>
            )}

            {results.show && (
              <Paper sx={{ 
                mt: 4, p: 3, 
                bgcolor: '#222', 
                borderLeft: '4px solid #d4af37' 
              }}>
                <Typography variant="h6" sx={{ color: '#d4af37', mb: 2, textTransform: 'uppercase' }}>
                  Resultado de la Estrategia
                </Typography>
                
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography color="text.secondary">Nuevo Precio Promedio:</Typography>
                  <Typography variant="h5" color="#fff" fontWeight="bold">
                    {formatCurrency(results.newPrice)}
                  </Typography>
                </Box>
                
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography color="text.secondary">Inversión Total:</Typography>
                  <Typography variant="h6" color="#fff">
                    {formatCurrency(results.totalInvestment)}
                  </Typography>
                </Box>

                <Divider sx={{ my: 2, bgcolor: '#444' }} />

                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="caption" color="text.secondary">
                    * Cálculo basado en precio de compra actual:
                  </Typography>
                  <Chip 
                    label={formatCurrency(results.priceUsed)} 
                    size="small" 
                    color={results.isApiPrice ? "success" : "default"}
                    variant={results.isApiPrice ? "filled" : "outlined"}
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                  {results.isApiPrice && (
                    <Typography variant="caption" color="success.main">(Tiempo Real)</Typography>
                  )}
                </Box>
              </Paper>
            )}

          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default CapitalIncrease;

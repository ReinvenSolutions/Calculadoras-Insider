import { useState, useEffect, useRef } from 'react';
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
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  Chip,
  CircularProgress,
  Divider,
} from '@mui/material';
import { handleNumberInput, parseFormattedNumber, formatCurrency } from '../utils/numberFormat';
import {
  ArrowBack,
  Calculate,
  TrendingUp,
  TrendingDown,
} from '@mui/icons-material';
import { 
  FINNHUB_API_KEY,
  FINNHUB_WS_URL,
  FINNHUB_REST_URL,
  GOLD_SYMBOL, 
  FALLBACK_GOLD_PRICE, 
  USE_SIMULATED_PRICE,
  REST_FALLBACK_INTERVAL 
} from '../config/api';

// Multiplicadores predefinidos
const MULTIPLIERS = [1, 10, 20, 30, 50, 100];

function Multiplier() {
  const navigate = useNavigate();
  
  // Estados para el precio del oro
  const [currentPrice, setCurrentPrice] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState('--');
  const [priceChange, setPriceChange] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [usingFallback, setUsingFallback] = useState(USE_SIMULATED_PRICE);
  
  // Estados del formulario
  const [positionType, setPositionType] = useState('long');
  const [openingPrice, setOpeningPrice] = useState('');
  const [currentMultiplier, setCurrentMultiplier] = useState(100);
  const [newMultiplier, setNewMultiplier] = useState(50);
  const [customCurrent, setCustomCurrent] = useState('');
  const [customNew, setCustomNew] = useState('');
  const [isCustomCurrent, setIsCustomCurrent] = useState(false);
  const [isCustomNew, setIsCustomNew] = useState(false);
  
  // Estados de resultados
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  
  // Referencias
  const socketRef = useRef(null);
  const previousPriceRef = useRef(null);
  const restFallbackIntervalRef = useRef(null);

  // Formatear moneda
  const formatCurrency = (number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(number);
  };

  // Actualizar precio del oro
  const updateGoldPrice = (price) => {
    if (!price || isNaN(price)) return;

    const previousPrice = previousPriceRef.current;
    previousPriceRef.current = price;

    // Determinar si subió o bajó
    if (previousPrice && previousPrice !== price) {
      setPriceChange(price > previousPrice ? 'up' : 'down');
      setTimeout(() => setPriceChange(null), 1000);
    }

    setCurrentPrice(price);
    setLastUpdate(new Date().toLocaleTimeString('es-ES'));
    setLoading(false);

    // Recalcular si hay resultados
    if (result) {
      calculateNewPrice(price);
    }
  };

  // Fetch de precio inicial por REST (igual que en tu HTML)
  const fetchInitialPrice = async () => {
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
      setApiError(true);
      setUsingFallback(true);
    }
  };

  // Fetch de precio por REST (fallback cuando WebSocket no está conectado)
  const fetchLatestPrice = async () => {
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
        setApiError(false);
        setUsingFallback(false);
      }
    } catch (error) {
      console.error('❌ Error en REST API:', error);
    }
  };

  // Inicializar WebSocket con optimización de visibilidad
  useEffect(() => {
    if (USE_SIMULATED_PRICE) {
      console.log('🟡 Modo simulado activado');
      updateGoldPrice(FALLBACK_GOLD_PRICE);
      setIsConnected(false);
      setUsingFallback(true);
      setLoading(false);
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
        setIsConnected(true);
        setApiError(false);
        setLoading(false);
        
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
        setIsConnected(false);
        setApiError(true);
        
        // Intentar obtener datos por REST
        if (isPageVisible) {
          fetchLatestPrice();
        }
      };

      socket.onclose = () => {
        console.log('🔴 WebSocket desconectado');
        setIsConnected(false);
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
  }, []);

  /**
   * Calcula el nuevo precio de apertura
   * Fórmulas:
   * LONG:  (PrecioActual × PrecioApertura × MultNuevo) / (MultActual × (PrecioActual - PrecioApertura) + MultNuevo × PrecioApertura)
   * SHORT: (PrecioActual × PrecioApertura × MultNuevo) / (MultActual × (PrecioApertura - PrecioActual) + MultNuevo × PrecioApertura)
   */
  const calculateNewPrice = (marketPrice = currentPrice) => {
    const openPrice = parseFloat(openingPrice);
    const currentMult = isCustomCurrent ? parseFloat(customCurrent) : currentMultiplier;
    const newMult = isCustomNew ? parseFloat(customNew) : newMultiplier;

    // Validaciones
    if (
      isNaN(openPrice) ||
      openPrice <= 0 ||
      isNaN(currentMult) ||
      currentMult <= 0 ||
      isNaN(newMult) ||
      newMult <= 0 ||
      !marketPrice
    ) {
      setError('Por favor, complete todos los campos con valores válidos mayores que cero.');
      setResult(null);
      return;
    }

    setError('');

    const priceAct = marketPrice;
    const priceOpen = openPrice;

    let newOpenPrice;

    if (positionType === 'long') {
      // LONG (COMPRA)
      const numerator = priceAct * priceOpen * newMult;
      const denominator = currentMult * (priceAct - priceOpen) + newMult * priceOpen;
      newOpenPrice = numerator / denominator;
    } else {
      // SHORT (VENTA)
      const numerator = priceAct * priceOpen * newMult;
      const denominator = currentMult * (priceOpen - priceAct) + newMult * priceOpen;
      newOpenPrice = numerator / denominator;
    }

    setResult({
      newOpenPrice,
      currentMultiplier: currentMult,
      newMultiplier: newMult,
      openingPrice: openPrice,
      currentMarketPrice: priceAct,
    });
  };

  const handlePositionTypeChange = (event, newType) => {
    if (newType !== null) {
      setPositionType(newType);
      if (result) {
        calculateNewPrice();
      }
    }
  };

  const handleMultiplierClick = (value, isCurrent) => {
    if (isCurrent) {
      setCurrentMultiplier(value);
      setIsCustomCurrent(false);
      setCustomCurrent('');
    } else {
      setNewMultiplier(value);
      setIsCustomNew(false);
      setCustomNew('');
    }

    if (result) {
      calculateNewPrice();
    }
  };

  const handleCustomClick = (isCurrent) => {
    if (isCurrent) {
      setIsCustomCurrent(true);
    } else {
      setIsCustomNew(true);
    }
  };

  useEffect(() => {
    if (result && (isCustomCurrent || isCustomNew)) {
      calculateNewPrice();
    }
  }, [customCurrent, customNew]);

  return (
    <>
      {/* AppBar */}
      <AppBar 
        position="sticky" 
        sx={{
          backgroundColor: 'rgba(25, 25, 25, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
        }}
        elevation={0}
      >
        <Toolbar>
          <IconButton
            edge="start"
            onClick={() => navigate('/')}
            sx={{ 
              mr: 2,
              color: 'primary.main',
              '&:hover': {
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
              },
            }}
          >
            <ArrowBack />
          </IconButton>
          <Calculate sx={{ mr: 1, fontSize: { xs: 24, sm: 28 }, color: 'primary.main' }} />
          <Typography
            variant="h6"
            component="h1"
            sx={{
              flexGrow: 1,
              fontSize: { xs: '0.95rem', sm: '1.25rem' },
              fontWeight: 600,
              color: 'text.primary',
            }}
          >
            Cambio de Multiplicador
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Contenido */}
      <Container
        maxWidth="md"
        sx={{
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 2, sm: 3 },
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        <Card
          elevation={0}
          sx={{
            overflow: 'visible',
            background: 'rgba(25, 25, 25, 0.95)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          }}
        >
          <CardContent
            sx={{
              p: { xs: 2, sm: 3, md: 4 },
            }}
          >
            {/* Precio del Oro */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                mb: 3,
                backgroundColor: 'rgba(212, 175, 55, 0.05)',
                borderRadius: 2,
                border: '1px solid rgba(212, 175, 55, 0.2)',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 2,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: isConnected ? 'success.main' : 'error.main',
                      boxShadow: isConnected
                        ? '0 0 10px rgba(0, 200, 83, 0.6)'
                        : '0 0 10px rgba(255, 61, 0, 0.6)',
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: '1rem', sm: '1.2rem' },
                    }}
                  >
                    XAUUSD:
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  {loading ? (
                    <CircularProgress size={24} />
                  ) : (
                    <>
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 700,
                          color:
                            priceChange === 'up'
                              ? 'success.main'
                              : priceChange === 'down'
                              ? 'error.main'
                              : 'primary.main',
                          transition: 'color 0.3s ease',
                          fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
                        }}
                      >
                        {currentPrice ? formatCurrency(currentPrice) : '--'}
                      </Typography>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontSize: { xs: '0.7rem', sm: '0.8rem' } }}
                      >
                        Última actualización: {lastUpdate}
                      </Typography>
                    </>
                  )}
                </Box>
              </Box>
            </Paper>

            {/* Selector de Tipo de Posición */}
            <Box sx={{ mb: 3 }}>
              <ToggleButtonGroup
                value={positionType}
                exclusive
                onChange={handlePositionTypeChange}
                fullWidth
                sx={{
                  '& .MuiToggleButton-root': {
                    py: { xs: 1.5, sm: 1.5 },
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                    fontWeight: 600,
                  },
                }}
              >
                <ToggleButton
                  value="short"
                  sx={{
                    '&.Mui-selected': {
                      bgcolor: 'error.main',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'error.dark',
                      },
                    },
                  }}
                >
                  <TrendingDown sx={{ mr: 1 }} />
                  SHORT (VENTA)
                </ToggleButton>
                <ToggleButton
                  value="long"
                  sx={{
                    '&.Mui-selected': {
                      bgcolor: 'success.main',
                      color: 'white',
                      '&:hover': {
                        bgcolor: 'success.dark',
                      },
                    },
                  }}
                >
                  <TrendingUp sx={{ mr: 1 }} />
                  LONG (COMPRA)
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Precio de Apertura */}
            <TextField
              label="Precio de Apertura"
              type="text"
              value={openingPrice}
              onChange={(e) => setOpeningPrice(e.target.value)}
              placeholder="Ingrese precio de apertura"
              InputProps={{
                startAdornment: (
                  <Typography sx={{ mr: 1, color: 'text.secondary', fontWeight: 600 }}>
                    $
                  </Typography>
                ),
              }}
              sx={{ mb: 3 }}
            />

            {/* Multiplicador Actual */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  mb: 1.5,
                  fontWeight: 600,
                  color: 'text.primary',
                  fontSize: { xs: '0.95rem', sm: '1rem' },
                }}
              >
                Multiplicador Actual
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'nowrap',
                  overflowX: 'auto',
                  gap: 0.5,
                  pb: 1,
                  '&::-webkit-scrollbar': {
                    height: '6px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: 'rgba(212, 175, 55, 0.3)',
                    borderRadius: '3px',
                  },
                }}
              >
                {MULTIPLIERS.map((mult) => (
                  <Chip
                    key={mult}
                    label={`${mult}X`}
                    onClick={() => handleMultiplierClick(mult, true)}
                    sx={{
                      bgcolor: currentMultiplier === mult && !isCustomCurrent
                        ? 'primary.main'
                        : 'rgba(255, 255, 255, 0.05)',
                      color: currentMultiplier === mult && !isCustomCurrent
                        ? '#000'
                        : 'text.primary',
                      fontWeight: 600,
                      fontSize: { xs: '0.85rem', sm: '0.9rem' },
                      px: { xs: 1, sm: 1.5 },
                      cursor: 'pointer',
                      flexShrink: 0,
                      '&:hover': {
                        bgcolor: currentMultiplier === mult && !isCustomCurrent
                          ? 'primary.dark'
                          : 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  />
                ))}
                <Chip
                  label="Pers."
                  onClick={() => handleCustomClick(true)}
                  sx={{
                    bgcolor: isCustomCurrent
                      ? 'primary.main'
                      : 'rgba(255, 255, 255, 0.05)',
                    color: isCustomCurrent ? '#000' : 'text.primary',
                    fontWeight: 600,
                    fontSize: { xs: '0.85rem', sm: '0.9rem' },
                    px: { xs: 1, sm: 1.5 },
                    cursor: 'pointer',
                    flexShrink: 0,
                    '&:hover': {
                      bgcolor: isCustomCurrent
                        ? 'primary.dark'
                        : 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                />
                {isCustomCurrent && (
                  <TextField
                    type="text"
                    value={customCurrent}
                    onChange={(e) => setCustomCurrent(e.target.value)}
                    placeholder="0.0"
                    inputProps={{
                      step: '0.1',
                      min: '0',
                      style: { textAlign: 'center' },
                    }}
                    sx={{
                      width: '80px',
                      flexShrink: 0,
                      '& .MuiInputBase-root': {
                        height: '32px',
                        fontSize: '0.9rem',
                      },
                      '& .MuiInputBase-input': {
                        padding: '4px 8px',
                      },
                    }}
                  />
                )}
              </Box>
            </Box>

            {/* Nuevo Multiplicador */}
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  mb: 1.5,
                  fontWeight: 600,
                  color: 'text.primary',
                  fontSize: { xs: '0.95rem', sm: '1rem' },
                }}
              >
                Nuevo Multiplicador
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'nowrap',
                  overflowX: 'auto',
                  gap: 0.5,
                  pb: 1,
                  '&::-webkit-scrollbar': {
                    height: '6px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: 'rgba(212, 175, 55, 0.3)',
                    borderRadius: '3px',
                  },
                }}
              >
                {MULTIPLIERS.map((mult) => (
                  <Chip
                    key={mult}
                    label={`${mult}X`}
                    onClick={() => handleMultiplierClick(mult, false)}
                    sx={{
                      bgcolor: newMultiplier === mult && !isCustomNew
                        ? 'primary.main'
                        : 'rgba(255, 255, 255, 0.05)',
                      color: newMultiplier === mult && !isCustomNew
                        ? '#000'
                        : 'text.primary',
                      fontWeight: 600,
                      fontSize: { xs: '0.85rem', sm: '0.9rem' },
                      px: { xs: 1, sm: 1.5 },
                      cursor: 'pointer',
                      flexShrink: 0,
                      '&:hover': {
                        bgcolor: newMultiplier === mult && !isCustomNew
                          ? 'primary.dark'
                          : 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  />
                ))}
                <Chip
                  label="Pers."
                  onClick={() => handleCustomClick(false)}
                  sx={{
                    bgcolor: isCustomNew
                      ? 'primary.main'
                      : 'rgba(255, 255, 255, 0.05)',
                    color: isCustomNew ? '#000' : 'text.primary',
                    fontWeight: 600,
                    fontSize: { xs: '0.85rem', sm: '0.9rem' },
                    px: { xs: 1, sm: 1.5 },
                    cursor: 'pointer',
                    flexShrink: 0,
                    '&:hover': {
                      bgcolor: isCustomNew
                        ? 'primary.dark'
                        : 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                />
                {isCustomNew && (
                  <TextField
                    type="text"
                    value={customNew}
                    onChange={(e) => setCustomNew(e.target.value)}
                    placeholder="0.0"
                    inputProps={{
                      step: '0.1',
                      min: '0',
                      style: { textAlign: 'center' },
                    }}
                    sx={{
                      width: '80px',
                      flexShrink: 0,
                      '& .MuiInputBase-root': {
                        height: '32px',
                        fontSize: '0.9rem',
                      },
                      '& .MuiInputBase-input': {
                        padding: '4px 8px',
                      },
                    }}
                  />
                )}
              </Box>
            </Box>

            {/* Botón Calcular */}
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<Calculate />}
              onClick={() => calculateNewPrice()}
              sx={{
                mt: 1,
                py: { xs: 1.5, sm: 1.75 },
                fontSize: { xs: '1rem', sm: '1.1rem' },
              }}
            >
              Calcular Nuevo Precio
            </Button>

            {/* Error */}
            {error && (
              <Paper
                elevation={0}
                sx={{
                  mt: 2,
                  p: 2,
                  backgroundColor: 'rgba(255, 61, 0, 0.1)',
                  border: '1px solid rgba(255, 61, 0, 0.3)',
                  borderRadius: 2,
                }}
              >
                <Typography variant="body2" color="error" sx={{ fontWeight: 500 }}>
                  {error}
                </Typography>
              </Paper>
            )}

            {/* Resultados */}
            {result && !error && (
              <Paper
                elevation={0}
                sx={{
                  mt: 3,
                  p: { xs: 2, sm: 3 },
                  backgroundColor: 'rgba(212, 175, 55, 0.05)',
                  borderRadius: 2,
                  border: '2px solid',
                  borderColor: 'primary.main',
                  boxShadow: '0 0 20px rgba(212, 175, 55, 0.1)',
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    fontWeight: 600,
                    color: 'primary.main',
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    textAlign: 'center',
                  }}
                >
                  Resultados del Cálculo
                </Typography>

                <Divider sx={{ mb: 2, borderColor: 'rgba(212, 175, 55, 0.2)' }} />

                {/* Resultado Principal */}
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1, fontSize: { xs: '0.875rem', sm: '0.95rem' } }}
                  >
                    Nuevo Precio de Apertura
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      color: 'primary.main',
                      fontSize: { xs: '1.8rem', sm: '2.2rem' },
                      fontFamily: 'monospace',
                    }}
                  >
                    {formatCurrency(result.newOpenPrice)}
                  </Typography>
                </Box>

                <Divider sx={{ mb: 2, borderColor: 'rgba(212, 175, 55, 0.2)' }} />

                {/* Detalles */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Multiplicador Actual:
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {result.currentMultiplier}X
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Nuevo Multiplicador:
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {result.newMultiplier}X
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Precio de Apertura Original:
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {formatCurrency(result.openingPrice)}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Precio Actual del Mercado:
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {formatCurrency(result.currentMarketPrice)}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            )}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default Multiplier;

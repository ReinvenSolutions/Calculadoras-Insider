import { useState } from 'react';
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
  Divider,
} from '@mui/material';
import { handleNumberInput, parseFormattedNumber, formatCurrency } from '../utils/numberFormat';
import {
  ArrowBack,
  Calculate,
} from '@mui/icons-material';

function Symmetry() {
  const navigate = useNavigate();
  
  // Estados
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  /**
   * Elimina todos los puntos y comas del input. 
   * Si el string final tiene más de 3 caracteres, 
   * interpretamos los últimos 3 como decimales.
   * Ejemplo: "2690997" => 2690.997
   */
  const parseCustomNumber = (input) => {
    if (!input) return NaN;
    
    // Quitar todos los puntos y comas
    const numericValue = input.replace(/[.,\s]/g, '');
    
    // Si la longitud es mayor a 3, consideramos últimos 3 como decimales
    if (!isNaN(numericValue) && numericValue.length > 3) {
      const integerPart = numericValue.slice(0, -3);
      const decimalPart = numericValue.slice(-3);
      return parseFloat(`${integerPart}.${decimalPart}`);
    }
    return parseFloat(numericValue);
  };

  /**
   * Formatea un número usando punto (.) para millares y coma (,) para decimales.
   * Ejemplo: 2690.997 => "2.690,997"
   */
  const formatNumber = (num) => {
    // Forzar siempre 3 decimales
    const parts = num.toFixed(3).split('.');
    let integerPart = parts[0];
    const decimalPart = parts[1]; // 3 dígitos

    // Insertar puntos cada 3 dígitos en la parte entera
    integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    // Unir parte entera con coma y la parte decimal
    return integerPart + ',' + decimalPart;
  };

  /**
   * Formatea el valor cuando el input pierde el foco
   */
  const handleBlur = (value, setter) => {
    const rawValue = value.replace(/\s/g, '');
    const numberValue = parseCustomNumber(rawValue);
    
    if (!isNaN(numberValue) && numberValue > 0) {
      setter(formatNumber(numberValue));
    }
  };

  /**
   * Calcula la simetría: (mínimo + máximo) / 2
   */
  const calculateSymmetry = () => {
    const minValue = parseCustomNumber(minPrice);
    const maxValue = parseCustomNumber(maxPrice);

    // Validación
    if (isNaN(minValue) || isNaN(maxValue) || minValue <= 0 || maxValue <= 0) {
      setError('Por favor, ingresa valores numéricos válidos para ambos campos.');
      setResult(null);
      return;
    }

    if (minValue >= maxValue) {
      setError('El precio mínimo debe ser menor que el precio máximo.');
      setResult(null);
      return;
    }

    setError('');
    
    // Calcular simetría
    const symmetry = (minValue + maxValue) / 2;
    
    // Calcular distancias
    const distanceFromMin = symmetry - minValue;
    const distanceFromMax = maxValue - symmetry;
    const percentageFromMin = ((distanceFromMin / minValue) * 100);
    const percentageFromMax = ((distanceFromMax / maxValue) * 100);

    setResult({
      symmetry,
      minValue,
      maxValue,
      distanceFromMin,
      distanceFromMax,
      percentageFromMin,
      percentageFromMax,
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateSymmetry();
    }
  };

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
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" style={{ fill: '#D4AF37' }}>
              <path d="M3,21h18V3L3,21z" fill="none" stroke="#D4AF37" strokeWidth="2"/>
              <line x1="6" y1="21" x2="6" y2="19" stroke="#D4AF37" strokeWidth="1"/>
              <line x1="9" y1="21" x2="9" y2="19" stroke="#D4AF37" strokeWidth="1"/>
              <line x1="12" y1="21" x2="12" y2="19" stroke="#D4AF37" strokeWidth="1"/>
              <line x1="21" y1="6" x2="19" y2="6" stroke="#D4AF37" strokeWidth="1"/>
              <line x1="21" y1="9" x2="19" y2="9" stroke="#D4AF37" strokeWidth="1"/>
              <line x1="21" y1="12" x2="19" y2="12" stroke="#D4AF37" strokeWidth="1"/>
            </svg>
            <Typography
              variant="h6"
              component="h1"
              sx={{
                flexGrow: 1,
                fontSize: { xs: '1rem', sm: '1.25rem' },
                fontWeight: 600,
                color: 'text.primary',
              }}
            >
              Calculadora de Simetría
            </Typography>
          </Box>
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
            {/* Descripción */}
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
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1 }}>
                <Typography sx={{ fontSize: '1.5rem' }}>🥇</Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: 'primary.main',
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                >
                  XAUUSD (Oro)
                </Typography>
              </Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontSize: { xs: '0.875rem', sm: '0.95rem' },
                  lineHeight: 1.6,
                  textAlign: 'center',
                }}
              >
                Calcula el punto medio exacto entre dos precios del oro. 
                Útil para encontrar niveles de equilibrio y zonas de interés en tus operaciones.
              </Typography>
            </Paper>

            {/* Instrucciones de Formato */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, sm: 2 },
                mb: 3,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                borderRadius: 2,
                border: '1px solid rgba(33, 150, 243, 0.3)',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'start', gap: 1.5 }}>
                <Typography sx={{ fontSize: '1.5rem', flexShrink: 0 }}>💡</Typography>
                <Box sx={{ width: '100%' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      color: '#64b5f6',
                      mb: 1,
                      fontSize: { xs: '0.875rem', sm: '0.9rem' },
                    }}
                  >
                    ¿Cómo ingresar los precios del oro (XAUUSD)?
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.85rem' },
                      lineHeight: 1.5,
                      mb: 1.5,
                    }}
                  >
                    El oro cotiza con <strong>3 decimales de precisión</strong>. Escribe el precio completo sin espacios ni separadores. 
                    <strong> Los últimos 3 dígitos serán automáticamente los decimales.</strong>
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 0.5,
                      pl: { xs: 1, sm: 1.5 },
                      borderLeft: '3px solid rgba(212, 175, 55, 0.5)',
                      backgroundColor: 'rgba(212, 175, 55, 0.05)',
                      py: 1,
                      pr: 1,
                      borderRadius: '0 4px 4px 0',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'monospace',
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        color: 'text.secondary',
                        fontWeight: 600,
                      }}
                    >
                      📋 Ejemplos con precios reales de oro:
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'monospace',
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        color: '#64b5f6',
                      }}
                    >
                      Escribes: <strong>2690997</strong> → Resultado: <strong>2.690,997 USD</strong>
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'monospace',
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        color: '#64b5f6',
                      }}
                    >
                      Escribes: <strong>2750450</strong> → Resultado: <strong>2.750,450 USD</strong>
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: 'monospace',
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        color: '#64b5f6',
                      }}
                    >
                      Escribes: <strong>2685123</strong> → Resultado: <strong>2.685,123 USD</strong>
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>

            {/* Formulario */}
            <Box
              component="form"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, sm: 2.5 },
              }}
            >
              <TextField
                label="PRECIO MÍNIMO"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                onBlur={(e) => handleBlur(e.target.value, setMinPrice)}
                onKeyPress={handleKeyPress}
                placeholder="Ej: 2690997 (oro en USD)"
                helperText="Últimos 3 dígitos = decimales"
                InputProps={{
                  sx: {
                    fontFamily: 'monospace',
                    fontSize: '1.1rem',
                  },
                }}
                InputLabelProps={{
                  sx: {
                    fontWeight: 600,
                    letterSpacing: '0.5px',
                  },
                }}
              />

              <TextField
                label="PRECIO MÁXIMO"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                onBlur={(e) => handleBlur(e.target.value, setMaxPrice)}
                onKeyPress={handleKeyPress}
                placeholder="Ej: 2750450 (oro en USD)"
                helperText="Últimos 3 dígitos = decimales"
                InputProps={{
                  sx: {
                    fontFamily: 'monospace',
                    fontSize: '1.1rem',
                  },
                }}
                InputLabelProps={{
                  sx: {
                    fontWeight: 600,
                    letterSpacing: '0.5px',
                  },
                }}
              />

              {/* Botón Calcular */}
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<Calculate />}
                onClick={calculateSymmetry}
                sx={{
                  mt: 1,
                  py: { xs: 1.5, sm: 1.75 },
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                }}
              >
                Calcular Simetría
              </Button>

              {/* Error */}
              {error && (
                <Paper
                  elevation={0}
                  sx={{
                    mt: 1,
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
                    mt: 2,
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
                    Punto de Simetría
                  </Typography>

                  <Divider sx={{ mb: 2, borderColor: 'rgba(212, 175, 55, 0.2)' }} />

                  {/* Resultado Principal */}
                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1, fontSize: { xs: '0.875rem', sm: '0.95rem' } }}
                    >
                      Precio de Simetría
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
                      {formatNumber(result.symmetry)}
                    </Typography>
                  </Box>

                  <Divider sx={{ mb: 2, borderColor: 'rgba(212, 175, 55, 0.2)' }} />

                  {/* Detalles */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* Rango */}
                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
                      >
                        Rango de Precios
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: 'monospace',
                            color: '#00c853',
                            fontSize: { xs: '0.9rem', sm: '1rem' },
                          }}
                        >
                          Min: {formatNumber(result.minValue)}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: 'monospace',
                            color: '#ff3d00',
                            fontSize: { xs: '0.9rem', sm: '1rem' },
                          }}
                        >
                          Max: {formatNumber(result.maxValue)}
                        </Typography>
                      </Box>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(212, 175, 55, 0.1)' }} />

                    {/* Distancias */}
                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
                      >
                        Distancia desde el Mínimo
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: 'monospace',
                          color: 'text.primary',
                          fontSize: { xs: '0.9rem', sm: '1rem' },
                        }}
                      >
                        {formatNumber(result.distanceFromMin)} ({result.percentageFromMin.toFixed(2)}%)
                      </Typography>
                    </Box>

                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
                      >
                        Distancia desde el Máximo
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: 'monospace',
                          color: 'text.primary',
                          fontSize: { xs: '0.9rem', sm: '1rem' },
                        }}
                      >
                        {formatNumber(result.distanceFromMax)} ({result.percentageFromMax.toFixed(2)}%)
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              )}
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default Symmetry;

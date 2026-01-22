import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  TextField,
  Card,
  CardContent,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Paper,
  Chip,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tooltip,
  Alert,
} from '@mui/material';
import { handleNumberInput, parseFormattedNumber, formatCurrency } from '../utils/numberFormat';
import {
  ArrowBack,
  Shield,
  ExpandMore,
  Info,
} from '@mui/icons-material';

// Niveles de riesgo con colores
const RISK_LEVELS = {
  CRITICO: { label: 'Crítico', color: '#ef4444', minPercentage: 75 },
  ALTO: { label: 'Alto', color: '#f97316', minPercentage: 60 },
  MEDIO_ALTO: { label: 'Medio-Alto', color: '#f59e0b', minPercentage: 50 },
  MEDIO: { label: 'Medio', color: '#eab308', minPercentage: 35 },
  MEDIO_BAJO: { label: 'Medio-Bajo', color: '#84cc16', minPercentage: 25 },
  BAJO: { label: 'Bajo', color: '#22c55e', minPercentage: 15 },
  MINIMO: { label: 'Mínimo', color: '#10b981', minPercentage: 5 },
  SIN_PERDIDA: { label: 'Sin pérdida', color: '#059669', minPercentage: 0 },
};

function LossManagement() {
  const navigate = useNavigate();
  
  // Estados
  const [originalAmount, setOriginalAmount] = useState('');
  const [lossAmount, setLossAmount] = useState('');
  const [injectionAmount, setInjectionAmount] = useState('');
  
  // Estados calculados
  const [currentPercentage, setCurrentPercentage] = useState(0);
  const [newAmount, setNewAmount] = useState(0);
  const [newPercentage, setNewPercentage] = useState(0);
  const [currentRisk, setCurrentRisk] = useState(null);
  const [newRisk, setNewRisk] = useState(null);

  /**
   * Formatea número a formato español
   */
  const formatNumber = (number) => {
    return new Intl.NumberFormat('es-ES', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(number);
  };

  /**
   * Obtiene el nivel de riesgo según el porcentaje
   */
  const getRiskLevel = (percentage) => {
    const absPercentage = Math.abs(percentage);
    
    if (absPercentage >= RISK_LEVELS.CRITICO.minPercentage) return RISK_LEVELS.CRITICO;
    if (absPercentage >= RISK_LEVELS.ALTO.minPercentage) return RISK_LEVELS.ALTO;
    if (absPercentage >= RISK_LEVELS.MEDIO_ALTO.minPercentage) return RISK_LEVELS.MEDIO_ALTO;
    if (absPercentage >= RISK_LEVELS.MEDIO.minPercentage) return RISK_LEVELS.MEDIO;
    if (absPercentage >= RISK_LEVELS.MEDIO_BAJO.minPercentage) return RISK_LEVELS.MEDIO_BAJO;
    if (absPercentage >= RISK_LEVELS.BAJO.minPercentage) return RISK_LEVELS.BAJO;
    if (absPercentage >= RISK_LEVELS.MINIMO.minPercentage) return RISK_LEVELS.MINIMO;
    return RISK_LEVELS.SIN_PERDIDA;
  };

  /**
   * Actualiza cálculos cada vez que cambian los inputs
   */
  useEffect(() => {
    const original = parseFloat(originalAmount) || 0;
    const loss = parseFloat(lossAmount) || 0;
    const injection = parseFloat(injectionAmount) || 0;

    if (original > 0 && loss > 0) {
      // Calcular porcentaje actual
      const currentPct = (loss / original) * 100;
      setCurrentPercentage(currentPct);
      setCurrentRisk(getRiskLevel(currentPct));

      // Calcular nuevo monto y porcentaje
      const newAmt = original + injection;
      const newPct = (loss / newAmt) * 100;
      setNewAmount(newAmt);
      setNewPercentage(newPct);
      setNewRisk(getRiskLevel(newPct));
    } else {
      setCurrentPercentage(0);
      setNewAmount(0);
      setNewPercentage(0);
      setCurrentRisk(null);
      setNewRisk(null);
    }
  }, [originalAmount, lossAmount, injectionAmount]);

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
          <Shield sx={{ mr: 1, fontSize: { xs: 24, sm: 28 }, color: 'primary.main' }} />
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
            Gestión de Pérdidas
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
            {/* Descripción */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                mb: 3,
                backgroundColor: 'rgba(239, 62, 62, 0.15)',
                borderRadius: 2,
                border: '1px solid rgba(239, 62, 62, 0.3)',
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '0.95rem', sm: '1rem' },
                  lineHeight: 1.6,
                  textAlign: 'center',
                  fontWeight: 600,
                  color: '#ff6b6b',
                }}
              >
                Gestiona tus operaciones en pérdida
              </Typography>
            </Paper>

            {/* Formulario de Entrada */}
            <Box
              component="form"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, sm: 2.5 },
              }}
            >
              <Grid 
                container 
                spacing={{ xs: 3, sm: 4, md: 5 }}
                justifyContent="center"
                alignItems="center"
              >
                <Grid item xs={12} sm={6}>
                  <Tooltip 
                    title="El capital total invertido originalmente en la operación"
                    arrow
                    placement="top"
                  >
                    <TextField
                      label="Monto original de operación"
                      value={originalAmount}
                      onChange={(e) => setOriginalAmount(e.target.value)}
                      placeholder="Ej: 10000"
                      type="text"
                      InputProps={{
                        startAdornment: (
                          <Typography sx={{ mr: 1, color: 'text.secondary', fontWeight: 600 }}>
                            $
                          </Typography>
                        ),
                        endAdornment: (
                          <Info sx={{ color: 'text.secondary', fontSize: 20 }} />
                        ),
                      }}
                    />
                  </Tooltip>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Tooltip 
                    title="Cuánto dinero has perdido hasta ahora"
                    arrow
                    placement="top"
                  >
                    <TextField
                      label="Cantidad de pérdida / % de pérdida"
                      value={lossAmount}
                      onChange={(e) => setLossAmount(e.target.value)}
                      placeholder="Ej: 2000"
                      type="text"
                      InputProps={{
                        startAdornment: (
                          <Typography sx={{ mr: 1, color: 'text.secondary', fontWeight: 600 }}>
                            $
                          </Typography>
                        ),
                        endAdornment: (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {currentRisk && originalAmount && lossAmount && (
                              <Chip
                                label={`-${formatNumber(currentPercentage)}% - ${currentRisk.label}`}
                                size="small"
                                sx={{
                                  backgroundColor: currentRisk.color,
                                  color: 'white',
                                  fontWeight: 600,
                                  fontSize: '0.7rem',
                                  height: 22,
                                  boxShadow: `0 0 8px ${currentRisk.color}80`,
                                  '& .MuiChip-label': {
                                    px: 1,
                                  },
                                }}
                              />
                            )}
                            <Info sx={{ color: 'text.secondary', fontSize: 20, flexShrink: 0 }} />
                          </Box>
                        ),
                      }}
                      sx={{
                        '& .MuiInputBase-root': {
                          paddingRight: '8px',
                        },
                      }}
                    />
                  </Tooltip>
                </Grid>
              </Grid>

              {/* Cantidad a Inyectar */}
              <Box sx={{ maxWidth: '500px', mx: 'auto', width: '100%' }}>
                <Tooltip 
                  title="Cuánto capital adicional quieres añadir a la operación"
                  arrow
                  placement="top"
                >
                  <TextField
                    label="Cantidad a inyectar"
                    value={injectionAmount}
                    onChange={(e) => setInjectionAmount(e.target.value)}
                    placeholder="Ej: 5000"
                    type="text"
                    InputProps={{
                      startAdornment: (
                        <Typography sx={{ mr: 1, color: 'text.secondary', fontWeight: 600 }}>
                          $
                        </Typography>
                      ),
                      endAdornment: (
                        <Info sx={{ color: 'text.secondary', fontSize: 20 }} />
                      ),
                    }}
                    helperText="Ingresa cuánto capital adicional quieres inyectar en la operación"
                  />
                </Tooltip>
              </Box>
            </Box>

            {/* Sección de Resultados */}
            <Paper
              elevation={0}
              sx={{
                mt: 4,
                p: { xs: 2, sm: 2.5 },
                mb: 3,
                backgroundColor: 'rgba(240, 217, 142, 0.1)',
                borderRadius: 2,
                border: '1px solid rgba(224, 200, 112, 0.3)',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  mb: 2.5,
                  fontWeight: 600,
                  color: '#f0d98e',
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Nuevo Estatus de Operación
              </Typography>

              <Grid 
                container 
                spacing={{ xs: 3, sm: 4, md: 5 }}
                justifyContent="center"
                alignItems="stretch"
              >
                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1, fontSize: { xs: '0.85rem', sm: '0.9rem' }, textAlign: 'center' }}
                  >
                    Nuevo monto de operación
                  </Typography>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 1.5,
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 1,
                      border: '1px solid rgba(212, 175, 55, 0.2)',
                      textAlign: 'center',
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: 'primary.main',
                        fontSize: { xs: '1.1rem', sm: '1.3rem' },
                        fontFamily: 'monospace',
                      }}
                    >
                      ${formatNumber(newAmount)}
                    </Typography>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1, fontSize: { xs: '0.85rem', sm: '0.9rem' }, textAlign: 'center' }}
                  >
                    Nueva cantidad de pérdida / % de pérdida
                  </Typography>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 1.5,
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 1,
                      border: '1px solid rgba(212, 175, 55, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                      flexWrap: 'wrap',
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: 'text.primary',
                        fontSize: { xs: '1.1rem', sm: '1.3rem' },
                        fontFamily: 'monospace',
                        flexGrow: 1,
                        textAlign: 'center',
                      }}
                    >
                      ${formatNumber(parseFloat(lossAmount) || 0)}
                    </Typography>
                    
                    {/* Badge de nuevo porcentaje */}
                    {newRisk && originalAmount && lossAmount && (
                      <Chip
                        label={`-${formatNumber(newPercentage)}% - ${newRisk.label}`}
                        size="small"
                        sx={{
                          backgroundColor: newRisk.color,
                          color: 'white',
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 22,
                          boxShadow: `0 0 8px ${newRisk.color}80`,
                          flexShrink: 0,
                          '& .MuiChip-label': {
                            px: 1,
                          },
                        }}
                      />
                    )}
                  </Paper>
                </Grid>
              </Grid>

              {/* Comparación visual */}
              {currentRisk && newRisk && originalAmount && lossAmount && (
                <Box sx={{ mt: 3 }}>
                  <Alert 
                    severity="info"
                    icon={<Shield />}
                    sx={{
                      backgroundColor: 'rgba(212, 175, 55, 0.1)',
                      border: '1px solid rgba(212, 175, 55, 0.3)',
                      '& .MuiAlert-icon': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Mejora del Riesgo
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                      De <strong style={{ color: currentRisk.color }}>{currentRisk.label}</strong> ({formatNumber(currentPercentage)}%) 
                      → A <strong style={{ color: newRisk.color }}>{newRisk.label}</strong> ({formatNumber(newPercentage)}%)
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem', mt: 0.5 }}>
                      Reducción: <strong style={{ color: '#00c853' }}>{formatNumber(currentPercentage - newPercentage)}%</strong>
                    </Typography>
                  </Alert>
                </Box>
              )}
            </Paper>

            {/* Accordion de Instrucciones */}
            <Accordion
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '8px !important',
                '&:before': {
                  display: 'none',
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore sx={{ color: 'primary.main' }} />}
                sx={{
                  '& .MuiAccordionSummary-content': {
                    margin: '12px 0',
                  },
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: 'text.primary',
                    fontSize: { xs: '0.95rem', sm: '1rem' },
                  }}
                >
                  ¿Cómo usar esta calculadora?
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  borderTop: '1px solid rgba(212, 175, 55, 0.2)',
                  pt: 2,
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {[
                    'Ingresa el monto original de tu operación.',
                    'Ingresa la cantidad en pérdida de tu operación.',
                    'Automáticamente verás el porcentaje actual de pérdida dentro del campo.',
                    'Ingresa la cantidad de capital que deseas inyectar.',
                    'Los resultados se mostrarán en tiempo real en la sección "Nuevo estatus de operación".',
                  ].map((step, index) => (
                    <Box key={index} sx={{ display: 'flex', gap: 1 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 700,
                          minWidth: 80,
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                        }}
                      >
                        Paso {index + 1}:
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                      >
                        {step}
                      </Typography>
                    </Box>
                  ))}
                  
                  <Box
                    sx={{
                      mt: 1,
                      pt: 2,
                      borderTop: '1px solid rgba(212, 175, 55, 0.1)',
                    }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontSize: { xs: '0.85rem', sm: '0.9rem' } }}
                    >
                      <strong style={{ color: '#D4AF37' }}>Nota:</strong> Esta calculadora te permite simular 
                      el impacto de inyectar capital adicional en tus operaciones en pérdida, mostrando 
                      cómo se reducirá el porcentaje de pérdida al añadir más capital.
                    </Typography>
                  </Box>
                </Box>
              </AccordionDetails>
            </Accordion>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}

export default LossManagement;

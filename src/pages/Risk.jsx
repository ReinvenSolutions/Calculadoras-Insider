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
  Chip,
  Grid,
  Alert,
} from '@mui/material';
import { handleNumberInput, parseFormattedNumber, formatCurrency } from '../utils/numberFormat';
import {
  ArrowBack,
  Calculate,
  Warning,
  TrendingUp,
} from '@mui/icons-material';

// Niveles de riesgo con sus configuraciones
const RISK_LEVELS = [
  {
    nivel: 'Riesgo Extremo',
    factor: 5,
    apalancamiento: '200X',
    color: '#c62828', // Rojo oscuro
    bgColor: 'rgba(198, 40, 40, 0.1)',
    icon: '🔴',
    description: 'Máximo riesgo, solo para traders muy experimentados',
  },
  {
    nivel: 'Riesgo Alto',
    factor: 10,
    apalancamiento: '100X',
    color: '#ef6c00', // Naranja oscuro
    bgColor: 'rgba(239, 108, 0, 0.1)',
    icon: '🟠',
    description: 'Alto riesgo, requiere experiencia considerable',
  },
  {
    nivel: 'Riesgo Medio',
    factor: 20,
    apalancamiento: '50X',
    color: '#f9a825', // Amarillo
    bgColor: 'rgba(249, 168, 37, 0.1)',
    icon: '🟡',
    description: 'Riesgo moderado-alto, para traders intermedios',
  },
  {
    nivel: 'Riesgo Moderado',
    factor: 40,
    apalancamiento: '25X',
    color: '#7cb342', // Verde claro
    bgColor: 'rgba(124, 179, 66, 0.1)',
    icon: '🟢',
    description: 'Equilibrio entre riesgo y seguridad',
  },
  {
    nivel: 'Riesgo Bajo',
    factor: 100,
    apalancamiento: '10X',
    color: '#388e3c', // Verde
    bgColor: 'rgba(56, 142, 60, 0.1)',
    icon: '🟢',
    description: 'Bajo riesgo, recomendado para principiantes',
  },
  {
    nivel: 'Riesgo Muy Bajo',
    factor: 200,
    apalancamiento: '5X',
    color: '#2e7d32', // Verde oscuro
    bgColor: 'rgba(46, 125, 50, 0.1)',
    icon: '✅',
    description: 'Mínimo riesgo, máxima seguridad',
  },
];

function Risk() {
  const navigate = useNavigate();
  
  // Estados
  const [dailyGoal, setDailyGoal] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  /**
   * Formatea número a formato de moneda USD sin decimales y con separadores de miles
   */
  const formatCurrency = (number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      useGrouping: true, // Asegura separadores de miles (1.000, 10.000, etc.)
    }).format(number);
  };

  /**
   * Calcula los diferentes niveles de riesgo
   */
  const calculateRisk = () => {
    const goal = parseFloat(dailyGoal);

    // Validación
    if (isNaN(goal) || goal <= 0) {
      setError('Por favor, ingresa un valor numérico válido mayor que 0.');
      setResults(null);
      return;
    }

    setError('');

    // Calcular montos para cada nivel de riesgo
    const calculatedResults = RISK_LEVELS.map(level => ({
      ...level,
      monto: goal * level.factor,
    }));

    setResults(calculatedResults);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateRisk();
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
          <Warning sx={{ mr: 1, fontSize: { xs: 24, sm: 28 }, color: 'primary.main' }} />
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
            Calculadora de Riesgo
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Contenido */}
      <Container
        maxWidth="lg"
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
            mb: 4,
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
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  fontSize: { xs: '0.875rem', sm: '0.95rem' },
                  lineHeight: 1.6,
                  textAlign: 'center',
                }}
              >
                Calcula el capital necesario según tu objetivo de ganancia diaria 
                y diferentes niveles de apalancamiento.
              </Typography>
            </Paper>

            {/* Formulario */}
            <Box
              component="form"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2, sm: 2.5 },
                maxWidth: '600px',
                mx: 'auto',
              }}
            >
              <TextField
                label="¿Cuánto te gustaría ganar diariamente?"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ej: 100"
                type="text"
                InputProps={{
                  startAdornment: (
                    <Typography sx={{ mr: 1, color: 'text.secondary', fontWeight: 600 }}>
                      $
                    </Typography>
                  ),
                  endAdornment: (
                    <Typography sx={{ ml: 1, color: 'text.secondary', fontSize: '0.9rem' }}>
                      USD
                    </Typography>
                  ),
                }}
                helperText="Ingresa tu objetivo de ganancia diaria"
              />

              {/* Botón Calcular */}
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<Calculate />}
                onClick={calculateRisk}
                sx={{
                  mt: 1,
                  py: { xs: 1.5, sm: 1.75 },
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                }}
              >
                Calcular Niveles de Riesgo
              </Button>

              {/* Error */}
              {error && (
                <Alert severity="error" sx={{ mt: 1 }}>
                  {error}
                </Alert>
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Resultados */}
        {results && !error && (
          <>
            {/* Header de Resultados */}
            <Box sx={{ mb: 3, textAlign: 'center' }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 600,
                  color: 'primary.main',
                  mb: 1,
                  fontSize: { xs: '1.3rem', sm: '1.5rem' },
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                Capital Necesario por Nivel de Riesgo
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.875rem', sm: '0.95rem' } }}
              >
                Para ganar {formatCurrency(parseFloat(dailyGoal))} diarios
              </Typography>
            </Box>

            {/* Lista Minimalista de Niveles de Riesgo */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 1.5, sm: 2 } }}>
              {results.map((risk, index) => (
                <Paper
                  key={index}
                  elevation={0}
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    borderLeft: `5px solid ${risk.color}`,
                    borderRadius: 2,
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      transform: 'translateX(4px)',
                      boxShadow: `0 4px 12px ${risk.color}20`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      p: { xs: 1.5, sm: 2 },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: { xs: 1.5, sm: 2 },
                      flexWrap: { xs: 'wrap', md: 'nowrap' },
                    }}
                  >
                    {/* Nivel de Riesgo con Icono */}
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 1,
                        minWidth: { xs: '100%', md: '180px' },
                      }}
                    >
                      <Typography sx={{ fontSize: { xs: '1.2rem', sm: '1.3rem' } }}>
                        {risk.icon}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: risk.color,
                          fontSize: { xs: '0.95rem', sm: '1rem', md: '1.05rem' },
                        }}
                      >
                        {risk.nivel}
                      </Typography>
                    </Box>

                    {/* Contenido Principal */}
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center',
                        gap: { xs: 1, sm: 2 },
                        flexGrow: 1,
                        flexWrap: 'wrap',
                        justifyContent: { xs: 'space-between', md: 'flex-start' },
                      }}
                    >
                      {/* Texto descriptivo */}
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                          color: 'text.secondary',
                          flexShrink: 0,
                        }}
                      >
                        Operaciones con
                      </Typography>

                      {/* Monto destacado */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: 'text.primary',
                          fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.4rem' },
                          flexShrink: 0,
                        }}
                      >
                        {formatCurrency(risk.monto)}
                      </Typography>

                      {/* Preposición */}
                      <Typography
                        variant="body2"
                        sx={{
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                          color: 'text.secondary',
                          flexShrink: 0,
                        }}
                      >
                        a
                      </Typography>

                      {/* Chip de Apalancamiento */}
                      <Chip
                        label={risk.apalancamiento}
                        size="small"
                        sx={{
                          backgroundColor: risk.color,
                          color: 'white',
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.85rem' },
                          height: { xs: 26, sm: 28 },
                          borderRadius: '6px',
                          boxShadow: `0 2px 8px ${risk.color}40`,
                          flexShrink: 0,
                        }}
                      />
                    </Box>

                    {/* Factor (solo visible en desktop) */}
                    <Box
                      sx={{
                        display: { xs: 'none', md: 'flex' },
                        alignItems: 'center',
                        gap: 0.5,
                        px: 2,
                        py: 0.5,
                        backgroundColor: `${risk.color}15`,
                        borderRadius: 1,
                        border: `1px solid ${risk.color}30`,
                        minWidth: '70px',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          fontSize: '0.7rem',
                          color: 'text.secondary',
                        }}
                      >
                        Factor:
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                          color: risk.color,
                          fontSize: '0.85rem',
                        }}
                      >
                        {risk.factor}x
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              ))}
            </Box>

            {/* Nota Informativa */}
            <Paper
              elevation={0}
              sx={{
                mt: 4,
                p: { xs: 2, sm: 2.5 },
                backgroundColor: 'rgba(212, 175, 55, 0.05)',
                borderRadius: 2,
                border: '1px solid rgba(212, 175, 55, 0.2)',
              }}
            >
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'start' }}>
                <TrendingUp sx={{ color: 'primary.main', mt: 0.5 }} />
                <Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'primary.main',
                      fontWeight: 600,
                      mb: 1,
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                    }}
                  >
                    💡 Recomendación
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: { xs: '0.85rem', sm: '0.9rem' },
                      lineHeight: 1.6,
                    }}
                  >
                    Para traders principiantes, se recomienda comenzar con niveles de 
                    <strong style={{ color: '#7cb342' }}> Riesgo Bajo</strong> o 
                    <strong style={{ color: '#2e7d32' }}> Muy Bajo</strong>. 
                    A medida que ganas experiencia, puedes considerar niveles más altos 
                    de apalancamiento.
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </>
        )}
      </Container>
    </>
  );
}

export default Risk;

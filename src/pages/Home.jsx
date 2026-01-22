import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  styled,
  keyframes,
} from '@mui/material';
import {
  CapitalIncreaseIcon,
  SymmetryIcon,
  RiskIcon,
  MultiplierIcon,
  LossManagementIcon,
} from '../components/CalculatorIcons';

// Animación shimmer
const shimmer = keyframes`
  0% { transform: translateX(-150%) skewX(-20deg); }
  50% { transform: translateX(150%) skewX(-20deg); }
  100% { transform: translateX(150%) skewX(-20deg); }
`;

// Styled Components para el diseño premium
const PremiumContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  backgroundColor: theme.palette.background.default,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const TitleContainer = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: theme.spacing(6),
  position: 'relative',
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    marginBottom: theme.spacing(4),
  },
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontSize: '2.2rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '3px',
  color: theme.palette.primary.main,
  position: 'relative',
  display: 'inline-block',
  margin: '0 auto',
  padding: '0 20px',
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    width: '50px',
    height: '2px',
    background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`,
  },
  '&::before': {
    left: '-60px',
  },
  '&::after': {
    right: '-60px',
  },
  [theme.breakpoints.down('md')]: {
    fontSize: '1.8rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
    '&::before, &::after': {
      width: '30px',
    },
    '&::before': {
      left: '-40px',
    },
    '&::after': {
      right: '-40px',
    },
  },
}));

const TitleShadow = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  top: '-5px',
  left: 0,
  right: 0,
  textAlign: 'center',
  fontSize: '2.2rem',
  fontWeight: 700,
  letterSpacing: '3px',
  textTransform: 'uppercase',
  color: 'transparent',
  WebkitTextStroke: '1px rgba(212, 175, 55, 0.1)',
  zIndex: -1,
  [theme.breakpoints.down('md')]: {
    fontSize: '1.8rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.5rem',
  },
}));

const CardsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '20px',
  maxWidth: '1200px',
  width: '100%',
  [theme.breakpoints.down('sm')]: {
    gap: '15px',
  },
}));

const PremiumCard = styled(Box)(({ theme, disabled }) => ({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: theme.palette.background.paper,
  color: theme.palette.text.primary,
  fontWeight: 600,
  fontSize: '1rem',
  textDecoration: 'none',
  padding: '30px 20px',
  borderRadius: '12px',
  transition: 'all 0.3s ease',
  overflow: 'hidden',
  zIndex: 1,
  textTransform: 'uppercase',
  letterSpacing: '1px',
  border: `1px solid rgba(212, 175, 55, ${disabled ? '0.15' : '0.3'})`,
  width: '220px',
  height: '220px',
  textAlign: 'center',
  marginBottom: '15px',
  cursor: disabled ? 'not-allowed' : 'pointer',
  touchAction: 'manipulation',
  opacity: disabled ? 0.6 : 1,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(130deg, transparent, transparent, rgba(212, 175, 55, 0.1), transparent)',
    transform: 'translateY(100%)',
    transition: 'transform 0.7s ease',
    zIndex: -1,
  },
  '&:hover::before': {
    transform: disabled ? 'translateY(100%)' : 'translateY(-100%)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle at right top, rgba(212, 175, 55, 0.3), transparent 70%)',
    opacity: 0,
    transition: 'opacity 0.5s ease',
    pointerEvents: 'none',
    zIndex: -1,
  },
  '&:hover::after': {
    opacity: disabled ? 0 : 0.6,
  },
  '&:hover': {
    transform: disabled ? 'none' : 'translateY(-5px)',
    boxShadow: disabled 
      ? 'none' 
      : '0 10px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(212, 175, 55, 0.4)',
    background: disabled ? theme.palette.background.paper : 'rgba(35, 35, 35, 0.95)',
  },
  '&:active': {
    transform: disabled ? 'none' : 'translateY(-2px)',
  },
  [theme.breakpoints.down('md')]: {
    width: '200px',
    height: '200px',
    padding: '25px 15px',
  },
  [theme.breakpoints.down('sm')]: {
    width: '85%',
    maxWidth: '180px',
    height: '180px',
    padding: '15px 10px',
    fontSize: '0.9rem',
  },
}));

const Shimmer = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '50%',
  height: '100%',
  background: `linear-gradient(
    to right,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.03) 25%,
    rgba(255, 255, 255, 0.05) 50%,
    rgba(255, 255, 255, 0.03) 75%,
    rgba(255, 255, 255, 0) 100%
  )`,
  transform: 'skewX(-20deg)',
  animation: `${shimmer} 6s infinite`,
  pointerEvents: 'none',
  zIndex: -1,
});

const IconContainer = styled(Box)(({ theme, disabled }) => ({
  marginBottom: '20px',
  width: '80px',
  height: '80px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: disabled ? 'rgba(212, 175, 55, 0.05)' : 'rgba(212, 175, 55, 0.1)',
  borderRadius: '50%',
  padding: '18px',
  transition: 'all 0.3s ease',
  opacity: disabled ? 0.5 : 1,
  '.premium-card:hover &': {
    transform: disabled ? 'none' : 'scale(1.1)',
    background: disabled ? 'rgba(212, 175, 55, 0.05)' : 'rgba(212, 175, 55, 0.2)',
  },
  [theme.breakpoints.down('md')]: {
    width: '70px',
    height: '70px',
  },
  [theme.breakpoints.down('sm')]: {
    width: '60px',
    height: '60px',
    marginBottom: '15px',
  },
}));

// Lista de calculadoras con sus iconos SVG profesionales
const calculators = [
  {
    id: 'capital-increase',
    name: 'Aumento de Capital',
    icon: <CapitalIncreaseIcon />,
  },
  {
    id: 'symmetry',
    name: 'Calculadora de Simetría',
    icon: <SymmetryIcon />,
  },
  {
    id: 'risk',
    name: 'Calculadora de Riesgo',
    icon: <RiskIcon />,
  },
  {
    id: 'multiplier',
    name: 'Cambio de Multiplicador',
    icon: <MultiplierIcon />,
  },
  {
    id: 'loss-management',
    name: 'Gestión de Pérdidas',
    icon: <LossManagementIcon />,
  },
];

function Home() {
  const navigate = useNavigate();

  const handleCardClick = (calculatorId, disabled) => {
    if (!disabled) {
      navigate(`/calculator/${calculatorId}`);
    }
  };

  return (
    <PremiumContainer>
      {/* Título Premium */}
      <TitleContainer>
        <MainTitle variant="h2" component="h1">
          Calculadoras
        </MainTitle>
        <TitleShadow aria-hidden="true">
          Calculadoras
        </TitleShadow>
      </TitleContainer>

      {/* Grid de Calculadoras Premium */}
      <CardsContainer>
        {calculators.map((calculator) => (
          <PremiumCard
            key={calculator.id}
            className="premium-card"
            disabled={calculator.disabled}
            onClick={() => handleCardClick(calculator.id, calculator.disabled)}
            role="button"
            tabIndex={calculator.disabled ? -1 : 0}
            onKeyPress={(e) => {
              if (!calculator.disabled && (e.key === 'Enter' || e.key === ' ')) {
                handleCardClick(calculator.id, calculator.disabled);
              }
            }}
          >
            {!calculator.disabled && <Shimmer />}
            
            {/* Badge "Próximamente" para calculadoras deshabilitadas */}
            {calculator.disabled && (
              <Box
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  backgroundColor: 'rgba(212, 175, 55, 0.2)',
                  color: 'primary.main',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                }}
              >
                PRÓXIMAMENTE
              </Box>
            )}
            
            <IconContainer disabled={calculator.disabled}>
              {calculator.icon}
            </IconContainer>
            <Box className="btn-text" sx={{ lineHeight: 1.3 }}>
              {calculator.name}
            </Box>
          </PremiumCard>
        ))}
      </CardsContainer>

      {/* Mensaje si no hay calculadoras */}
      {calculators.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No hay calculadoras disponibles en este momento
          </Typography>
        </Box>
      )}
    </PremiumContainer>
  );
}

export default Home;

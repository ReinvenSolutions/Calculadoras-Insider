// Iconos SVG profesionales para las calculadoras de trading

// Icono: Aumento de Capital (Stack de monedas creciente)
export const CapitalIncreaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="goldGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#D4AF37', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#B8941F', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    
    {/* Moneda 1 (más pequeña) */}
    <ellipse cx="20" cy="45" rx="10" ry="4" fill="url(#goldGradient1)" opacity="0.6"/>
    <ellipse cx="20" cy="43" rx="10" ry="4" fill="url(#goldGradient1)"/>
    <rect x="10" y="43" width="20" height="2" fill="url(#goldGradient1)"/>
    <text x="20" y="46" fontSize="10" fill="#121212" fontWeight="bold" textAnchor="middle">$</text>
    
    {/* Moneda 2 (mediana) */}
    <ellipse cx="32" cy="35" rx="12" ry="5" fill="url(#goldGradient1)" opacity="0.6"/>
    <ellipse cx="32" cy="32" rx="12" ry="5" fill="url(#goldGradient1)"/>
    <rect x="20" y="32" width="24" height="3" fill="url(#goldGradient1)"/>
    <text x="32" y="36" fontSize="12" fill="#121212" fontWeight="bold" textAnchor="middle">$</text>
    
    {/* Moneda 3 (más grande) */}
    <ellipse cx="44" cy="23" rx="14" ry="6" fill="url(#goldGradient1)" opacity="0.6"/>
    <ellipse cx="44" cy="19" rx="14" ry="6" fill="url(#goldGradient1)"/>
    <rect x="30" y="19" width="28" height="4" fill="url(#goldGradient1)"/>
    <text x="44" y="24" fontSize="14" fill="#121212" fontWeight="bold" textAnchor="middle">$</text>
    
    {/* Flecha hacia arriba */}
    <path d="M 50 28 L 58 38 L 54 38 L 54 48 L 46 48 L 46 38 L 42 38 Z" 
          fill="#00c853" stroke="#121212" strokeWidth="1" opacity="0.9"/>
    <circle cx="50" cy="26" r="2" fill="#00c853"/>
  </svg>
);

// Icono: Simetría (Escuadra profesional con medidas)
export const SymmetryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#D4AF37', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#B8941F', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    
    {/* Escuadra principal */}
    <path d="M 12 52 L 12 12 L 52 52 Z" 
          fill="none" 
          stroke="url(#goldGradient2)" 
          strokeWidth="3"
          strokeLinejoin="miter"/>
    
    {/* Línea de simetría diagonal */}
    <line x1="12" y1="12" x2="52" y2="52" 
          stroke="#00c853" 
          strokeWidth="1.5" 
          strokeDasharray="4,3"
          opacity="0.8"/>
    
    {/* Marcas de medición horizontales */}
    <line x1="18" y1="52" x2="18" y2="48" stroke="url(#goldGradient2)" strokeWidth="2"/>
    <line x1="26" y1="52" x2="26" y2="48" stroke="url(#goldGradient2)" strokeWidth="2"/>
    <line x1="34" y1="52" x2="34" y2="48" stroke="url(#goldGradient2)" strokeWidth="2"/>
    <line x1="42" y1="52" x2="42" y2="48" stroke="url(#goldGradient2)" strokeWidth="2"/>
    
    {/* Marcas de medición verticales */}
    <line x1="12" y1="18" x2="16" y2="18" stroke="url(#goldGradient2)" strokeWidth="2"/>
    <line x1="12" y1="26" x2="16" y2="26" stroke="url(#goldGradient2)" strokeWidth="2"/>
    <line x1="12" y1="34" x2="16" y2="34" stroke="url(#goldGradient2)" strokeWidth="2"/>
    <line x1="12" y1="42" x2="16" y2="42" stroke="url(#goldGradient2)" strokeWidth="2"/>
    
    {/* Puntos de enfoque */}
    <circle cx="12" cy="12" r="3" fill="#D4AF37"/>
    <circle cx="52" cy="52" r="3" fill="#D4AF37"/>
    <circle cx="32" cy="32" r="2" fill="#00c853"/>
  </svg>
);

// Icono: Riesgo (Gráfico con zonas de riesgo)
export const RiskIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="goldGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#00c853', stopOpacity: 0.8 }} />
        <stop offset="50%" style={{ stopColor: '#FFD700', stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: '#ff3d00', stopOpacity: 0.8 }} />
      </linearGradient>
    </defs>
    
    {/* Ejes */}
    <line x1="10" y1="54" x2="54" y2="54" stroke="#D4AF37" strokeWidth="2"/>
    <line x1="10" y1="54" x2="10" y2="10" stroke="#D4AF37" strokeWidth="2"/>
    
    {/* Zona de beneficio (verde) */}
    <rect x="10" y="20" width="44" height="10" fill="#00c853" opacity="0.3"/>
    <text x="32" y="27" fontSize="8" fill="#00c853" fontWeight="bold" textAnchor="middle">PROFIT</text>
    
    {/* Zona neutral (amarillo) */}
    <rect x="10" y="30" width="44" height="10" fill="#FFD700" opacity="0.3"/>
    <text x="32" y="37" fontSize="8" fill="#D4AF37" fontWeight="bold" textAnchor="middle">BREAK</text>
    
    {/* Zona de riesgo (rojo) */}
    <rect x="10" y="40" width="44" height="14" fill="#ff3d00" opacity="0.3"/>
    <text x="32" y="48" fontSize="8" fill="#ff3d00" fontWeight="bold" textAnchor="middle">RISK</text>
    
    {/* Línea de precio */}
    <polyline points="10,45 20,38 30,42 40,28 50,35" 
              fill="none" 
              stroke="#D4AF37" 
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"/>
    
    {/* Puntos de datos */}
    <circle cx="10" cy="45" r="2.5" fill="#D4AF37"/>
    <circle cx="20" cy="38" r="2.5" fill="#D4AF37"/>
    <circle cx="30" cy="42" r="2.5" fill="#D4AF37"/>
    <circle cx="40" cy="28" r="2.5" fill="#00c853"/>
    <circle cx="50" cy="35" r="2.5" fill="#D4AF37"/>
    
    {/* Símbolo de advertencia */}
    <path d="M 54 10 L 58 18 L 50 18 Z" fill="#ff3d00"/>
    <text x="54" y="16" fontSize="6" fill="#121212" fontWeight="bold" textAnchor="middle">!</text>
  </svg>
);

// Icono: Cambio de Multiplicador (Apalancamiento)
export const MultiplierIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="goldGradient4" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: '#D4AF37', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#D4AF37', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    
    {/* Símbolo X grande (multiplicación) */}
    <line x1="15" y1="15" x2="35" y2="35" 
          stroke="url(#goldGradient4)" 
          strokeWidth="5" 
          strokeLinecap="round"/>
    <line x1="35" y1="15" x2="15" y2="35" 
          stroke="url(#goldGradient4)" 
          strokeWidth="5" 
          strokeLinecap="round"/>
    
    {/* Números de multiplicador */}
    <text x="25" y="48" fontSize="12" fill="#D4AF37" fontWeight="bold" textAnchor="middle">x1</text>
    
    {/* Flecha de cambio */}
    <path d="M 38 20 L 46 20 L 46 16 L 54 23 L 46 30 L 46 26 L 38 26 Z" 
          fill="#00c853" 
          stroke="#121212" 
          strokeWidth="1"/>
    
    {/* Nuevo multiplicador */}
    <circle cx="52" cy="45" r="10" fill="none" stroke="#D4AF37" strokeWidth="2.5"/>
    <text x="52" y="50" fontSize="11" fill="#D4AF37" fontWeight="bold" textAnchor="middle">x10</text>
    
    {/* Indicador de aumento */}
    <path d="M 48 38 L 52 32 L 56 38" 
          fill="none" 
          stroke="#00c853" 
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"/>
  </svg>
);

// Icono: Gestión de Pérdidas (Escudo protector con gráfico)
export const LossManagementIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="goldGradient5" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#D4AF37', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#B8941F', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="shieldFill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#00c853', stopOpacity: 0.3 }} />
        <stop offset="100%" style={{ stopColor: '#D4AF37', stopOpacity: 0.3 }} />
      </linearGradient>
    </defs>
    
    {/* Escudo protector */}
    <path d="M 32 8 L 48 16 L 48 32 Q 48 48 32 56 Q 16 48 16 32 L 16 16 Z" 
          fill="url(#shieldFill)" 
          stroke="url(#goldGradient5)" 
          strokeWidth="2.5"/>
    
    {/* Línea de stop loss */}
    <line x1="20" y1="38" x2="44" y2="38" 
          stroke="#ff3d00" 
          strokeWidth="2.5" 
          strokeDasharray="4,2"/>
    
    {/* Gráfico de pérdida controlada */}
    <polyline points="20,28 26,24 32,30 38,26 44,32" 
              fill="none" 
              stroke="#D4AF37" 
              strokeWidth="2.5"
              strokeLinecap="round"/>
    
    {/* Línea de recuperación */}
    <polyline points="26,38 32,34 38,36 44,30" 
              fill="none" 
              stroke="#00c853" 
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3,2"/>
    
    {/* Check mark de protección */}
    <path d="M 26 42 L 30 46 L 38 36" 
          fill="none" 
          stroke="#00c853" 
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"/>
  </svg>
);

export default {
  CapitalIncreaseIcon,
  SymmetryIcon,
  RiskIcon,
  MultiplierIcon,
  LossManagementIcon,
};

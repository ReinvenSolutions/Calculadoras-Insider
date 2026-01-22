// Configuración de API para Finnhub
// API Key de Finnhub (funciona igual que en tu código HTML)
export const FINNHUB_API_KEY = 'd5nuoh1r01qma2b6gvc0d5nuoh1r01qma2b6gvcg';

// WebSocket URL
export const FINNHUB_WS_URL = 'wss://ws.finnhub.io';

// REST API URL
export const FINNHUB_REST_URL = 'https://finnhub.io/api/v1';

// Símbolo del oro en Finnhub
export const GOLD_SYMBOL = 'OANDA:XAU_USD';

// Configuración de reconexión
export const RECONNECT_INTERVAL = 5000; // 5 segundos
export const MAX_RECONNECT_ATTEMPTS = 5;
export const REST_FALLBACK_INTERVAL = 5000; // Actualizar con REST cada 5 segundos si WebSocket falla (optimizado para ahorrar API calls)

// Precio simulado para modo degradado (cuando falla la API)
export const FALLBACK_GOLD_PRICE = 2650.00; // USD por onza
export const USE_SIMULATED_PRICE = false; // Cambiar a true para modo simulado

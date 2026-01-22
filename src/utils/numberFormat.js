/**
 * Utilidades para formateo de números con separadores de miles (formato español)
 */

/**
 * Formatea un número con separadores de miles (punto) y decimales (coma)
 * @param {number|string} value - El valor a formatear
 * @returns {string} - El valor formateado (e.g., "1.000,50")
 */
export const formatNumber = (value) => {
  if (value === null || value === undefined || value === '') return '';
  
  const num = typeof value === 'string' ? parseFloat(value.replace(/\./g, '').replace(',', '.')) : value;
  
  if (isNaN(num)) return '';
  
  return num.toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    useGrouping: true,
  });
};

/**
 * Parsea un string con separadores de miles (punto) a número
 * @param {string} value - El valor con formato español (e.g., "1.000" o "1.000,50")
 * @returns {number} - El número parseado (e.g., 1000 o 1000.5)
 */
export const parseFormattedNumber = (value) => {
  if (!value || value === '') return 0;
  // Remover puntos (separadores de miles) y convertir coma decimal a punto
  const cleaned = value.toString().replace(/\./g, '').replace(',', '.');
  return parseFloat(cleaned) || 0;
};

/**
 * Maneja el cambio de un input con formateo automático (formato español)
 * @param {string} value - El valor del input
 * @returns {string} - El valor formateado con punto como separador de miles
 */
export const handleNumberInput = (value) => {
  // Remover todo excepto números y coma decimal
  const cleaned = value.replace(/[^\d,]/g, '');
  
  // Si está vacío, retornar vacío
  if (cleaned === '') return '';
  
  // Separar parte entera y decimal (coma en español)
  const parts = cleaned.split(',');
  const integerPart = parts[0];
  const decimalPart = parts[1];
  
  // Formatear parte entera con separadores de miles (punto) - EXPLÍCITAMENTE con useGrouping
  const number = parseInt(integerPart || '0');
  const formatted = number.toLocaleString('es-ES', {
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  
  // Si hay parte decimal, agregarla con coma
  if (decimalPart !== undefined) {
    return `${formatted},${decimalPart}`;
  }
  
  return formatted;
};

/**
 * Formatea números para mostrar en resultados (sin decimales, formato español)
 * @param {number} value - El valor a formatear
 * @returns {string} - El valor formateado (e.g., "1.000")
 */
export const formatCurrency = (value) => {
  if (value === null || value === undefined) return '0';
  
  return value.toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    useGrouping: true,
  });
};

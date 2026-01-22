# 🧮 Calculadoras de Trading - React + Material-UI

Sistema de calculadoras profesionales para trading, diseñado con un enfoque **mobile-first** y una interfaz premium oscura con acentos dorados.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📱 Características

### ✨ Diseño Premium
- **Tema oscuro elegante** con acentos dorados (#D4AF37)
- **Efectos shimmer** en las cards
- **Animaciones suaves** y transiciones fluidas
- **Bordes luminosos** con efectos hover

### 📊 Calculadoras Disponibles

#### 1. Calculadora de Aumento de Capital ✅
- Precio de XAUUSD en **tiempo real** (WebSocket)
- Cálculo de precio promedio ponderado
- Selector de posición: LONG (Compra) / SHORT (Venta)
- Indicador de conexión en vivo
- Actualización automática de resultados

#### 2. Calculadora de Simetría ✅
- Cálculo de punto medio entre dos precios
- Análisis de distancias y porcentajes
- Formato español (punto para miles, coma para decimales)
- Sistema especial: últimos 3 dígitos = decimales
- Validación inteligente de rangos

#### 3. Calculadora de Riesgo ✅
- 6 niveles de riesgo con diferentes apalancamientos
- Cálculo de capital necesario según objetivo diario
- Cards con código de colores (rojo → verde)
- Visualización de factores y recomendaciones
- Grid responsive con efectos hover premium

#### 4. Calculadora de Gestión de Pérdidas ✅
- Simula inyección de capital en operaciones en pérdida
- 8 niveles de riesgo con badges dinámicos flotantes
- Cálculo en tiempo real con useEffect
- Comparación visual antes/después
- Accordion con instrucciones paso a paso

#### 5. Calculadora de Cambio de Multiplicador ✅
- Precio XAUUSD en tiempo real (WebSocket)
- Selector de multiplicadores predefinidos (1X-100X)
- Opción de multiplicador personalizado
- Fórmulas diferentes para LONG y SHORT
- Cálculo del nuevo precio de apertura

#### 6. Calculadora de Inyección de Capital ✅
- Modo pérdida/ganancia con toggle dinámico
- Dos métodos de cálculo: por monto o por porcentaje esperado
- Cálculo automático del monto necesario según porcentaje objetivo
- Comparación visual antes/después con badges de colores
- Gráfico interactivo con Chart.js (mostrar/ocultar)
- Validaciones inteligentes según el modo seleccionado
- Accordion con instrucciones paso a paso
- Notificaciones tipo toast para feedback al usuario

## 🎨 Tecnologías

- **React 19** - Framework principal
- **Vite** - Build tool ultrarrápido
- **Material-UI (MUI)** - Componentes UI
- **React Router** - Navegación
- **Emotion** - Styled components
- **WebSocket (Finnhub API)** - Datos en tiempo real


## 📂 Estructura del Proyecto

```
src/
├── pages/
│   ├── Home.jsx              # Vista principal con cards
│   ├── CapitalIncrease.jsx   # Calculadora de aumento de capital
│   ├── Symmetry.jsx          # Calculadora de simetría
│   ├── Risk.jsx              # Calculadora de riesgo
│   ├── LossManagement.jsx    # Calculadora de gestión de pérdidas
│   └── Multiplier.jsx        # Calculadora de cambio de multiplicador
├── components/
│   └── CalculatorIcons.jsx   # Iconos SVG profesionales (5 iconos)
├── theme.js                  # Configuración del tema MUI (dark/gold)
├── App.jsx                   # Router y configuración (6 rutas)
└── main.jsx                  # Entry point
```

## 🎯 Diseño Mobile-First

### Breakpoints
- **xs** (0-600px): 1 columna, cards 180px
- **sm** (600-960px): 2 columnas, cards 200px
- **md** (960-1280px): 3 columnas, cards 220px
- **lg+** (1280px+): 4 columnas, cards 220px

### Touch Optimizations
- Botones mínimo **44x44px**
- Inputs con altura mínima de **44px**
- Espaciado generoso entre elementos
- Efectos táctiles visuales

## 🌐 Integración con Metafox

Este proyecto está diseñado para integrarse con la aplicación **Metafox**. Las calculadoras pueden ser embebidas o enlazadas desde la aplicación principal.

### Rutas Disponibles
- `/` - Página principal con grid de calculadoras
- `/calculator/capital-increase` - Calculadora de aumento de capital
- `/calculator/symmetry` - Calculadora de simetría
- `/calculator/risk` - Calculadora de riesgo
- `/calculator/loss-management` - Calculadora de gestión de pérdidas
- `/calculator/multiplier` - Calculadora de cambio de multiplicador

## 🎨 Paleta de Colores

```css
/* Premium Gold */
--primary: #D4AF37
--primary-light: #FFD700
--primary-dark: #B8941F

/* Dark Theme */
--background: #121212
--paper: rgba(25, 25, 25, 0.95)
--text-primary: #ffffff
--text-secondary: rgba(255, 255, 255, 0.7)

/* States */
--success: #00c853
--error: #ff3d00
```

## 🎉 Todas las Calculadoras Completadas!

- [x] Calculadora de Aumento de Capital ✅
- [x] Calculadora de Simetría ✅
- [x] Calculadora de Riesgo ✅
- [x] Gestión de Pérdidas ✅
- [x] Cambio de Multiplicador ✅

**PROYECTO COMPLETADO AL 100%** 🚀🎊

## 📝 Notas de Desarrollo

- El tema usa **modo oscuro** por defecto
- Las cards tienen efectos **shimmer** animados
- Todos los componentes son **completamente responsivos**
- El WebSocket se reconecta automáticamente
- Fallback a REST API si el WebSocket falla

## 🤝 Contribuir

Al agregar nuevas calculadoras:
1. Crear icono SVG en `/src/components/CalculatorIcons.jsx`
2. Crear componente en `/src/pages/`
3. Agregar ruta en `App.jsx`
4. Agregar card en `Home.jsx` (quitar `disabled: true`)
5. Mantener el estilo premium dark/gold
6. Asegurar responsive mobile-first
7. Documentar en archivo `CALCULADORA-[NOMBRE].md`

---

Desarrollado para **Metafox Trading Academy** 🌟

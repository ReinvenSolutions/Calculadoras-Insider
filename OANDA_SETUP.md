# Configuración de OANDA API para Precio del Oro en Tiempo Real

## 🎯 Objetivo

Obtener el precio real de **XAU/USD** (oro) en tiempo real desde OANDA para la calculadora de aumento de capital.

---

## 📋 Requisitos

Para usar la API de OANDA necesitas:
1. ✅ Una cuenta de OANDA (puede ser cuenta **demo/practice** - GRATIS)
2. ✅ Un **Access Token** (API Key)
3. ✅ Tu **Account ID**

---

## 🚀 Paso a Paso: Obtener Credenciales de OANDA

### Paso 1: Crear cuenta en OANDA

1. Ve a [https://www.oanda.com/](https://www.oanda.com/)
2. Haz clic en **"Abrir cuenta"** o **"Demo account"**
3. Llena el formulario de registro
4. Verifica tu email
5. Inicia sesión en tu cuenta

### Paso 2: Obtener tu Account ID

1. Una vez dentro de tu cuenta OANDA
2. Ve a **"My Account"** o **"Mi Cuenta"**
3. Encontrarás tu **Account ID** (formato: `123-456-7890123-001`)
4. Cópialo y guárdalo

### Paso 3: Generar Access Token (API Key)

1. En tu cuenta OANDA, ve a **"Manage API Access"** o **"Administrar Acceso API"**
   - Ruta común: Settings → API Access
2. Haz clic en **"Generate"** o **"Generar Token"**
3. Copia el **Personal Access Token** (algo como: `abc123def456ghi789jkl...`)
4. ⚠️ **IMPORTANTE**: Guarda este token en un lugar seguro. Solo se muestra una vez.

### Paso 4: Configurar en tu proyecto

1. Abre el archivo `src/config/api.js`
2. Reemplaza las credenciales:

```javascript
export const OANDA_API_KEY = 'TU_ACCESS_TOKEN_COPIADO_AQUI';
export const OANDA_ACCOUNT_ID = 'TU_ACCOUNT_ID_AQUI';
export const USE_OANDA_PRACTICE = true; // true = cuenta demo, false = cuenta real
```

3. Si quieres usar cuenta real (cuidado):
```javascript
export const USE_OANDA_PRACTICE = false; // Usar cuenta real
```

4. Para desactivar modo simulado:
```javascript
export const USE_SIMULATED_PRICE = false; // Usar API real
```

### Paso 5: Guardar y probar

1. Guarda el archivo `src/config/api.js`
2. La aplicación se recargará automáticamente
3. Verás el precio real de XAU/USD actualizándose cada 2 segundos

---

## 🔍 Ejemplo de Configuración Completa

```javascript
// src/config/api.js

export const OANDA_API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
export const OANDA_ACCOUNT_ID = '101-123-4567890-001';
export const OANDA_PRACTICE_URL = 'https://api-fxpractice.oanda.com'; // Demo
export const OANDA_LIVE_URL = 'https://api-fxtrade.oanda.com'; // Real
export const USE_OANDA_PRACTICE = true; // Usar demo

export const GOLD_SYMBOL = 'XAU_USD';
export const PRICE_UPDATE_INTERVAL = 2000; // Actualizar cada 2 segundos
export const USE_SIMULATED_PRICE = false; // Usar precio real
```

---

## ⚙️ Cómo Funciona

### Arquitectura

1. **Polling REST API**: La aplicación hace peticiones HTTP cada 2 segundos
2. **Endpoint**: `GET /v3/accounts/{accountID}/pricing?instruments=XAU_USD`
3. **Autenticación**: Header `Authorization: Bearer {ACCESS_TOKEN}`
4. **Precio**: Se calcula el promedio entre bid y ask

### Flujo de datos

```
App React → OANDA API → Precio XAU/USD → Cálculo Promedio → UI
     ↑                                                          ↓
     └──────────── Actualización cada 2 segundos ──────────────┘
```

---

## 🎨 Interfaz de Usuario

### Indicadores visuales

- **🟢 Verde**: Precio subiendo
- **🔴 Rojo**: Precio bajando
- **🟡 Dorado**: Precio estable
- **Chip "Conectado"**: API funcionando correctamente
- **Chip "Desconectado"**: Problema con la API
- **Chip "Modo Simulado"**: Usando precio simulado

---

## 📊 Tipos de Cuenta OANDA

| Tipo | URL | Uso | Requiere Fondos |
|------|-----|-----|-----------------|
| **Practice (Demo)** | `api-fxpractice.oanda.com` | Pruebas, desarrollo | ❌ No |
| **Live (Real)** | `api-fxtrade.oanda.com` | Trading real | ✅ Sí |

⚠️ **Recomendación**: Usa siempre la cuenta **Practice** para desarrollo y pruebas.

---

## 🔒 Límites de la API

### Cuenta Practice (Demo)
- ✅ **Gratis y sin límites** para desarrollo
- ✅ Datos en tiempo real
- ✅ Sin necesidad de fondos
- ✅ Acceso completo a la API

### Cuenta Live (Real)
- Misma API que Practice
- Datos reales del mercado
- Requiere fondos para operar (pero no para consultar precios)

---

## ❓ Problemas Comunes

### Error: "401 Unauthorized"
**Causa:** Access Token inválido o expirado  
**Solución:** 
1. Verifica que copiaste el token completo
2. Regenera un nuevo token en OANDA
3. Actualiza `OANDA_API_KEY` en `api.js`

### Error: "403 Forbidden"
**Causa:** Account ID incorrecto o no tienes permisos  
**Solución:**
1. Verifica tu Account ID en tu cuenta OANDA
2. Asegúrate de usar el Account ID correcto (formato: `123-456-7890123-001`)

### Error: "404 Not Found"
**Causa:** URL incorrecta o símbolo inválido  
**Solución:**
1. Verifica `USE_OANDA_PRACTICE` esté correcto
2. Confirma que el símbolo sea `XAU_USD` (sin espacios)

### Precio no se actualiza
**Causa:** Fuera de horario de mercado  
**Solución:**
- El oro se opera 24/5 (cerrado fines de semana)
- Durante cierres de mercado, el precio permanece estático
- Esto es normal y esperado

### "Modo Simulado" siempre activo
**Causa:** Credenciales no configuradas  
**Solución:**
1. Abre `src/config/api.js`
2. Reemplaza `TU_OANDA_ACCESS_TOKEN_AQUI` con tu token real
3. Reemplaza `TU_ACCOUNT_ID_AQUI` con tu account ID
4. Cambia `USE_SIMULATED_PRICE = false`

---

## 🆘 Soporte

### Documentación Oficial OANDA
- [OANDA API Documentation](https://developer.oanda.com/rest-live-v20/introduction/)
- [Pricing Endpoints](https://developer.oanda.com/rest-live-v20/pricing-ep/)
- [Account Management](https://www.oanda.com/account/)

### API de Ejemplo
```bash
# Obtener precio actual de XAU/USD
curl "https://api-fxpractice.oanda.com/v3/accounts/YOUR_ACCOUNT_ID/pricing?instruments=XAU_USD" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Respuesta Esperada
```json
{
  "prices": [
    {
      "instrument": "XAU_USD",
      "time": "2026-01-20T19:30:00.000000Z",
      "bids": [{"price": "2645.25", "liquidity": 10000000}],
      "asks": [{"price": "2645.75", "liquidity": 10000000}],
      "closeoutBid": "2645.25",
      "closeoutAsk": "2645.75"
    }
  ]
}
```

---

## ✅ Checklist de Configuración

- [ ] Creé cuenta en OANDA
- [ ] Obtuve mi Account ID
- [ ] Generé mi Access Token
- [ ] Actualicé `OANDA_API_KEY` en `api.js`
- [ ] Actualicé `OANDA_ACCOUNT_ID` en `api.js`
- [ ] Configuré `USE_OANDA_PRACTICE = true` (demo)
- [ ] Configuré `USE_SIMULATED_PRICE = false`
- [ ] Guardé el archivo y recargué la app
- [ ] Veo el precio actualizándose en tiempo real
- [ ] Chip muestra "Conectado"

---

## 🎉 ¡Listo!

Una vez configurado correctamente, verás:
- ✅ Precio real de XAU/USD de OANDA
- ✅ Actualizaciones cada 2 segundos
- ✅ Indicador visual de conexión
- ✅ Colores dinámicos según movimiento del precio
- ✅ Cálculos precisos para tu estrategia DCA

**¡Disfruta tu calculadora con datos reales!** 🚀

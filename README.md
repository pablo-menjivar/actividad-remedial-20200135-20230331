# 💰 MisGastos - Aplicación de Control de Gastos

Aplicación móvil desarrollada con **React Native** y **Expo** para el registro y control de gastos e ingresos personales.

## 🖌️ Boceto en Figma
![Disponible Aquí](https://www.figma.com/design/quNvPXcUBuQQWPxm2nrTVU/Dise%C3%B1o-Remedial?node-id=7020-3430&t=fjjoWARV2v6hNraO-1)

## 📱 Características

- ✅ Dashboard con balance total (Ingresos - Gastos)
- ✅ Agregar ingresos y gastos con categorías personalizadas
- ✅ Lista completa de transacciones con filtros
- ✅ Gestión de categorías con iconos y colores
- ✅ Estadísticas visuales con gráficos de pastel
- ✅ Persistencia de datos con Firebase Firestore
- ✅ Interfaz minimalista y moderna
- ✅ Navegación fluida con tabs y stack navigator

## 🎨 Paleta de Colores

- **Verde Principal (#48E778)**: Fondos, splash screen
- **Blanco (#FFFFFF)**: Cards, espacios secundarios
- **Azul (#3299FF)**: Íconos, logos, textos secundarios
- **Gris Oscuro (#052224)**: Textos principales

## 📂 Estructura del Proyecto

```
expense-tracker-app/
│
├── src/
│   ├── screens/           # Pantallas de la aplicación
│   │   ├── SplashScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── AddTransactionScreen.js
│   │   ├── TransactionsListScreen.js
│   │   ├── CategoriesScreen.js
│   │   └── StatisticsScreen.js
│   │
│   ├── components/        # Componentes reutilizables
│   │   ├── TransactionCard.js
│   │   ├── CategoryCard.js
│   │   ├── BalanceCard.js
│   │   ├── CustomButton.js
│   │   └── CustomInput.js
│   │
│   ├── navigation/        # Configuración de navegación
│   │   └── AppNavigator.js
│   │
│   ├── services/          # Servicios externos
│   │   └── firebase.js
│   │
│   ├── utils/             # Funciones auxiliares
│   │   ├── colors.js
│   │   └── helpers.js
│   │
│   └── context/           # Context API
│       └── TransactionContext.js
│
├── App.js                 # Punto de entrada
├── app.json              # Configuración de Expo
├── package.json          # Dependencias
├── .gitignore           # Archivos ignorados por Git
└── README.md            # Este archivo
```

## 🚀 Instalación y Configuración

### 1. Prerrequisitos

- Node.js (v14 o superior)
- npm o yarn
- Expo CLI (`npm install -g expo-cli`)
- Cuenta de Firebase

### 2. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/expense-tracker-app.git
cd expense-tracker-app
```

### 3. Instalar dependencias

```bash
npm install
```

O con yarn:

```bash
yarn install
```

### 4. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Crea un nuevo proyecto llamado "ExpenseTrackerApp"
3. Registra una aplicación web
4. Habilita **Firestore Database** en modo de prueba
5. Copia la configuración de Firebase
6. Abre el archivo `src/services/firebase.js`
7. Reemplaza los valores de configuración con los tuyos:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROJECT_ID.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROJECT_ID.appspot.com",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};
```

### 5. Configurar reglas de Firestore (Temporal para desarrollo)

En Firebase Console > Firestore Database > Reglas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // ⚠️ Solo para desarrollo
    }
  }
}
```

### 6. Ejecutar la aplicación

```bash
npm start
```

Esto abrirá Expo DevTools. Desde ahí puedes:
- Escanear el código QR con Expo Go (Android/iOS)
- Presionar `a` para Android emulator
- Presionar `i` para iOS simulator
- Presionar `w` para abrir en navegador

## 📱 Pantallas de la Aplicación

### 1. Splash Screen
Pantalla de bienvenida con logo de la app.

### 2. Dashboard (Inicio)
- Tarjeta de balance con ingresos, gastos y balance total
- Lista de movimientos recientes (últimos 7)
- Botón flotante para agregar nueva transacción
- Navegación inferior a otras secciones

### 3. Agregar Transacción
- Selector de tipo (Ingreso/Gasto)
- Campo de monto
- Campo de descripción
- Selector de categoría (filtrado por tipo)
- Selector de fecha
- Botones de guardar/cancelar

### 4. Lista de Transacciones
- Vista completa de todas las transacciones
- Filtros por tipo (Todas/Ingresos/Gastos)
- Opción de eliminar transacciones
- Contador de transacciones

### 5. Categorías
- Lista de todas las categorías disponibles
- Botón para agregar nueva categoría
- Modal para crear categoría con:
  - Nombre
  - Tipo (Ingreso/Gasto)
  - Icono (selector visual)
  - Color (selector visual)

### 6. Estadísticas
- Resumen de ingresos y gastos del mes
- Gráfico de pastel con top 5 categorías de gastos
- Detalles de cada categoría con porcentajes
- Balance total
- Alertas inteligentes sobre el estado financiero

## 🔥 Estructura de Datos en Firestore

### Colección: `transactions`
```javascript
{
  id: "auto-generado",
  type: "income" | "expense",
  amount: 1500.00,
  description: "Salario quincenal",
  category: "Salario",
  date: "2025-10-01",
  createdAt: Timestamp
}
```

### Colección: `categories`
```javascript
{
  id: "auto-generado",
  name: "Comida",
  icon: "fast-food",
  color: "#FF6B6B",
  type: "expense" | "income"
}
```

## 📦 Dependencias Principales

- **@react-navigation/native**: Navegación
- **@react-navigation/bottom-tabs**: Navegación inferior
- **@react-navigation/native-stack**: Stack navigator
- **firebase**: Backend y base de datos
- **@react-native-community/datetimepicker**: Selector de fechas
- **react-native-chart-kit**: Gráficos estadísticos
- **react-native-svg**: Soporte para SVG
- **@expo/vector-icons**: Biblioteca de iconos
- **@react-native-picker/picker**: Selector de opciones

## 🛠️ Comandos Útiles

```bash
# Iniciar proyecto
npm start

# Limpiar caché
expo start -c

# Instalar una dependencia
npm install nombre-paquete

# Crear build para Android
expo build:android

# Crear build para iOS
expo build:ios
```

## 📝 Tareas Pendientes

- [ ] Implementar autenticación de usuarios
- [ ] Agregar modo oscuro
- [ ] Exportar datos a Excel/PDF
- [ ] Notificaciones push para recordatorios
- [ ] Soporte multi-idioma
- [ ] Sincronización en la nube por usuario

## 👥 Equipo de Desarrollo

- **Estudiante 1**: Juan Pablo Ayala Menjívar 20200135
- **Estudiante 2**: Aldo André Molina Maldonado 20230331

**Profesor**: Wilfredo Granados

## 📄 Licencia

Este proyecto es de carácter educativo para la asignatura del Profesor Wilfredo.

## 🆘 Soporte

Si tienes problemas con la configuración:

1. Verifica que Node.js esté instalado: `node --version`
2. Verifica que Expo CLI esté instalado: `expo --version`
3. Limpia la caché: `expo start -c`
4. Reinstala node_modules: `rm -rf node_modules && npm install`
5. Verifica la configuración de Firebase en `src/services/firebase.js`

**Fecha de inicio**: Octubre 2025  
**Versión**: 1.0.0  
**Estado**: En desarrollo

// App.js (versión corregida)

import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native'; // Importa Image
import * as SplashScreen from 'expo-splash-screen';

// Mantiene la pantalla de inicio visible hasta que la ocultemos
SplashScreen.preventAutoHideAsync();

// Ruta de tu logo (DEBE coincidir con la usada en app.json)
const LOGO_IMAGE = require('./assets/image.png');
const BACKGROUND_COLOR = '#48E778'; // Color de app.json

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true); // Nuevo estado

  useEffect(() => {
    async function prepare() {
      try {
        // --- SIMULACIÓN DE CARGA ---
        // Simula la carga de recursos (ej. fuentes, datos de API)
        await new Promise(resolve => setTimeout(resolve, 3000));
        // -------------------------

      } catch (e) {
        console.warn(e);
      } finally {
        // La aplicación principal está lista para ser renderizada
        setAppIsReady(true);
      }
    }
    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      // 1. Oculta el splash screen nativo
      await SplashScreen.hideAsync();
      
      // 2. Espera un breve momento y oculta el componente con el logo 
      //    para mostrar el contenido final de la app.
      setTimeout(() => {
        setShowSplash(false);
      }, 500); // Pequeña demora para una transición suave (500ms)
    }
  }, [appIsReady]);


  // ----------------------------------------------------
  // MANEJO DE VISTAS
  // ----------------------------------------------------

  // Mientras la aplicación no está lista, mostramos el componente splash manual
  if (!appIsReady) {
    return (
      <View style={[styles.splashContainer, { backgroundColor: BACKGROUND_COLOR }]} onLayout={onLayoutRootView}>
        {/* Aquí mostramos la imagen del logo y el texto "MisGastos" */}
        <Image 
          source={LOGO_IMAGE} 
          style={styles.logo} 
          resizeMode="contain" 
        />
        {/* No es necesario mostrar el texto de "Bienvenido" aquí,
            pues el splash nativo ya muestra la imagen con "MisGastos" */}
      </View>
    );
  }

  // Si showSplash es true (la app está lista, pero estamos en la transición), 
  // mostramos el logo por un momento más antes de pasar al contenido final.
  if (showSplash) {
      return (
      <View style={[styles.splashContainer, { backgroundColor: BACKGROUND_COLOR }]} onLayout={onLayoutRootView}>
        <Image 
          source={LOGO_IMAGE} 
          style={styles.logo} 
          resizeMode="contain" 
        />
      </View>
    );
  }


  // Contenido principal de la aplicación (solo se muestra cuando showSplash es false)
  return (
    <View style={styles.container}>
      <Text style={styles.text}>¡Bienvenido a MisGastos!</Text>
      <Text style={styles.subtext}>El splash screen se ha ocultado.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Estilos del contenedor final de la app
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR, // Fondo de la app
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  subtext: {
      color: '#000',
  },
  // Estilos del contenedor temporal (debe coincidir con el splash nativo)
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BACKGROUND_COLOR,
  },
  // Estilo para la imagen del logo. Ajusta el tamaño según tu logo.
  logo: {
      width: 200, 
      height: 200,
  }
});
import React from 'react';
import { TextInput, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * Componente de entrada de texto personalizado con estilo redondeado y color claro.
 * * @param {string} placeholder - El texto que se muestra antes de escribir.
 * @param {string} value - El valor actual del input (controlado).
 * @param {function} onChangeText - Función a llamar cuando el texto cambie.
 * @param {object} keyboardType - Tipo de teclado (ej: 'default', 'numeric').
 * @param {object} style - Estilos adicionales para sobrescribir o añadir al contenedor.
 */
const CustomInput = ({ 
  placeholder, 
  value, 
  onChangeText, 
  keyboardType = 'default',
  style,
  ...rest // Para pasar otras props de TextInput
}) => {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder || "Escribe aquí..."}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholderTextColor="#8FBD96" // Un color de texto claro que contraste con el fondo verde suave
      {...rest}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    // Físicamente muy redondeado
    borderRadius: 15, 
    // Altura fija y ancho responsivo
    height: width * 0.14, 
    width: '100%',
    
    // Color de fondo verde muy claro, similar a la imagen
    backgroundColor: '#E6F8E9', 
    
    // Espaciado interno
    paddingHorizontal: 15,
    
    // Fuente y color del texto
    fontSize: width * 0.04,
    color: '#333', // Texto principal oscuro
    
    // Sombra ligera (opcional, para iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2, // Sombra para Android
  },
});

export default CustomInput;

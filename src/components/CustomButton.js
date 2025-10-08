import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

/**
 * Componente de botón personalizado con esquinas muy redondeadas.
 * * @param {string} title - El texto que se muestra en el botón (ej: "Guardar", "Cancelar").
 * @param {string} color - El color de fondo del botón (ej: '#48E778' para guardar, '#FF5252' para cancelar).
 * @param {function} onPress - La función que se ejecuta al presionar el botón.
 * @param {object} style - Estilos adicionales para sobrescribir o añadir al contenedor del botón.
 * @param {object} textStyle - Estilos adicionales para sobrescribir o añadir al texto del botón.
 */
const CustomButton = ({ title, color, onPress, style, textStyle }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button, 
        { backgroundColor: color || '#4CAF50' }, // Usa el color proporcionado o un verde por defecto
        style
      ]}
      onPress={onPress}
      activeOpacity={0.8} // Reduce la opacidad ligeramente al tocar
    >
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    // Físicamente muy redondeado (la mitad de la altura total)
    borderRadius: 50, 
    // Altura y ancho fijo basado en el ancho de la pantalla para ser responsivo
    height: width * 0.12, 
    minWidth: width * 0.35, 
    
    // Alineación del contenido (texto)
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginHorizontal: 8, // Espacio entre botones
    
    // Sombra (le da un buen look 3D)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6, // Sombra para Android
  },
  buttonText: {
    color: 'white', // Texto blanco por defecto
    fontSize: width * 0.045,
    fontWeight: 'bold',
    // Usamos el color de fondo de tu app (verde #48E778) pero con mejor contraste
    // para los botones de la imagen (un color oscuro para el texto)
    color: '#333333', 
  },
});

export default CustomButton;

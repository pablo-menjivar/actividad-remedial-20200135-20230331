import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 
import { FontAwesome5 } from '@expo/vector-icons';

// Obtener el ancho de la pantalla para calcular el tamaño de la cuadrícula
const { width } = Dimensions.get('window');
// Calcula el tamaño del ícono y el margen basado en el ancho de la pantalla
const ITEM_WIDTH = width / 3.5; 
const ICON_SIZE = ITEM_WIDTH * 0.45;

/**
 * Componente individual para mostrar una categoría o el botón de "Agregar".
 * @param {string} name - Nombre de la categoría (ej: Comida, Ahorros).
 * @param {string} iconName - Nombre del ícono de MaterialCommunityIcons o FontAwesome5.
 * @param {string} iconType - 'MaterialCommunityIcons' o 'FontAwesome5'.
 * @param {string} iconColor - Color del ícono (ej: 'white').
 * @param {string} cardColor - Color de fondo de la tarjeta.
 * @param {function} onPress - Función a ejecutar al presionar.
 * @param {boolean} isAddButton - Si es el botón de agregar.
 */
const CategoryCard = ({ 
  name, 
  iconName, 
  iconType = 'MaterialCommunityIcons', 
  iconColor = 'white', 
  cardColor = '#3498DB', 
  onPress, 
  isAddButton = false 
}) => {

  // Definir el ícono basado en el tipo
  const IconComponent = iconType === 'FontAwesome5' ? FontAwesome5 : MaterialCommunityIcons;

  // Estilo específico para el botón de agregar (azul más claro y sin ícono sólido)
  const buttonStyle = isAddButton 
    ? [styles.card, styles.addButton] 
    : [styles.card, { backgroundColor: cardColor }];
  
  // Contenido de la tarjeta
  const cardContent = (
    <>
      <View style={isAddButton ? styles.iconContainerAdd : [styles.iconContainer, { backgroundColor: cardColor }]}>
        <IconComponent name={iconName} size={ICON_SIZE} color={iconColor} />
      </View>
      <Text style={styles.categoryText} numberOfLines={1}>{name}</Text>
    </>
  );

  return (
    <TouchableOpacity 
      style={buttonStyle}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {cardContent}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH + 30, // Más alto para el texto debajo
    margin: 8, // Espacio entre tarjetas
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  // Contenedor del círculo del ícono (para categorías normales)
  iconContainer: {
    width: ITEM_WIDTH * 0.85,
    height: ITEM_WIDTH * 0.85,
    borderRadius: 15, // Radio suave
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
    // Sombra ligera (opcional, para iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    // Sombra para Android
    elevation: 3, 
  },
  // Contenedor del ícono para el botón de Agregar (fondo azul claro como la imagen)
  iconContainerAdd: {
    width: ITEM_WIDTH * 0.85,
    height: ITEM_WIDTH * 0.85,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
    backgroundColor: '#7EB1E8', // Azul más claro para el botón de agregar
    elevation: 2,
  },
  // Estilo del texto de la categoría
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    marginTop: 4,
    width: '100%', // Asegura que el texto ocupe todo el ancho del item
  },
  // Estilo del botón de agregar (el contenedor de texto y círculo)
  addButton: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  }
});

export default CategoryCard;

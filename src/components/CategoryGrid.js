import React from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import CategoryCard from './CategoryCard'; // Asegúrate que la ruta sea correcta

// Datos de ejemplo basados en tu imagen
const DEFAULT_CATEGORIES = [
  // Iconos de FontAwesome5
  { id: '1', name: 'Comida', iconName: 'utensils', iconType: 'FontAwesome5', cardColor: '#4382FF' }, // Azul vibrante
  { id: '2', name: 'Transporte', iconName: 'bus', iconType: 'FontAwesome5', cardColor: '#74A7FF' },
  { id: '3', name: 'Medicina', iconName: 'pills', iconType: 'FontAwesome5', cardColor: '#9AC3FF' },
  
  // Iconos de MaterialCommunityIcons (o ajustar a FontAwesome5 si se prefiere)
  { id: '4', name: 'Supermercado', iconName: 'shopping', iconType: 'MaterialCommunityIcons', cardColor: '#5EA7FF' },
  { id: '5', name: 'Renta', iconName: 'key', iconType: 'MaterialCommunityIcons', cardColor: '#8CC0FF' },
  { id: '6', name: 'Regalos', iconName: 'gift', iconType: 'MaterialCommunityIcons', cardColor: '#A8D2FF' },
  
  // Más ejemplos
  { id: '7', name: 'Ahorros', iconName: 'coin', iconType: 'MaterialCommunityIcons', cardColor: '#6BB5FF' },
  { id: '8', name: 'Entretenimiento', iconName: 'ticket', iconType: 'MaterialCommunityIcons', cardColor: '#8DC2FF' },
];

// Función para el botón de "Agregar Categorías"
const handleAddCategory = () => {
  Alert.alert("Agregar Categoría", "Aquí se abriría el formulario para que el usuario ingrese una nueva categoría.");
};

// Componente principal de la cuadrícula
const CategoryGrid = ({ categories = DEFAULT_CATEGORIES }) => {

  // Agregamos el botón especial al final de la lista de categorías
  const data = [
    ...categories,
    { 
      id: 'add_button', 
      name: 'Agregar Categorías', 
      iconName: 'plus', // Icono de MaterialCommunityIcons
      isAddButton: true 
    }
  ];

  // Función de renderizado para cada item
  const renderItem = ({ item }) => (
    <CategoryCard
      name={item.name}
      iconName={item.iconName}
      iconType={item.iconType}
      cardColor={item.cardColor}
      isAddButton={item.isAddButton}
      onPress={item.isAddButton ? handleAddCategory : () => Alert.alert("Seleccionada", `Categoría: ${item.name}`)}
    />
  );

  return (
    <View style={styles.gridContainer}>
      <Text style={styles.title}>Categorías de Gastos</Text>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3} // Número de columnas basado en tu imagen
        contentContainerStyle={styles.flatListContent}
        scrollEnabled={false} // Evitar el scroll si es un número fijo de ítems
      />
    </View>
  );
};

const styles = StyleSheet.create({
  gridContainer: {
    width: '95%',
    alignSelf: 'center',
    marginTop: 20,
    padding: 10,
    backgroundColor: 'white', // Fondo blanco de la tarjeta de categorías
    borderRadius: 20,
    // Sombra sutil para darle volumen (como se ve en tu imagen)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8, 
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    marginLeft: 5,
  },
  flatListContent: {
    justifyContent: 'flex-start', // Asegura que las columnas comiencen desde la izquierda
    alignItems: 'flex-start', // Alinea los elementos de la cuadrícula al inicio
  }
});

export default CategoryGrid;

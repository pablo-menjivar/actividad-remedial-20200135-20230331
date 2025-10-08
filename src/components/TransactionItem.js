import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 

const { width } = Dimensions.get('window');

/**
 * Componente individual para mostrar una fila de transacción (movimiento).
 * * @param {object} item - Objeto de la transacción.
 * @param {string} item.id - ID único.
 * @param {string} item.title - Nombre de la transacción (ej: Salario, Renta).
 * @param {string} item.timeDate - Hora y fecha (ej: "18:27 - April 30").
 * @param {string} item.category - Categoría o tipo (ej: Mensual, Despensa).
 * @param {number} item.amount - Monto de la transacción (positivo para ingresos, negativo para gastos).
 * @param {string} item.iconName - Nombre del ícono.
 * @param {string} item.iconColor - Color principal del ícono.
 */
const TransactionItem = ({ item }) => {
  // 1. Determinar si es Ingreso (positivo) o Gasto (negativo)
  const isIncome = item.amount > 0;
  
  // 2. Formatear la cantidad y determinar el color del texto
  const formattedAmount = `$${Math.abs(item.amount).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  
  // Usamos el color azul vibrante de tu BalanceCard para los gastos
  const amountColor = isIncome ? '#48E778' : '#3498DB'; 
  const sign = isIncome ? '' : '-'; // Solo mostrar el signo de resta si es gasto

  return (
    <View style={styles.container}>
      
      {/* Columna 1: Ícono */}
      <View style={[styles.iconContainer, { backgroundColor: item.iconColor || '#74A7FF' }]}>
        <MaterialCommunityIcons 
          name={item.iconName || 'cash-multiple'} 
          size={width * 0.06} 
          color="white" 
        />
      </View>
      
      {/* Columna 2: Título y Fecha */}
      <View style={styles.detailsContainer}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.timeDate}>{item.timeDate}</Text>
      </View>

      {/* Columna 3: Categoría y Monto */}
      <View style={styles.amountContainer}>
        <Text style={styles.category}>{item.category}</Text>
        
        {/* Separador vertical para la categoría/monto */}
        <View style={styles.divider} /> 
        
        <Text style={[styles.amount, { color: amountColor }]}>
          {sign}{formattedAmount}
        </Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0', // Separador sutil
  },
  iconContainer: {
    width: width * 0.13,
    height: width * 0.13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  detailsContainer: {
    flex: 1, // Ocupa el espacio restante
    justifyContent: 'center',
  },
  title: {
    fontSize: width * 0.045,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  timeDate: {
    fontSize: width * 0.032,
    color: '#888',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: width * 0.35, // Asegura que el monto tenga espacio suficiente
  },
  category: {
    fontSize: width * 0.035,
    color: '#888',
    marginRight: 10,
  },
  divider: {
    width: 1,
    height: '60%',
    backgroundColor: '#CCC',
    marginRight: 10,
  },
  amount: {
    fontSize: width * 0.045,
    fontWeight: '700',
  },
});

export default TransactionItem;

import React from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import TransactionItem from './TransactionItem'; // Importa el componente de fila

const { width } = Dimensions.get('window');

// Datos de ejemplo basados en tu imagen
const TRANSACTIONS_DATA = [
  { id: 't1', title: 'Salario', timeDate: '18:27 - April 30', category: 'Mensual', amount: 4000.00, iconName: 'bank-check', iconColor: '#76FF8A' },
  { id: 't2', title: 'Super', timeDate: '17:00 - April 24', category: 'Despensa', amount: -100.00, iconName: 'shopping', iconColor: '#74A7FF' },
  { id: 't3', title: 'Renta', timeDate: '8:30 - April 15', category: 'Renta', amount: -674.40, iconName: 'key', iconColor: '#74A7FF' },
  { id: 't4', title: 'Salario', timeDate: '18:27 - April 30', category: 'Mensual', amount: 4000.00, iconName: 'bank-check', iconColor: '#76FF8A' },
  { id: 't5', title: 'Super', timeDate: '17:00 - April 24', category: 'Despensa', amount: -100.00, iconName: 'shopping', iconColor: '#74A7FF' },
  { id: 't6', title: 'Gasolina', timeDate: '11:00 - April 22', category: 'Transporte', amount: -50.00, iconName: 'car', iconColor: '#74A7FF' },
];

/**
 * Componente contenedor que muestra la lista de movimientos recientes.
 * * @param {Array} transactions - Lista de objetos de transacción.
 */
const RecentMovementsList = ({ transactions = TRANSACTIONS_DATA }) => {
  return (
    <View style={styles.cardContainer}>
      <Text style={styles.title}>Movimientos Recientes:</Text>
      
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TransactionItem item={item} />}
        scrollEnabled={false} // Desactivar scroll aquí si ya está en un ScrollView
        ListFooterComponent={<View style={styles.footer} />} // Pequeño espacio al final
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '90%', // Mismo ancho que BalanceCard y CategoryGrid
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 25,
    paddingVertical: 15,
    paddingHorizontal: 10,
    // Sombra sutil
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8, 
  },
  title: {
    fontSize: width * 0.055,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  footer: {
    height: 10, // Espacio extra al final de la lista
  }
});

export default RecentMovementsList;

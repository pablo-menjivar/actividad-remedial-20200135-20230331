import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Usaremos iconos de Expo/Vector Icons

// Obtener el ancho de la pantalla para estilos responsivos
const { width } = Dimensions.get('window');

// Datos de ejemplo para el componente (pueden ser pasados como props)
const DATA = {
  ingresos: 7783.00,
  gastosTotal: -1187.40,
  saldoActual: 10000.00,
};

// Componente funcional BalanceCard
const BalanceCard = ({
  ingresos = DATA.ingresos,
  gastosTotal = DATA.gastosTotal,
  saldoActual = DATA.saldoActual,
}) => {
  // Función para formatear el número a moneda
  const formatCurrency = (amount) => {
    return `$${Math.abs(amount).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  // Determinar el color del texto de Gastos Total
  const gastosColor = gastosTotal < 0 ? styles.negativeText : styles.positiveText;
  
  // Determinar el ícono y color para Ingresos
  const ingresosIcon = 'arrow-top-right-thick';
  const ingresosIconColor = '#2ECC71'; // Un verde brillante

  // Determinar el ícono y color para Gastos Total
  const gastosIcon = 'arrow-bottom-left-thick';
  const gastosIconColor = '#3498DB'; // Un azul para el texto negativo

  return (
    <View style={styles.cardContainer}>
      {/* Contenedor Superior (Ingresos y Gastos Total) */}
      <View style={styles.topSection}>
        
        {/* Columna Ingresos */}
        <View style={styles.column}>
          <View style={styles.headerRow}>
            <MaterialCommunityIcons 
              name={ingresosIcon} 
              size={width * 0.04} 
              color={ingresosIconColor} 
            />
            <Text style={styles.headerText}>Ingresos</Text>
          </View>
          <Text style={[styles.amountText, styles.positiveText]}>
            {formatCurrency(ingresos)}
          </Text>
        </View>

        {/* Separador Vertical */}
        <View style={styles.separator} />

        {/* Columna Gastos Total */}
        <View style={styles.column}>
          <View style={styles.headerRow}>
             <MaterialCommunityIcons 
              name={gastosIcon} 
              size={width * 0.04} 
              color={gastosIconColor} 
            />
            <Text style={styles.headerText}>Gastos Total</Text>
          </View>
          <Text style={[styles.amountText, gastosColor]}>
            - {formatCurrency(gastosTotal)}
          </Text>
        </View>
      </View>

      {/* Contenedor Inferior (Saldo Actual) */}
      <View style={styles.bottomSection}>
        <Text style={styles.saldoLabel}>Saldo Actual</Text>
        <Text style={styles.saldoAmount}>{formatCurrency(saldoActual)}</Text>
      </View>
    </View>
  );
};

// Estilos del componente
const styles = StyleSheet.create({
  // Contenedor principal (fondo verde)
  cardContainer: {
    backgroundColor: '#38D162', // Un verde similar al de la imagen
    padding: width * 0.05, // Espacio interno
    borderRadius: 15,
    width: '90%', // Ocupa la mayor parte del ancho
    alignSelf: 'center', // Centrar el componente
  },
  
  // Sección superior para Ingresos y Gastos
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 20,
    marginBottom: 20,
    borderBottomWidth: 1, // Simula la división horizontal
    borderBottomColor: 'rgba(255, 255, 255, 0.3)', // Color blanco semi-transparente
  },
  
  // Cada columna (Ingresos / Gastos Total)
  column: {
    flex: 1, // Ocupan el mismo espacio horizontal
    marginHorizontal: 5,
  },
  
  // Fila para el ícono y el texto del encabezado
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  
  // Texto de Ingresos/Gastos Total
  headerText: {
    color: 'white',
    fontSize: width * 0.038,
    fontWeight: '500',
    marginLeft: 5,
  },
  
  // Texto de la cantidad (número grande)
  amountText: {
    fontSize: width * 0.055,
    fontWeight: 'bold',
    color: 'white', // Color por defecto (se sobrescribe por positivo/negativo)
  },
  
  // Texto para Ingresos (Positivo)
  positiveText: {
    color: 'white', // El número de ingresos es blanco en la imagen
  },
  
  // Texto para Gastos Total (Negativo)
  negativeText: {
    color: '#3498DB', // Un azul brillante similar al de la imagen
  },

  // Separador vertical
  separator: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    height: '100%',
    marginHorizontal: 10,
  },
  
  // Sección inferior para Saldo Actual
  bottomSection: {
    // No necesita estilos de flexbox complejos, es apilado por defecto (columna)
  },
  
  // Texto "Saldo Actual" (Negrita grande)
  saldoLabel: {
    color: 'white',
    fontSize: width * 0.08, // Texto más grande y audaz
    fontWeight: '900',
    marginBottom: 5,
  },
  
  // Cantidad del Saldo Actual
  saldoAmount: {
    color: 'white',
    fontSize: width * 0.07,
    fontWeight: '500',
  },
});

export default BalanceCard;
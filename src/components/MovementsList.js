import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Alert, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import TransactionItem from './TransactionItem'; // Componente de fila individual (asumido)

const { width } = Dimensions.get('window');

// --- SIMULACIÓN DE DATOS ---
const INITIAL_TRANSACTIONS_DATA = [
  { id: 't1', title: 'Salario', date: '2025-10-08', displayDate: '08 de Octubre 2025', description: 'Pago mensual de nómina.', type: 'Ingreso', amount: 1500.00 },
  { id: 't2', title: 'Supermercado', date: '2025-10-08', displayDate: '08 de Octubre 2025', description: 'Compra de víveres del mes.', type: 'Gasto', amount: -100.00 },
  { id: 't3', title: 'Renta', date: '2025-10-07', displayDate: '07 de Octubre 2025', description: 'Pago de alquiler mensual.', type: 'Gasto', amount: -674.40 },
  { id: 't4', title: 'Consultoría', date: '2025-10-07', displayDate: '07 de Octubre 2025', description: 'Cobro por proyecto de UX.', type: 'Ingreso', amount: 800.00 },
  { id: 't5', title: 'Restaurante', date: '2025-10-06', displayDate: '06 de Octubre 2025', description: 'Cena con amigos.', type: 'Gasto', amount: -45.00 },
];

/**
 * Componente Botón de Filtro secundario (Fecha o Tipo).
 */
const FilterButton = ({ title, isActive, onPress }) => (
  <TouchableOpacity
    style={[
      styles.filterButton,
      isActive ? styles.filterButtonActive : styles.filterButtonInactive
    ]}
    onPress={onPress}
  >
    {/* Ajustamos el color del texto para el botón de Tipo para que sea blanco/negro */}
    <Text style={[
        styles.filterText, 
        isActive ? styles.filterTextActive : styles.filterTextInactive
    ]}>
        {title}
    </Text>
  </TouchableOpacity>
);

/**
 * Bloque principal que contiene los filtros y la lista de movimientos.
 */
const MovementsListBlock = () => {
    
    const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS_DATA);
    // 'all', 'Ingreso', 'Gasto'
    const [filterType, setFilterType] = useState('all'); 
    // 'desc' (más reciente), 'asc' (más antiguo)
    const [sortOrder, setSortOrder] = useState('desc'); 

    // --- LÓGICA DE FILTRADO Y ORDENAMIENTO ---
    const filteredAndSortedData = useMemo(() => {
        let currentData = [...transactions];

        // 1. FILTRO POR TIPO
        if (filterType !== 'all') {
            currentData = currentData.filter(item => item.type === filterType);
        }

        // 2. ORDENAMIENTO POR FECHA
        currentData.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            if (sortOrder === 'desc') {
                return dateB - dateA; // Más reciente primero (descendente)
            }
            return dateA - dateB; // Más antiguo primero (ascendente)
        });

        // 3. IDENTIFICAR ENCABEZADOS DE FECHA ("Today")
        // En una aplicación real, esta lógica sería más compleja (comparar con la fecha de hoy)
        const today = new Date().toISOString().split('T')[0];
        let lastDate = null;
        
        const processedData = currentData.map((item) => {
            let showHeader = false;
            
            // Si la fecha es diferente a la del último elemento, mostramos el encabezado
            if (item.date !== lastDate) {
                showHeader = true;
                lastDate = item.date;
            }

            // El texto del encabezado será "Today" si la fecha coincide
            const headerText = item.date === today ? "Today" : item.displayDate;
            
            return {
                ...item,
                showHeader,
                headerText
            };
        });
        
        return processedData;

    }, [transactions, filterType, sortOrder]);


    // --- MANEJADORES DE ACCIONES DUMMY ---

    const handleEdit = (item) => {
        Alert.alert("Editar", `Vas a editar el movimiento: ${item.title}`);
    };

    const handleDelete = (item) => {
        Alert.alert(
            "Eliminar Movimiento",
            `¿Estás seguro de que quieres eliminar "${item.title}"?`,
            [
                { text: "Cancelar", style: "cancel" },
                { 
                    text: "Eliminar", 
                    style: "destructive", 
                    onPress: () => {
                        // Lógica de eliminación
                        setTransactions(prev => prev.filter(t => t.id !== item.id));
                    } 
                },
            ]
        );
    };

    const toggleSortOrder = () => {
        // Al presionar Fecha, alterna entre ordenar Descendente (más reciente) y Ascendente
        setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
    };

    const toggleFilterType = () => {
        // Al presionar Tipo, alterna entre 'Gasto', 'Ingreso' y 'all'
        if (filterType === 'all') {
            setFilterType('Gasto');
        } else if (filterType === 'Gasto') {
            setFilterType('Ingreso');
        } else {
            setFilterType('all');
        }
    };
    
    // Contar filtros activos
    const activeFilterCount = (filterType !== 'all' ? 1 : 0) + 1; // 1 por el orden de fecha + 1 si el tipo está filtrado

    // Renderizado de cada item en la lista
    const renderItem = ({ item }) => (
        <TransactionItem 
            item={item} 
            showDateHeader={item.showHeader} // Muestra el encabezado si es el primer elemento del día
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
    );


  return (
    <View style={styles.container}>

        {/* --- Fila de Filtros --- */}
        <View style={styles.filterRow}>
            
            {/* Botón Principal de Filtro (Muestra el contador) */}
            <TouchableOpacity style={styles.mainFilterButton}>
                <MaterialCommunityIcons name="filter-outline" size={width * 0.05} color="white" />
                <Text style={styles.mainFilterText}>{activeFilterCount}</Text>
            </TouchableOpacity>

            {/* Botón de Filtro por Fecha */}
            <FilterButton 
                title="Fecha" 
                // Activo siempre que el orden no sea el predeterminado (por ID), pero lo ponemos activo para que se vea negro
                isActive={sortOrder === 'desc'} 
                onPress={toggleSortOrder}
            />
            
            {/* Botón de Filtro por Tipo */}
            <FilterButton 
                // Muestra 'Tipo' o el tipo activo ('Ingreso' o 'Gasto')
                title={filterType === 'all' ? 'Tipo' : filterType} 
                isActive={filterType !== 'all'} 
                onPress={toggleFilterType}
            />
        </View>

        {/* 3. Lista de Movimientos con FlatList */}
        <FlatList 
            data={filteredAndSortedData}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContent}
        />
        
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // El color de fondo verde claro que se ve en tu imagen
    backgroundColor: '#F3FFF5', 
    borderRadius: 30,
    width: '95%',
    alignSelf: 'center',
    paddingBottom: 10,
    marginTop: 20, // Espacio superior
    overflow: 'hidden',
    // Sombra (simulación de tarjeta)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: 'white', // Fondo blanco para la fila de filtros
  },
  mainFilterButton: {
    flexDirection: 'row',
    backgroundColor: '#48E778', // Color verde principal
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
    alignItems: 'center',
    height: width * 0.08,
    minWidth: width * 0.12,
    justifyContent: 'center',
  },
  mainFilterText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 5,
    fontSize: width * 0.04,
  },
  filterButton: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginLeft: 8,
    height: width * 0.08,
    justifyContent: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#333', // Negro para activo
  },
  filterButtonInactive: {
    backgroundColor: '#f0f0f0', // Gris claro para inactivo
  },
  filterText: {
    fontWeight: 'bold',
    fontSize: width * 0.035,
  },
  filterTextActive: {
    color: 'white',
  },
  filterTextInactive: {
    color: '#333',
  },
  flatListContent: {
    paddingBottom: 20,
    paddingHorizontal: 5,
  }
});

export default MovementsListBlock;

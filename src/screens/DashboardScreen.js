import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { COLORS } from '../utils/colors';
import { useTransactions } from '../context/TransactionContext';
import BalanceCard from '../components/BalanceCard';
import TransactionCard from '../components/TransactionCard';
import { Ionicons } from '@expo/vector-icons';
import { getCurrentMonth } from '../utils/helpers';

const DashboardScreen = ({ navigation }) => {
  const { transactions, categories, loading, getTotals, deleteTransaction, loadTransactions } = useTransactions();
  const [refreshing, setRefreshing] = useState(false);

  const { income, expenses, balance } = getTotals();

  // Obtener las últimas 7 transacciones
  const recentTransactions = transactions.slice(0, 7);

  // Función para obtener ícono y color de categoría
  const getCategoryData = (categoryName) => {
    const category = categories.find(c => c.name === categoryName);
    return {
      icon: category?.icon || 'ellipsis-horizontal',
      color: category?.color || COLORS.secondary
    };
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTransactions();
    setRefreshing(false);
  };

  const handleDeleteTransaction = async (id) => {
    const result = await deleteTransaction(id);
    if (result.success) {
      // Transacción eliminada exitosamente
    }
  };
  const handleEditTransaction = (transaction) => {
    navigation.navigate('AddTransaction', { transaction });
  };
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.secondary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hola, Profesor Ricardo</Text>
          <Text style={styles.month}>{getCurrentMonth()}</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.secondary]} />
        }
      >
        {/* Balance Card */}
        <BalanceCard income={income} expenses={expenses} balance={balance} />

        {/* Transacciones Recientes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Movimientos Recientes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('TransactionsList')}>
            <Text style={styles.seeAllText}>Ver todo</Text>
          </TouchableOpacity>
        </View>

        {recentTransactions.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="receipt-outline" size={60} color={COLORS.gray} />
            <Text style={styles.emptyStateText}>No hay transacciones aún</Text>
            <Text style={styles.emptyStateSubtext}>
              Presiona el botón + para agregar tu primera transacción
            </Text>
          </View>
        ) : (
          recentTransactions.map((transaction) => {
            const categoryData = getCategoryData(transaction.category);
            return (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                categoryIcon={categoryData.icon}
                categoryColor={categoryData.color}
                onEdit={() => handleEditTransaction(transaction)}
                onDelete={() => handleDeleteTransaction(transaction.id)}
              />
            );
          })
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Botón Flotante para Agregar */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTransaction')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  month: {
    fontSize: 14,
    color: COLORS.textPrimary,
    opacity: 0.7,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  seeAllText: {
    fontSize: 14,
    color: COLORS.secondary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 90,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default DashboardScreen;
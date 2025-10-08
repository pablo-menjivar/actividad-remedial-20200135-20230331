import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { COLORS } from '../utils/colors';
import { useTransactions } from '../context/TransactionContext';
import { PieChart } from 'react-native-chart-kit';
import { formatCurrency, groupByCategory, getCurrentMonth } from '../utils/helpers';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;

const StatisticsScreen = () => {
  const { transactions, categories, loading, getTotals } = useTransactions();
  const { income, expenses, balance } = getTotals();

  // Agrupar gastos por categoría
  const expensesByCategory = groupByCategory(
    transactions.filter(t => t.type === 'expense')
  );

  // Preparar datos para el gráfico de pastel
  const pieChartData = Object.entries(expensesByCategory).map(([categoryName, data]) => {
    const category = categories.find(c => c.name === categoryName);
    return {
      name: categoryName,
      amount: data.total,
      color: category?.color || COLORS.secondary,
      legendFontColor: COLORS.textPrimary,
      legendFontSize: 12
    };
  }).sort((a, b) => b.amount - a.amount).slice(0, 5); // Top 5 categorías

  // Calcular porcentajes
  const totalExpenses = pieChartData.reduce((sum, item) => sum + item.amount, 0);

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
        <Text style={styles.headerTitle}>Estadísticas</Text>
        <Text style={styles.headerSubtitle}>{getCurrentMonth()}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Resumen de Balance */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <View style={[styles.summaryIconContainer, { backgroundColor: COLORS.primary + '20' }]}>
              <Ionicons name="arrow-down-circle" size={28} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.summaryLabel}>Ingresos</Text>
              <Text style={[styles.summaryAmount, { color: COLORS.primary }]}>
                {formatCurrency(income)}
              </Text>
            </View>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryItem}>
            <View style={[styles.summaryIconContainer, { backgroundColor: COLORS.danger + '20' }]}>
              <Ionicons name="arrow-up-circle" size={28} color={COLORS.danger} />
            </View>
            <View>
              <Text style={styles.summaryLabel}>Gastos</Text>
              <Text style={[styles.summaryAmount, { color: COLORS.danger }]}>
                {formatCurrency(expenses)}
              </Text>
            </View>
          </View>
        </View>

        {/* Gráfico de Pastel */}
        {pieChartData.length > 0 ? (
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Gastos por Categoría</Text>
            <Text style={styles.chartSubtitle}>Top 5 categorías</Text>
            
            <View style={styles.chartContainer}>
              <PieChart
                data={pieChartData}
                width={screenWidth - 64}
                height={220}
                chartConfig={{
                  backgroundColor: COLORS.white,
                  backgroundGradientFrom: COLORS.white,
                  backgroundGradientTo: COLORS.white,
                  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="amount"
                backgroundColor="transparent"
                paddingLeft="15"
                center={[10, 0]}
                absolute
                hasLegend={false}
              />
            </View>

            {/* Detalles de categorías */}
            <View style={styles.categoryDetails}>
              {pieChartData.map((item, index) => {
                const percentage = ((item.amount / totalExpenses) * 100).toFixed(1);
                return (
                  <View key={index} style={styles.categoryDetailItem}>
                    <View style={styles.categoryDetailLeft}>
                      <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
                      <Text style={styles.categoryDetailName}>{item.name}</Text>
                    </View>
                    <View style={styles.categoryDetailRight}>
                      <Text style={styles.categoryDetailAmount}>{formatCurrency(item.amount)}</Text>
                      <Text style={styles.categoryDetailPercentage}>{percentage}%</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : (
          <View style={styles.emptyChart}>
            <Ionicons name="pie-chart-outline" size={60} color={COLORS.gray} />
            <Text style={styles.emptyChartText}>No hay datos suficientes</Text>
            <Text style={styles.emptyChartSubtext}>
              Agrega transacciones para ver estadísticas
            </Text>
          </View>
        )}
        {/* Estadísticas adicionales */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={24} color={COLORS.secondary} />
            <Text style={styles.statValue}>{transactions.length}</Text>
            <Text style={styles.statLabel}>Transacciones</Text>
          </View>

          <View style={styles.statCard}>
            <Ionicons name="wallet" size={24} color={COLORS.secondary} />
            <Text style={[styles.statValue, balance < 0 && { color: COLORS.danger }]}>
              {formatCurrency(balance)}
            </Text>
            <Text style={styles.statLabel}>Balance</Text>
          </View>
        </View>

        {transactions.length > 0 && (
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color={COLORS.secondary} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoText}>
                {expenses > income 
                  ? '⚠️ Tus gastos superan tus ingresos este mes.' 
                  : '✅ ¡Excelente! Tus ingresos superan tus gastos.'}
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
    chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textPrimary,
    opacity: 0.7,
    marginTop: 4,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  summaryItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: COLORS.lightGray,
    marginHorizontal: 16,
  },
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  chartSubtitle: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 16,
  },
  categoryDetails: {
    marginTop: 16,
  },
  categoryDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  categoryDetailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  categoryDetailName: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  categoryDetailRight: {
    alignItems: 'flex-end',
  },
  categoryDetailAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  categoryDetailPercentage: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  emptyChart: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 40,
    marginHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  emptyChartText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyChartSubtext: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.gray,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  infoTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
});

export default StatisticsScreen;
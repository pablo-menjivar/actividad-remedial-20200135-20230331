import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/colors';
import { formatCurrency } from '../utils/helpers';
import { Ionicons } from '@expo/vector-icons';

const BalanceCard = ({ income, expenses, balance }) => {
  return (
    <View style={styles.container}>
      <View style={styles.mainBalance}>
        <Text style={styles.balanceLabel}>Balance Total</Text>
        <Text style={[styles.balanceAmount, balance < 0 && styles.negativeBalance]}>
          {formatCurrency(balance)}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <View style={styles.detailHeader}>
            <Ionicons name="arrow-down-circle" size={20} color={COLORS.primary} />
            <Text style={styles.detailLabel}>Ingresos</Text>
          </View>
          <Text style={[styles.detailAmount, styles.incomeAmount]}>
            {formatCurrency(income)}
          </Text>
        </View>

        <View style={styles.verticalDivider} />

        <View style={styles.detailItem}>
          <View style={styles.detailHeader}>
            <Ionicons name="arrow-up-circle" size={20} color={COLORS.danger} />
            <Text style={styles.detailLabel}>Gastos</Text>
          </View>
          <Text style={[styles.detailAmount, styles.expenseAmount]}>
            {formatCurrency(expenses)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  mainBalance: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  balanceLabel: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 8,
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  negativeBalance: {
    color: COLORS.danger,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: 16,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 6,
    fontWeight: '500',
  },
  detailAmount: {
    fontSize: 18,
    fontWeight: '600',
  },
  incomeAmount: {
    color: COLORS.primary,
  },
  expenseAmount: {
    color: COLORS.danger,
  },
  verticalDivider: {
    width: 1,
    backgroundColor: COLORS.lightGray,
    marginHorizontal: 16,
  },
});

export default BalanceCard;
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../utils/colors';
import { Ionicons } from '@expo/vector-icons';

const CategoryCard = ({ 
  category, 
  onPress,
  showType = true
}) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
        <Ionicons name={category.icon} size={28} color={category.color} />
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.categoryName} numberOfLines={1}>
          {category.name}
        </Text>
        {showType && (
          <View style={[
            styles.typeBadge, 
            category.type === 'income' ? styles.incomeBadge : styles.expenseBadge
          ]}>
            <Text style={styles.typeText}>
              {category.type === 'income' ? 'Ingreso' : 'Gasto'}
            </Text>
          </View>
        )}
      </View>

    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  contentContainer: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  incomeBadge: {
    backgroundColor: COLORS.green + '20',
  },
  expenseBadge: {
    backgroundColor: COLORS.danger + '20',
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
});

export default CategoryCard;
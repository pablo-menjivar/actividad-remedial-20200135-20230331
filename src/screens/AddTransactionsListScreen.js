import { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Platform 
} from 'react-native';
import { COLORS } from '../utils/colors';
import { useTransactions } from '../context/TransactionContext';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { dateToISO } from '../utils/helpers';

const AddTransactionScreen = ({ navigation, route }) => {
  const { categories, addTransaction, updateTransaction } = useTransactions();
  const editTransaction = route?.params?.transaction;
  const isEditing = !!editTransaction;
  
  const [type, setType] = useState(editTransaction?.type || 'expense');
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(editTransaction?.amount?.toString() || '');
  const [description, setDescription] = useState(editTransaction?.description || '');
  const [category, setCategory] = useState(editTransaction?.category || '');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [date, setDate] = useState(editTransaction?.date ? new Date(editTransaction.date) : new Date());

  // Filtrar categorías según el tipo seleccionado
  const filteredCategories = categories.filter(c => c.type === type);

  const handleSubmit = async () => {
    // Validaciones
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Por favor ingresa un monto válido');
      return;
    }

    if (!category) {
      Alert.alert('Error', 'Por favor selecciona una categoría');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Por favor ingresa una descripción');
      return;
    }

    setLoading(true);

    const transactionData = {
      type,
      amount: parseFloat(amount),
      description: description.trim(),
      category,
      date: dateToISO(date)
    };

    let result;
    if (isEditing) {
      result = await updateTransaction(editTransaction.id, transactionData);
    } else {
      result = await addTransaction(transactionData);
    }

    setLoading(false);

    if (result.success) {
      Alert.alert(
        'Éxito',
        isEditing ? 'Transacción actualizada correctamente' : 'Transacción agregada correctamente',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } else {
      Alert.alert('Error', isEditing ? 'No se pudo actualizar la transacción' : 'No se pudo agregar la transacción');
    }
  };

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    setDate(currentDate);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEditing ? 'Editar Transacción' : 'Nueva Transacción'}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Selector de Tipo */}
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeButton, type === 'expense' && styles.typeButtonActive]}
            onPress={() => {
              setType('expense');
              setCategory('');
            }}
          >
            <Ionicons 
              name="arrow-up-circle" 
              size={24} 
              color={type === 'expense' ? COLORS.white : COLORS.danger} 
            />
            <Text style={[styles.typeButtonText, type === 'expense' && styles.typeButtonTextActive]}>
              Gasto
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.typeButton, type === 'income' && styles.typeButtonActive]}
            onPress={() => {
              setType('income');
              setCategory('');
            }}
          >
            <Ionicons 
              name="arrow-down-circle" 
              size={24} 
              color={type === 'income' ? COLORS.white : COLORS.primary} 
            />
            <Text style={[styles.typeButtonText, type === 'income' && styles.typeButtonTextActive]}>
              Ingreso
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          {/* Monto */}
          <CustomInput
            label="Monto"
            value={amount}
            onChangeText={setAmount}
            placeholder="0.00"
            keyboardType="numeric"
            icon="cash-outline"
          />

          {/* Descripción */}
          <CustomInput
            label="Descripción"
            value={description}
            onChangeText={setDescription}
            placeholder="Ej: Compra de supermercado"
            icon="document-text-outline"
          />

          {/* Categoría */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Categoría</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={category}
                onValueChange={(itemValue) => setCategory(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Selecciona una categoría" value="" />
                {filteredCategories.map((cat) => (
                  <Picker.Item key={cat.id} label={cat.name} value={cat.name} />
                ))}
              </Picker>
            </View>
          </View>

          {/* Fecha */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Fecha</Text>
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={COLORS.secondary} />
              <Text style={styles.dateText}>
                {date.toLocaleDateString('es-ES', { 
                  day: '2-digit', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
              maximumDate={new Date()}
            />
          )}

          {/* Botones */}
          <View style={styles.buttonContainer}>
            <CustomButton
              title="Cancelar"
              variant="outline"
              onPress={() => navigation.goBack()}
              style={styles.button}
            />
            <CustomButton
              title={isEditing ? 'Actualizar' : 'Guardar'}
              onPress={handleSubmit}
              loading={loading}
              style={styles.button}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  typeSelector: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 24,
    gap: 12,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    gap: 8,
  },
  typeButtonActive: {
    backgroundColor: COLORS.secondary,
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  typeButtonTextActive: {
    color: COLORS.white,
  },
  form: {
    paddingHorizontal: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    paddingVertical: 14,
    paddingHorizontal: 12,
    gap: 8,
  },
  dateText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 40,
  },
  button: {
    flex: 1,
  },
});

export default AddTransactionScreen;
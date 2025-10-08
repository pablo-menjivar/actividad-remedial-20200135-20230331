import { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  Alert,
  ScrollView
} from 'react-native';
import { COLORS } from '../utils/colors';
import { useTransactions } from '../context/TransactionContext';
import CategoryCard from '../components/CategoryCard';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

const CategoriesScreen = ({ navigation }) => {
  const { categories, loading, addCategory } = useTransactions();
  const [modalVisible, setModalVisible] = useState(false);
  const [newCategory, setNewCategory] = useState({
    name: '',
    icon: 'ellipsis-horizontal',
    color: '#3299FF',
    type: 'expense'
  });
  const [saving, setSaving] = useState(false);

  // Iconos disponibles
  const availableIcons = [
    'fast-food', 'car', 'medkit', 'game-controller', 'home', 
    'school', 'cart', 'wallet', 'gift', 'trending-up', 'cash',
    'airplane', 'cafe', 'fitness', 'paw', 'musical-notes',
    'shirt', 'construct', 'business', 'phone-portrait'
  ];

  // Colores disponibles
  const availableColors = [
    '#FF6B6B', '#4ECDC4', '#95E1D3', '#F38181', '#AA96DA',
    '#FCBAD3', '#FFFFD2', '#A8D8EA', '#48E778', '#FFA726',
    '#26C6DA', '#66BB6A', '#AB47BC', '#EF5350', '#42A5F5'
  ];

  const handleAddCategory = async () => {
    if (!newCategory.name.trim()) {
      Alert.alert('Error', 'Por favor ingresa un nombre para la categoría');
      return;
    }

    setSaving(true);

    const result = await addCategory({
      name: newCategory.name.trim(),
      icon: newCategory.icon,
      color: newCategory.color,
      type: newCategory.type
    });

    setSaving(false);

    if (result.success) {
      setModalVisible(false);
      setNewCategory({
        name: '',
        icon: 'ellipsis-horizontal',
        color: '#3299FF',
        type: 'expense'
      });
      Alert.alert('Éxito', 'Categoría agregada correctamente');
    } else {
      Alert.alert('Error', 'No se pudo agregar la categoría');
    }
  };

  const renderItem = ({ item }) => (
    <CategoryCard category={item} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Ionicons name="pricetags-outline" size={60} color={COLORS.gray} />
      <Text style={styles.emptyStateText}>No hay categorías</Text>
    </View>
  );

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
        <Text style={styles.headerTitle}>Categorías</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {/* Lista de categorías */}
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
      />

      {/* Modal para agregar categoría */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Nueva Categoría</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Nombre */}
              <CustomInput
                label="Nombre"
                value={newCategory.name}
                onChangeText={(text) => setNewCategory({...newCategory, name: text})}
                placeholder="Ej: Restaurantes"
              />

              {/* Tipo */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Tipo</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={newCategory.type}
                    onValueChange={(value) => setNewCategory({...newCategory, type: value})}
                    style={styles.picker}
                  >
                    <Picker.Item label="Gasto" value="expense" />
                    <Picker.Item label="Ingreso" value="income" />
                  </Picker>
                </View>
              </View>

              {/* Icono */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Icono</Text>
                <View style={styles.iconGrid}>
                  {availableIcons.map((icon) => (
                    <TouchableOpacity
                      key={icon}
                      style={[
                        styles.iconOption,
                        newCategory.icon === icon && styles.iconOptionSelected
                      ]}
                      onPress={() => setNewCategory({...newCategory, icon})}
                    >
                      <Ionicons 
                        name={icon} 
                        size={24} 
                        color={newCategory.icon === icon ? COLORS.white : COLORS.textPrimary} 
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Color */}
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Color</Text>
                <View style={styles.colorGrid}>
                  {availableColors.map((color) => (
                    <TouchableOpacity
                      key={color}
                      style={[
                        styles.colorOption,
                        { backgroundColor: color },
                        newCategory.color === color && styles.colorOptionSelected
                      ]}
                      onPress={() => setNewCategory({...newCategory, color})}
                    >
                      {newCategory.color === color && (
                        <Ionicons name="checkmark" size={20} color={COLORS.white} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Botones */}
              <View style={styles.buttonContainer}>
                <CustomButton
                  title="Cancelar"
                  variant="outline"
                  onPress={() => setModalVisible(false)}
                  style={styles.button}
                />
                <CustomButton
                  title="Guardar"
                  onPress={handleAddCategory}
                  loading={saving}
                  style={styles.button}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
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
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  iconOption: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconOptionSelected: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.secondary,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: COLORS.textPrimary,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
  },
});

export default CategoriesScreen;
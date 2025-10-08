import { createContext, useState, useEffect, useContext } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { db } from '../services/firebase';

// Crear contexto
const TransactionContext = createContext();

// Hook personalizado para usar el contexto
export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions debe ser usado dentro de TransactionProvider');
  }
  return context;
};

// Provider del contexto
export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar transacciones desde Firestore
  const loadTransactions = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'transactions'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const transactionsData = [];
      
      querySnapshot.forEach((doc) => {
        transactionsData.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Error cargando transacciones:', error);
    } finally {
      setLoading(false);
    }
  };

  // Cargar categorías desde Firestore
  const loadCategories = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'categories'));
      const categoriesData = [];
      
      querySnapshot.forEach((doc) => {
        categoriesData.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      setCategories(categoriesData);
      
      // Si no hay categorías, crear las predeterminadas
      if (categoriesData.length === 0) {
        await createDefaultCategories();
      }
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  };

  // Crear categorías predeterminadas
  const createDefaultCategories = async () => {
    const defaultCategories = [
      // Categorías de gastos
      { name: 'Comida', icon: 'fast-food', color: '#FF6B6B', type: 'expense' },
      { name: 'Transporte', icon: 'car', color: '#4ECDC4', type: 'expense' },
      { name: 'Salud', icon: 'medkit', color: '#95E1D3', type: 'expense' },
      { name: 'Entretenimiento', icon: 'game-controller', color: '#F38181', type: 'expense' },
      { name: 'Servicios', icon: 'home', color: '#AA96DA', type: 'expense' },
      { name: 'Educación', icon: 'school', color: '#FCBAD3', type: 'expense' },
      { name: 'Compras', icon: 'cart', color: '#FFFFD2', type: 'expense' },
      { name: 'Otros Gastos', icon: 'ellipsis-horizontal', color: '#A8D8EA', type: 'expense' },
      
      // Categorías de ingresos
      { name: 'Salario', icon: 'wallet', color: '#48E778', type: 'income' },
      { name: 'Bonos', icon: 'gift', color: '#FFA726', type: 'income' },
      { name: 'Inversiones', icon: 'trending-up', color: '#26C6DA', type: 'income' },
      { name: 'Otros Ingresos', icon: 'cash', color: '#66BB6A', type: 'income' },
    ];

    try {
      for (const category of defaultCategories) {
        await addDoc(collection(db, 'categories'), category);
      }
      await loadCategories();
    } catch (error) {
      console.error('Error creando categorías predeterminadas:', error);
    }
  };

  // Agregar transacción
  const addTransaction = async (transaction) => {
    try {
      const docRef = await addDoc(collection(db, 'transactions'), {
        ...transaction,
        createdAt: new Date()
      });
      
      await loadTransactions();
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error agregando transacción:', error);
      return { success: false, error };
    }
  };

  // Eliminar transacción
  const deleteTransaction = async (id) => {
    try {
      await deleteDoc(doc(db, 'transactions', id));
      await loadTransactions();
      return { success: true };
    } catch (error) {
      console.error('Error eliminando transacción:', error);
      return { success: false, error };
    }
  };

  // Actualizar transacción
  const updateTransaction = async (id, data) => {
    try {
      const transactionRef = doc(db, 'transactions', id);
      await updateDoc(transactionRef, data);
      await loadTransactions();
      return { success: true };
    } catch (error) {
      console.error('Error actualizando transacción:', error);
      return { success: false, error };
    }
  };

  // Agregar categoría
  const addCategory = async (category) => {
    try {
      await addDoc(collection(db, 'categories'), category);
      await loadCategories();
      return { success: true };
    } catch (error) {
      console.error('Error agregando categoría:', error);
      return { success: false, error };
    }
  };

  // Calcular totales
  const getTotals = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    
    const balance = income - expenses;
    
    return { income, expenses, balance };
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    loadTransactions();
    loadCategories();
  }, []);

  const value = {
    transactions,
    categories,
    loading,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    addCategory,
    loadTransactions,
    loadCategories,
    getTotals
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};

export default TransactionContext;
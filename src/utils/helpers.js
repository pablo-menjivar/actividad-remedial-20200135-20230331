// Funciones helper para la aplicación

/**
 * Formatea un número como moneda
 * @param {number} amount - Monto a formatear
 * @returns {string} - Monto formateado con $ y dos decimales
 */
export const formatCurrency = (amount) => {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return '$0.00';
  }
  return `$${parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;
};

/**
 * Formatea una fecha a un formato legible
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} - Fecha formateada (DD/MM/YYYY)
 */
export const formatDate = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();
  
  return `${day}/${month}/${year}`;
};

/**
 * Formatea una fecha a formato corto (DD MMM)
 * @param {string|Date} date - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatDateShort = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  
  const day = dateObj.getDate();
  const month = months[dateObj.getMonth()];
  
  return `${day} ${month}`;
};

/**
 * Obtiene el mes actual en formato texto
 * @returns {string} - Mes actual
 */
export const getCurrentMonth = () => {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  return months[new Date().getMonth()];
};

/**
 * Convierte una fecha a formato ISO (YYYY-MM-DD)
 * @param {Date} date - Fecha a convertir
 * @returns {string} - Fecha en formato ISO
 */
export const dateToISO = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toISOString().split('T')[0];
};

/**
 * Calcula el balance (ingresos - gastos)
 * @param {number} income - Total de ingresos
 * @param {number} expenses - Total de gastos
 * @returns {number} - Balance
 */
export const calculateBalance = (income, expenses) => {
  return income - expenses;
};

/**
 * Agrupa transacciones por categoría
 * @param {Array} transactions - Array de transacciones
 * @returns {Object} - Objeto con categorías y sus totales
 */
export const groupByCategory = (transactions) => {
  return transactions.reduce((acc, transaction) => {
    const category = transaction.category;
    if (!acc[category]) {
      acc[category] = {
        total: 0,
        count: 0,
        type: transaction.type
      };
    }
    acc[category].total += transaction.amount;
    acc[category].count += 1;
    return acc;
  }, {});
};

/**
 * Filtra transacciones por tipo
 * @param {Array} transactions - Array de transacciones
 * @param {string} type - 'income' o 'expense'
 * @returns {Array} - Transacciones filtradas
 */
export const filterByType = (transactions, type) => {
  return transactions.filter(t => t.type === type);
};

/**
 * Ordena transacciones por fecha (más recientes primero)
 * @param {Array} transactions - Array de transacciones
 * @returns {Array} - Transacciones ordenadas
 */
export const sortByDate = (transactions) => {
  return transactions.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB - dateA;
  });
};
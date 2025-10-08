import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { TransactionProvider } from './src/context/TransactionContext';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/utils/colors';

export default function App() {
  return (
    <TransactionProvider>
      <NavigationContainer>
        <StatusBar 
          barStyle="dark-content" 
          backgroundColor={COLORS.primary}
        />
        <AppNavigator />
      </NavigationContainer>
    </TransactionProvider>
  );
}
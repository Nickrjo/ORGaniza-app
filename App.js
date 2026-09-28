import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// para navegação
import { NavigationContainer } from '@react-navigation/native';
//import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

//Criando os navegadores
const Stack = createNativeStackNavigator(); //para paginas
//const Tab = createBottomTabNavigator(); //para a FUTURA barra inferior

import LoginScreen from './src/telas/LoginScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <NavigationContainer>
        <Stack.Navigator>

          {/*registra as telas na nossa 'pilha'*/}
          <Stack.Screen name='Login' component={LoginScreen} />

        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

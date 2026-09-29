import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// para navegação
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/telas/LoginScreen';
import GerenciaUsuarioScreen from './src/telas/GerenciaUsuarioScreen';
import CriacaoUsuarioScreen from './src/telas/CriacaoUsuarioScreen';


//Criando o navegador
const Stack = createNativeStackNavigator(); //para paginas


export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <NavigationContainer>
        <Stack.Navigator>

          {/*registra as telas na nossa 'pilha'*/}
          <Stack.Screen name='Login' component={LoginScreen} />
          <Stack.Screen name='Gerencia de Usuarios' component={GerenciaUsuarioScreen} />
          <Stack.Screen name='Criacao de Usuario' component={CriacaoUsuarioScreen} />

        </Stack.Navigator>
      </NavigationContainer>

    </SafeAreaProvider>
  );
}

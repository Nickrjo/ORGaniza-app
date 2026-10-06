import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// para navegação
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import LoginScreen from './src/telas/LoginScreen';
import GerenciaUsuarioScreen from './src/telas/GerenciaUsuarioScreen';
import CriacaoUsuarioScreen from './src/telas/CriacaoUsuarioScreen';
import DetalhesUsuarioScreen from './src/telas/DetalhesUsuarioScreen';


//Criando os navegadores
const Stack = createNativeStackNavigator(); //para paginas


export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <NavigationContainer>
        <Stack.Navigator>

          {/*registra as telas na nossa 'pilha'*/}
          <Stack.Screen name='Login' component={LoginScreen}
            options={{
              animation: "slide_from_right", animationDuration: 6000, headerShown: false
            }} />

          <Stack.Screen name='Gerencia de Usuarios' component={GerenciaUsuarioScreen}
            options={{
              animation: "slide_from_right", animationDuration: 6000, headerShown: false
            }} />

          <Stack.Screen name='Criacao de Usuario' component={CriacaoUsuarioScreen}
            options={{
              animation: "slide_from_bottom", animationDuration: 4000, headerShown: false
            }} />

          <Stack.Screen name='Detalhes de Usuario' component={DetalhesUsuarioScreen}
            options={{
              animation: "slide_from_right", animationDuration: 6000, headerShown: false
            }} />

        </Stack.Navigator>
      </NavigationContainer>

    </SafeAreaProvider>
  );
}

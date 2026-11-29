import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from './src/telas/LoginScreen';
import GerenciaUsuarioScreen from './src/telas/GerenciaUsuarioScreen';
import CriacaoUsuarioScreen from './src/telas/CriacaoUsuarioScreen';
import DetalhesUsuarioScreen from './src/telas/DetalhesUsuarioScreen';
import InicioFuncionarioScreen from './src/telas/InicioFuncionarioScreen';
import InicioGerenteScreen from './src/telas/InicioGerenteScreen';
import CriacaoServicoScreen from './src/telas/CriacaoServicoScreen';
import DetalhesServicoScreen from './src/telas/DetalhesServicoScreen';
import PerfilScreen from './src/telas/PerfilScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabGerente({ route }) {
  const usuarioLogado = route.params?.usuario;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#002257',
        tabBarInactiveTintColor: '#64748B',
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let nomeIcone = 'home';
          if (route.name === 'Inicio do Gerente') nomeIcone = 'home';
          else if (route.name === 'Gerencia de Usuarios') nomeIcone = 'people';
          return <Ionicons name={nomeIcone} color={color} size={size} />;
        }
      })}
    >
      <Tab.Screen
        name="Inicio do Gerente"
        component={InicioGerenteScreen}
        initialParams={{ usuario: usuarioLogado }}
        options={{ title: 'Início' }}
      />
      <Tab.Screen
        name="Gerencia de Usuarios"
        component={GerenciaUsuarioScreen}
        initialParams={{ usuario: usuarioLogado }}
        options={{ title: 'Equipe' }}
      />
    </Tab.Navigator>
  );
}

function TabFuncionario({ route }) {
  const usuarioLogado = route.params?.usuario;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#002257',
        tabBarInactiveTintColor: '#64748B',
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let nomeIcone = 'briefcase';
          if (route.name === 'Inicio do Funcionario') nomeIcone = 'briefcase';
          return <Ionicons name={nomeIcone} color={color} size={size} />;
        }
      })}
    >
      <Tab.Screen
        name="Inicio do Funcionario"
        component={InicioFuncionarioScreen}
        initialParams={{ usuario: usuarioLogado }}
        options={{ title: 'Meus Serviços' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ animation: 'slide_from_right', headerShown: false }}
          />

          <Stack.Screen
            name="AreaGerente"
            component={TabGerente}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="AreaFuncionario"
            component={TabFuncionario}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Perfil"
            component={PerfilScreen}
            options={{ title: 'Meu Perfil', headerTintColor: '#002257' }}
          />

          <Stack.Screen
            name="Criacao de Usuario"
            component={CriacaoUsuarioScreen}
            options={{ title: 'Cadastrar Usuário', headerTintColor: '#002257' }}
          />
          <Stack.Screen
            name="Detalhes de Usuario"
            component={DetalhesUsuarioScreen}
            options={{ title: 'Detalhes do Usuário', headerTintColor: '#002257' }}
          />
          <Stack.Screen
            name="Criacao de Servico"
            component={CriacaoServicoScreen}
            options={{ title: 'Agendar Serviço', headerTintColor: '#002257' }}
          />
          <Stack.Screen
            name="Detalhes de Servico"
            component={DetalhesServicoScreen}
            options={{ title: 'Detalhes do Serviço', headerTintColor: '#002257' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// para navegação
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons} from '@expo/vector-icons';

import LoginScreen from './src/telas/LoginScreen';
import GerenciaUsuarioScreen from './src/telas/GerenciaUsuarioScreen';
import CriacaoUsuarioScreen from './src/telas/CriacaoUsuarioScreen';
import DetalhesUsuarioScreen from './src/telas/DetalhesUsuarioScreen';
import InicioFuncionarioScreen from './src/telas/InicioFuncionarioScreen';
import InicioGerenteScreen from './src/telas/InicioGerenteScreen';


//Criando os navegadores
const Stack = createNativeStackNavigator(); //para paginas
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return(
    <Tab.Navigator screenOptions={({route}) => ({
      tabBarActiveTintColor : '#27ae5b', //Cor da aba selecionada
      tabBarInactiveTintColor: '#555', //Cor da aba inativa
      headerShown: true, //Esconde o cabeçalho
      tabBarIcon : ({color, size}) => { //Colocando os icones das abas
        let nomeIcone;

        if(route.name === 'Inicio do Funcionario'){
          nomeIcone = 'home';
        }else if(route.name === 'Inicio do Gerente'){
          nomeIcone = 'home';
        }else if(route.name === 'Gerencia de Usuarios'){
          nomeIcone = 'person';
        }else if(route.name === 'Detalhes de Usuario'){
          nomeIcone = 'albums-outline';
        }else if (route.name === 'Criacao de Usuario'){
          nomeIcone = 'add-circle-outline';
        }

        return <Ionicons name={nomeIcone} color={color} size={size} />
      }
    })}>
      
      <Tab.Screen name='Gerencia de Usuarios' component={GerenciaUsuarioScreen}/>
      <Tab.Screen name='Criacao de Usuario' component={CriacaoUsuarioScreen}/>
      <Tab.Screen name='Detalhes de Usuario' component={DetalhesUsuarioScreen}/>
      <Tab.Screen name='Inicio do Funcionario' component={InicioFuncionarioScreen}/>
      <Tab.Screen name='Inicio do Gerente' component={InicioGerenteScreen}/>
    </Tab.Navigator>
  );
}
//por motivos de debug, só uma areaLogada foi criada com ambas as telas de inicio de Funcionario e de Gerente, quando validação de usuario estiver concluida, crie uma segunda area logada para separa-las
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

          
          <Stack.Screen name='AreaLogada' component={TabNavigator}
                        options={{headerShown: false}}/>

        </Stack.Navigator>
      </NavigationContainer>

    </SafeAreaProvider>
  );
}


import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function validarLogin() {
    //ir no banco p/ ver se tá cadastrado
  }
  return (

    <View style={styles.container}>

      <View style={styles.containerConteudo}>


        <View style={styles.containerApresentacao}>
          <Image source={require('../../assets/logo-img.png')} style={styles.logoImg} />
          <Text style={styles.titulo}>App ORGaniza</Text>
        </View>


        <View style={styles.containerTextField}>
          <TextInput
            style={styles.textfield}
            placeholder='E-mail' value={email}
            onChangeText={setEmail}
            keyboardType='email-address'
            autoCapitalize='none'
          />
          <TextInput
            style={styles.textfield}
            placeholder='Senha'
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />
        </View>

        <View style={styles.containerBotao}>

          <TouchableOpacity style={styles.botao} title='Entrar' onPress={validarLogin}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botao} title='Gerencia de Usuarios' onPress={() => navigation.navigate('Gerencia de Usuarios')}>
            <Text style={styles.textoBotao}>CRUD Usuarios</Text>
          </TouchableOpacity>
        </View>


      </View>

      <StatusBar style='auto' />

    </View>

  )
}

//para debugar substitua "onPress={validarLogin}" por "onPress={() => navigation.navigate('AreaLogada')}"

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  titulo: {
    color: '#000',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'serif',
  },
  botao: {
    backgroundColor: '#000',
    borderRadius: 8,
    padding: 10,
    alignSelf: 'center',
    width: '70%',
    margin: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  containerConteudo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    textAlign: 'center',
  },
  /*card: {
    backgroundColor: '#fff',
    width: '70%',
    padding: 20,
    margin: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5, // Sombra para Android
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },*/
  containerBotao: {
    marginVertical: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: '70%',
  },
  textfield: {
    borderBottomWidth: 2,
    borderBottomColor: '#2a8aff',
    padding: 8,
    marginVertical: 5,
    minWidth: '80%',

  },
  texto: {
    color: '#000',
    fontSize: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  containerTextField: {
    marginBottom: 20,
    width: '80%',
    alignSelf: 'center',
  },
  logoImg: {
    width: 300,
    height: 210,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  containerApresentacao: {
    alignItems: 'center',
    padding: 15,
    margin: 10,
  }
});

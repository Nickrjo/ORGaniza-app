import { Text, View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";


export default function CriacaoUsuarioScreen({ navigation }) {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cargo, setCargo] = useState('');
  //o isAtivo fica por padros = true

  return (
    <View style={styles.container}>

      <View style={styles.textoContainer}>
        <Text style={styles.texto}>Preencha os campos a seguir com os dados do novo usuario:</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.inputTexto}
          placeholder="nome"
          value={nome}
          onChangeText={setNome}>
        </TextInput>

        <TextInput
          style={styles.inputTexto}
          placeholder="cargo"
          value={cargo}
          onChangeText={setCargo}>

        </TextInput>
        <TextInput
          style={styles.inputTexto}
          placeholder="email"
          value={email}
          onChangeText={setEmail}>
        </TextInput>

      </View>


      <TouchableOpacity style={styles.botaoContainer} onPress={() => navigation.canGoBack()}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>



    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#fff', height: '100%', width: '100%', alignContent: 'center', justifyContent: 'center'
  },
  botaoContainer: {
    backgroundColor: '#000',
    alignContent: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 30,
    margin: '15%',
  },
  botaoTexto: {
    alignSelf: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  inputContainer: {
    alignContent: 'center',
    margin: 10,
    minWidth: '85%',
    alignSelf: 'center',

  },
  inputTexto: {
    fontSize: 16,
    margin: 6,
    padding: 10,
    fontStyle: 'italic',
    color: '#606060',

    borderRadius: 5,
    borderColor: '#2a8aff',
    borderBottomWidth: 2,
    /*shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,*/

  },
  texto: {
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    fontWeight: 'bold',
    fontFamily: 'serif',

  },
  textoContainer: {
    padding: '5%',
    margin: '5%',

  }
})
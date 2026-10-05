import { Text, View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { Picker } from '@react-native-picker/picker';
import { useRoute } from "@react-navigation/native";

import { usuarioService } from "../services/UsuarioService";

export default function CriacaoUsuarioScreen({ navigation }) {

  //carregar info do usuario em questão e botar nos text inputs
  //achar um jeito de dar toggle em poder editar os text inputs
  //chamar o usuarioService p/ salvar alteracoes

  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [cargo, setCargo] = useState('');
  const [isAtivo, setIsAtivo] = useState('');
  const [isEditavel, setIsEditavel] = useState(false);

  //acessando os parametros passados do usuario
  const route = useRoute();
  const {idUsuario} = route.params || {}; //recebe os parametros com tratamento de exceção (vazio)
  const {estado} = route.params || {};

  

 

  function salvarAlteracoes() {

  }


  return (
    <View style={styles.container}>

      <View style={styles.headerContainer}>
        <Text style={styles.titulo}>Detalhes do usuario</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.inputTexto}
          placeholder="nome"
          value={nome}
          onChangeText={setNome}
          editable={isEditavel}>
        </TextInput>

        <TextInput
          style={styles.inputTexto}
          placeholder="CPF"
          value={cpf}
          onChangeText={setCpf}
          editable={isEditavel}>

        </TextInput>
        <TextInput
          style={styles.inputTexto}
          placeholder="cargo"
          value={cargo}
          onChangeText={setCargo}
          editable={isEditavel}>

        </TextInput>
        <TextInput
          style={styles.inputTexto}
          placeholder="email"
          value={email}
          onChangeText={setEmail}
          editable={isEditavel}>
        </TextInput>

        <Picker style={styles.selectContainer} selectedValue={cargo} onValueChange={(itemValue) => setCargo(itemValue)} enabled={isEditavel}>
          <Picker.Item style={styles.select} label="Selecione um cargo" value='' />
          <Picker.Item style={styles.select} label="Gerente" value='GERENTE' />
          <Picker.Item style={styles.select} label="Funcionario" value='FUNCIONARIO' />
        </Picker>

        <Picker style={styles.selectContainer} selectedValue={isAtivo} onValueChange={(itemValue) => setIsAtivo(itemValue)} enabled={isEditavel}>
          <Picker.Item style={styles.select} label="Selecione um status" value='' />
          <Picker.Item style={styles.select} label="Ativo" value='true' />
          <Picker.Item style={styles.select} label="Desativado" value='false' />
        </Picker>

      </View>


      <TouchableOpacity style={styles.botaoContainer} onPress={() => setIsEditavel(!isEditavel)}>
        <Text style={styles.botaoTexto}>Editar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoContainer} onPress={() => salvarAlteracoes}>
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
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#002257',
    letterSpacing: -0.5,
  },
  headerContainer: {
    padding: '5%',
    margin: '5%',
  },
  selectContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15,
  },

  select: {
    height: 50,
  },
})
import { Text, View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useCallback, useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect, useRoute } from '@react-navigation/native';

import { usuarioService } from '../services/UsuarioService';
import { limparCpf } from '../componentes/OperacoesCPF';

export default function CriacaoUsuarioScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [cargo, setCargo] = useState('');
  const [isAtivo, setIsAtivo] = useState('');
  const [isEditavel, setIsEditavel] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [usuarioAtual, setUsuarioAtual] = useState([]);

  //acessando os parametros passados do usuario
  const route = useRoute();
  const { cpfUsuario } = route.params || {}; //recebe os parametros com tratamento de exceção (vazio)
  const { estado } = route.params || {};

  useFocusEffect(
    useCallback(() => {
      if (cpfUsuario) {
        carregarUsuario();
      }

      if (estado === 'editar') setIsEditavel(true);
      
      else if (estado === 'excluir') {
        setIsEditavel(false);

        //chama janelinha de confirmação de exclusao
        //se sim -> deletarUsuario()
        //se n -> siar janelinha ainda sem poder editar, estado vira 'ler'
      }
      else if (estado === 'ler') {
        setIsEditavel(false);
      }
      
    }, [cpfUsuario])
  );

  async function carregarUsuario(){

    const resultado = await usuarioService.buscarUsuarioPorCpf(cpfUsuario); ///retorna Array

    // pega o primeiro item(obj) do array
    const usuario = (Array.isArray(resultado) ? resultado[0] : resultado);
    

    if (usuario) {
      setUsuarioAtual(usuario);
      setNome(usuario.nome);
      setEmail(usuario.email);
      setCpf(usuario.cpf);
      setIsAtivo(usuario.isAtivo);
      setCargo(usuario.cargo);
    }
  }
  async function salvarAlteracoes() {
    
    try {
      const alteracoes = {
      nome: nome,
      cpf: cpf,
      email: email,
      cargo: cargo,
      isAtivo: isAtivo,
      };

      if (cpf === usuarioAtual.cpf && nome === usuarioAtual.nome && email === usuarioAtual.email && isAtivo === usuarioAtual.isAtivo && cargo === usuarioAtual.cargo) {
        setFeedback('Nenhum dado alterado. Tente novamente');
        return;
      }
      
      const usuarioId = limparCpf(usuarioAtual.cpf);

      await usuarioService.editarUsuario(usuarioId, alteracoes);
      setFeedback('Mudancas salvas com sucesso');
      setIsEditavel(false);
    
    } catch (error) {
      console.error('Erro ao editar usuário')
      throw;
    }
    
  }
  function deletarUsuario(){}



  return (
    <View style={styles.container}>

      <View style={styles.headerContainer}>
        <Text style={styles.titulo}>Detalhes do usuario</Text>
        <Text style={styles.subtitulo}>Edite, verfique ou exclua dados do Usuário</Text>
      </View>

      <View style={styles.formContainer}>

        <View style={styles.inputContainer}>
          <Text style={styles.tituloInput}>Nome</Text>
          <TextInput
            style={styles.input}
            value={nome}
            placeholderTextColor='#A0AEC0'
            onChangeText={(texto) => setNome(texto)}
            editable={isEditavel}>
          </TextInput>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.tituloInput}>CPF</Text>
          <TextInput
            style={styles.input}
            value={cpf}
            placeholderTextColor='#A0AEC0'
            maxLength={14}
            keyboardType='numeric'
            autoCapitalize='none'
            onChangeText={(texto) => setCpf(texto)}
            editable={isEditavel}>
          </TextInput>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.tituloInput}>E-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            placeholderTextColor='#A0AEC0'
            keyboardType='email-address'
            autoCapitalize='none'
            onChangeText={(texto) => setEmail(texto)}
            editable={isEditavel}>
          </TextInput>
        </View>

        
        <View style={styles.inputContainer}>
          <Text style={styles.tituloInput}>Cargo</Text>
          <View style={styles.pickerContainer}>
            <Picker 
            style={styles.picker} 
            selectedValue={cargo} 
            onValueChange={(itemValue) => setCargo(itemValue)} 
            enabled={isEditavel}>
              <Picker.Item label='Selecione um cargo' value='' style={styles.pickerItem}/> {/*maioria dos styles n funciona no .item*/}
              <Picker.Item label='Gerente' value='GERENTE' style={styles.pickerItem}/>
              <Picker.Item label='Funcionario' value='FUNCIONARIO' style={styles.pickerItem}/>
            </Picker>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.tituloInput}>Status</Text>
          <View style={styles.pickerContainer}>
            <Picker 
            style={styles.picker} 
            selectedValue={isAtivo} 
            dropdownIconColor='#4A5568'
            onValueChange={(itemValue) => setIsAtivo(itemValue)} 
            enabled={isEditavel}>
              <Picker.Item label='Selecione um Status' value='' style={styles.pickerItem}/>
              <Picker.Item label='Ativo' value='true' style={styles.pickerItem}/>
              <Picker.Item label='Inativo' value='false' style={styles.pickerItem}/>
            </Picker>
          </View>
        </View>

      </View>
      
      <Text style={styles.tituloInput}>{feedback}</Text>

      {/*BOTOES*/}
      <View style={styles.botaoWrapper}>
      <TouchableOpacity style={styles.botao} onPress={() => setIsEditavel(!isEditavel)}>
        <Text style={styles.botaoTexto}>Editar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={salvarAlteracoes}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={deletarUsuario}>
        <Text style={styles.botaoTexto}>Excluir</Text>
      </TouchableOpacity>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#F7FAFC',
  },
  botaoWrapper:{
    width: '100%',

    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center'
  },
  botao: {
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    height: 50,
    width: 110,
    padding: 10,
    borderRadius: 20,
    margin: '2%',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  botaoTexto: {
    alignSelf: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  formContainer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    marginBottom: 8,
  },
  inputContainer: {
    marginBottom: 15,
  },
  input: {
    fontSize: 14,
    margin: 6,
    padding: 4,
    backgroundColor: '#fff', //sem isso o elevation bugga
    height: 45,
    paddingHorizontal: 16,
    color: '#2D3748',
    borderRadius: 12,
    borderColor: '#E2E8F0',
    borderWidth: 1,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,

  },
  tituloInput:{
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 3,
    marginLeft: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#002257',
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: 15,
    color: '#718096',
    lineHeight: 22,
    marginTop: 8,
    marginLeft: 2,
  },
  headerContainer: {
    marginHorizontal: 24,
    marginTop: '20%',
    marginBottom: '2%',
  },
  picker: {
    height: 47,
    width: '100%',
  },
  pickerContainer: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    height: 50,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 4,
    justifyContent: 'center', //vertical
    

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  pickerItem: {
    fontSize: 14,
  }
})
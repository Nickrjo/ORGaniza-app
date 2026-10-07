import { Text, View, TextInput, StyleSheet, TouchableOpacity, Modal } from 'react-native';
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
  const [modalVisivel, setModalVisivel] = useState(false);


  //acessando os parametros passados do usuario
  const route = useRoute();
  const { estado, cpfUsuario } = route.params || {}; //recebe os parametros com tratamento de exceção (vazio)
  console.log("PARAMS RECEBIDOS:", route.params);


  useFocusEffect(
    useCallback(() => {
      if (cpfUsuario) {
        carregarUsuario();
      }

      if (estado === 'editar') {
        setIsEditavel(true);
      }
      else if (estado === 'excluir') {
        mostrarPopup();
      }
      else if (estado === 'ler') {
        setIsEditavel(false);
      }

    }, [cpfUsuario, estado])
  );

  async function carregarUsuario() {

    const resultado = await usuarioService.buscarUsuarioPorCpf(cpfUsuario); ///retorna Array

    // pega o primeiro item(obj) do array
    const usuario = (Array.isArray(resultado) ? resultado[0] : resultado);


    if (usuario) {
      setUsuarioAtual(usuario);
      setNome(usuario.nome);
      setEmail(usuario.email);
      setCpf(usuario.cpf);
      setIsAtivo(String(usuario.isAtivo));
      setCargo(usuario.cargo);
    }
  }
  async function salvarAlteracoes() {

    try {
      const alteracoes = {
        nome: nome,
        email: email,
        cargo: cargo,
        isAtivo: isAtivo,
      };

      if (nome === usuarioAtual.nome && email === usuarioAtual.email && isAtivo === usuarioAtual.isAtivo && cargo === usuarioAtual.cargo) {
        setFeedback('Nenhum dado alterado. Tente novamente');
        return;
      }

      const idUsuario = limparCpf(cpfUsuario);

      await usuarioService.editarUsuario(idUsuario, alteracoes);
      carregarUsuario();
      setFeedback('Mudancas salvas com sucesso');
      setIsEditavel(false);

    } catch (error) {
      console.error('Erro ao editar usuário: ', error)
      throw error;
    }

  }

  function mostrarPopup() {
    setIsEditavel(false);
    setModalVisivel(true);
  }
  async function deletarUsuario() {
    try {
      await usuarioService.excluirUsuario(usuarioAtual.id);
      console.log('Usuario deletado com sucesso!');
      setModalVisivel(false);
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao excluir usuário: ', error);
      setFeedback('Erro ao excluir usuário.');
    }
  }



  return (
    <View style={styles.container}>

      <View style={styles.headerContainer}>
        <Text style={styles.titulo}>Detalhes do usuario</Text>
        <Text style={styles.subtitulo}>Edite, verfique ou exclua dados do Usuário</Text>
      </View>

      {/*JABELHINHA POPUP -> MODAL*/}
      <Modal
        animationType='fade'
        transparent={true}
        visible={modalVisivel}
        onRequestClose={() => setModalVisivel(false)} //caso usuario aperte no botao de voltar do cel, n fecha o app todo
      >
        <View style={styles.fundoModal}>
          <View style={styles.caixaModal}>

            <Text style={styles.tituloModal}>Confirmação de exlcusão</Text>
            <Text style={styles.corpoModal}>Realmente deseja excluir Usuário?</Text>

            <View style={styles.botaoModalContainer}>
              <TouchableOpacity style={styles.botaoModal} onPress={deletarUsuario}>
                <Text style={styles.botaoModalTexto}>Sim</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.botaoModal} onPress={() => { setModalVisivel(false); setIsEditavel(false); }}>
                <Text style={styles.botaoModalTexto}>Não</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

      </Modal>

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

        {/*REGRA DE NEGOCIO: N PODE EDITAR O CPF */}
        <View style={styles.inputContainer}>
          <Text style={styles.tituloInput}>CPF</Text>
          <TextInput
            style={styles.input}
            value={cpf}
            placeholderTextColor='#A0AEC0'
            maxLength={14}
            keyboardType='numeric'
            autoCapitalize='none'
            editable={false}
            onChangeText={(texto) => setCpf(texto)}>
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
              <Picker.Item label='Selecione um cargo' value='' style={styles.pickerItem} /> {/*maioria dos styles n funciona no .item*/}
              <Picker.Item label='Gerente' value='GERENTE' style={styles.pickerItem} />
              <Picker.Item label='Funcionario' value='FUNCIONARIO' style={styles.pickerItem} />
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
              <Picker.Item label='Selecione um Status' value='' style={styles.pickerItem} />
              <Picker.Item label='Ativo' value='true' style={styles.pickerItem} />
              <Picker.Item label='Inativo' value='false' style={styles.pickerItem} />
            </Picker>
          </View>
        </View>

      </View>

      <Text style={styles.feedback}>{feedback}</Text>

      {/*BOTOES*/}
      <View style={styles.botaoWrapper}>
        <TouchableOpacity style={styles.botao} onPress={() => setIsEditavel(!isEditavel)}>
          <Text style={styles.botaoTexto}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={salvarAlteracoes}>
          <Text style={styles.botaoTexto}>Salvar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={mostrarPopup}>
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
  botaoWrapper: {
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
    padding: 5,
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
    paddingTop: 32,
    paddingBottom: 10,
    marginBottom: 10,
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
  tituloInput: {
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
  },
  fundoModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  caixaModal: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5, // Sombra para Android
  },
  tituloModal: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  corpoModal: {
    textAlign: 'center',
    padding: 8,
    marginBottom: 20,
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 20
  },
  botaoModal: {
    justifyContent: 'center',
    backgroundColor: '#000',
    height: 45,
    width: 80,
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 15,
    marginVertical: 8,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  botaoModalContainer: {
    flexDirection: 'row',
  },
  botaoModalTexto: {
    alignSelf: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  feedback: {
    fontSize: 15,
    color: '#fe1f1f',
    fontWeight: 'bold',
    paddingHorizontal: 25,
    marginBottom: 20,
  },

})
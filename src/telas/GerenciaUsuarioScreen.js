//só Gerentes acessam

import { Text, TextInput, StyleSheet, TouchableOpacity, Image, View, } from "react-native";
import { useState, useEffect } from "react";
import { Picker } from '@react-native-picker/picker'

import { usuarioService } from "../services/UsuarioService";
import CardUsuario from "../componentes/CardUsuario";
import { ScrollView } from "react-native";
import { mascaraCPF } from "../componentes/OperacoesCPF";

export default function GerenciaUsuarioScreen({ navigation }) {
  const [pesquisa, setPesquisa] = useState('');
  const [filtro, setFiltro] = useState('');
  const [resultadoBusca, setResultadoBusca] = useState([]); //inicia como array vazio
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState('');

  // carregar Usuarios assim que a página carrega
  useEffect(() => {
    carregarTodosUsuarios();
  }, []);

  async function carregarTodosUsuarios() {
    setCarregando(true);
    try {
      const todosUsuarios = await usuarioService.listarUsuarios();

      //p/ sempre receber array em vez de null
      setResultadoBusca(todosUsuarios || []);
    } catch (error) {
      console.error("Erro ao carregar usuários iniciais:", error);
      setResultadoBusca([]);
    } finally {
      setCarregando(false);
    }
  }


  async function pesquisaUsuario(texto, tipoFiltro = filtro) {

    if (!texto.trim()) {
      carregarTodosUsuarios();
      return;
    }

    let resultados = [];
    try {
      if (filtro === 'nome') {
        resultados = await usuarioService.buscarUsuarioNome(texto);
      }
      else if (filtro === 'cpf') { 
        resultados = await usuarioService.buscarUsuarioPorCpf(texto);
      }
      else if (filtro === 'cargo') { 
        resultados = await usuarioService.buscarUsuarioCargo(texto);
      }
      else if (filtro === 'email') {
        resultados = await usuarioService.buscarUsuarioEmail(texto);
      }
      else if (filtro === 'status') {

        resultados = await usuarioService.buscarUsuarioStatus(texto);
      }

      //pra garantir q o estado sempre recebe um array
      setResultadoBusca(resultados || []);

    } catch (error) {
      console.error("Erro na busca:", error);
      setResultadoBusca([]);
    }

  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.titulo}>Gerenciamento de Usuários</Text>
        <Text style={styles.subtitulo}>Pesquise, filtre e gerencie</Text>
      </View>

      <View style={styles.containerInput}>
        <TextInput
          placeholder={`Buscar por ${filtro}`}
          placeholderTextColor='#8A92A6'
          value={pesquisa}
          onChangeText={(texto) => {
            
            let textoFormatado = texto;
            if (filtro === 'cpf'){
              textoFormatado = mascaraCPF(texto);
            }
            
            setPesquisa(textoFormatado);
            if (!texto.trim()) {
              carregarTodosUsuarios(); // Recarrega todos ao apagar a busca
            } else {
              pesquisaUsuario(textoFormatado); //pesquisa a medida q o usu digita
            }
          }}
          onSubmitEditing={() => pesquisaUsuario(pesquisa)}
          autoCapitalize="none"
          returnKeyType="search" //pra car a lupa no teclando
          maxLength={filtro === 'cpf' ? 14 : undefined} // se filtro for cpf, max de digitos 14, se n ilimitado
          keyboardType={filtro === 'cpf' ? 'numeric' : 'default' }
          style={styles.textoInput}>
        </TextInput>
      </View>

      <Text style={styles.mensagem}>{mensagem}</Text>

      {/*parte do filtrar e picker */}

      {/*o wrapper coloca o texto e a combobox uma do lado da outra*/}
      <View style={styles.filtroWrapper}>

        <Text style={styles.filtroLabel}> Filtrar por:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={filtro}
            onValueChange={(itemValue) => { setFiltro(itemValue); pesquisaUsuario(pesquisa, itemValue) }}
            dropdownIconColor='#002257'
            style={styles.picker}>

            <Picker.Item label='Escolha um filtro' value='' />
            <Picker.Item label='Nome' value='nome' />
            <Picker.Item label='CPF' value='cpf' />
            <Picker.Item label='Cargo' value='cargo' />
            <Picker.Item label='Email' value='email' />
            <Picker.Item label='Status' value='status' />

          </Picker>
        </View>

      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>

        {/*percorre a lista e preenche tudinho*/}
        {resultadoBusca.map((user) => (
          <CardUsuario
            key={user.id}
            nome={user.nome}
            cpf={user.cpf}
            cargo={user.cargo}
            email={user.email}
            isAtivo={user.isAtivo} />
        ))}


        {/*Se pesquisar e n achar*/}
        {resultadoBusca.length === 0 && pesquisa.length > 0 && (
          <Text style={styles.textoVazio}>Nenhum usuário encontrado.</Text>
        )}


      </ScrollView>


      <TouchableOpacity
        style={styles.containerBotaoFlutuante}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Criacao de Usuario')}>

        <Text style={styles.textoBotaoFlutuante}>+</Text>

      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9', // Fundo cinza bem claro e moderno
  },
  header: {
    marginTop: 50,
    marginHorizontal: 20,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#002257',
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: 13,
    color: '#6C757D',
    marginTop: 4,
  },
  containerInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 50,
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    // Sombra suave
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  textoInput: {
    fontSize: 15,
    color: '#1E293B',
  },
  filtroWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginVertical: 12,
  },
  filtroLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  pickerContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    height: 42,
    width: '55%',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 1,
  },
  picker: {
    color: '#002257',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  textoVazio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 15,
    fontWeight: '500',
  },
  containerBotaoFlutuante: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: '8%',
    bottom: '10%',
    backgroundColor: '#002257',
    borderRadius: 30,
    width: 60,
    height: 60,
    // Sombra destacada no botão (ios e android)
    shadowColor: '#002257',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  textoBotaoFlutuante: {
    fontSize: 28,
    fontWeight: '400',
    color: '#02EEFF',
    lineHeight: 32,
  },
  mensagem:{
    justifyContent: 'center',
    fontSize: 14,
    fontWeight: 500,
    padding: 7, 
    marginLeft: 21,
    marginTop: 6,
    color: '#c30000',
  },
});

// ========== Elementos da Tela ==============

//menu hamburguer(dir) p/ outras telas

//cores: '#02EEFF' '#002257'


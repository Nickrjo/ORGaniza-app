import { Text, TextInput, StyleSheet, TouchableOpacity, View, ScrollView, ActivityIndicator } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

import { usuarioService } from "../services/UsuarioService";
import CardUsuario from "../componentes/CardUsuario";
import { limparCpf } from "../componentes/OperacoesCPF";

export default function GerenciaUsuarioScreen({ navigation }) {
  const [pesquisa, setPesquisa] = useState('');
  const [todosUsuarios, setTodosUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      carregarTodosUsuarios();
    }, [])
  );

  async function carregarTodosUsuarios() {
    setCarregando(true);
    try {
      const lista = await usuarioService.listarUsuarios();
      setTodosUsuarios(lista || []);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setTodosUsuarios([]);
    } finally {
      setCarregando(false);
    }
  }

  const usuariosFiltrados = todosUsuarios.filter((user) => {
    const busca = pesquisa.toLowerCase().trim();
    if (!busca) return true;

    // Trata busca exata por status para "ativo" não dar match dentro de "inativo"
    if (busca === 'ativo' || busca === 'ativa') {
      return Boolean(user.isAtivo) === true;
    }
    if (busca === 'inativo' || busca === 'inativa') {
      return Boolean(user.isAtivo) === false;
    }

    const buscaNumerica = limparCpf(busca);
    const cpfUsuarioLimpo = limparCpf(user.cpf || '');

    return (
      (user.nome || '').toLowerCase().includes(busca) ||
      (user.email || '').toLowerCase().includes(busca) ||
      (user.cargo || '').toLowerCase().includes(busca) ||
      (user.cpf || '').toLowerCase().includes(busca) ||
      (buscaNumerica.length > 0 && cpfUsuarioLimpo.includes(buscaNumerica))
    );
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Gerenciamento de Usuários</Text>
        <Text style={styles.subtitulo}>Pesquise por nome, CPF, e-mail, cargo ou status</Text>
      </View>

      <View style={styles.containerPesquisaCriacao}>
        <View style={styles.containerInput}>
          <TextInput
            placeholder="Buscar usuário..."
            placeholderTextColor="#8A92A6"
            value={pesquisa}
            onChangeText={setPesquisa}
            autoCapitalize="none"
            returnKeyType="search"
            style={styles.textoInput}
          />
        </View>

        <TouchableOpacity
          style={styles.containerBotaoCriarUsuario}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Criacao de Usuario')}
        >
          <Text style={styles.textoBotaoCriarUsuario}>+</Text>
        </TouchableOpacity>
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color="#002257" style={styles.carregamento} />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {usuariosFiltrados.map((user) => (
            <CardUsuario
              key={user.id}
              nome={user.nome}
              cpf={user.cpf}
              cargo={user.cargo}
              email={user.email}
              isAtivo={user.isAtivo}
            />
          ))}

          {usuariosFiltrados.length === 0 && (
            <Text style={styles.textoVazio}>Nenhum usuário encontrado.</Text>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  header: {
    marginTop: 100,
    marginHorizontal: 20,
    marginBottom: 40,
    alignItems: 'center'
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
  containerPesquisaCriacao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 14,
  },
  containerInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 46,
    flex: 1,
    marginRight: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    elevation: 2,
  },
  textoInput: {
    fontSize: 15,
    color: '#1E293B',
  },
  containerBotaoCriarUsuario: {
    height: 46,
    width: 46,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#002257',
    borderRadius: 12,
    elevation: 3,
  },
  textoBotaoCriarUsuario: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: -2,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  textoVazio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#94A3B8',
    fontSize: 15,
    fontWeight: '500',
  },
  carregamento: {
    margin: 40,
  },
});
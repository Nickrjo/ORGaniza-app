import { View, Text, TextInput, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import CardServiços from "../componentes/CardServiços";
import { servicoService } from "../services/ServicoService";
import { styles, converterParaTimestamp, obterPrimeiroNome } from "./InicioGerenteScreen";

export default function InicioFuncionarioScreen({ navigation }) {
  const [servicos, setServicos] = useState([]);
  const [termoBusca, setTermoBusca] = useState('');
  const [carregando, setCarregando] = useState(true);

  const route = useRoute();
  const usuario = route.params?.usuario;

  useFocusEffect(
    useCallback(() => {
      carregarServicos();
    }, [usuario?.id])
  );

  async function carregarServicos() {
    setCarregando(true);
    try {
      const lista = usuario?.id
        ? await servicoService.buscarServicoPorUsuario(usuario.id)
        : await servicoService.listarServicos();

      const ordenados = (lista || []).sort(
        (a, b) => converterParaTimestamp(a.dataHora) - converterParaTimestamp(b.dataHora)
      );
      setServicos(ordenados);
    } catch (error) {
      console.error("Erro ao carregar serviços:", error);
      setServicos([]);
    } finally {
      setCarregando(false);
    }
  }

  const totalConcluidos = servicos.filter(
    s => (s.status || '').toLowerCase() === 'concluído' || (s.status || '').toLowerCase() === 'concluido'
  ).length;
  const totalAgendados = servicos.length - totalConcluidos;

  const servicosFiltrados = servicos.filter((servico) => {
    const busca = termoBusca.toLowerCase().trim();
    return (
      (servico.emailCliente || '').toLowerCase().includes(busca) ||
      (servico.endereco || '').toLowerCase().includes(busca) ||
      (servico.status || '').toLowerCase().includes(busca) ||
      (servico.dataHora || '').toString().toLowerCase().includes(busca)
    );
  });

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.barraTopo}>
          <TouchableOpacity
            style={styles.botaoPerfil}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Perfil', { usuario })}
          >
            <Ionicons name="person-circle-outline" size={28} color="#002257" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoSair} onPress={() => navigation.replace('Login')}>
            <Text style={styles.textoSair}>Sair</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.saudacaoBox}>
          <Text style={styles.titulo}>Olá, {obterPrimeiroNome(usuario?.nome, 'Funcionário')}</Text>
          <Text style={styles.subtitulo}>Serviços atribuídos a você.</Text>
        </View>
      </View>

      <View style={styles.caixaDados}>
        <View style={styles.dados}>
          <Text style={styles.labelDados}>Agendados</Text>
          <Text style={styles.textoDados}>{totalAgendados}</Text>
        </View>
        <View style={styles.divisor} />
        <View style={styles.dados}>
          <Text style={styles.labelDados}>Concluídos</Text>
          <Text style={[styles.textoDados, { color: '#16A34A' }]}>{totalConcluidos}</Text>
        </View>
      </View>

      <View style={[styles.buscaContainer, { flex: 0, marginRight: 0, marginBottom: 14 }]}>
        <TextInput
          style={styles.inputBusca}
          placeholder="Buscar por cliente, endereço, data ou status..."
          placeholderTextColor="#94A3B8"
          value={termoBusca}
          onChangeText={setTermoBusca}
        />
      </View>

      <View style={styles.listaContainer}>
        {carregando ? (
          <ActivityIndicator size="large" color="#002257" style={{ marginTop: 30 }} />
        ) : (
          <FlatList
            data={servicosFiltrados}
            keyExtractor={(item, index) => item.id?.toString() || `${item.emailCliente}-${index}`}
            renderItem={({ item }) => (
              <CardServiços
                servico={item}
                usuarioLogado={usuario}
                emailCliente={item.emailCliente}
                dataHora={item.dataHora}
                endereco={item.endereco}
                status={item.status}
                nomeResponsavel={usuario?.nome}
                cpfResponsavel={usuario?.cpf}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.textoListaVazia}>Nenhum serviço atribuído no momento.</Text>
            }
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
}
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import CardServiços from "../componentes/CardServiços";
import { servicoService } from "../services/ServicoService";
import { usuarioService } from "../services/UsuarioService";

export function converterParaTimestamp(valor) {
  if (!valor) return Number.MAX_SAFE_INTEGER;
  if (typeof valor.toDate === 'function') return valor.toDate().getTime();
  if (typeof valor === 'object' && valor.seconds !== undefined) return valor.seconds * 1000;

  const texto = String(valor).trim();
  const match = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:.*?(\d{2}):(\d{2}))?/);
  if (match) {
    const [, dia, mes, ano, hora = '00', min = '00'] = match;
    return new Date(Number(ano), Number(mes) - 1, Number(dia), Number(hora), Number(min)).getTime();
  }

  return Number.MAX_SAFE_INTEGER;
}

export function obterPrimeiroNome(nomeCompleto, fallback) {
  if (!nomeCompleto || !nomeCompleto.trim()) return fallback;
  const primeiro = nomeCompleto.trim().split(/\s+/)[0];
  return primeiro.charAt(0).toUpperCase() + primeiro.slice(1).toLowerCase();
}

export default function InicioGerenteScreen({ navigation }) {
  const [servicos, setServicos] = useState([]);
  const [mapaUsuarios, setMapaUsuarios] = useState({});
  const [termoBusca, setTermoBusca] = useState('');
  const [carregando, setCarregando] = useState(true);

  const route = useRoute();
  const usuarioParam = route.params?.usuario;
  const [usuarioAtual, setUsuarioAtual] = useState(usuarioParam);

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [usuarioParam?.id])
  );

  async function carregarDados() {
    setCarregando(true);
    try {
      const [todosServicos, todosUsuarios] = await Promise.all([
        servicoService.listarServicos(),
        usuarioService.listarUsuarios()
      ]);

      const mapa = {};
      (todosUsuarios || []).forEach(u => {
        mapa[u.id] = u;
      });
      setMapaUsuarios(mapa);

      if (usuarioParam?.id && mapa[usuarioParam.id]) {
        setUsuarioAtual(mapa[usuarioParam.id]);
      }

      const ordenados = (todosServicos || []).sort(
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
    const resp = mapaUsuarios[servico.idUsuarioResp];

    return (
      (servico.emailCliente || '').toLowerCase().includes(busca) ||
      (servico.endereco || '').toLowerCase().includes(busca) ||
      (servico.status || '').toLowerCase().includes(busca) ||
      (servico.dataHora || '').toString().toLowerCase().includes(busca) ||
      (resp?.nome || '').toLowerCase().includes(busca) ||
      (resp?.cpf || '').toLowerCase().includes(busca)
    );
  });

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.barraTopo}>
          <TouchableOpacity
            style={styles.botaoPerfil}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Perfil', { usuario: usuarioAtual })}
          >
            <Ionicons name="person-circle-outline" size={28} color="#002257" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoSair} onPress={() => navigation.replace('Login')}>
            <Text style={styles.textoSair}>Sair</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.saudacaoBox}>
          <Text style={styles.titulo}>Olá, {obterPrimeiroNome(usuarioAtual?.nome, 'Gerente')}</Text>
          <Text style={styles.subtitulo}>Visão geral dos serviços da empresa.</Text>
        </View>
      </View>

      <View style={styles.caixaDados}>
        <View style={styles.dados}>
          <Text style={styles.labelDados}>Agendados / Pendentes</Text>
          <Text style={styles.textoDados}>{totalAgendados}</Text>
        </View>
        <View style={styles.divisor} />
        <View style={styles.dados}>
          <Text style={styles.labelDados}>Concluídos</Text>
          <Text style={[styles.textoDados, { color: '#16A34A' }]}>{totalConcluidos}</Text>
        </View>
      </View>

      <View style={styles.barraAcao}>
        <View style={styles.buscaContainer}>
          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar por cliente, responsável, endereço..."
            placeholderTextColor="#94A3B8"
            value={termoBusca}
            onChangeText={setTermoBusca}
          />
        </View>

        <TouchableOpacity
          style={styles.botaoAdicionar}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Criacao de Servico')}
        >
          <Text style={styles.textoBotaoAdicionar}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listaContainer}>
        {carregando ? (
          <ActivityIndicator size="large" color="#002257" style={{ marginTop: 30 }} />
        ) : (
          <FlatList
            data={servicosFiltrados}
            keyExtractor={(item, index) => item.id?.toString() || `${item.emailCliente}-${index}`}
            renderItem={({ item }) => {
              const resp = mapaUsuarios[item.idUsuarioResp];
              return (
                <CardServiços
                  servico={item}
                  usuarioLogado={usuarioAtual}
                  emailCliente={item.emailCliente}
                  dataHora={item.dataHora}
                  endereco={item.endereco}
                  status={item.status}
                  nomeResponsavel={resp?.nome}
                  cpfResponsavel={resp?.cpf}
                />
              );
            }}
            ListEmptyComponent={
              <Text style={styles.textoListaVazia}>Nenhum serviço encontrado.</Text>
            }
            contentContainerStyle={{ paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', paddingHorizontal: 20, paddingVertical: 10 },
  headerContainer: { marginTop: 48, marginBottom: 25 },
  barraTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  botaoPerfil: {
    backgroundColor: '#FFFFFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  botaoSair: { backgroundColor: '#FEE2E2', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  textoSair: { color: '#DC2626', fontWeight: 'bold', fontSize: 13 },
  saudacaoBox: { alignItems: 'center', paddingHorizontal: 8 },
  titulo: {
    fontSize: 26,
    fontWeight: '900',
    color: '#002257',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  caixaDados: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 2,
    marginBottom: 14,
  },
  divisor: { width: 1, height: '70%', backgroundColor: '#E2E8F0' },
  dados: { alignItems: 'center', flex: 1 },
  labelDados: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  textoDados: { color: '#002257', fontWeight: 'bold', fontSize: 28, marginTop: 4 },
  barraAcao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  buscaContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 10,
  },
  inputBusca: { fontSize: 14, color: '#1E293B' },
  botaoAdicionar: {
    backgroundColor: '#002257',
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  textoBotaoAdicionar: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: -2,
  },
  listaContainer: { flex: 1 },
  textoListaVazia: { textAlign: 'center', color: '#94A3B8', marginTop: 30, fontSize: 15 },
});
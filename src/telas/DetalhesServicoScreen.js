import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useState, useEffect } from 'react';
import { useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { tarefaService } from '../services/TarefaService';
import { servicoService } from '../services/ServicoService';
import { usuarioService } from '../services/UsuarioService';

export default function DetalhesServicoScreen({ navigation }) {
  const route = useRoute();
  const { servico, usuarioLogado } = route.params || {};

  const isGerente = (usuarioLogado?.cargo || '').toUpperCase() === 'GERENTE';

  // Extrai data e hora se vier no formato "DD/MM/AAAA às HH:MM"
  function separarDataHora(valor) {
    if (!valor) return { dataInicial: '', horaInicial: '' };
    const texto = typeof valor.toDate === 'function'
      ? valor.toDate().toLocaleString('pt-BR')
      : String(valor);

    const partes = texto.split(' às ');
    if (partes.length === 2) {
      return { dataInicial: partes[0].trim(), horaInicial: partes[1].trim() };
    }
    return { dataInicial: texto, horaInicial: '' };
  }

  const { dataInicial, horaInicial } = separarDataHora(servico?.dataHora);

  const [emailCliente, setEmailCliente] = useState(servico?.emailCliente || '');
  const [endereco, setEndereco] = useState(servico?.endereco || '');
  const [data, setData] = useState(dataInicial);
  const [hora, setHora] = useState(horaInicial);
  const [idUsuarioResp, setIdUsuarioResp] = useState(servico?.idUsuarioResp || '');
  const [statusAtual, setStatusAtual] = useState(servico?.status || 'Agendado');

  const [funcionarios, setFuncionarios] = useState([]);
  const [isEditavel, setIsEditavel] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (servico?.id) {
      carregarTarefas();
    }
    if (isGerente) {
      carregarFuncionarios();
    }
  }, [servico?.id]);

  async function carregarFuncionarios() {
    try {
      const lista = await usuarioService.buscarUsuarioCargo('FUNCIONARIO');
      const ativos = (lista || []).filter(u => u.isAtivo !== false);
      setFuncionarios(ativos);
    } catch (error) {
      console.error('Erro ao buscar funcionários:', error);
    }
  }

  async function carregarTarefas() {
    setCarregando(true);
    try {
      const lista = await tarefaService.buscarTarefa(servico.id);
      setTarefas(lista || []);
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error);
    } finally {
      setCarregando(false);
    }
  }

  function mascaraData(texto) {
    const numeros = texto.replace(/\D/g, '').slice(0, 8);
    if (numeros.length <= 2) return numeros;
    if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
    return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
  }

  function mascaraHora(texto) {
    const numeros = texto.replace(/\D/g, '').slice(0, 4);
    if (numeros.length <= 2) return numeros;
    return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
  }

  function validarDataHora(dataStr, horaStr) {
    const regexData = /^\d{2}\/\d{2}\/\d{4}$/;
    const regexHora = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (!regexData.test(dataStr)) return 'Data inválida. Use o formato DD/MM/AAAA.';
    if (!regexHora.test(horaStr)) return 'Hora inválida. Use o formato HH:MM.';

    const [dia, mes, ano] = dataStr.split('/').map(Number);
    const [horas, minutos] = horaStr.split(':').map(Number);
    const dataObj = new Date(ano, mes - 1, dia, horas, minutos, 0, 0);

    if (
      dataObj.getFullYear() !== ano ||
      dataObj.getMonth() !== mes - 1 ||
      dataObj.getDate() !== dia
    ) {
      return 'Essa data não existe no calendário.';
    }

    return null;
  }

  async function salvarEdicaoServico() {
    setFeedback('');

    if (!emailCliente.trim() || !endereco.trim() || !data.trim() || !hora.trim() || !idUsuarioResp) {
      setFeedback('Preencha todos os campos do serviço.');
      return;
    }

    if (!emailCliente.includes('@')) {
      setFeedback('E-mail do cliente inválido.');
      return;
    }

    const erroDataHora = validarDataHora(data.trim(), hora.trim());
    if (erroDataHora) {
      setFeedback(erroDataHora);
      return;
    }

    const dataHoraCombinada = `${data.trim()} às ${hora.trim()}`;

    try {
      await servicoService.editarServico(servico.id, {
        emailCliente: emailCliente.trim().toLowerCase(),
        endereco: endereco.trim(),
        dataHora: dataHoraCombinada,
        idUsuarioResp: idUsuarioResp,
      });

      setIsEditavel(false);
      setFeedback('Serviço atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao editar serviço:', error);
      setFeedback('Erro ao salvar alterações do serviço.');
    }
  }

  async function alternarTarefa(tarefa) {
    try {
      const novoEstado = !tarefa.isConcluida;
      await tarefaService.editarTarefa(tarefa.id, { isConcluida: novoEstado });

      const listaAtualizada = tarefas.map(t =>
        t.id === tarefa.id ? { ...t, isConcluida: novoEstado } : t
      );
      setTarefas(listaAtualizada);

      await sincronizarStatusComTarefas(listaAtualizada);
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
  }

  async function adicionarTarefa() {
    if (!isGerente || !novaTarefa.trim() || !servico?.id) return;
    try {
      const id = await tarefaService.adicionarTarefa(servico.id, false, novaTarefa.trim());
      const listaAtualizada = [
        ...tarefas,
        { id, servicoId: servico.id, descricao: novaTarefa.trim(), isConcluida: false }
      ];
      setTarefas(listaAtualizada);
      setNovaTarefa('');

      // Se o serviço estava concluído e o gerente adicionou uma tarefa nova, reabre para Agendado
      await sincronizarStatusComTarefas(listaAtualizada);
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error);
    }
  }

  async function excluirTarefa(idTarefa) {
    if (!isGerente) return;
    try {
      await tarefaService.excluirTarefa(idTarefa);
      setTarefas(tarefas.filter(t => t.id !== idTarefa));
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
    }
  }

  async function alternarStatusServico() {
    const novoStatus = statusAtual.toLowerCase().includes('conclu') ? 'Agendado' : 'Concluído';
    try {
      await servicoService.editarServico(servico.id, { status: novoStatus });
      setStatusAtual(novoStatus);
    } catch (error) {
      console.error('Erro ao atualizar status do serviço:', error);
    }
  }

  async function sincronizarStatusComTarefas(listaAtualizada) {
    if (!servico?.id || listaAtualizada.length === 0) return;

    const todasConcluidas = listaAtualizada.every(t => t.isConcluida === true);
    const jaEstaConcluido = statusAtual.toLowerCase().includes('conclu');

    if (todasConcluidas && !jaEstaConcluido) {
      await servicoService.editarServico(servico.id, { status: 'Concluído' });
      setStatusAtual('Concluído');
    } else if (!todasConcluidas && jaEstaConcluido) {
      await servicoService.editarServico(servico.id, { status: 'Agendado' });
      setStatusAtual('Agendado');
    }
  }

  async function excluirTarefa(idTarefa) {
    if (!isGerente) return;
    try {
      await tarefaService.excluirTarefa(idTarefa);
      const listaAtualizada = tarefas.filter(t => t.id !== idTarefa);
      setTarefas(listaAtualizada);

      await sincronizarStatusComTarefas(listaAtualizada);
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
    }
  }

  async function excluirServico() {
    if (!isGerente) return;
    try {
      await servicoService.excluirServico(servico.id);
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao excluir serviço:', error);
    }
  }

  const isConcluido = statusAtual.toLowerCase().includes('conclu');

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 80}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cardInfo}>
          <View style={styles.rowHeader}>
            <Text style={styles.titulo}>Dados do Serviço</Text>
            <View style={[styles.badge, isConcluido ? styles.badgeVerde : styles.badgeAmarelo]}>
              <Text style={[styles.badgeTexto, isConcluido ? styles.textoVerde : styles.textoAmarelo]}>
                {statusAtual}
              </Text>
            </View>
          </View>

          {isEditavel && isGerente ? (
            <View style={styles.formEdicao}>
              <Text style={styles.label}>E-mail do Cliente</Text>
              <TextInput
                style={styles.input}
                value={emailCliente}
                onChangeText={setEmailCliente}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.label}>Endereço</Text>
              <TextInput
                style={styles.input}
                value={endereco}
                onChangeText={setEndereco}
              />

              <View style={styles.rowDataHora}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.label}>Data</Text>
                  <TextInput
                    style={styles.input}
                    value={data}
                    maxLength={10}
                    keyboardType="numeric"
                    onChangeText={(t) => setData(mascaraData(t))}
                  />
                </View>

                <View style={{ width: 110 }}>
                  <Text style={styles.label}>Hora</Text>
                  <TextInput
                    style={styles.input}
                    value={hora}
                    maxLength={5}
                    keyboardType="numeric"
                    onChangeText={(t) => setHora(mascaraHora(t))}
                  />
                </View>
              </View>

              <Text style={styles.label}>Funcionário Responsável</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={idUsuarioResp}
                  onValueChange={setIdUsuarioResp}
                  style={styles.picker}
                >
                  <Picker.Item label="Selecione um funcionário" value="" />
                  {funcionarios.map((func) => (
                    <Picker.Item key={func.id} label={`${func.nome} (${func.cpf})`} value={func.id} />
                  ))}
                </Picker>
              </View>

              {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}

              <View style={styles.rowBotoesEdicao}>
                <TouchableOpacity
                  style={[styles.botaoPequeno, { backgroundColor: '#64748B', marginRight: 8 }]}
                  onPress={() => {
                    setIsEditavel(false);
                    setFeedback('');
                  }}
                >
                  <Text style={styles.textoBotao}>Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.botaoPequeno, { backgroundColor: '#2563EB' }]}
                  onPress={salvarEdicaoServico}
                >
                  <Text style={styles.textoBotao}>Salvar Alterações</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View>
              <Text style={styles.clienteTexto}>{emailCliente}</Text>
              <Text style={styles.data}>
                Data/Hora: {hora ? `${data} às ${hora}` : data}
              </Text>
              <Text style={styles.endereco}>Endereço: {endereco}</Text>

              {feedback ? <Text style={styles.feedbackSucesso}>{feedback}</Text> : null}

              {isGerente && (
                <TouchableOpacity
                  style={styles.botaoEditarServico}
                  onPress={() => {
                    setFeedback('');
                    setIsEditavel(true);
                  }}
                >
                  <Ionicons name="create-outline" size={18} color="#002257" />
                  <Text style={styles.textoEditarServico}>Editar Dados do Serviço</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        <Text style={styles.secaoTitulo}>Checklist de Limpeza</Text>

        {/* Apenas GERENTE pode adicionar novas tarefas */}
        {isGerente && (
          <View style={styles.addRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginRight: 8, marginBottom: 0 }]}
              placeholder="Adicionar tarefa ao serviço..."
              placeholderTextColor="#94A3B8"
              value={novaTarefa}
              onChangeText={setNovaTarefa}
            />
            <TouchableOpacity style={styles.botaoAdd} onPress={adicionarTarefa}>
              <Text style={styles.textoAdd}>+</Text>
            </TouchableOpacity>
          </View>
        )}

        {carregando ? (
          <ActivityIndicator size="large" color="#002257" style={{ marginVertical: 20 }} />
        ) : tarefas.length === 0 ? (
          <Text style={styles.vazio}>Nenhuma tarefa cadastrada para este serviço.</Text>
        ) : (
          tarefas.map((item) => (
            <View key={item.id} style={styles.tarefaCard}>
              <TouchableOpacity
                style={styles.tarefaCheckArea}
                onPress={() => alternarTarefa(item)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={item.isConcluida ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={item.isConcluida ? '#16A34A' : '#64748B'}
                />
                <Text style={[styles.tarefaTexto, item.isConcluida && styles.tarefaConcluida]}>
                  {item.descricao}
                </Text>
              </TouchableOpacity>

              {/* Apenas GERENTE pode excluir tarefas */}
              {isGerente && (
                <TouchableOpacity
                  style={styles.botaoExcluirTarefa}
                  onPress={() => excluirTarefa(item.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="trash-outline" size={20} color="#DC2626" />
                </TouchableOpacity>
              )}
            </View>
          ))
        )}

        <TouchableOpacity
          style={[styles.botaoPrincipal, { backgroundColor: isConcluido ? '#D97706' : '#16A34A' }]}
          onPress={alternarStatusServico}
        >
          <Text style={styles.textoBotao}>
            {isConcluido ? 'Reabrir Serviço' : 'Marcar Serviço como Concluído'}
          </Text>
        </TouchableOpacity>

        {isGerente && (
          <TouchableOpacity style={styles.botaoExcluir} onPress={excluirServico}>
            <Text style={styles.textoBotao}>Excluir Serviço</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  content: { padding: 20, paddingBottom: 120 },
  cardInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  titulo: { fontSize: 16, fontWeight: '700', color: '#64748B' },
  clienteTexto: { fontSize: 18, fontWeight: '800', color: '#002257', marginBottom: 4 },
  data: { fontSize: 14, fontWeight: '600', color: '#3B82F6', marginBottom: 4 },
  endereco: { fontSize: 14, color: '#475569' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeVerde: { backgroundColor: '#DCFCE7' },
  badgeAmarelo: { backgroundColor: '#FEF3C7' },
  badgeTexto: { fontSize: 12, fontWeight: '700' },
  textoVerde: { color: '#166534' },
  textoAmarelo: { color: '#92400E' },
  botaoEditarServico: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  textoEditarServico: { color: '#002257', fontWeight: '700', fontSize: 14, marginLeft: 6 },
  formEdicao: { marginTop: 6 },
  label: { fontSize: 13, fontWeight: '600', color: '#334155', marginBottom: 4 },
  rowDataHora: { flexDirection: 'row', alignItems: 'center' },
  pickerWrapper: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  picker: { height: 50, width: '100%' },
  rowBotoesEdicao: { flexDirection: 'row', marginTop: 6 },
  botaoPequeno: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedback: { color: '#DC2626', fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  feedbackSucesso: { color: '#16A34A', fontWeight: 'bold', marginTop: 8 },
  secaoTitulo: { fontSize: 17, fontWeight: '700', color: '#002257', marginBottom: 10 },
  addRow: { flexDirection: 'row', marginBottom: 14 },
  input: {
    backgroundColor: '#FFFFFF',
    height: 46,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
    fontSize: 14,
    color: '#1E293B',
  },
  botaoAdd: {
    backgroundColor: '#002257',
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoAdd: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  vazio: { textAlign: 'center', color: '#94A3B8', marginVertical: 20 },
  tarefaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tarefaCheckArea: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  tarefaTexto: { fontSize: 15, color: '#1E293B', marginLeft: 10, flex: 1 },
  tarefaConcluida: { textDecorationLine: 'line-through', color: '#94A3B8' },
  botaoExcluirTarefa: { padding: 4 },
  botaoPrincipal: {
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  botaoExcluir: {
    backgroundColor: '#DC2626',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  textoBotao: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useState, useEffect } from 'react';
import { Picker } from '@react-native-picker/picker';
import { servicoService } from '../services/ServicoService';
import { usuarioService } from '../services/UsuarioService';
import { tarefaService } from '../services/TarefaService';

export default function CriacaoServicoScreen({ navigation }) {
  const [emailCliente, setEmailCliente] = useState('');
  const [endereco, setEndereco] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [idUsuarioResp, setIdUsuarioResp] = useState('');
  const [funcionarios, setFuncionarios] = useState([]);

  const [novaTarefa, setNovaTarefa] = useState('');
  const [listaTarefas, setListaTarefas] = useState([]);

  const [feedback, setFeedback] = useState('');
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    carregarFuncionarios();
  }, []);

  async function carregarFuncionarios() {
    try {
      const lista = await usuarioService.buscarUsuarioCargo('FUNCIONARIO');
      const ativos = (lista || []).filter(u => u.isAtivo !== false);
      setFuncionarios(ativos);
    } catch (error) {
      console.error('Erro ao buscar funcionários:', error);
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

    if (!regexData.test(dataStr)) {
      return 'Data inválida. Use o formato DD/MM/AAAA.';
    }

    if (!regexHora.test(horaStr)) {
      return 'Hora inválida. Use o formato HH:MM (ex: 14:30).';
    }

    const [dia, mes, ano] = dataStr.split('/').map(Number);
    const [horas, minutos] = horaStr.split(':').map(Number);

    const dataObj = new Date(ano, mes - 1, dia, horas, minutos, 0, 0);

    // Verifica se o calendário não "rolou" (ex: 31/02 virando 03/03)
    if (
      dataObj.getFullYear() !== ano ||
      dataObj.getMonth() !== mes - 1 ||
      dataObj.getDate() !== dia
    ) {
      return 'Essa data não existe no calendário.';
    }

    const agora = new Date();
    if (dataObj < agora) {
      return 'Não é possível agendar em uma data ou horário que já passou.';
    }

    return null;
  }

  function adicionarItemTarefa() {
    if (!novaTarefa.trim()) return;
    setListaTarefas([...listaTarefas, novaTarefa.trim()]);
    setNovaTarefa('');
  }

  function removerItemTarefa(index) {
    setListaTarefas(listaTarefas.filter((_, i) => i !== index));
  }

  async function salvarServico() {
    setFeedback('');

    if (!emailCliente.trim() || !endereco.trim() || !data.trim() || !hora.trim() || !idUsuarioResp) {
      setFeedback('Preencha todos os campos obrigatórios (cliente, endereço, data, hora e funcionário).');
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

    setSalvando(true);
    try {
      const servicoId = await servicoService.adicionarServico(
        dataHoraCombinada,
        emailCliente.trim().toLowerCase(),
        endereco.trim(),
        'Agendado',
        idUsuarioResp
      );

      for (const descricao of listaTarefas) {
        await tarefaService.adicionarTarefa(servicoId, false, descricao);
      }

      navigation.goBack();
    } catch (error) {
      console.error('Erro ao criar serviço:', error);
      setFeedback('Erro ao salvar serviço. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 80}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.titulo}>Novo Serviço de Limpeza</Text>
        <Text style={styles.subtitulo}>Agende o atendimento e atribua um funcionário responsável.</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-mail do Cliente</Text>
          <TextInput
            style={styles.input}
            placeholder="cliente@email.com"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={emailCliente}
            onChangeText={setEmailCliente}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Endereço Completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Rua, número, bairro, complemento"
            placeholderTextColor="#94A3B8"
            value={endereco}
            onChangeText={setEndereco}
          />
        </View>

        {/* Data e Hora separados lado a lado */}
        <View style={styles.rowDataHora}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Data</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              maxLength={10}
              value={data}
              onChangeText={(texto) => setData(mascaraData(texto))}
            />
          </View>

          <View style={[styles.inputGroup, { width: 120 }]}>
            <Text style={styles.label}>Hora</Text>
            <TextInput
              style={styles.input}
              placeholder="HH:MM"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              maxLength={5}
              value={hora}
              onChangeText={(texto) => setHora(mascaraHora(texto))}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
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
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Checklist de Tarefas (Opcional)</Text>
          <View style={styles.tarefaRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginRight: 8 }]}
              placeholder="Ex: Limpar vidros da sala"
              placeholderTextColor="#94A3B8"
              value={novaTarefa}
              onChangeText={setNovaTarefa}
            />
            <TouchableOpacity style={styles.botaoAddTarefa} onPress={adicionarItemTarefa}>
              <Text style={styles.textoAddTarefa}>+</Text>
            </TouchableOpacity>
          </View>

          {listaTarefas.map((item, index) => (
            <View key={index} style={styles.tarefaItem}>
              <Text style={styles.tarefaTexto}>• {item}</Text>
              <TouchableOpacity onPress={() => removerItemTarefa(index)}>
                <Text style={styles.removerTexto}>Remover</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}

        <TouchableOpacity style={styles.botaoSalvar} onPress={salvarServico} disabled={salvando}>
          {salvando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.textoBotaoSalvar}>Agendar Serviço</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  scrollContent: { padding: 24, paddingBottom: 120 },
  titulo: { fontSize: 24, fontWeight: '800', color: '#002257' },
  subtitulo: { fontSize: 14, color: '#64748B', marginTop: 4, marginBottom: 20 },
  rowDataHora: { flexDirection: 'row', alignItems: 'center' },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pickerWrapper: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
  },
  picker: { height: 50, width: '100%' },
  tarefaRow: { flexDirection: 'row', alignItems: 'center' },
  botaoAddTarefa: {
    backgroundColor: '#002257',
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoAddTarefa: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  tarefaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tarefaTexto: { fontSize: 14, color: '#1E293B', flex: 1 },
  removerTexto: { fontSize: 13, color: '#DC2626', fontWeight: '600' },
  feedback: { color: '#DC2626', fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  botaoSalvar: {
    backgroundColor: '#2563EB',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  textoBotaoSalvar: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
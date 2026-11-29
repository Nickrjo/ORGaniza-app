import {
  Text,
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useCallback, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect, useRoute } from '@react-navigation/native';

import { usuarioService } from '../services/UsuarioService';
import { limparCpf } from '../componentes/OperacoesCPF';

export default function DetalhesUsuarioScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [cargo, setCargo] = useState('');
  const [isAtivo, setIsAtivo] = useState('true');
  const [isEditavel, setIsEditavel] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [tipoFeedback, setTipoFeedback] = useState('erro');
  const [usuarioAtual, setUsuarioAtual] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);

  const route = useRoute();
  const { estado, cpfUsuario } = route.params || {};

  useFocusEffect(
    useCallback(() => {
      setFeedback('');
      if (cpfUsuario) {
        carregarUsuario();
      }

      if (estado === 'editar') {
        setIsEditavel(true);
      } else if (estado === 'excluir') {
        setIsEditavel(false);
        setModalVisivel(true);
      } else {
        setIsEditavel(false);
      }
    }, [cpfUsuario, estado])
  );

  async function carregarUsuario() {
    const resultado = await usuarioService.buscarUsuarioPorCpf(cpfUsuario);
    const usuario = Array.isArray(resultado) ? resultado[0] : resultado;

    if (usuario) {
      setUsuarioAtual(usuario);
      setNome(usuario.nome || '');
      setEmail(usuario.email || '');
      setCpf(usuario.cpf || '');
      setIsAtivo(String(usuario.isAtivo));
      setCargo(usuario.cargo || '');
    }
  }

  async function salvarAlteracoes() {
    if (!usuarioAtual) return;
    setFeedback('');

    try {
      const statusBoolean = isAtivo === 'true';

      if (
        nome.trim().toUpperCase() === usuarioAtual.nome &&
        email.trim().toLowerCase() === usuarioAtual.email &&
        statusBoolean === Boolean(usuarioAtual.isAtivo) &&
        cargo === usuarioAtual.cargo
      ) {
        setTipoFeedback('erro');
        setFeedback('Nenhum dado foi alterado.');
        return;
      }

      const alteracoes = {
        nome: nome,
        email: email,
        cargo: cargo,
        isAtivo: statusBoolean,
      };

      const idUsuario = limparCpf(cpfUsuario);
      await usuarioService.editarUsuario(idUsuario, alteracoes);
      await carregarUsuario();
      setTipoFeedback('sucesso');
      setFeedback('Alterações salvas com sucesso!');
      setIsEditavel(false);
    } catch (error) {
      console.error('Erro ao editar usuário: ', error);
      setTipoFeedback('erro');
      setFeedback('Erro ao salvar alterações.');
    }
  }

  async function deletarUsuario() {
    if (!usuarioAtual) return;
    try {
      await usuarioService.excluirUsuario(usuarioAtual.id);
      setModalVisivel(false);
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao excluir usuário: ', error);
      setTipoFeedback('erro');
      setFeedback('Erro ao excluir usuário.');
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
        <View style={styles.headerContainer}>
          <Text style={styles.titulo}>Detalhes do Usuário</Text>
          <Text style={styles.subtitulo}>Visualize, edite ou exclua os dados do membro da equipe.</Text>
        </View>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisivel}
          onRequestClose={() => setModalVisivel(false)}
        >
          <View style={styles.fundoModal}>
            <View style={styles.caixaModal}>
              <Text style={styles.tituloModal}>Confirmação de exclusão</Text>
              <Text style={styles.corpoModal}>Deseja realmente excluir este usuário?</Text>

              <View style={styles.botaoModalContainer}>
                <TouchableOpacity
                  style={[styles.botaoModal, { backgroundColor: '#DC2626' }]}
                  onPress={deletarUsuario}
                >
                  <Text style={styles.botaoModalTexto}>Sim</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.botaoModal}
                  onPress={() => setModalVisivel(false)}
                >
                  <Text style={styles.botaoModalTexto}>Não</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <View style={styles.cardForm}>
          <View style={styles.inputContainer}>
            <Text style={styles.tituloInput}>Nome Completo</Text>
            <TextInput
              style={[styles.input, !isEditavel && styles.inputBloqueado]}
              value={nome}
              onChangeText={setNome}
              editable={isEditavel}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.tituloInput}>CPF</Text>
            <TextInput
              style={[styles.input, styles.inputBloqueado]}
              value={cpf}
              editable={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.tituloInput}>E-mail</Text>
            <TextInput
              style={[styles.input, !isEditavel && styles.inputBloqueado]}
              value={email}
              keyboardType="email-address"
              autoCapitalize="none"
              onChangeText={setEmail}
              editable={isEditavel}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.tituloInput}>Cargo</Text>
            <View style={[styles.pickerContainer, !isEditavel && styles.inputBloqueado]}>
              <Picker
                style={styles.picker}
                selectedValue={cargo}
                onValueChange={setCargo}
                enabled={isEditavel}
                dropdownIconColor="#002257"
              >
                <Picker.Item label="Selecione um cargo" value="" />
                <Picker.Item label="Gerente" value="GERENTE" />
                <Picker.Item label="Funcionário" value="FUNCIONARIO" />
              </Picker>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.tituloInput}>Status</Text>
            <View style={[styles.pickerContainer, !isEditavel && styles.inputBloqueado]}>
              <Picker
                style={styles.picker}
                selectedValue={isAtivo}
                onValueChange={setIsAtivo}
                enabled={isEditavel}
                dropdownIconColor="#002257"
              >
                <Picker.Item label="Ativo" value="true" />
                <Picker.Item label="Inativo" value="false" />
              </Picker>
            </View>
          </View>
        </View>

        {feedback ? (
          <Text style={[styles.feedback, tipoFeedback === 'sucesso' && styles.feedbackSucesso]}>
            {feedback}
          </Text>
        ) : null}

        <View style={styles.botaoWrapper}>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: isEditavel ? '#64748B' : '#002257' }]}
            onPress={() => {
              setFeedback('');
              setIsEditavel(!isEditavel);
            }}
          >
            <Text style={styles.botaoTexto}>{isEditavel ? 'Cancelar' : 'Editar'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#16A34A' }]}
            onPress={salvarAlteracoes}
          >
            <Text style={styles.botaoTexto}>Salvar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, { backgroundColor: '#DC2626' }]}
            onPress={() => setModalVisivel(true)}
          >
            <Text style={styles.botaoTexto}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  scrollContent: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 120 },
  headerContainer: { marginBottom: 18 },
  titulo: { fontSize: 24, fontWeight: '800', color: '#002257' },
  subtitulo: { fontSize: 14, color: '#64748B', marginTop: 4 },
  cardForm: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  inputContainer: { marginBottom: 14 },
  tituloInput: { fontSize: 13, fontWeight: '600', color: '#334155', marginBottom: 5 },
  input: {
    fontSize: 15,
    backgroundColor: '#FFFFFF',
    height: 48,
    paddingHorizontal: 14,
    color: '#1E293B',
    borderRadius: 12,
    borderColor: '#CBD5E1',
    borderWidth: 1,
  },
  inputBloqueado: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    color: '#64748B',
  },
  picker: { height: 50, width: '100%' },
  pickerContainer: {
    backgroundColor: '#FFFFFF',
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
  },
  feedback: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '700',
    marginTop: 14,
    textAlign: 'center',
  },
  feedbackSucesso: {
    color: '#16A34A',
  },
  botaoWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    gap: 8,
  },
  botao: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    borderRadius: 12,
    elevation: 2,
  },
  botaoTexto: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
  fundoModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  caixaModal: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
  },
  tituloModal: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEE2E2',
    color: '#991B1B',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
  },
  corpoModal: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 17,
  },
  botaoModalContainer: { flexDirection: 'row', gap: 12 },
  botaoModal: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#002257',
    height: 44,
    width: 100,
    borderRadius: 10,
  },
  botaoModalTexto: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
});
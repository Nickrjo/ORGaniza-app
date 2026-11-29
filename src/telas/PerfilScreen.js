import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { usuarioService } from '../services/UsuarioService';

export default function PerfilScreen() {
  const route = useRoute();
  const usuarioParam = route.params?.usuario;

  const isGerente = (usuarioParam?.cargo || '').toUpperCase() === 'GERENTE';

  const [dadosUsuario, setDadosUsuario] = useState(usuarioParam || {});
  const [nome, setNome] = useState(usuarioParam?.nome || '');
  const [email, setEmail] = useState(usuarioParam?.email || '');
  const [senha, setSenha] = useState(usuarioParam?.senha || '');

  const [isEditavel, setIsEditavel] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [tipoFeedback, setTipoFeedback] = useState('info');

  useFocusEffect(
    useCallback(() => {
      carregarDadosAtualizados();
    }, [usuarioParam?.id])
  );

  async function carregarDadosAtualizados() {
    if (!usuarioParam?.id) return;
    setCarregando(true);
    try {
      const resultado = await usuarioService.buscarUsuarioPorId(usuarioParam.id);
      const atualizado = Array.isArray(resultado) ? resultado[0] : resultado;
      if (atualizado) {
        setDadosUsuario(atualizado);
        setNome(atualizado.nome || '');
        setEmail(atualizado.email || '');
        setSenha(atualizado.senha || '');
      }
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
    } finally {
      setCarregando(false);
    }
  }

  async function salvarPerfil() {
    if (!isGerente) return;
    setFeedback('');

    if (!nome.trim() || !email.trim()) {
      setTipoFeedback('erro');
      setFeedback('Nome e e-mail são obrigatórios.');
      return;
    }

    if (!email.includes('@')) {
      setTipoFeedback('erro');
      setFeedback('Informe um e-mail válido.');
      return;
    }

    const alteracoes = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
    };

    if (senha.trim()) {
      alteracoes.senha = senha.trim();
    }

    try {
      await usuarioService.editarUsuario(dadosUsuario.id, alteracoes);
      await carregarDadosAtualizados();
      setIsEditavel(false);
      setTipoFeedback('sucesso');
      setFeedback('Perfil atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      setTipoFeedback('erro');
      setFeedback('Erro ao salvar alterações.');
    }
  }

  function cancelarEdicao() {
    setNome(dadosUsuario?.nome || '');
    setEmail(dadosUsuario?.email || '');
    setSenha(dadosUsuario?.senha || '');
    setIsEditavel(false);
    setFeedback('');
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
        <View style={styles.avatarSection}>
          <View style={styles.avatarCirculo}>
            <Ionicons name="person" size={44} color="#002257" />
          </View>
          <Text style={styles.nomeDestaque}>{dadosUsuario?.nome || 'Usuário'}</Text>
          <View style={styles.cargoBadge}>
            <Text style={styles.cargoTexto}>{dadosUsuario?.cargo || 'CARGO'}</Text>
          </View>
        </View>

        {carregando ? (
          <ActivityIndicator size="large" color="#002257" style={{ marginVertical: 30 }} />
        ) : (
          <View style={styles.cardForm}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome Completo</Text>
              <TextInput
                style={[styles.input, !isEditavel && styles.inputBloqueado]}
                value={nome}
                onChangeText={setNome}
                editable={isEditavel}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>CPF</Text>
              <TextInput
                style={[styles.input, styles.inputBloqueado]}
                value={dadosUsuario?.cpf || ''}
                editable={false}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                style={[styles.input, !isEditavel && styles.inputBloqueado]}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                editable={isEditavel}
              />
            </View>

            {isGerente && isEditavel && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Senha de Acesso</Text>
                <TextInput
                  style={styles.input}
                  value={senha}
                  onChangeText={setSenha}
                  placeholder="Digite a nova senha"
                  secureTextEntry
                />
              </View>
            )}

            <View style={styles.rowInfoFixa}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>Cargo</Text>
                <View style={styles.boxFixo}>
                  <Text style={styles.textoFixo}>{dadosUsuario?.cargo || '-'}</Text>
                </View>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Status</Text>
                <View style={styles.boxFixo}>
                  <Text
                    style={[
                      styles.textoFixo,
                      { color: dadosUsuario?.isAtivo !== false ? '#16A34A' : '#DC2626' }
                    ]}
                  >
                    {dadosUsuario?.isAtivo !== false ? 'Ativo' : 'Inativo'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {feedback ? (
          <Text
            style={[
              styles.feedback,
              tipoFeedback === 'sucesso' ? styles.feedbackSucesso : styles.feedbackErro
            ]}
          >
            {feedback}
          </Text>
        ) : null}

        {/* Apenas GERENTE pode editar; ninguém pode excluir */}
        {isGerente && (
          <View style={styles.acoesContainer}>
            {!isEditavel ? (
              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => {
                  setFeedback('');
                  setIsEditavel(true);
                }}
              >
                <Ionicons name="create-outline" size={20} color="#FFFFFF" />
                <Text style={styles.textoBotao}>Editar Perfil</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.rowBotoes}>
                <TouchableOpacity
                  style={[styles.botaoAcao, { backgroundColor: '#64748B', marginRight: 10 }]}
                  onPress={cancelarEdicao}
                >
                  <Text style={styles.textoBotao}>Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.botaoAcao, { backgroundColor: '#16A34A' }]}
                  onPress={salvarPerfil}
                >
                  <Text style={styles.textoBotao}>Salvar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  scrollContent: { padding: 24, paddingBottom: 100 },
  avatarSection: { alignItems: 'center', marginBottom: 24, marginTop: 8 },
  avatarCirculo: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#93C5FD',
    marginBottom: 12,
  },
  nomeDestaque: {
    fontSize: 20,
    fontWeight: '800',
    color: '#002257',
    textAlign: 'center',
  },
  cargoBadge: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
  },
  cargoTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  cardForm: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  inputGroup: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 5 },
  input: {
    backgroundColor: '#FFFFFF',
    height: 46,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  inputBloqueado: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    color: '#64748B',
  },
  rowInfoFixa: { flexDirection: 'row', marginTop: 4 },
  boxFixo: {
    backgroundColor: '#F8FAFC',
    height: 46,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  textoFixo: { fontSize: 14, fontWeight: '700', color: '#334155' },
  feedback: { textAlign: 'center', fontWeight: 'bold', fontSize: 14, marginTop: 14 },
  feedbackSucesso: { color: '#16A34A' },
  feedbackErro: { color: '#DC2626' },
  acoesContainer: { marginTop: 22 },
  botaoEditar: {
    backgroundColor: '#002257',
    height: 50,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  rowBotoes: { flexDirection: 'row' },
  botaoAcao: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotao: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
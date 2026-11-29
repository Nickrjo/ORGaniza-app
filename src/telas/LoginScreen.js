import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { usuarioService } from "../services/UsuarioService";
import { limparCpf } from "../componentes/OperacoesCPF";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function validarLogin() {
    setFeedback('');

    if (!email.trim() || !senha.trim()) {
      setFeedback('Preencha e-mail e senha.');
      return;
    }

    setCarregando(true);
    try {
      const usuariosEncontrados = await usuarioService.buscarUsuarioEmail(email);

      if (!usuariosEncontrados || usuariosEncontrados.length === 0) {
        setFeedback('E-mail não encontrado.');
        return;
      }

      const usuario = usuariosEncontrados[0];

      if (usuario.isAtivo === false) {
        setFeedback('Usuário inativo. Contate o gerente.');
        return;
      }

      const senhaEsperada = usuario.senha || limparCpf(usuario.cpf).slice(0, 6);
      if (senha.trim() !== senhaEsperada) {
        setFeedback('Senha incorreta.');
        return;
      }

      const cargo = (usuario.cargo || '').toUpperCase();

      if (cargo === 'GERENTE') {
        navigation.replace('AreaGerente', { usuario });
      } else if (cargo === 'FUNCIONARIO') {
        navigation.replace('AreaFuncionario', { usuario });
      } else {
        setFeedback('Cargo do usuário inválido no sistema.');
      }
    } catch (error) {
      console.error('Erro no login:', error);
      setFeedback('Erro ao conectar ao servidor. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flexContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.containerApresentacao}>
          <Image source={require('../../assets/logo-repaginada.png')} style={styles.logoImg} />
        </View>

        <View style={styles.cardLogin}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="seuemail@empresa.com"
              placeholderTextColor="#94A3B8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.senhaWrapper}>
              <TextInput
                style={styles.inputSenha}
                placeholder="Digite sua senha"
                placeholderTextColor="#94A3B8"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
              />
              <TouchableOpacity
                onPress={() => setMostrarSenha(!mostrarSenha)}
                style={styles.iconeOlho}
              >
                <Ionicons
                  name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#64748B"
                />
              </TouchableOpacity>
            </View>
          </View>

          {feedback ? <Text style={styles.feedback}>{feedback}</Text> : null}

          <TouchableOpacity
            style={styles.botao}
            activeOpacity={0.85}
            onPress={validarLogin}
            disabled={carregando}
          >
            {carregando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.textoBotao}>Entrar</Text>
            )}
          </TouchableOpacity>
        </View>

        <StatusBar style="dark" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  containerApresentacao: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    marginBottom: 25,
    overflow: 'visible',
  },
  logoImg: {
    width: 300,
    height: 115,
    resizeMode: 'contain',
    transform: [{ scale: 2.3 }]
  },
  titulo: {
    color: '#002257',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  cardLogin: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F8FAFC',
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  senhaWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 14,
  },
  inputSenha: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
  },
  iconeOlho: {
    paddingLeft: 8,
  },
  feedback: {
    color: '#DC2626',
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#002257',
    borderRadius: 12,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    elevation: 2,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
import {
  Text,
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from "react-native";
import { useState } from "react";
import { Picker } from "@react-native-picker/picker";

import { usuarioService } from '../services/UsuarioService';
import { mascaraCPF } from "../componentes/OperacoesCPF";

export default function CriacaoUsuarioScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");
  const [isAtivo] = useState(true);

  const [feedback, setFeedback] = useState('');
  const [tipoFeedback, setTipoFeedback] = useState('erro');
  const [salvando, setSalvando] = useState(false);

  async function criarUsuario() {
    setFeedback('');

    if (!nome.trim() || !cpf.trim() || !email.trim() || !cargo) {
      setTipoFeedback('erro');
      setFeedback('Preencha todos os campos obrigatórios.');
      return;
    }

    if (!email.includes('@')) {
      setTipoFeedback('erro');
      setFeedback('E-mail inválido! Tente novamente.');
      return;
    }

    setSalvando(true);
    try {
      const resultados = await usuarioService.buscarUsuarioPorCpf(cpf);
      if (resultados.length > 0) {
        setTipoFeedback('erro');
        setFeedback('Já existe um usuário cadastrado com este CPF.');
        return;
      }

      await usuarioService.adicionarUsuario(cpf, nome, email, cargo, isAtivo);
      setTipoFeedback('sucesso');
      setFeedback('Usuário cadastrado com sucesso!');
      setTimeout(() => navigation.goBack(), 900);
    } catch (error) {
      setTipoFeedback('erro');
      setFeedback(error.message || 'Erro ao salvar no banco de dados.');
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
        style={styles.flexContainer}
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.texto}>Novo Usuário</Text>
          <Text style={styles.subtitulo}>
            Preencha os dados abaixo para cadastrar um novo membro na equipe.
          </Text>
        </View>

        <View style={styles.cardForm}>
          <View style={styles.inputGroup}>
            <Text style={styles.titulo}>Nome Completo</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: João Silva"
              placeholderTextColor="#94A3B8"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.titulo}>CPF</Text>
            <TextInput
              style={styles.input}
              placeholder="000.000.000-00"
              placeholderTextColor="#94A3B8"
              maxLength={14}
              keyboardType="numeric"
              value={cpf}
              onChangeText={(texto) => setCpf(mascaraCPF(texto))}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.titulo}>E-mail</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: joao@empresa.com"
              placeholderTextColor="#94A3B8"
              value={email}
              keyboardType="email-address"
              autoCapitalize="none"
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.titulo}>Cargo</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                style={styles.picker}
                selectedValue={cargo}
                onValueChange={setCargo}
                dropdownIconColor="#002257"
              >
                <Picker.Item label="Selecione um cargo" value="" color="#94A3B8" />
                <Picker.Item label="Gerente" value="GERENTE" color="#1E293B" />
                <Picker.Item label="Funcionário" value="FUNCIONARIO" color="#1E293B" />
              </Picker>
            </View>
          </View>
        </View>

        {feedback ? (
          <Text style={[styles.feedback, tipoFeedback === 'sucesso' && styles.feedbackSucesso]}>
            {feedback}
          </Text>
        ) : null}

        <TouchableOpacity
          style={styles.botao}
          activeOpacity={0.85}
          onPress={criarUsuario}
          disabled={salvando}
        >
          {salvando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.botaoTexto}>Cadastrar Usuário</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: "#F4F6F9",
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 120,
  },
  headerContainer: {
    marginBottom: 20,
  },
  texto: {
    fontSize: 24,
    fontWeight: "800",
    color: "#002257",
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 20,
  },
  cardForm: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 16,
  },
  titulo: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F8FAFC",
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#1E293B",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  pickerWrapper: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    overflow: "hidden",
  },
  picker: {
    height: 50,
    width: "100%",
  },
  feedback: {
    fontWeight: '700',
    fontSize: 14,
    color: '#DC2626',
    marginTop: 14,
    textAlign: 'center',
  },
  feedbackSucesso: {
    color: '#16A34A',
  },
  botao: {
    backgroundColor: "#002257",
    height: 52,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
    elevation: 2,
  },
  botaoTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
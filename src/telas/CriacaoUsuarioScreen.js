import { Text, View, TextInput, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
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

  async function criarUsuario() {
    console.log("Processo de criacao iniciado");

    try {
      //verificando se retirando os espacos a direita faz deixar de existir
      if (!nome.trim() || !cpf.trim() || !email.trim() || !cargo) {
        setFeedback('Preencha todos os campos');
        return;
      }
      //validando email
      if (!email.includes('@')) {
        setFeedback('Email inválido! Tente novamente');
        return;
      }

      let resultados = await usuarioService.buscarUsuarioPorCpf(cpf);
      if (resultados.length > 0) {
        setFeedback('Já existe um usuario com esse CPF');
        return;
      }

      let idUsuarioNovo = await usuarioService.adicionarUsuario(cpf, nome, email, cargo, isAtivo);
      setFeedback(`Usuário criado com sucesso. ID: ${idUsuarioNovo}`);

    } catch (error) {
      setFeedback('Erro ao salvar no banco de dados');
    }

  }

  return (
    <ScrollView
      style={styles.flexContainer}
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho */}
      <View style={styles.headerContainer}>
        <Text style={styles.texto}>Novo Usuário</Text>
        <Text style={styles.subtitulo}>
          Preencha os campos abaixo para cadastrar um novo membro na equipe.
        </Text>
      </View>

      {/* Formulário */}
      <View style={styles.formContainer}>

        {/* Campo Nome */}
        <View style={styles.inputGroup}>
          <Text style={styles.titulo}>Nome Completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: João Silva"
            placeholderTextColor="#A0AEC0"
            value={nome}
            onChangeText={(texto) => setNome(texto)}
          />
        </View>

        {/*Campo cof*/}
        <View style={styles.inputGroup}>
          <Text style={styles.titulo}>CPF</Text>
          <TextInput
            style={styles.input}
            placeholder="000.000.000-00"
            placeholderTextColor="#A0AEC0"
            maxLength={14}
            keyboardType="numeric"
            autoCapitalize="none"
            value={cpf}
            onChangeText={(texto) => setCpf(mascaraCPF(texto))}
          />
        </View>

        {/* Campo Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.titulo}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: joao@empresa.com"
            placeholderTextColor="#A0AEC0"
            value={email}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={(texto) => setEmail(texto)}
          />
        </View>

        {/* Campo Cargo */}
        <View style={styles.inputGroup}>
          <Text style={styles.titulo}>Cargo</Text>

          {/* O Picker precisa ficar DENTRO da wrapper para pegar a borda/fundo */}
          <View style={styles.pickerWrapper}>

            <Picker
              style={styles.picker}
              selectedValue={cargo}
              onValueChange={(itemValue) => setCargo(itemValue)}
              dropdownIconColor="#4A5568">

              <Picker.Item label="Selecione um cargo" value="" color="#A0AEC0" />
              <Picker.Item label="Gerente" value="GERENTE" color="#2D3748" />
              <Picker.Item label="Funcionário" value="FUNCIONARIO" color="#2D3748" />
            </Picker>
          </View>
        </View>

        {/*feedback pro usuario*/}
        <Text style={styles.feedback}>{feedback}</Text>

        {/* Botão */}
        <TouchableOpacity
          style={styles.botao}
          onPress={criarUsuario}
        >
          <Text style={styles.botaoTexto}>Salvar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: "#F7FAFC",
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  headerContainer: {
    marginTop: '15%',
    marginBottom: '12%',
  },
  texto: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1A202C",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: "#718096",
    lineHeight: 22,
  },
  formContainer: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4A5568",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#FFFFFF",
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#2D3748",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  pickerWrapper: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    justifyContent: "center",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  picker: {
    height: 52,
    width: "100%",
  },
  botao: {
    backgroundColor: "#2563EB",
    height: 54,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  botaoTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  feedback: {
    fontWeight: '900',
    fontSize: 16,
    color: '#c30000',
    padding: 10,
  },
});
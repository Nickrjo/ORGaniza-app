import {View, Text, FlatList, TextInput} from "react-native";
import { styles } from "./InicioFuncionarioScreen";
import { useState, useCallback } from "react";
import CardServiços from "../componentes/CardServiços";
import { useFocusEffect } from "@react-navigation/native";
import { servicoService } from "../services/ServicoService";
import { ActivityIndicator } from "react-native";

export default function InicioGerenteScreen() {
   const [servicos, setServicos] = useState([]);
const [termoBusca, setTermoBusca] = useState('');
const [carregando, setCarregando] = useState(true);

useFocusEffect(
  useCallback(() => {
    carregarServicos();
  }, [])
);

async function carregarServicos() {
  setCarregando(true);

  try {
    const todosServicos = await servicoService.listarServicos();

    setServicos(todosServicos || []);

  } catch (error) {
    console.error("Erro ao carregar serviços:", error);
    setServicos([]);

  } finally {
    setCarregando(false);
  }
}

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
        <Text style={styles.titulo}>Tela Inicio do Gerente</Text>
        <Text style={styles.subtitulo}>Informações de serviços que precisam de atenção administrativa abaixo.</Text>
      </View>

      <View style={styles.CaixaDados}>
          <View style={styles.Dados} >
            <Text>Serviços agendados</Text>
            <Text style={styles.TextoDados}>10</Text>
          </View>
          <View style={styles.Dados} >
            <Text>Serviços concluidos</Text>
            <Text style={styles.TextoDados}>10</Text>
          </View>
        </View>
        
        <View style={styles.buscaContainer}>
                <TextInput 
                    style={styles.inputBusca}
                    placeholder='Buscar produtos'
                    value={termoBusca}
                    onChangeText={setTermoBusca}/>
            </View>

        <View style={styles.grafico}>
            {carregando ? (
  <ActivityIndicator
    size="large"
    color="#002257"
  />
) : (
  <View style={styles.grafico}>
    <FlatList
      data={servicosFiltrados}
      keyExtractor={(item, index) =>
        item.id?.toString() ||
        `${item.emailCliente}-${item.dataHora}-${index}`
      }
      renderItem={({ item }) => (
        <CardServiços
          emailCliente={item.emailCliente}
          dataHora={item.dataHora}
          endereco={item.endereco}
          status={item.status}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.textoListaVazia}>
          Não encontramos o serviço pesquisado.
        </Text>
      }
      contentContainerStyle={{ paddingBottom: 20 }}
      showsVerticalScrollIndicator={false}
    />
  </View>
)}
        </View>
    </View>
  )
}

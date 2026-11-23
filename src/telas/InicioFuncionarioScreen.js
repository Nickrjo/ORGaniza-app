import { View, Text, StyleSheet, TextInput, FlatList } from "react-native"; 
import CardServiços from "../componentes/CardServiços";
import { useState, useCallback } from "react";

import { useFocusEffect } from "@react-navigation/native";
import { servicoService } from "../services/ServicoService";
import { ActivityIndicator } from "react-native";

export default function InicioFuncionarioScreen() {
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
//Quando validação de login estiver concluida, chame o cpf do funcionario dentro de "jobs.cpf.includes('')"

  return (
    <View style={styles.container} >
      <View style={styles.headerContainer}>
        <Text style={styles.titulo}>Bem vindo "Nome do Funcionario"</Text>
        <Text style={styles.subtitulo}>Informações de serviços que você faz parte demonstradas abaixo.</Text>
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
                
                    
        
                <View style={styles.grafico}>
                    {carregando ? (
          <ActivityIndicator
            size="large"
            color="#002257"
          />
        ) : (
          <View style={styles.card}>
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

export const styles = StyleSheet.create({
  TextoDados: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 32,
  },
  CaixaDados: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    margin: '1.5vw',
    padding: '1vw',
    width: '60vw',
    height: '12vh',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: 10,
    width: '90%',
    height: '15%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  Dados: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40%',
  },
  container: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },
  headerContainer: {
    marginHorizontal: 24,
    marginTop: '20%',
    marginBottom: '2%',
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#002257',
    letterSpacing: -0.5,
  },
  subtitulo: {
    fontSize: 15,
    color: '#718096',
    lineHeight: 22,
    marginTop: 8,
    marginLeft: 2,
  },
    grafico: {
      width: '90%',
      borderRadius: 18,
      height: '40%',
      padding: 0,
      backgroundColor: '#ffffff',
      margin: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
      elevation: 2,
      alignItems: 'center',
    },
    card: {
      width: '90%',
      borderRadius: 18,
      height: '40%',
      padding: 0,
      backgroundColor: '#ffffff',
      margin: 6,
      borderColor: 'rgb(182, 199, 255)',
      borderWidth: 1,
    },
    textoBotaoCriarUsuario: {
    color: '#fff',
    padding: 5,
    margin: 3,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: -2 //pra centralizar mais o +

  },
  containerBotaoCriarUsuario: {
    height: 50,
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#002257',
    marginHorizontal: 5,
    marginVertical: 10,
    padding: 6,
    borderRadius: 12,

    shadowColor: '#002257',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buscaContainer: {
        padding: 14,
        backgroundColor: '#fff',
        borderRadius: 10,
        marginTop: 15,
        height: 65,
        width: 280,
    },
  
})


import {View, Text, FlatList, TextInput} from "react-native";
import { styles } from "./InicioFuncionarioScreen";
import { useState } from 'react';
import CardServiços from "../componentes/CardServiços";

export default function InicioGerenteScreen() {
   const JOBS = [
  { id: '1', cpf: '400.289.229-52', data: '07/09', hora: '13:45', local: 'R. Morais e Silva, 40', imagem: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqsPxUCn3pCyc4exD3d0jZyREmVvfB06GaoIPucVsRuWgbhonXSXg8EZp9&s=10' } },
  { id: '2', cpf: '777.007.171-67', data: '17/11', hora: '17:20', local: 'Av. Maracanã, 987', imagem: { uri: 'https://uploads.portas.com.br/2026/06/Modelo-de-Casa-Simples.png' } },
  { id: '3', cpf: '616.696.636-61', data: '20/10', hora: '20:00', local: 'Av. Maracanã, 987', imagem: { uri: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=200' } },
  { id: '4', cpf: '616.696.636-61', data: '29/02', hora: '14:20', local: 'Praia de Botafogo, 400', imagem: { uri: 'https://invexo.com.br/blog/wp-content/uploads/2021/06/Hamburgueria-da-Alf%C3%A2ndega-Ipanema.jpg' } },
  { id: '5', cpf: '400.289.229-52', data: '09/07', hora: '13:45', local: 'Rua Lauro Müller, 116', imagem: { uri: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/df/85/00/casa-de-festas.jpg?w=1200&h=-1&s=1' } },
  { id: '7', cpf: '777.007.171-67', data: '17/11', hora: '17:20', local: 'Av. Pastor Martin Luther King Jr., 126', imagem: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ulibusLbO4wJMVwQ4UT-i8NDy6oyaRM9H8K-8tOSA8BY3ezxAvWPXb8&s=10' } },
  { id: '8', cpf: '400.289.229-52', data: '20/10', hora: '20:00', local: 'Av. Dom Hélder Câmara, 5080', imagem: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ulibusLbO4wJMVwQ4UT-i8NDy6oyaRM9H8K-8tOSA8BY3ezxAvWPXb8&s=10' } },
  { id: '9', cpf: '616.696.636-61', data: '29/02', hora: '14:20', local: 'R. Ana Barbosa, 47', imagem: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5ulibusLbO4wJMVwQ4UT-i8NDy6oyaRM9H8K-8tOSA8BY3ezxAvWPXb8&s=10' } },
  
];

  const [termoBusca, setTermoBusca] = useState('');
    const serviçosFiltrados = JOBS.filter( (jobs) => jobs.local.toLowerCase().includes(termoBusca.toLowerCase()),
        (jobs) => jobs.cpf.replace(/-./g, "").includes(termoBusca.replace(/-./g, "")));
        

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
            <FlatList 
                data={serviçosFiltrados}
                keyExtractor={(item => item.id)}
                renderItem={({item}) => (<CardServiços cpf={item.cpf}
                                                      data={item.data}
                                                      hora={item.hora}
                                                      local={item.local}/>)}
                ListEmptyComponent={
                    <Text style={styles.textoListaVazia}>Não encontramos o Serviços pesquisado.</Text>
                }

                contentContainerStyle={{paddingBottom: 20}}
                showsVerticalScrollIndicator={false}
                numColumns={0}
                />
        </View>
    </View>
  )
}


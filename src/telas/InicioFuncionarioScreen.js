import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native"; 
import CardServiços from "../componentes/CardServiços";

export default function InicioFuncionarioScreen() {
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
  
    const serviçosFiltrados = JOBS.filter( (jobs) => jobs.cpf.includes('616.696.636-61'));
  
//Quando validação de login estiver concluida, chame o cpf do funcionario dentro de "jobs.cpf.includes('')"

  return (
    <View style={styles.container} >
      <View style={styles.headerContainer}>
        <Text style={styles.titulo}>Bem vindo "Nome do Funcionario"</Text>
        <Text style={styles.subtitulo}>Informações de serviços que você faz parte demonstradas abaixo.</Text>
      </View>

        <View style={styles.CaixaDados}>
          <View style={styles.Dados} >
            <Text>Serviços Agendados</Text>
            <Text style={styles.TextoDados}>10</Text>
          </View>
          <View style={styles.Dados} >
            <Text>Serviços concluidos</Text>
            <Text style={styles.TextoDados}>10</Text>
          </View>
        </View>

      <View style={styles.grafico} >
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

      <View style={styles.containerBotaoCriarUsuario}>
        <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.textoBotaoCriarUsuario}>Redefinir Senha</Text>
        </TouchableOpacity>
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
        padding: 16,
        backgroundColor: '#fff',
        borderRadius: 10,
        marginTop: 15,
        height: 75,
        width: 280,
    },
  
})

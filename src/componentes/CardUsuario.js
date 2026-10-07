
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function CardUsuario(props) {

  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Detalhes de Usuario', {cpfUsuario: props.cpf, estado: 'ler'})}      
      style={styles.card}>



      <View style={styles.infoContainer}>

        <View style={styles.fotoContainer}>
          <Image style={styles.foto} source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA9DiiryjRPXGItgMY6eFvYHhaKPkfCPkwbZf0FuYZ8w&s' }} />
        </View>

        <View style={styles.headerCard}>

          <Text style={styles.nome}>{props.nome}</Text>
          <Text style={styles.cpf}>CPF: {props.cpf}</Text>
          <Text style={styles.email}>Email: {props.email}</Text>
          <Text style={styles.cargo}>Cargo: {props.cargo}</Text>

        </View>

        <View style={styles.direitaContainer}>
          <View style={[styles.status, props.isAtivo ? styles.statusAtivo : styles.statusInativo]}>
            <Text style={styles.textoStatus}>Status: {props.isAtivo ? 'Ativo' : 'Inativo'}</Text>
          </View>

          <View style={styles.iconesContainer}>

            {/*icone editar*/}
            <TouchableOpacity style={styles.botao} activeOpacity={0.8} onPress={() => navigation.navigate('Detalhes de Usuario', { estado: 'editar', cpfUsuario: props.cpf })} >
              <Image style={styles.iconeEditar} source={require('../../assets/icone-editar.png')} />
            </TouchableOpacity>

            {/*icone excluir*/}
            <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('Detalhes de Usuario', { estado: 'excluir', cpfUsuario: props.cpf })}>
              <Image style={styles.iconeExcluir} source={require('../../assets/icone-lata-de-lixo.png')} />
            </TouchableOpacity>

          </View>
        </View>



      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  foto: {
    width: 60,
    height: 70,
    marginRight: 9,
    borderRadius: 5,
  },
  fotoContainer: {
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    // Sombra elegante
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  infoContainer: {
    flexDirection: 'row',
    alignContent: 'center',
  },
  headerCard: {
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 6,
  },
  nome: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  cpf: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6', // cor de destaque 
    marginBottom: 2,
  },
  cargo: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6', // cor de destaque 
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 1,
  },
  status: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  direitaContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  statusAtivo: {
    backgroundColor: '#DCFCE7', // Verde claro
  },
  statusInativo: {
    backgroundColor: '#FEE2E2', // Vermelho claro
  },
  textoStatus: {
    fontSize: 11,
    fontWeight: '700',
  },
  textoAtivo: {
    color: '#166534', // Verde escuro
  },
  textoInativo: {
    color: '#991B1B', // Vermelho escuro
  },
  iconesContainer: {
    flexDirection: 'row',
    marginTop: 6,
    alignItems: 'center',
  },
  iconeEditar: {
    width: 27,
    height: 27,
    marginHorizontal: 5,
    resizeMode: 'contain',
  },
  iconeExcluir: {
    width: 32,
    height: 32,
    marginHorizontal: 5,
    resizeMode: 'contain',
  },
  botao: {

    height: 54,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,

  },
});


//flexDirection - faz o elemento tomar apenas o espaço que ele realmente ocupa, em vez da linha toda
//props - atriutos que voce passa p/ o display ficar dinâmico
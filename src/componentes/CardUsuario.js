import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function CardUsuario(props) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => navigation.navigate('Detalhes de Usuario', { estado: 'ler', cpfUsuario: props.cpf })}
      style={styles.card}
    >
      <View style={styles.infoContainer}>
        <View style={styles.headerCard}>
          <Text style={styles.nome}>{props.nome}</Text>
          <Text style={styles.cpf}>CPF: {props.cpf}</Text>
          <Text style={styles.email}>{props.email}</Text>
          <Text style={styles.cargo}>Cargo: {props.cargo}</Text>
        </View>

        <View style={styles.direitaContainer}>
          <View style={[styles.status, props.isAtivo ? styles.statusAtivo : styles.statusInativo]}>
            <Text style={[styles.textoStatus, props.isAtivo ? styles.textoAtivo : styles.textoInativo]}>
              {props.isAtivo ? 'Ativo' : 'Inativo'}
            </Text>
          </View>

          <View style={styles.iconesContainer}>
            <TouchableOpacity
              style={styles.botaoIcone}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Detalhes de Usuario', { estado: 'editar', cpfUsuario: props.cpf })}
            >
              <Image style={styles.iconeEditar} source={require('../../assets/icone-editar.png')} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoIcone}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Detalhes de Usuario', { estado: 'excluir', cpfUsuario: props.cpf })}
            >
              <Image style={styles.iconeExcluir} source={require('../../assets/icone-lata-de-lixo.png')} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerCard: {
    flexDirection: 'column',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingRight: 8,
  },
  nome: {
    fontSize: 16,
    fontWeight: '800',
    color: '#002257',
    marginBottom: 4,
  },
  cpf: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 2,
  },
  cargo: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginTop: 2,
  },
  direitaContainer: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  status: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusAtivo: {
    backgroundColor: '#DCFCE7',
  },
  statusInativo: {
    backgroundColor: '#FEE2E2',
  },
  textoStatus: {
    fontSize: 11,
    fontWeight: '700',
  },
  textoAtivo: {
    color: '#166534',
  },
  textoInativo: {
    color: '#991B1B',
  },
  iconesContainer: {
    flexDirection: 'row',
    marginTop: 14,
    alignItems: 'center',
  },
  botaoIcone: {
    padding: 6,
    marginLeft: 6,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  iconeEditar: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  iconeExcluir: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
});
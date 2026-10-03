
import { View, Text, StyleSheet, Image } from 'react-native';

export default function CardUsuario(props) {
  return (
    <View style={styles.card}>

      <Image style={styles.imagem} source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSA9DiiryjRPXGItgMY6eFvYHhaKPkfCPkwbZf0FuYZ8w&s' }} />

      <View style={styles.infoContainer}>
        <View style={styles.headerCard}>
          <Text style={styles.nome}>{props.nome}</Text>

          <View style={[styles.badge, props.isAtivo ? styles.badgeAtivo : styles.badgeInativo]}>
            <Text style={styles.texto}>Status: {props.isAtivo ? 'Ativo' : 'Inativo'}</Text>
          </View>
        </View>

        <Text style={styles.email}>Email: {props.email}</Text>
        <Text style={styles.cargo}>Cargo: {props.cargo}</Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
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
    flexDirection: 'column',
  },
  headerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  nome: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  cargo: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6', // Azul de destaque para o cargo
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: '#64748B',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeAtivo: {
    backgroundColor: '#DCFCE7', // Verde claro
  },
  badgeInativo: {
    backgroundColor: '#FEE2E2', // Vermelho claro
  },
  textBadge: {
    fontSize: 11,
    fontWeight: '700',
  },
  textAtivo: {
    color: '#166534', // Verde escuro
  },
  textInativo: {
    color: '#991B1B', // Vermelho escuro
  },
});

//borderRadius - p/ ficar aquela curvinha no canto do retangulo
//flexDirection - faz o elemento tomar apenas o espaço que ele realmente ocupa, em vez da linha toda
//props - atriutos que voce passa p/ o display ficar dinâmico
import {View, Text, StyleSheet, Image} from 'react-native';

export default function CardServiços(props){
    return(
        <View style={styles.card}>
            <Image 
                style={styles.imagem} 
                source={props.imagem}/>
            <View style={styles.info}>
              <View>
                <Text style={styles.cpf}>{props.cpf}</Text>
                <Text style={styles.data}>{props.data}</Text>
              </View>
              <View>
                <Text style={styles.hora}>{props.hora}</Text>
                <Text style={styles.local}>{props.local}</Text>
                <View style={[styles.status, props.isAtivo ? styles.statusAtivo : styles.statusInativo]}>
                  <Text style={styles.textoStatus}>Status: {props.isAtivo ? 'Ativo' : 'Inativo'}</Text>
                </View>
              </View>
            </View>

            
        </View>
    )
}

const styles = StyleSheet.create({
    imagem: {
        width: 70, 
        height: 70, 
        marginRight: 12, 
        borderRadius: 8,
    }, 
    card: {
        backgroundColor: '#fff', 
        padding: 12, 
        marginBottom: 16,
        borderRadius: 8, 
        flexDirection: 'row', 
        elevation: 3, 
        width: 345
    }, 
    cpf: {
        fontSize: 18, 
        fontWeight: 'bold'
    },
    data:{
        fontSize: 16, 
        fontWeight: 'bold', 
        color: '#949494',
    },
    hora:{
      color: '#949494',
    },
    local: {
      color: '#949494',
    },
    info: {
        justifyContent: 'space-between',
        display: 'flex',
    },
    status: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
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
})

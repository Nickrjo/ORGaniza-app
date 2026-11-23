import { View, Text, StyleSheet } from 'react-native';


export default function CardServiços(props) {

  function formatarDataHora(valor) {
    if (!valor) return 'Data não informada';

    // Timestamp original do Firebase
    if (typeof valor.toDate === 'function') {
        return valor.toDate().toLocaleString('pt-BR');
    }

    // Timestamp recebido como objeto comum
    if (
        typeof valor === 'object' &&
        valor.seconds !== undefined
    ) {
        return new Date(valor.seconds * 1000)
            .toLocaleString('pt-BR');
    }

    // Texto ou data comum
    return String(valor);
  }

    return (
        <View style={styles.card}>
            <View style={styles.info}>
                <View>
                    <Text style={styles.cpf}>
                        {props.emailCliente}
                    </Text>

                    <Text style={styles.data}>
                      {formatarDataHora(props.dataHora)}
                    </Text>
                </View>

                <View>
                    <Text style={styles.local}>
                        {props.endereco}
                    </Text>

                    <View style={[
                        styles.status,
                        props.status?.toLowerCase() === 'concluído'
                            ? styles.statusAtivo
                            : styles.statusInativo
                    ]}>
                        <Text style={styles.textoStatus}>
                          Status: {String(props.status ?? 'Não informado')}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '80%',
        padding: 10,
        display: 'flex',
        flexDirection: 'row',
        
    },
    info: {
        
        justifyContent: 'space-between',
    },
    cpf: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#002257',
    },
    data: {
        fontSize: 14,
        color: '#666',
    },
    local: {
        fontSize: 14,
        color: '#606060',
    },
    status: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 5,
        borderWidth: 2,
    },
    statusAtivo: {
        backgroundColor: '#d0e0d0',
        borderColor: '#c0e0c0',
    },
    statusInativo: {
        backgroundColor: '#f0d0d0',
        borderColor: '#f0c0c0',
    },
    textoStatus: {
        fontSize: 12,
        fontWeight: 'bold',
    },
});

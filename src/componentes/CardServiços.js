import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function CardServiços({
    servico,
    emailCliente,
    dataHora,
    endereco,
    status,
    nomeResponsavel,
    cpfResponsavel,
    usuarioLogado
}) {
    const navigation = useNavigation();

    function formatarDataHora(valor) {
        if (!valor) return 'Data não informada';
        if (typeof valor.toDate === 'function') {
            return valor.toDate().toLocaleString('pt-BR');
        }
        if (typeof valor === 'object' && valor.seconds !== undefined) {
            return new Date(valor.seconds * 1000).toLocaleString('pt-BR');
        }
        return String(valor);
    }

    const isConcluido =
        (status || '').toLowerCase() === 'concluído' ||
        (status || '').toLowerCase() === 'concluido';

    function abrirDetalhes() {
        if (servico) {
            navigation.navigate('Detalhes de Servico', { servico, usuarioLogado });
        }
    }

    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={abrirDetalhes}>
            <View style={styles.topoRow}>
                <Text style={styles.cliente} numberOfLines={1}>
                    {emailCliente || 'Cliente não informado'}
                </Text>

                <View style={[styles.badge, isConcluido ? styles.badgeConcluido : styles.badgeAgendado]}>
                    <Text style={[styles.textoBadge, isConcluido ? styles.textoConcluido : styles.textoAgendado]}>
                        {status || 'Agendado'}
                    </Text>
                </View>
            </View>

            <Text style={styles.data}>{formatarDataHora(dataHora)}</Text>
            <Text style={styles.endereco} numberOfLines={2}>{endereco || 'Endereço não informado'}</Text>

            {(nomeResponsavel || cpfResponsavel) ? (
                <View style={styles.rodape}>
                    <Text style={styles.responsavel} numberOfLines={1}>
                        Resp.: {nomeResponsavel || 'Não identificado'}
                        {cpfResponsavel ? ` • CPF: ${cpfResponsavel}` : ''}
                    </Text>
                </View>
            ) : null}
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
    topoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
        gap: 8,
    },
    cliente: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: '#002257',
    },
    data: {
        fontSize: 13,
        fontWeight: '600',
        color: '#3B82F6',
        marginBottom: 4,
    },
    endereco: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 20,
    },
    rodape: {
        marginTop: 10,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    responsavel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeConcluido: {
        backgroundColor: '#DCFCE7',
    },
    badgeAgendado: {
        backgroundColor: '#FEF3C7',
    },
    textoBadge: {
        fontSize: 11,
        fontWeight: '700',
    },
    textoConcluido: {
        color: '#166534',
    },
    textoAgendado: {
        color: '#92400E',
    },
});
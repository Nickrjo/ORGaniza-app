import firestore from '@react-native-firebase/firestore';

const servicosCollection = firestore().collection('servicos');
export const servicoService = {
  async adicionarServico(dataHora, emailCliente, endereco, status) {
    try {
      const servicoNovo = await servicosCollection.add({
        dataHora: dataHora,
        emailCliente: emailCliente,
        endereco: endereco,
        status: status
      });
      console.log('Servico criado com id: ', usuarioNovo.id);
      return servicoNovo.id;

    } catch (error) {
      console.error('Erro ao adicionar servico: ', error);
      throw error;
    }
  },
  async buscarServico(id) { },
  async listarServico() { },
  async editarServico(id, novosDados) { },
  async excluirServico(id) { }
}
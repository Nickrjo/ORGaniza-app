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
  async buscarServico(id) {
    try {
      const servicoBuscado = await servicosCollection.doc(id).get();

      if (!servicoBuscado.exists()) {
        console.log('Não existe servico com esse id');
        return null;
      }

      return {
        id: servicoBuscado.id,
        ...servicoBuscado.data()
      };

    } catch (error) {
      console.error('Erro ao adicionar servico');
      throw error;
    }
  },

  async listarServicos() {

    try {
      const busca = servicosCollection.get();

      const listaServicos = busca.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      return listaServicos;
    } catch (error) {
      console.error('Erro ao listar servicos');
      throw error;
    }

  },
  async editarServico(id, novosDados) {

    try {
      await servicosCollection.doc(id).update(novosDados);
      console.log('Serviço editado');

    } catch (error) {
      console.error('Erro ao editar servico');
      throw error;
    }

  },
  async excluirServico(id) {
    try {
      await servicosCollection.doc(id).delete();
      console.log('Serviço excluido');
    } catch (error) {
      console.error('Erro ao listar servicos');
      throw error;
    }
  }
}
import firestore from '@react-native-firebase/firestore';

const tarefasCollection = firestore().collection('tarefas');
export const tarefaService = {

  async adicionarTarefa(servicoId, isConcluida, descricao) {

    try {
      const tarefaNova = await tarefasCollection.add({
        servicoId: servicoId,
        descricao: descricao,
        isConcluida: isConcluida
      })
      console.log('Tarefa criada com sucesso!');
      return tarefaNova.id;

    } catch (error) {
      console.error('Erro na criacao da tarefa');
      throw error;
    }

  },
  async adicionarTarefa(servicoId, isConcluida, descricao) {

    try {
      const tarefaNova = await tarefasCollection.add({
        servicoId: servicoId,
        descricao: descricao,
        isConcluida: isConcluida
      })
      console.log('Tarefa criada com sucesso!');
      return tarefaNova.id;

    } catch (error) {
      console.error('Erro na criacao da tarefa');
      throw error;
    }

  },

  async buscarTarefa(id) {
    try {
      const tarefaAchada = await tarefasCollection.doc(id).get();

      if (!tarefaAchada.exists()) {
        console.log('Não exite tarefa com esse id');
        return null;
      }

      //retornando todos os atributos
      return {
        id: tarefaAchada.id,
        ...tarefaAchada.data()
      };

    } catch (error) {
      console.error('Erro na busca');
      throw error;
    }

  },

  async listarTarefas() {

    try {
      const busca = await tarefasCollection.get();

      //botando no formato obj
      const listaTarefas = busca.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      return listaTarefas;
    } catch (error) {
      console.error('Erro ao listar tarefas');
    }

  },

  async editarTarefa(id, novosDados) {
    try {
      await tarefasCollection.doc(id).update(novosDados);
      console.log('Tarefa editada com sucesso');

    } catch (error) {
      console.error('Erro ao editar tarefa');
    }
  },
  async excluirTarefa(id) {
    try {
      await tarefasCollection.doc(id).delete();
      console.log('Tarefa excluida com sucesso');
    } catch (error) {
      console.error('Erro ao excluir tarefa');
    }
  }
}
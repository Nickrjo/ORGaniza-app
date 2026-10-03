import { db } from "./firebase";
import { where, collection, getDoc, getDocs, deleteDoc, updateDoc, addDoc, query, doc } from "firebase/firestore";




const tarefasCollection = collection(db, 'tarefas');
export const tarefaService = {

  async adicionarTarefa(servicoId, isConcluida, descricao) {

    try {

      //verificar se existe servico com esse id

      const tarefaNova = await addDoc(tarefasCollection, {
        servicoId: servicoId,
        descricao: descricao,
        isConcluida: isConcluida
      })

      console.log('Tarefa criada com sucesso!');
      return tarefaNova.id;

    } catch (error) {
      console.error('Erro na criacao da tarefa: ', error);
      throw error;
    }

  },

  //buscar tarefa pelo id do servico
  async buscarTarefa(idServico) {
    try {

      //verificar se servico com esse id existe
      const q = query(tarefasCollection, where('idServico', '==', idServico));
      const listaTarefas = await getDocs(q);

      if (listaTarefas.empty) {
        console.log('Não exitem tarefas nesse servico');
        return null;
      }

      //retornando todos os atributos
      return listaTarefas.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro na busca: ', error);
      throw error;
    }

  },

  async listarTarefas() {

    try {
      const todasTarefas = await getDocs(tarefasCollection);

      //botando no formato obj
      const listaTarefas = busca.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      return listaTarefas;
    } catch (error) {
      console.error('Erro ao listar tarefas: ', error);
    }

  },

  async editarTarefa(id, novosDados) {
    try {

      const tarefaRef = doc(db, 'tarefas', id);

      await updateDoc(tarefaRef, novosDados);

      console.log('Tarefa editada com sucesso');

    } catch (error) {
      console.error('Erro ao editar tarefa: ', error);
    }
  },

  async excluirTarefa(id) {
    try {
      const tarefaRef = doc(db, 'tarefas', id);

      await deleteDoc(tarefaRef);

      console.log('Tarefa excluida com sucesso');
    } catch (error) {
      console.error('Erro ao excluir tarefa: ', error);
    }
  }
}
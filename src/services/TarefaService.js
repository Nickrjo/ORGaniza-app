import { db } from "./firebase";
import { where, collection, getDocs, deleteDoc, updateDoc, addDoc, query, doc } from "firebase/firestore";

const tarefasCollection = collection(db, 'tarefas');

export const tarefaService = {
  async adicionarTarefa(servicoId, isConcluida, descricao) {
    try {
      const tarefaNova = await addDoc(tarefasCollection, {
        servicoId: servicoId,
        descricao: descricao,
        isConcluida: Boolean(isConcluida)
      });
      console.log('Tarefa criada com sucesso!');
      return tarefaNova.id;
    } catch (error) {
      console.error('Erro na criação da tarefa: ', error);
      throw error;
    }
  },

  async buscarTarefa(servicoId) {
    try {
      const q = query(tarefasCollection, where('servicoId', '==', servicoId));
      const listaTarefas = await getDocs(q);

      if (listaTarefas.empty) {
        return [];
      }

      return listaTarefas.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Erro na busca de tarefas: ', error);
      throw error;
    }
  },

  async listarTarefas() {
    try {
      const todasTarefas = await getDocs(tarefasCollection);
      return todasTarefas.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Erro ao listar tarefas: ', error);
      throw error;
    }
  },

  async editarTarefa(id, novosDados) {
    try {
      const tarefaRef = doc(db, 'tarefas', id);
      await updateDoc(tarefaRef, novosDados);
      console.log('Tarefa editada com sucesso');
    } catch (error) {
      console.error('Erro ao editar tarefa: ', error);
      throw error;
    }
  },

  async excluirTarefa(id) {
    try {
      const tarefaRef = doc(db, 'tarefas', id);
      await deleteDoc(tarefaRef);
      console.log('Tarefa excluída com sucesso');
    } catch (error) {
      console.error('Erro ao excluir tarefa: ', error);
      throw error;
    }
  }
};
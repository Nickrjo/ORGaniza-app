import { db } from './firebase';
import {
  addDoc,
  where,
  deleteDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  collection
} from 'firebase/firestore';

const servicosCollection = collection(db, 'servicos');

export const servicoService = {
  async adicionarServico(dataHora, emailCliente, endereco, status, idUsuarioResp) {
    try {
      const servicoNovo = await addDoc(servicosCollection, {
        dataHora: dataHora,
        emailCliente: emailCliente,
        endereco: endereco,
        status: status || 'Agendado',
        idUsuarioResp: idUsuarioResp || ''
      });
      console.log('Serviço criado com id: ', servicoNovo.id);
      return servicoNovo.id;
    } catch (error) {
      console.error('Erro ao adicionar serviço: ', error);
      throw error;
    }
  },

  async buscarServicoPorUsuario(idUsuarioResp) {
    try {
      const q = query(servicosCollection, where('idUsuarioResp', '==', idUsuarioResp));
      const listaServicos = await getDocs(q);

      if (listaServicos.empty) {
        return [];
      }

      return listaServicos.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Erro ao buscar serviço por id do responsável: ', error);
      throw error;
    }
  },

  async buscarServicoPorStatus(status) {
    try {
      const q = query(servicosCollection, where('status', '==', status));
      const listaServicos = await getDocs(q);

      if (listaServicos.empty) {
        return [];
      }

      return listaServicos.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Erro ao buscar serviço por status: ', error);
      throw error;
    }
  },

  async listarServicos() {
    try {
      const busca = await getDocs(servicosCollection);
      return busca.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Erro ao listar serviços: ', error);
      throw error;
    }
  },

  async editarServico(id, novosDados) {
    try {
      const servicoRef = doc(db, 'servicos', id);
      await updateDoc(servicoRef, novosDados);
      console.log('Serviço editado');
    } catch (error) {
      console.error('Erro ao editar serviço: ', error);
      throw error;
    }
  },

  async excluirServico(id) {
    try {
      const servicoRef = doc(db, 'servicos', id);
      await deleteDoc(servicoRef);
      console.log('Serviço excluído');
    } catch (error) {
      console.error('Erro ao excluir serviço: ', error);
      throw error;
    }
  }
};
import { db } from './firebase';
import { deleteDoc, getDocs, updateDoc, doc, getDoc, query, collection } from 'firebase/firestore';


const servicosCollection = collection(db, 'servicos');
export const servicoService = {

  async adicionarServico(dataHora, emailCliente, endereco, status, idUsuarioResp) {
    try {

      //verificar se existe usuario com esse id

      const servicoNovo = await addDoc(servicosCollection, {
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
      const q = query(servicosCollection, where('id', '===', id));
      const servicoBuscado = await getDoc(q);

      if (servicoBuscado.empty) {
        console.log('Não existe servico com esse id');
        return null;
      }

      return servicoBuscado.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar servico por seu id: ', error);
      throw error;
    }
  },

  //buscar por usuario resp
  async buscarServicoPorUsuario(idUsuarioResp) {

    try {
      const q = query(servicosCollection, where('idUsuarioResp', '===', idUsuarioResp));
      const listaServicos = await getDocs(q);

      if (listaServicos.empty) {
        console.log('Não existe servico vinculado a esse usuario');
        return null;
      }

      return listaServicos.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar servico por id do responsavel: ', error);
      throw error;
    }
  },

  //buscar por data
  async buscarServicoPorData(dataHora) {

    try {
      const q = query(servicosCollection, where('dataHora', '===', dataHora));
      const listaServicos = await getDocs(q);

      if (listaServicos.empty) {
        console.log('Não existe servico vinculado a esse usuario');
        return null;
      }

      return listaServicos.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar servico por dataHora: ', error);
      throw error;
    }
  },

  //buscar por status
  async buscarServicoPorStatus(status) {

    try {
      const q = query(servicosCollection, where('status', '===', status));
      const listaServicos = await getDocs(q);

      if (listaServicos.empty) {
        console.log('Não existe servico vinculado a esse usuario');
        return null;
      }

      return listaServicos.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar servico por status: ', error);
      throw error;
    }
  },

  async listarServicos() {

    try {

      const busca = await getDocs(servicosCollection);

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
      const servicoRef = doc(db, 'servicos', id);
      await updateDoc(servicoRef, novosDados);

      console.log('Serviço editado');

    } catch (error) {
      console.error('Erro ao editar servico');
      throw error;
    }

  },
  async excluirServico(id) {
    try {
      const servicoRef = doc(db, 'servicos', id);
      await deleteDoc(servicoRef);

      console.log('Serviço excluido');
    } catch (error) {
      console.error('Erro ao listar servicos');
      throw error;
    }
  }
}
import { db } from './firebase';
import { collection, query, where, getDocs, addDoc, doc, updateDoc, deleteDoc, } from 'firebase/firestore';



export const usuariosCollection = collection(db, 'usuarios');

export const usuarioService = {

  async adicionarUsuario(nome, email, cargo, isAtivo) {
    try {

      //p/ ter certeza q tá tudo padronizado
      nome = nome.toUpperCase();
      cargo = cargo.toUpperCase();

      const usuarioNovo = await addDoc(usuariosCollection, {
        nome: nome,
        email: email,
        isAtivo: isAtivo,
        cargo: cargo
      });
      console.log('Usuario criado com id: ', usuarioNovo.id);
      return usuarioNovo.id;

    } catch (error) {
      console.error('Erro ao adicionar usuario: ', error);
      throw error;
    }
  },

  async buscarUsuarioPorId(id) {
    try {

      const q = query(usuariosCollection, where('id', '==', id));
      const resultado = await getDoc(q);

      if (resultado.empty) {
        console.log('Nenhum usuário encontrado por nome.');
        return null;
      }

      //retornando todos os atributos
      return resultado.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário por id:', error);
      throw error;
    }
  },

  async buscarUsuarioNome(nome) {
    try {

      nome = nome.toUpperCase();
      console.log(nome);

      const q = query(usuariosCollection, where('nome', '==', nome));
      const listaResultados = await getDocs(q);

      if (listaResultados.empty) {
        console.log('Nenhum usuário encontrado por nome.');
        return null;
      }

      //retornando todos os atributos
      return listaResultados.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário por nome:', error);
      throw error;
    }
  },

  async buscarUsuarioEmail(email) {
    try {
      const q = query(usuariosCollection, where('email', '==', email));
      const listaResultados = await getDocs(q);

      if (listaResultados.empty) {
        console.log('Nenhum usuário encontrado por email.');
        return null;
      }

      //retornando todos os atributos
      return listaResultados.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário', error);
      throw error;
    }
  },
  async buscarUsuarioCargo(cargo) {
    try {

      cargo = cargo.toUpperCase();
      console.log(cargo);

      const q = query(usuariosCollection, where('cargo', '==', cargo));

      const listaResultados = await getDocs(q);

      if (listaResultados.empty) {
        console.log('Nenhum usuário encontrado por cargo.');
        return null;
      }

      //retornando todos os atributos
      return listaResultados.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário', error);
      throw error;
    }
  },

  //buscar por status
  async buscarUsuarioStatus(isAtivo) {
    try {

      let valorStatus = isAtivo;
      if (typeof isAtivo === 'string') {
        valorStatus = isAtivo.toLowerCase() === 'true';
      }

      const q = query(usuariosCollection, where('isAtivo', '==', valorStatus));

      const listaResultados = await getDocs(q);

      if (listaResultados.empty) {
        console.log('Nenhum usuário encontrado por status.');
        return [];
      }

      //retornando todos os atributos
      return listaResultados.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário: ', error);
      throw error;
    }
  },


  async listarUsuarios() {
    try {
      const buscaResultado = await getDocs(usuariosCollection); //pega toda a coleção

      //joga tudo para uma lista de objs
      const listaUsuarios = buscaResultado.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      //lista de objs
      return listaUsuarios;
    } catch (error) {
      console.error('Erro ao listar usuários:', error);
      throw error;
    }
  },

  async editarUsuario(id, novosDados) {
    try {

      if (novosDados.nome) novosDados.nome = novosDados.nome.toUpperCase();
      if (novosDados.cargo) novosDados.cargo = novosDados.cargo.toUpperCase();

      const usuarioRef = doc(db, 'usuarios', id)
      await updateDoc(usuarioRef, novosDados);
      console.log('Usuário atualizado com sucesso!');

    } catch (error) {

      console.error('Erro ao editar usuario: ', error);
      throw error;
    }
  },

  async excluirUsuario(id) {
    try {
      const usuarioRef = doc(db, 'usuarios', id);
      await deleteDoc(usuarioRef);
      console.log('Usuário deletado com sucesso!');
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      throw error;
    }
  }

}

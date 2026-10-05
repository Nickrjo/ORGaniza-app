import { db } from './firebase';
import { collection, query, where, getDocs, addDoc, doc, updateDoc, deleteDoc, getDoc} from 'firebase/firestore';

import { limparCpf, validarCpf } from '../componentes/OperacoesCPF';

export const usuariosCollection = collection(db, 'usuarios');


export const usuarioService = {

  async adicionarUsuario(cpf, nome, email, cargo, isAtivo) {
    try {

      //p/ ter certeza q tá tudo padronizado
      nome = nome.toUpperCase();
      cargo = cargo.toUpperCase();

      if (!validarCpf(cpf)) {
        console.log('CPF inválido! Tente novamente ');
        return;
      }

      const cpfLimpo = limparCpf(cpf);

      const usuarioNovo = await addDoc(usuariosCollection, {
        id: cpfLimpo,
        cpf: cpf,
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

  async buscarUsuarioPorCpf(cpf) {
    try {

      const q = query(usuariosCollection, where('cpf', '==', cpf));
      const resultado = await getDocs(q);

      if (resultado.empty) {
        console.log('Nenhum registro de usuário com esse cpf.');
        return null;
      }

      
      //precisa sempre retornar um array
      return resultado.docs.map (doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário por cpf:', error);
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

      //retornando um array com todos os atributos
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
  async buscarUsuarioStatus(status) {
    try {
      let isAtivo;
      status = status.toUpperCase();
      status = status.trim();
      
      if (status === 'ATIVO' || status === 'ATIVA') 
        isAtivo = true;
      else if (status === 'INATIVO' || status === 'INATIVA') 
        isAtivo = false;
      else {
        return;
      }

      const q = query(usuariosCollection, where('isAtivo', '==', isAtivo));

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

//LEMBRANDO Q O ID É O CPF LIMPO ( APENAS NUMS)
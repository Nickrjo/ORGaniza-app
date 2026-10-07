import { db } from './firebase';
import { collection, query, where, getDocs, addDoc, doc, updateDoc, deleteDoc, getDoc, setDoc } from 'firebase/firestore';

import { limparCpf, validarCpf } from '../componentes/OperacoesCPF';

const usuariosCollection = collection(db, 'usuarios');


export const usuarioService = {

  async adicionarUsuario(cpf, nome, email, cargo, isAtivo) {
    try {

      if (!validarCpf(cpf)) {
        throw new Error('CPF informado é inválido.');
      }

      //p/ ter certeza q tá tudo padronizado
      const nomeFormatado = String(nome).toUpperCase();
      const cargoFormatado = String(cargo).toUpperCase();

      const cpfLimpo = limparCpf(cpf);

      //settando o id para cpfLimpo
      const usuarioRef = doc(usuariosCollection, cpfLimpo);

      await setDoc(usuarioRef, {
        id: cpfLimpo,
        cpf: cpf,
        nome: nomeFormatado,
        email: email,
        isAtivo: isAtivo,
        cargo: cargoFormatado
      });
      console.log('Usuario criado com id: ', cpfLimpo);
      return cpfLimpo;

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
        return [];
      }


      //precisa sempre retornar um array
      return resultado.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

    } catch (error) {
      console.error('Erro ao buscar usuário por cpf:', error);
      throw error;
    }
  },

  async buscarUsuarioPorId(id) {
    try {

      const q = query(usuariosCollection, where('id', '==', id));
      const resultado = await getDocs(q);

      if (resultado.empty) {
        console.log('Nenhum registro de usuário com esse cpf.');
        return [];
      }


      //precisa sempre retornar um array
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

      const usuarioRef = doc(db, 'usuarios', id);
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
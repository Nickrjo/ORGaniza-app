import { db } from './firebase';
import { collection, query, where, getDocs, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { limparCpf, validarCpf } from '../componentes/OperacoesCPF';

const usuariosCollection = collection(db, 'usuarios');

export const usuarioService = {
  async adicionarUsuario(cpf, nome, email, cargo, isAtivo, senha = '') {
    try {
      if (!validarCpf(cpf)) {
        throw new Error('CPF informado é inválido.');
      }

      const nomeFormatado = String(nome).trim().toUpperCase();
      const cargoFormatado = String(cargo).trim().toUpperCase();
      const emailFormatado = String(email).trim().toLowerCase();
      const cpfLimpo = limparCpf(cpf);

      // Se não informar senha, usa os 6 primeiros dígitos do CPF como senha inicial
      const senhaFinal = senha.trim() ? senha.trim() : cpfLimpo.slice(0, 6);

      const usuarioRef = doc(usuariosCollection, cpfLimpo);

      await setDoc(usuarioRef, {
        id: cpfLimpo,
        cpf: cpf,
        nome: nomeFormatado,
        email: emailFormatado,
        senha: senhaFinal,
        isAtivo: Boolean(isAtivo),
        cargo: cargoFormatado
      });

      console.log('Usuário criado com id: ', cpfLimpo);
      return cpfLimpo;
    } catch (error) {
      console.error('Erro ao adicionar usuário: ', error);
      throw error;
    }
  },

  async buscarUsuarioPorCpf(cpf) {
    try {
      const q = query(usuariosCollection, where('cpf', '==', cpf));
      const resultado = await getDocs(q);
      if (resultado.empty) return [];
      return resultado.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar usuário por cpf:', error);
      throw error;
    }
  },

  async buscarUsuarioPorId(id) {
    try {
      const q = query(usuariosCollection, where('id', '==', id));
      const resultado = await getDocs(q);
      if (resultado.empty) return [];
      return resultado.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar usuário por id:', error);
      throw error;
    }
  },

  async buscarUsuarioNome(nome) {
    try {
      const q = query(usuariosCollection, where('nome', '==', nome.trim().toUpperCase()));
      const listaResultados = await getDocs(q);
      if (listaResultados.empty) return [];
      return listaResultados.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar usuário por nome:', error);
      throw error;
    }
  },

  async buscarUsuarioEmail(email) {
    try {
      const q = query(usuariosCollection, where('email', '==', email.trim().toLowerCase()));
      const listaResultados = await getDocs(q);
      if (listaResultados.empty) return [];
      return listaResultados.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar usuário por email:', error);
      throw error;
    }
  },

  async buscarUsuarioCargo(cargo) {
    try {
      const q = query(usuariosCollection, where('cargo', '==', cargo.trim().toUpperCase()));
      const listaResultados = await getDocs(q);
      if (listaResultados.empty) return [];
      return listaResultados.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar usuário por cargo:', error);
      throw error;
    }
  },

  async buscarUsuarioStatus(status) {
    try {
      let isAtivo;
      const st = status.toUpperCase().trim();

      if (st === 'ATIVO' || st === 'ATIVA') isAtivo = true;
      else if (st === 'INATIVO' || st === 'INATIVA') isAtivo = false;
      else return [];

      const q = query(usuariosCollection, where('isAtivo', '==', isAtivo));
      const listaResultados = await getDocs(q);
      if (listaResultados.empty) return [];
      return listaResultados.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao buscar usuário por status: ', error);
      throw error;
    }
  },

  async listarUsuarios() {
    try {
      const buscaResultado = await getDocs(usuariosCollection);
      return buscaResultado.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Erro ao listar usuários:', error);
      throw error;
    }
  },

  async editarUsuario(id, novosDados) {
    try {
      if (novosDados.nome) novosDados.nome = novosDados.nome.trim().toUpperCase();
      if (novosDados.cargo) novosDados.cargo = novosDados.cargo.trim().toUpperCase();
      if (novosDados.email) novosDados.email = novosDados.email.trim().toLowerCase();

      const usuarioRef = doc(db, 'usuarios', id);
      await updateDoc(usuarioRef, novosDados);
      console.log('Usuário atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao editar usuário: ', error);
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
};
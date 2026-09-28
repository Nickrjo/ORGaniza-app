import firestore from '@react-native-firebase/firestore';

const usuariosCollection = firestore().collection('usuarios');

export const usuarioService = {

  async adicionarUsuario(nome, email, cargo, isAtivo) {
    try {
      const usuarioNovo = await usuariosCollection.add({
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

  async buscarUsuario(id) {
    try {
      const usuarioAchado = await usuariosCollection.doc(id).get();

      if (usuarioAchado == null) {
        console.log('Nenhum usuário encontrado com este ID.');
        return null;
      }

      //retornando todos os atributos
      return {
        id: usuarioAchado.id,
        ...usuarioAchado.data()
      };

    } catch (error) {
      console.error('Erro ao buscar usuário por ID:', error);
      throw error;
    }
  },

  async listarUsuarios() {
    try {
      const buscaResultado = await usuariosCollection.get(); //pega toda a coleção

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
      await usuariosCollection.doc(id).update(novosDados);
      console.log('Usuário atualizado com sucesso!');

    } catch (error) {

      console.error('Erro ao editar usuario: ', error);
      throw error;
    }
  },

  async excluirUsuario(id) {
    try {
      await usuariosCollection.doc(id).delete();
      console.log('Usuário deletado com sucesso!');
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      throw error;
    }
  }

}

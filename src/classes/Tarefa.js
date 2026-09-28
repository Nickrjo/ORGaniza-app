import firestore from '@react-native-firebase/firestore';

const tarefasCollection = firestore().collection('tarefas');
export const tarefaService = {
  async adicionarTarefa(servicoId, isConcluida, descricao) {

  },
  async buscarTarefa(id) { },
  async listarTarefa() { },
  async editarTarefa(id, novosDados) { },
  async excluirTarefa(id) { }
}
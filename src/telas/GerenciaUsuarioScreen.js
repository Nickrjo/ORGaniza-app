//só Gerentes acessam

import { Text, TextInput, StyleSheet, TouchableOpacity, Image, View, ScrollView } from "react-native";
import { useState } from "react";

export default function GerenciaUsuarioScreen({ navigation }) {
  const [pesquisa, setPesquisa] = useState('');

  return (
    <View style={styles.container}>

      <View>
        <TextInput
          placeholder='Pesquisar por {filtro selecionado}'
          value={pesquisa}
          onChangeText={setPesquisa}>
        </TextInput>

        <Image source={''} />
      </View>

      <TouchableOpacity style={styles.containerBotaoFlutuante} onPress={() => navigation.navigate('Criacao de Usuario')}>
        <Text style={styles.textoBotaoFlutuante}>+</Text>

      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#f5f5f5', height: '100%', width: '100%'
  },
  containerBotaoFlutuante: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: '8%',   // Posição horizontal e vertical na tela
    bottom: '10%',
    elevation: 10,
    backgroundColor: '#000',
    borderRadius: 30,
    width: 60,
    height: 60,
  },
  textoBotaoFlutuante: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#02eeff',
  }
})

// ========== Elementos da Tela ==============

//headerShown c/ seta de voltar(esq)✅, titulo da pagina✅ e menu hamburguer(dir) p/ outras telas

//inputText + icone de filtro (comboBox de pesquisa: por nome, cargo ou email)

//botão de criar fixado no canto inferior direito ✅
//cards c/ nome, cargo e email, icone lapis (editar) e lixeira


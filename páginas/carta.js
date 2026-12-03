
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

export default function Carta() {
  const [revelada, setRevelada] = useState(false);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >
      <Text style={styles.subtitulo}>CORRESPONDÊNCIA OFICIAL</Text>

      <Text style={styles.titulo}>
        Uma surpresa espera por você...
      </Text>

      <View style={styles.envelope}>
        <Text style={styles.iconeEnvelope}>✉</Text>

        <Text style={styles.nomeEscola}>
          ESCOLA DE MAGIA E BRUXARIA
        </Text>

        <Text style={styles.hogwarts}>HOGWARTS</Text>

        <View style={styles.linha} />

        <Text style={styles.endereco}>
          Castelo de Hogwarts{'\n'}
          Terras Altas da Escócia
        </Text>

        <Pressable
          style={styles.selo}
          onPress={() => setRevelada(!revelada)}
        >
          <Text style={styles.seloTexto}>H</Text>
        </Pressable>
      </View>

      {!revelada ? (
        <View style={styles.convite}>
          <Text style={styles.textoConvite}>
            Uma carta foi enviada especialmente para você.
          </Text>

          <Text style={styles.instrucao}>
            Toque no selo para descobrir o que está escrito.
          </Text>

          <Pressable
            style={styles.botao}
            onPress={() => setRevelada(true)}
          >
            <Text style={styles.textoBotao}>
              ABRIR MINHA CARTA
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.pergaminho}>
          <Text style={styles.tituloCarta}>
            HOGWARTS
          </Text>

          <Text style={styles.linhaCarta}>
            Escola de Magia e Bruxaria
          </Text>

          <View style={styles.divisor} />

          <Text style={styles.saudaçao}>
            Prezado(a) estudante,
          </Text>

          <Text style={styles.textoCarta}>
            Temos o prazer de informar que você foi
            aceito(a) na Escola de Magia e Bruxaria de
            Hogwarts.
          </Text>

          <Text style={styles.textoCarta}>
            As aulas terão início no dia 1º de setembro.
            Estamos aguardando sua chegada para um novo
            ano repleto de descobertas, magia e aventuras.
          </Text>

          <Text style={styles.textoCarta}>
            Em breve, você receberá mais informações
            sobre seus materiais e sua jornada em nossa
            escola.
          </Text>

          <Text style={styles.assinatura}>
            Atenciosamente,
          </Text>

          <Text style={styles.diretora}>
            Direção de Hogwarts
          </Text>

          <Pressable
            style={styles.botaoFechar}
            onPress={() => setRevelada(false)}
          >
            <Text style={styles.textoBotao}>
              GUARDAR CARTA
            </Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#17130F',
  },

  conteudo: {
    padding: 22,
    alignItems: 'center',
    paddingBottom: 45,
  },

  subtitulo: {
    color: '#B99A62',
    fontSize: 11,
    letterSpacing: 4,
    marginTop: 20,
    textAlign: 'center',
  },

  titulo: {
    color: '#E9DDC8',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 30,
  },

  envelope: {
    width: '100%',
    backgroundColor: '#D8C49B',
    padding: 25,
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 5,
    borderColor: '#A88B5D',
    elevation: 8,
  },

  iconeEnvelope: {
    fontSize: 35,
    color: '#694B2B',
    marginBottom: 15,
  },

  nomeEscola: {
    color: '#57432C',
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
  },

  hogwarts: {
    color: '#3C2C1D',
    fontSize: 29,
    fontWeight: 'bold',
    letterSpacing: 5,
    marginTop: 8,
  },

  linha: {
    width: '80%',
    height: 1,
    backgroundColor: '#8B704A',
    marginVertical: 18,
  },

  endereco: {
    color: '#57432C',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 22,
  },

  selo: {
    backgroundColor: '#792D29',
    width: 65,
    height: 65,
    borderRadius: 40,
    marginTop: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#A65B4C',
    elevation: 5,
  },

  seloTexto: {
    color: '#E8CDA0',
    fontSize: 30,
    fontWeight: 'bold',
  },

  convite: {
    marginTop: 30,
    alignItems: 'center',
  },

  textoConvite: {
    color: '#E9DDC8',
    fontSize: 17,
    textAlign: 'center',
  },

  instrucao: {
    color: '#B8A68A',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
  },

  botao: {
    backgroundColor: '#75603D',
    padding: 16,
    borderRadius: 5,
    marginTop: 25,
    width: '100%',
    alignItems: 'center',
  },

  textoBotao: {
    color: '#F3E7D0',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  pergaminho: {
    backgroundColor: '#E4D2AC',
    width: '100%',
    padding: 25,
    marginTop: 30,
    borderWidth: 5,
    borderColor: '#AD9163',
    borderRadius: 4,
  },

  tituloCarta: {
    color: '#49351F',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 4,
  },

  linhaCarta: {
    color: '#705536',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
    fontStyle: 'italic',
  },

  divisor: {
    height: 1,
    backgroundColor: '#9D8055',
    marginVertical: 20,
  },

  saudaçao: {
    color: '#49351F',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  textoCarta: {
    color: '#49351F',
    fontSize: 15,
    lineHeight: 25,
    textAlign: 'justify',
    marginBottom: 15,
  },

  assinatura: {
    color: '#49351F',
    fontSize: 14,
    marginTop: 15,
  },

  diretora: {
    color: '#49351F',
    fontSize: 18,
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginTop: 8,
  },

  botaoFechar: {
    backgroundColor: '#75603D',
    padding: 15,
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 25,
  },
});

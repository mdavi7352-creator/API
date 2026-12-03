
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

const CORES = {
  fundo: '#17130F',
  painel: '#2A2119',
  painelClaro: '#35291E',
  dourado: '#B99A62',
  douradoClaro: '#D6BD8B',
  douradoEscuro: '#75603D',
  texto: '#E9DDC8',
  textoSecundario: '#B8A68A',
  textoFraco: '#81725F',
  linha: '#59452F',
};

const perguntas = [
  {
    pergunta: 'Qual característica você mais valoriza?',
    alternativas: [
      { texto: 'Coragem para enfrentar desafios', casa: 'Grifinória' },
      { texto: 'Lealdade às pessoas que amo', casa: 'Lufa-Lufa' },
      { texto: 'Inteligência e conhecimento', casa: 'Corvinal' },
      { texto: 'Ambição para conquistar meus objetivos', casa: 'Sonserina' },
    ],
  },
  {
    pergunta: 'Você encontra uma situação difícil. O que faz?',
    alternativas: [
      { texto: 'Enfrento o problema sem medo', casa: 'Grifinória' },
      { texto: 'Peço ajuda e trabalho em equipe', casa: 'Lufa-Lufa' },
      { texto: 'Analiso todas as possibilidades', casa: 'Corvinal' },
      { texto: 'Procuro a estratégia mais eficiente', casa: 'Sonserina' },
    ],
  },
  {
    pergunta: 'Qual seria seu maior desejo em Hogwarts?',
    alternativas: [
      { texto: 'Viver grandes aventuras', casa: 'Grifinória' },
      { texto: 'Fazer amizades verdadeiras', casa: 'Lufa-Lufa' },
      { texto: 'Aprender todos os feitiços possíveis', casa: 'Corvinal' },
      { texto: 'Me tornar um bruxo poderoso', casa: 'Sonserina' },
    ],
  },
  {
    pergunta: 'Qual animal você escolheria como companheiro?',
    alternativas: [
      { texto: 'Um leão', casa: 'Grifinória' },
      { texto: 'Um texugo', casa: 'Lufa-Lufa' },
      { texto: 'Uma águia', casa: 'Corvinal' },
      { texto: 'Uma serpente', casa: 'Sonserina' },
    ],
  },
  {
    pergunta: 'O que as pessoas mais admiram em você?',
    alternativas: [
      { texto: 'Minha coragem e determinação', casa: 'Grifinória' },
      { texto: 'Minha bondade e companheirismo', casa: 'Lufa-Lufa' },
      { texto: 'Minha criatividade e inteligência', casa: 'Corvinal' },
      { texto: 'Minha liderança e confiança', casa: 'Sonserina' },
    ],
  },
];

const casas = {
  Grifinória: {
    simbolo: '🦁',
    cor: '#713D35',
    corSecundaria: '#D6BD8B',
    frase: 'Sua coragem é sua maior força.',
    descricao:
      'Você é uma pessoa corajosa, determinada e que não tem medo de enfrentar desafios. Valoriza a justiça e está sempre disposto a defender quem ama.',
    qualidade: 'Coragem, bravura e determinação',
    animal: 'Leão',
    fundador: 'Godric Gryffindor',
    lema: 'A bravura encontra seu caminho mesmo nas horas mais sombrias.',
  },

  'Lufa-Lufa': {
    simbolo: '🦡',
    cor: '#927A43',
    corSecundaria: '#E2C979',
    frase: 'Seu coração é sua maior magia.',
    descricao:
      'Você é uma pessoa leal, paciente e dedicada. Valoriza a amizade, a honestidade e acredita que todos merecem respeito.',
    qualidade: 'Lealdade, paciência e bondade',
    animal: 'Texugo',
    fundador: 'Helga Hufflepuff',
    lema: 'A verdadeira força também se encontra na gentileza.',
  },

  Corvinal: {
    simbolo: '🦅',
    cor: '#3D4C5D',
    corSecundaria: '#A9C6E5',
    frase: 'Sua mente é seu maior poder.',
    descricao:
      'Você é uma pessoa criativa, inteligente e curiosa. Está sempre buscando aprender coisas novas e encontrar soluções diferentes.',
    qualidade: 'Sabedoria, criatividade e inteligência',
    animal: 'Águia',
    fundador: 'Rowena Ravenclaw',
    lema: 'Uma mente curiosa nunca deixa de descobrir.',
  },

  Sonserina: {
    simbolo: '🐍',
    cor: '#42513B',
    corSecundaria: '#A6C7AE',
    frase: 'Sua ambição é sua maior força.',
    descricao:
      'Você é uma pessoa determinada, estratégica e ambiciosa. Sabe o que deseja e não desiste facilmente dos seus objetivos.',
    qualidade: 'Ambição, liderança e determinação',
    animal: 'Serpente',
    fundador: 'Salazar Slytherin',
    lema: 'Grandes destinos são construídos por aqueles que ousam.',
  },
};

const pontuacaoInicial = {
  Grifinória: 0,
  'Lufa-Lufa': 0,
  Corvinal: 0,
  Sonserina: 0,
};

export default function Quiz({ voltar }) {
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [pontuacao, setPontuacao] = useState(pontuacaoInicial);
  const [resultado, setResultado] = useState(null);

  const responder = (casaEscolhida) => {
    const novaPontuacao = {
      ...pontuacao,
      [casaEscolhida]: pontuacao[casaEscolhida] + 1,
    };

    setPontuacao(novaPontuacao);

    if (perguntaAtual + 1 < perguntas.length) {
      setPerguntaAtual(perguntaAtual + 1);
    } else {
      const maiorPontuacao = Math.max(
        ...Object.values(novaPontuacao)
      );

      const empatadas = Object.keys(novaPontuacao).filter(
        (casa) => novaPontuacao[casa] === maiorPontuacao
      );

      const casaFinal =
        empatadas[Math.floor(Math.random() * empatadas.length)];

      setResultado(casaFinal);
    }
  };

  const reiniciar = () => {
    setPerguntaAtual(0);
    setPontuacao({ ...pontuacaoInicial });
    setResultado(null);
  };

  const voltarPagina = () => {
    if (voltar) {
      voltar();
    } else {
      reiniciar();
    }
  };

  // ---------------------------------------------
  // RESULTADO
  // ---------------------------------------------

  if (resultado) {
    const casa = casas[resultado];

    return (
      <ScrollView
        style={styles.tela}
        contentContainerStyle={styles.containerResultado}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.miniTitulo}>
          HOGWARTS • CERIMÔNIA DE SELEÇÃO
        </Text>

        <View style={styles.linhaOrnamental}>
          <Text style={styles.ornamento}>❧ ✧ ❧</Text>
        </View>

        <Text style={styles.resultadoPequeno}>
          O CHAPÉU SELETOR DECIDIU...
        </Text>

        <Text style={styles.chapeu}>♧</Text>

        <Text style={styles.parabens}>
          SEU DESTINO FOI REVELADO
        </Text>

        <Text style={styles.resultadoTitulo}>
          Sua casa será
        </Text>

        <View
          style={[
            styles.emblemaResultado,
            { borderColor: casa.corSecundaria },
          ]}
        >
          <View
            style={[
              styles.emblemaInterior,
              { borderColor: casa.cor },
            ]}
          >
            <Text
              style={[
                styles.simboloCasa,
                { color: casa.corSecundaria },
              ]}
            >
              {casa.simbolo}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.nomeCasa,
            { color: casa.corSecundaria },
          ]}
        >
          {resultado.toUpperCase()}
        </Text>

        <Text style={styles.lemaCasa}>
          {casa.lema}
        </Text>

        <View
          style={[
            styles.cardResultado,
            { borderColor: casa.corSecundaria },
          ]}
        >
          <Text
            style={[
              styles.fraseCasa,
              { color: casa.corSecundaria },
            ]}
          >
            {casa.frase}
          </Text>

          <Text style={styles.descricaoResultado}>
            {casa.descricao}
          </Text>

          <View style={styles.divisorResultado}>
            <Text style={styles.ornamento}>✧</Text>
          </View>

          <Text style={styles.infoTitulo}>
            ✦  QUALIDADES
          </Text>
          <Text style={styles.infoTexto}>
            {casa.qualidade}
          </Text>

          <Text style={styles.infoTitulo}>
            ✦  ANIMAL SÍMBOLO
          </Text>
          <Text style={styles.infoTexto}>
            {casa.animal}
          </Text>

          <Text style={styles.infoTitulo}>
            ✦  FUNDADOR
          </Text>
          <Text style={styles.infoTexto}>
            {casa.fundador}
          </Text>
        </View>

        <Text style={styles.mensagemFinal}>
          Que sua jornada em Hogwarts seja extraordinária.
        </Text>

        <View style={styles.linhaOrnamental}>
          <Text style={styles.ornamento}>❧ ✧ ❧</Text>
        </View>

        <Pressable
          style={styles.botaoPrincipal}
          onPress={reiniciar}
        >
          <Text style={styles.botaoPrincipalTexto}>
            ↻  REFAZER O TESTE
          </Text>
        </Pressable>

        <Pressable
          style={styles.botaoVoltar}
          onPress={voltarPagina}
        >
          <Text style={styles.botaoVoltarTexto}>
            ←  VOLTAR AO INÍCIO
          </Text>
        </Pressable>
      </ScrollView>
    );
  }

  // ---------------------------------------------
  // PERGUNTAS
  // ---------------------------------------------

  const pergunta = perguntas[perguntaAtual];
  const progresso = ((perguntaAtual + 1) / perguntas.length) * 100;

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.miniTitulo}>
        HOGWARTS • CERIMÔNIA DE SELEÇÃO
      </Text>

      <View style={styles.linhaOrnamental}>
        <Text style={styles.ornamento}>❧ ✧ ❧</Text>
      </View>

      <Text style={styles.logo}>
        O CHAPÉU SELETOR
      </Text>

      <Text style={styles.subtitulo}>
        "A mente não é o único lugar onde a magia acontece."
      </Text>

      <View style={styles.chapeuContainer}>
        <Text style={styles.chapeuGrande}>♧</Text>
        <Text style={styles.chapeuLegenda}>
          ESCUTE O QUE SEU CORAÇÃO TEM A DIZER
        </Text>
      </View>

      <View style={styles.progressoContainer}>
        <View style={styles.progressoCabecalho}>
          <Text style={styles.contador}>
            PERGUNTA {String(perguntaAtual + 1).padStart(2, '0')}
          </Text>

          <Text style={styles.contador}>
            0{perguntas.length}
          </Text>
        </View>

        <View style={styles.barraFundo}>
          <View
            style={[
              styles.barraProgresso,
              { width: `${progresso}%` },
            ]}
          />
        </View>

        <Text style={styles.progressoTexto}>
          {Math.round(progresso)}% DA CERIMÔNIA CONCLUÍDA
        </Text>
      </View>

      <View style={styles.cardPergunta}>
        <Text style={styles.perguntaLegenda}>
          ✦  UMA QUESTÃO PARA SUA ALMA
        </Text>

        <Text style={styles.pergunta}>
          {pergunta.pergunta}
        </Text>

        <View style={styles.linhaPergunta} />

        <Text style={styles.instrucao}>
          Escolha com sabedoria. Não existem respostas erradas.
        </Text>
      </View>

      <Text style={styles.alternativasTitulo}>
        ESCOLHA SEU CAMINHO
      </Text>

      {pergunta.alternativas.map((alternativa, index) => (
        <Pressable
          key={index}
          style={({ pressed }) => [
            styles.alternativa,
            pressed && styles.alternativaPressionada,
          ]}
          onPress={() => responder(alternativa.casa)}
        >
          <View style={styles.letraContainer}>
            <Text style={styles.letra}>
              {String.fromCharCode(65 + index)}
            </Text>
          </View>

          <Text style={styles.textoAlternativa}>
            {alternativa.texto}
          </Text>

          <Text style={styles.seta}>›</Text>
        </Pressable>
      ))}

      <View style={styles.aviso}>
        <Text style={styles.avisoOrnamento}>✧</Text>

        <Text style={styles.avisoTexto}>
          O Chapéu Seletor observa suas escolhas.
          Responda com sinceridade e descubra onde
          sua história em Hogwarts começa.
        </Text>
      </View>

      <Pressable
        style={styles.botaoVoltar}
        onPress={voltarPagina}
      >
        <Text style={styles.botaoVoltarTexto}>
          ←  VOLTAR AO INÍCIO
        </Text>
      </Pressable>

      <View style={styles.rodape}>
        <Text style={styles.rodapeOrnamento}>❧ ✧ ❧</Text>
        <Text style={styles.rodapeTitulo}>
          WIZARD WORLD
        </Text>
        <Text style={styles.rodapeTexto}>
          O conhecimento é a mais antiga das magias.
        </Text>
      </View>
    </ScrollView>
  );
}

// ---------------------------------------------
// ESTILOS
// ---------------------------------------------

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },

  container: {
    flexGrow: 1,
    padding: 21,
    paddingBottom: 40,
  },

  miniTitulo: {
    color: CORES.dourado,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 12,
  },

  linhaOrnamental: {
    alignItems: 'center',
    marginVertical: 17,
  },

  ornamento: {
    color: CORES.dourado,
    fontSize: 20,
  },

  logo: {
    color: CORES.douradoClaro,
    fontSize: 27,
    fontWeight: '300',
    textAlign: 'center',
    letterSpacing: 3,
  },

  subtitulo: {
    color: CORES.textoSecundario,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 21,
    fontStyle: 'italic',
    marginTop: 12,
  },

  chapeuContainer: {
    alignItems: 'center',
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    paddingVertical: 20,
    marginTop: 25,
    marginBottom: 26,
  },

  chapeuGrande: {
    color: CORES.dourado,
    fontSize: 65,
  },

  chapeuLegenda: {
    color: CORES.textoFraco,
    fontSize: 8,
    letterSpacing: 1.5,
    marginTop: 12,
    textAlign: 'center',
  },

  progressoContainer: {
    marginBottom: 25,
  },

  progressoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  contador: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
  },

  barraFundo: {
    width: '100%',
    height: 5,
    backgroundColor: '#35291E',
    overflow: 'hidden',
  },

  barraProgresso: {
    height: '100%',
    backgroundColor: CORES.dourado,
  },

  progressoTexto: {
    color: CORES.textoFraco,
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 9,
    textAlign: 'right',
  },

  cardPergunta: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.douradoEscuro,
    padding: 22,
    marginBottom: 23,
  },

  perguntaLegenda: {
    color: CORES.dourado,
    fontSize: 9,
    letterSpacing: 1.5,
    marginBottom: 18,
  },

  pergunta: {
    color: CORES.texto,
    fontSize: 23,
    fontWeight: '300',
    lineHeight: 33,
  },

  linhaPergunta: {
    height: 1,
    backgroundColor: CORES.linha,
    marginVertical: 19,
  },

  instrucao: {
    color: CORES.textoSecundario,
    fontSize: 11,
    lineHeight: 19,
    fontStyle: 'italic',
  },

  alternativasTitulo: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 14,
  },

  alternativa: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    padding: 15,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
  },

  alternativaPressionada: {
    backgroundColor: CORES.painelClaro,
    borderColor: CORES.dourado,
  },

  letraContainer: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: CORES.douradoEscuro,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  letra: {
    color: CORES.douradoClaro,
    fontSize: 13,
    fontWeight: 'bold',
  },

  textoAlternativa: {
    color: CORES.texto,
    fontSize: 12,
    lineHeight: 20,
    flex: 1,
  },

  seta: {
    color: CORES.dourado,
    fontSize: 25,
    marginLeft: 8,
  },

  aviso: {
    backgroundColor: '#211A14',
    borderWidth: 1,
    borderColor: CORES.linha,
    padding: 18,
    marginTop: 15,
    alignItems: 'center',
  },

  avisoOrnamento: {
    color: CORES.dourado,
    fontSize: 22,
    marginBottom: 9,
  },

  avisoTexto: {
    color: CORES.textoSecundario,
    fontSize: 11,
    lineHeight: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },

  botaoVoltar: {
    borderWidth: 1,
    borderColor: CORES.douradoEscuro,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
  },

  botaoVoltarTexto: {
    color: CORES.douradoClaro,
    fontSize: 10,
    letterSpacing: 1.5,
  },

  rodape: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 12,
  },

  rodapeOrnamento: {
    color: CORES.dourado,
    fontSize: 19,
    marginBottom: 10,
  },

  rodapeTitulo: {
    color: CORES.douradoClaro,
    fontSize: 11,
    letterSpacing: 4,
  },

  rodapeTexto: {
    color: CORES.textoFraco,
    fontSize: 10,
    fontStyle: 'italic',
    marginTop: 8,
    textAlign: 'center',
  },

  // Resultado

  containerResultado: {
    flexGrow: 1,
    padding: 21,
    paddingBottom: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultadoPequeno: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 15,
  },

  chapeu: {
    color: CORES.dourado,
    fontSize: 68,
    marginVertical: 20,
  },

  parabens: {
    color: CORES.textoSecundario,
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
  },

  resultadoTitulo: {
    color: CORES.texto,
    fontSize: 20,
    fontWeight: '300',
    marginTop: 17,
  },

  emblemaResultado: {
    width: 130,
    height: 150,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 18,
    padding: 8,
  },

  emblemaInterior: {
    width: '100%',
    height: '100%',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CORES.painel,
  },

  simboloCasa: {
    fontSize: 65,
  },

  nomeCasa: {
    fontSize: 31,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },

  lemaCasa: {
    color: CORES.textoSecundario,
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 12,
    marginBottom: 24,
  },

  cardResultado: {
    backgroundColor: CORES.painel,
    width: '100%',
    borderWidth: 1,
    padding: 21,
    marginBottom: 17,
  },

  fraseCasa: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
    lineHeight: 26,
    marginBottom: 15,
  },

  descricaoResultado: {
    color: CORES.textoSecundario,
    fontSize: 12,
    lineHeight: 22,
    textAlign: 'center',
  },

  divisorResultado: {
    alignItems: 'center',
    marginVertical: 19,
  },

  infoTitulo: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 1.5,
    marginTop: 14,
    marginBottom: 7,
  },

  infoTexto: {
    color: CORES.texto,
    fontSize: 12,
    lineHeight: 20,
  },

  mensagemFinal: {
    color: CORES.douradoClaro,
    fontSize: 13,
    lineHeight: 22,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10,
  },

  botaoPrincipal: {
    backgroundColor: CORES.dourado,
    width: '100%',
    padding: 17,
    alignItems: 'center',
    marginTop: 8,
  },

  botaoPrincipalTexto: {
    color: CORES.fundo,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
});

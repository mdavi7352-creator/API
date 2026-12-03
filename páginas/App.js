import React, { useState, useEffect, useRef } from 'react';

import {
  Alert,
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Animated,
  Easing,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import Quiz from './quiz';
import Carta from './carta';

// CONFIGURAÇÕES

const URL_BASE = 'https://potterapi-fedeperin.vercel.app/pt/characters';

const CORES = {
  fundo: '#17130F',
  fundoSecundario: '#211A14',
  painel: '#2A2119',
  painelClaro: '#35291E',
  dourado: '#B99A62',
  douradoClaro: '#D6BD8B',
  douradoEscuro: '#75603D',
  texto: '#E9DDC8',
  textoSecundario: '#B8A68A',
  textoFraco: '#81725F',
  linha: '#59452F',
  vermelho: '#743D35',
  verde: '#42513B',
  azul: '#3D4C5D',
  amarelo: '#A58A4E',
};
// --------------------------------------------------
// ANIMAÇÃO DE CARREGAMENTO
// --------------------------------------------------

function MagicLoading() {
  const rotacao = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacao = Animated.loop(
      Animated.timing(rotacao, {
        toValue: 1,
        duration: 2200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animacao.start();

    return () => animacao.stop();
  }, [rotacao]);

  const spin = rotacao.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.loadingContainer}>
      <Animated.Text
        style={[
          styles.loadingSimbolo,
          { transform: [{ rotate: spin }] },
        ]}
      >
        ✧
      </Animated.Text>

      <Text style={styles.loadingTexto}>
        Consultando os arquivos mágicos...
      </Text>
    </View>
  );
}

// --------------------------------------------------
// CABEÇALHO
// --------------------------------------------------

function Header({ pagina, setPagina }) {
  const opcoes = [
    { id: 1, nome: 'Início' },
    { id: 2, nome: 'Casas' },
    { id: 3, nome: 'Personagens' },
    { id: 5, nome: 'Carta' },
    { id: 4, nome: 'Quiz' },
    { id: 6, nome: 'Sobre a API' },
  ]

  return (
    <View style={styles.header}>
      <View style={styles.headerTopo}>
        <View style={styles.headerMarca}>
          <Text style={styles.headerSimbolo}>✧</Text>

          <View>
            <Text style={styles.headerTitulo}>WIZARD WORLD</Text>
            <Text style={styles.headerSubtitulo}>
              UM UNIVERSO DE MAGIA
            </Text>
          </View>
        </View>

        <Text style={styles.headerDecoracao}>✦</Text>
      </View>

      <View style={styles.headerLinha} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.menu}
      >
        {opcoes.map((opcao) => (
          <Pressable
            key={opcao.id}
            onPress={() => setPagina(opcao.id)}
            style={[
              styles.menuItem,
              pagina === opcao.id && styles.menuItemAtivo,
            ]}
          >
            <Text
              style={[
                styles.menuTexto,
                pagina === opcao.id && styles.menuTextoAtivo,
              ]}
            >
              {opcao.nome}
            </Text>

            {pagina === opcao.id && (
              <View style={styles.menuIndicador} />
            )}
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

// --------------------------------------------------
// ELEMENTOS DECORATIVOS
// --------------------------------------------------

function DivisorOrnamental({ texto = '✦' }) {
  return (
    <View style={styles.divisor}>
      <View style={styles.divisorLinha} />
      <Text style={styles.divisorSimbolo}>{texto}</Text>
      <View style={styles.divisorLinha} />
    </View>
  );
}

function TituloSecao({ pequeno, titulo, descricao }) {
  return (
    <View style={styles.tituloSecao}>
      {pequeno ? (
        <Text style={styles.tituloPequeno}>{pequeno}</Text>
      ) : null}

      <Text style={styles.tituloGrande}>{titulo}</Text>

      {descricao ? (
        <Text style={styles.descricaoSecao}>{descricao}</Text>
      ) : null}

      <DivisorOrnamental />
    </View>
  );
}

// --------------------------------------------------
// PÁGINA INICIAL
// --------------------------------------------------

function Home({ navegar }) {
  return (
    <ScrollView
      style={styles.pagina}
      contentContainerStyle={styles.conteudoPagina}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.homeHero}>
        <Text style={styles.homeSobreTitulo}>
          ✦  ESCOLA DE MAGIA E BRUXARIA  ✦
        </Text>

        <Text style={styles.homeTitulo}>
          WIZARD
        </Text>

        <Text style={styles.homeTituloDourado}>
          WORLD
        </Text>

        <View style={styles.homeOrnamento}>
          <Text style={styles.homeOrnamentoTexto}>
            ❧ ━━━━━━━━━ ✧ ━━━━━━━━━ ❧
          </Text>
        </View>

        <Text style={styles.homeFrase}>
          "A magia começa onde a imaginação não encontra limites."
        </Text>

        <Text style={styles.homeDescricao}>
          Entre em um mundo de mistérios, descobertas e antigas
          tradições. Explore as casas de Hogwarts, conheça seus
          personagens e descubra o seu lugar neste universo.
        </Text>

        <Pressable
          style={styles.botaoPrincipal}
          onPress={() => navegar(2)}
        >
          <Text style={styles.botaoPrincipalTexto}>
            EXPLORAR O UNIVERSO
          </Text>

          <Text style={styles.botaoPrincipalSeta}>  →</Text>
        </Pressable>

        <Text style={styles.homeRodapeHero}>
          ✦  HOGWARTS • DESDE 990 D.C.  ✦
        </Text>
      </View>

      <View style={styles.homeIntroducao}>
        <Text style={styles.tituloPequeno}>
          ━━━  SEJA BEM-VINDO  ━━━
        </Text>

        <Text style={styles.homeIntroducaoTitulo}>
          Sua aventura começa aqui
        </Text>

        <Text style={styles.textoNormal}>
          Há histórias escondidas em cada corredor, segredos
          guardados em livros antigos e destinos esperando para
          serem descobertos. Prepare-se para conhecer o mundo
          bruxo.
        </Text>
      </View>

      <DivisorOrnamental texto="❦" />

      <View style={styles.homeCard}>
        <Text style={styles.cardNumero}>01</Text>

        <Text style={styles.cardTitulo}>
          DESCUBRA SUA CASA
        </Text>

        <Text style={styles.cardDescricao}>
          Coragem, sabedoria, lealdade ou ambição? Descubra
          qual casa representa sua essência.
        </Text>

        <Pressable
          onPress={() => navegar(4)}
          style={styles.botaoSecundario}
        >
          <Text style={styles.botaoSecundarioTexto}>
            FAZER O QUIZ  ↗
          </Text>
        </Pressable>
      </View>

      <View style={styles.homeCard}>
        <Text style={styles.cardNumero}>02</Text>

        <Text style={styles.cardTitulo}>
          CONHEÇA OS PERSONAGENS
        </Text>

        <Text style={styles.cardDescricao}>
          Explore informações sobre bruxos, bruxas e outras
          figuras que fazem parte da história mágica.
        </Text>

        <Pressable
          onPress={() => navegar(3)}
          style={styles.botaoSecundario}
        >
          <Text style={styles.botaoSecundarioTexto}>
            CONSULTAR ARQUIVOS  ↗
          </Text>
        </Pressable>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeOrnamento}>❧ ✧ ❧</Text>
        <Text style={styles.rodapeTexto}>WIZARD WORLD</Text>
        <Text style={styles.rodapeSubtexto}>
          O conhecimento é a mais antiga das magias.
        </Text>
      </View>
    </ScrollView>
  );
}

// --------------------------------------------------
// CASAS DE HOGWARTS
// --------------------------------------------------

const CASAS = [
  {
    id: 'grifinoria',
    nome: 'Grifinória',
    fundadora: 'Godric Gryffindor',
    animal: 'Leão',
    simbolo: '🦁',
    cores: 'Vermelho e dourado',
    valores: 'Coragem, bravura e determinação',
    fantasma: 'Nick Quase Sem Cabeça',
    sala: 'Torre da Grifinória, no sétimo andar',
    entrada: 'A entrada fica atrás do retrato da Mulher Gorda.',
    descricao:
      'Conhecida por acolher aqueles que demonstram coragem, ousadia e determinação. Seus membros costumam enfrentar desafios mesmo diante do medo e valorizam a justiça e a bravura.',
    personagens: 'Harry Potter, Hermione Granger, Ron Weasley, Neville Longbottom e Minerva McGonagall.',
    cor: '#713D35',
    detalhe: 'Uma casa de coragem e bravura.',
  },
  {
    id: 'sonserina',
    nome: 'Sonserina',
    fundadora: 'Salazar Slytherin',
    animal: 'Serpente',
    simbolo: '🐍',
    cores: 'Verde e prata',
    valores: 'Ambição, astúcia e determinação',
    fantasma: 'Barão Sangrento',
    sala: 'Masmorras de Hogwarts',
    entrada: 'A entrada fica escondida atrás de uma parede nas masmorras.',
    descricao:
      'Uma casa associada à ambição, à inteligência estratégica e à determinação. Seus integrantes costumam ser engenhosos, persuasivos e atentos às oportunidades.',
    personagens: 'Draco Malfoy, Severus Snape, Tom Riddle e Horácio Slughorn.',
    cor: '#42513B',
    detalhe: 'Uma casa de ambição e astúcia.',
  },
  {
    id: 'corvinal',
    nome: 'Corvinal',
    fundadora: 'Rowena Ravenclaw',
    animal: 'Águia',
    simbolo: '🦅',
    cores: 'Azul e bronze',
    valores: 'Sabedoria, criatividade e inteligência',
    fantasma: 'Dama Cinzenta',
    sala: 'Torre da Corvinal',
    entrada: 'A entrada possui uma aldrava em forma de águia que propõe enigmas.',
    descricao:
      'Valoriza o conhecimento, a curiosidade e a criatividade. Seus membros costumam buscar novas ideias, apreciar o aprendizado e enxergar o mundo por diferentes perspectivas.',
    personagens: 'Luna Lovegood, Cho Chang, Filius Flitwick e Padma Patil.',
    cor: '#3D4C5D',
    detalhe: 'Uma casa de sabedoria e criatividade.',
  },
  {
    id: 'lufalufa',
    nome: 'Lufa-Lufa',
    fundadora: 'Helga Hufflepuff',
    animal: 'Texugo',
    simbolo: '🦡',
    cores: 'Amarelo e preto',
    valores: 'Lealdade, paciência e dedicação',
    fantasma: 'Frei Gorducho',
    sala: 'Porão de Hogwarts, próximo às cozinhas',
    entrada: 'A entrada fica escondida entre barris, próxima às cozinhas.',
    descricao:
      'Uma casa que valoriza a honestidade, a paciência e o trabalho dedicado. Seus membros costumam ser acolhedores, justos e leais aos seus amigos.',
    personagens: 'Cedrico Diggory, Ninfadora Tonks, Newt Scamander e Pomona Sprout.',
    cor: '#927A43',
    detalhe: 'Uma casa de lealdade e dedicação.',
  },
];

// --------------------------------------------------
// PÁGINA DAS CASAS
// --------------------------------------------------

function Universo() {
  const [casaSelecionada, setCasaSelecionada] = useState(null);

  if (casaSelecionada) {
    const casa = casaSelecionada;

    return (
      <ScrollView
        style={styles.pagina}
        contentContainerStyle={styles.conteudoPagina}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => setCasaSelecionada(null)}
          style={styles.voltar}
        >
          <Text style={styles.voltarTexto}>
            ←  VOLTAR ÀS CASAS
          </Text>
        </Pressable>

        <View
          style={[
            styles.detalheCasaHero,
            { borderColor: casa.cor },
          ]}
        >
          <Text style={styles.detalheCasaLegenda}>
            AS QUATRO CASAS DE HOGWARTS
          </Text>

          <Text
            style={[
              styles.detalheCasaSimbolo,
              { color: casa.cor },
            ]}
          >
            {casa.simbolo}
          </Text>

          <Text style={styles.detalheCasaNome}>
            {casa.nome}
          </Text>

          <Text style={styles.detalheCasaFrase}>
            {casa.detalhe}
          </Text>

          <View style={styles.detalheCasaLinha} />

          <Text style={styles.detalheCasaFundadora}>
            FUNDADA POR {casa.fundadora.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.detalheCasaDescricao}>
          {casa.descricao}
        </Text>

        <DivisorOrnamental texto="❦" />

        <Text style={styles.subtituloDetalhe}>
          REGISTROS DA CASA
        </Text>

        <View style={styles.infoCasaCard}>
          <Text style={styles.infoCasaTitulo}>✧  ANIMAL</Text>
          <Text style={styles.infoCasaTexto}>{casa.animal}</Text>
        </View>

        <View style={styles.infoCasaCard}>
          <Text style={styles.infoCasaTitulo}>✧  CORES</Text>
          <Text style={styles.infoCasaTexto}>{casa.cores}</Text>
        </View>

        <View style={styles.infoCasaCard}>
          <Text style={styles.infoCasaTitulo}>✧  VALORES</Text>
          <Text style={styles.infoCasaTexto}>{casa.valores}</Text>
        </View>

        <View style={styles.infoCasaCard}>
          <Text style={styles.infoCasaTitulo}>✧  FANTASMA DA CASA</Text>
          <Text style={styles.infoCasaTexto}>{casa.fantasma}</Text>
        </View>

        <View style={styles.infoCasaCard}>
          <Text style={styles.infoCasaTitulo}>✧  SALA COMUNAL</Text>
          <Text style={styles.infoCasaTexto}>{casa.sala}</Text>
          <Text style={styles.infoCasaComplemento}>
            {casa.entrada}
          </Text>
        </View>

        <View style={styles.infoCasaCard}>
          <Text style={styles.infoCasaTitulo}>
            ✧  PERSONAGENS CONHECIDOS
          </Text>
          <Text style={styles.infoCasaTexto}>
            {casa.personagens}
          </Text>
        </View>

        <View style={styles.rodape}>
          <Text style={styles.rodapeOrnamento}>❧ ✧ ❧</Text>
          <Text style={styles.rodapeTexto}>
            {casa.nome.toUpperCase()}
          </Text>
          <Text style={styles.rodapeSubtexto}>
            Hogwarts guarda a história de cada casa.
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.pagina}
      contentContainerStyle={styles.conteudoPagina}
      showsVerticalScrollIndicator={false}
    >
      <TituloSecao
        pequeno="OS QUATRO DESTINOS"
        titulo="As Casas de Hogwarts"
        descricao="Quatro casas. Quatro legados. Qual deles será o seu?"
      />

      <Text style={styles.textoNormal}>
        Fundadas pelos quatro grandes bruxos de sua época,
        as casas de Hogwarts representam diferentes qualidades
        e tradições. Escolha uma delas para conhecer sua história.
      </Text>

      {CASAS.map((casa, index) => (
        <Pressable
          key={casa.id}
          onPress={() => setCasaSelecionada(casa)}
          style={({ pressed }) => [
            styles.casaCard,
            { borderLeftColor: casa.cor },
            pressed && styles.casaCardPressionado,
          ]}
        >
          <View style={styles.casaCardTopo}>
            <Text style={styles.casaCardNumero}>
              0{index + 1}  /  HOGWARTS
            </Text>

            <Text style={styles.casaCardSimbolo}>
              {casa.simbolo}
            </Text>
          </View>

          <Text style={styles.casaCardNome}>
            {casa.nome}
          </Text>

          <Text style={styles.casaCardFrase}>
            {casa.detalhe}
          </Text>

          <View style={styles.casaCardLinha} />

          <Text style={styles.casaCardInfo}>
            FUNDADORA: {casa.fundadora}
          </Text>

          <View style={styles.casaCardRodape}>
            <Text style={styles.casaCardAnimal}>
              ANIMAL: {casa.animal.toUpperCase()}
            </Text>

            <Text style={styles.casaCardLink}>
              DESCOBRIR  ↗
            </Text>
          </View>
        </Pressable>
      ))}

      <View style={styles.rodape}>
        <Text style={styles.rodapeOrnamento}>❧ ✧ ❧</Text>
        <Text style={styles.rodapeTexto}>HOGWARTS</Text>
        <Text style={styles.rodapeSubtexto}>
          Draco dormiens nunquam titillandus.
        </Text>
      </View>
    </ScrollView>
  );
}

// --------------------------------------------------
// PÁGINA DE PESQUISA NA API
// --------------------------------------------------

function PesquisaAPI({
  pesquisa,
  setPesquisa,
  data,
  loading,
  getData,
  clearData,
}) {
  return (
    <KeyboardAvoidingView
      style={styles.pagina}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudoPagina}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TituloSecao
          pequeno="ARQUIVOS DO MUNDO BRUXO"
          titulo="Personagens"
          descricao="Consulte os registros de bruxos e bruxas."
        />

        <View style={styles.pesquisaCard}>
          <Text style={styles.pesquisaLegenda}>
            NOME DO PERSONAGEM
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ex.: Harry Potter"
            placeholderTextColor={CORES.textoFraco}
            value={pesquisa}
            onChangeText={setPesquisa}
            onSubmitEditing={getData}
            returnKeyType="search"
          />

          <Pressable
            style={styles.botaoPesquisar}
            onPress={getData}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={CORES.fundo} />
            ) : (
              <Text style={styles.botaoPesquisarTexto}>
                ✧  CONSULTAR ARQUIVOS
              </Text>
            )}
          </Pressable>

          <Pressable
            style={styles.botaoLimpar}
            onPress={clearData}
          >
            <Text style={styles.botaoLimparTexto}>
              LIMPAR PESQUISA
            </Text>
          </Pressable>
        </View>

        {loading && <MagicLoading />}

        {!loading && data.length > 0 && (
          <View style={styles.resultados}>
            <Text style={styles.resultadosTitulo}>
              REGISTROS ENCONTRADOS
            </Text>

            <Text style={styles.resultadosContagem}>
              {data.length} personagem(ns) encontrado(s)
            </Text>

            {data.map((personagem, index) => (
              <View
                key={personagem.index ?? index}
                style={styles.personagemCard}
              >
                {personagem.image ? (
                  <Image
                    source={{ uri: personagem.image }}
                    style={styles.personagemImagem}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.personagemSemImagem}>
                    <Text style={styles.personagemSemImagemTexto}>
                      ✧
                    </Text>
                  </View>
                )}

                <View style={styles.personagemConteudo}>
                  <Text style={styles.personagemNome}>
                    {personagem.fullName || 'Nome desconhecido'}
                  </Text>

                  {personagem.nickname ? (
                    <Text style={styles.personagemApelido}>
                      "{personagem.nickname}"
                    </Text>
                  ) : null}

                  <View style={styles.personagemLinha} />

                  <Text style={styles.personagemInfo}>
                    CASA: {personagem.hogwartsHouse || 'Não informada'}
                  </Text>

                  <Text style={styles.personagemInfo}>
                    INTÉRPRETE: {personagem.interpretedBy || 'Não informado'}
                  </Text>

                  <Text style={styles.personagemInfo}>
                    NASCIMENTO: {personagem.birthdate || 'Não informado'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {!loading && data.length === 0 && (
          <View style={styles.pesquisaVazia}>
            <Text style={styles.pesquisaVaziaSimbolo}>⌕</Text>

            <Text style={styles.pesquisaVaziaTitulo}>
              ARQUIVOS EM ABERTO
            </Text>

            <Text style={styles.pesquisaVaziaTexto}>
              Digite o nome de um personagem para consultar
              os registros mágicos.
            </Text>
          </View>
        )}

        <View style={styles.rodape}>
          <Text style={styles.rodapeOrnamento}>❧ ✧ ❧</Text>
          <Text style={styles.rodapeTexto}>ARQUIVO DE HOGWARTS</Text>
          <Text style={styles.rodapeSubtexto}>
            Conhecimento é poder.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


function SobreAPI() {
  return (
    <ScrollView
      style={styles.pagina}
      contentContainerStyle={styles.conteudoPagina}
      showsVerticalScrollIndicator={false}
    >
      <TituloSecao
        pequeno="TECNOLOGIA POR TRÁS DA MAGIA"
        titulo="Sobre a API"
        descricao="Conheça a tecnologia utilizada no Wizard World."
      />

      <View style={styles.infoCasaCard}>
        <Text style={styles.infoCasaTitulo}>
          ✧ API UTILIZADA
        </Text>

        <Text style={styles.infoCasaTexto}>
          Harry Potter API
        </Text>

        <Text style={styles.infoCasaComplemento}>
           https://publicapis.dev/resource/harry-potter/0h9d157l
        </Text>
      </View>

      <View style={styles.infoCasaCard}>
        <Text style={styles.infoCasaTitulo}>
          ✧ OBJETIVO DA API
        </Text>

        <Text style={styles.infoCasaTexto}>
          A API permite acessar informações dos
          personagens do universo Harry Potter.
          No Wizard World, ela é utilizada para
          realizar pesquisas e apresentar os
          resultados aos usuários.
        </Text>
      </View>

      <View style={styles.infoCasaCard}>
        <Text style={styles.infoCasaTitulo}>
          ✧ DADOS DISPONÍVEIS
        </Text>

        <Text style={styles.infoCasaTexto}>
          • Nome completo
          {'\n'}• Apelido
          {'\n'}• Casa de Hogwarts
          {'\n'}• Intérprete
          {'\n'}• Data de nascimento
          {'\n'}• Imagem do personagem
        </Text>
      </View>

      <View style={styles.infoCasaCard}>
        <Text style={styles.infoCasaTitulo}>
          ✧ COMO A API FUNCIONA?
        </Text>

        <Text style={styles.infoCasaTexto}>
          O aplicativo realiza uma requisição HTTP
          utilizando o método GET. Os dados recebidos
          são processados em formato JSON e exibidos
          na página de personagens.
        </Text>
      </View>

      <View style={styles.infoCasaCard}>
        <Text style={styles.infoCasaTitulo}>
          ✧ ENDEREÇO DA API
        </Text>

        <Text style={styles.infoCasaTexto}>
          https://publicapis.dev/resource/
          harry-potter/0h9d157l
        </Text>
      </View>

      <View style={styles.infoCasaCard}>
        <Text style={styles.infoCasaTitulo}>
          ✧ TECNOLOGIAS UTILIZADAS
        </Text>

        <Text style={styles.infoCasaTexto}>
          • React Native
          {'\n'}• JavaScript
          {'\n'}• Fetch API
          {'\n'}• JSON
          {'\n'}• Expo
        </Text>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeOrnamento}>
          ❧ ✧ ❧
        </Text>

        <Text style={styles.rodapeTexto}>
          WIZARD WORLD
        </Text>

        <Text style={styles.rodapeSubtexto}>
          A tecnologia também pode fazer magia.
        </Text>
      </View>
    </ScrollView>
  );
}

// --------------------------------------------------
// APLICATIVO PRINCIPAL
// --------------------------------------------------

export default function App() {
  const [pagina, setPagina] = useState(1);
  const [pesquisa, setPesquisa] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Consulta os personagens na API
  const getData = async () => {
    if (!pesquisa.trim()) {
      Alert.alert(
        'Pesquisa vazia',
        'Digite o nome de um personagem para continuar.'
      );
      return;
    }

    try {
      setLoading(true);
      setData([]);

      const resposta = await fetch(
        `${URL_BASE}?search=${encodeURIComponent(pesquisa.trim())}`,
        {
          method: 'GET',
          headers: {
            Accept: 'application/json',
          },
        }
      );

      if (!resposta.ok) {
        throw new Error('Não foi possível consultar a API.');
      }

      const resultado = await resposta.json();

      const personagens = Array.isArray(resultado)
        ? resultado
        : Array.isArray(resultado.data)
          ? resultado.data
          : Array.isArray(resultado.characters)
            ? resultado.characters
            : [];

      setData(personagens);

      if (personagens.length === 0) {
        Alert.alert(
          'Nenhum registro encontrado',
          'Não encontramos personagens com esse nome.'
        );
      }
    } catch (erro) {
      console.log('Erro na API:', erro);

      Alert.alert(
        'Erro na consulta',
        'Não foi possível retornar os dados. Verifique sua conexão e tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Limpa a pesquisa
  const clearData = () => {
    setPesquisa('');
    setData([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={CORES.fundo} />

      <Header
        pagina={pagina}
        setPagina={setPagina}
      />

      <View style={styles.conteudo}>
        {pagina === 1 && (
          <Home navegar={setPagina} />
        )}

        {pagina === 2 && (
          <Universo />
        )}

        {pagina === 3 && (
          <PesquisaAPI
            pesquisa={pesquisa}
            setPesquisa={setPesquisa}
            data={data}
            loading={loading}
            getData={getData}
            clearData={clearData}
          />
        )}
        {pagina === 5 && (
          <Carta />
        )}
        {pagina === 4 && (
          <Quiz />
        )}

        {pagina === 6 && (
  <SobreAPI />
)}

        
      </View>
    </View>
  );
}

// --------------------------------------------------
// ESTILIZAÇÃO
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },

  header: {
    backgroundColor: '#120F0C',
    paddingTop: Platform.OS === 'android' ? 38 : 52,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: CORES.douradoEscuro,
  },

  headerTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 17,
  },

  headerMarca: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerSimbolo: {
    color: CORES.dourado,
    fontSize: 34,
    marginRight: 12,
  },

  headerTitulo: {
    color: CORES.douradoClaro,
    fontSize: 19,
    letterSpacing: 3,
    fontWeight: 'bold',
  },

  headerSubtitulo: {
    color: CORES.textoFraco,
    fontSize: 8,
    letterSpacing: 3,
    marginTop: 4,
  },

  headerDecoracao: {
    color: CORES.douradoEscuro,
    fontSize: 25,
  },

  headerLinha: {
    height: 1,
    backgroundColor: CORES.linha,
  },

  menu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    gap: 24,
  },

  menuItem: {
    alignItems: 'center',
    paddingVertical: 4,
  },

  menuItemAtivo: {
    borderBottomWidth: 1,
    borderBottomColor: CORES.dourado,
  },

  menuTexto: {
    color: CORES.textoFraco,
    fontSize: 11,
    letterSpacing: 1,
  },

  menuTextoAtivo: {
    color: CORES.douradoClaro,
    fontWeight: 'bold',
  },

  menuIndicador: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: CORES.dourado,
    marginTop: 5,
  },

  conteudo: {
    flex: 1,
  },

  pagina: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },

  conteudoPagina: {
    padding: 21,
    paddingBottom: 45,
  },

  // Página inicial

  homeHero: {
    minHeight: 490,
    backgroundColor: '#211912',
    borderWidth: 1,
    borderColor: CORES.douradoEscuro,
    paddingHorizontal: 19,
    paddingVertical: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },

  homeSobreTitulo: {
    color: CORES.dourado,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 25,
  },

  homeTitulo: {
    color: CORES.texto,
    fontSize: 46,
    letterSpacing: 8,
    fontWeight: '300',
    textAlign: 'center',
  },

  homeTituloDourado: {
    color: CORES.dourado,
    fontSize: 48,
    letterSpacing: 8,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  homeOrnamento: {
    marginVertical: 24,
  },

  homeOrnamentoTexto: {
    color: CORES.douradoEscuro,
    fontSize: 12,
  },

  homeFrase: {
    color: CORES.douradoClaro,
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 25,
    marginBottom: 16,
  },

  homeDescricao: {
    color: CORES.textoSecundario,
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'center',
    marginBottom: 27,
  },

  botaoPrincipal: {
    backgroundColor: CORES.dourado,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  botaoPrincipalTexto: {
    color: '#1B140E',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  botaoPrincipalSeta: {
    color: '#1B140E',
    fontSize: 14,
  },

  homeRodapeHero: {
    color: CORES.textoFraco,
    fontSize: 8,
    letterSpacing: 2,
    marginTop: 30,
  },

  homeIntroducao: {
    paddingVertical: 13,
  },

  tituloPequeno: {
    color: CORES.dourado,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 12,
  },

  homeIntroducaoTitulo: {
    color: CORES.texto,
    fontSize: 25,
    textAlign: 'center',
    fontWeight: '300',
    marginBottom: 13,
  },

  textoNormal: {
    color: CORES.textoSecundario,
    fontSize: 13,
    lineHeight: 23,
    textAlign: 'center',
  },

  homeCard: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    padding: 22,
    marginBottom: 15,
  },

  cardNumero: {
    color: CORES.dourado,
    fontSize: 12,
    letterSpacing: 3,
    marginBottom: 15,
  },

  cardTitulo: {
    color: CORES.douradoClaro,
    fontSize: 15,
    letterSpacing: 2,
    marginBottom: 10,
    fontWeight: 'bold',
  },

  cardDescricao: {
    color: CORES.textoSecundario,
    fontSize: 13,
    lineHeight: 22,
    marginBottom: 18,
  },

  botaoSecundario: {
    borderBottomWidth: 1,
    borderBottomColor: CORES.douradoEscuro,
    alignSelf: 'flex-start',
    paddingBottom: 7,
  },

  botaoSecundarioTexto: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: 'bold',
  },

  // Títulos e divisores

  tituloSecao: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 22,
  },

  tituloGrande: {
    color: CORES.texto,
    fontSize: 29,
    fontWeight: '300',
    textAlign: 'center',
    marginBottom: 10,
  },

  descricaoSecao: {
    color: CORES.textoSecundario,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
  },

  divisor: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },

  divisorLinha: {
    flex: 1,
    height: 1,
    backgroundColor: CORES.linha,
  },

  divisorSimbolo: {
    color: CORES.dourado,
    fontSize: 17,
    marginHorizontal: 13,
  },

  // Casas

  casaCard: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    borderLeftWidth: 4,
    padding: 20,
    marginTop: 17,
  },

  casaCardPressionado: {
    backgroundColor: CORES.painelClaro,
    opacity: 0.85,
  },

  casaCardTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  casaCardNumero: {
    color: CORES.textoFraco,
    fontSize: 9,
    letterSpacing: 2,
  },

  casaCardSimbolo: {
    color: CORES.dourado,
    fontSize: 29,
  },

  casaCardNome: {
    color: CORES.texto,
    fontSize: 27,
    marginTop: 9,
    fontWeight: '300',
  },

  casaCardFrase: {
    color: CORES.dourado,
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 5,
  },

  casaCardLinha: {
    height: 1,
    backgroundColor: CORES.linha,
    marginVertical: 17,
  },

  casaCardInfo: {
    color: CORES.textoSecundario,
    fontSize: 10,
    letterSpacing: 1,
  },

  casaCardRodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },

  casaCardAnimal: {
    color: CORES.textoFraco,
    fontSize: 9,
    letterSpacing: 1,
  },

  casaCardLink: {
    color: CORES.dourado,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: 'bold',
  },

  voltar: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 10,
  },

  voltarTexto: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 1.5,
  },

  detalheCasaHero: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    marginBottom: 23,
  },

  detalheCasaLegenda: {
    color: CORES.textoFraco,
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
  },

  detalheCasaSimbolo: {
    fontSize: 85,
    marginVertical: 18,
  },

  detalheCasaNome: {
    color: CORES.texto,
    fontSize: 33,
    fontWeight: '300',
    textAlign: 'center',
  },

  detalheCasaFrase: {
    color: CORES.dourado,
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 9,
    textAlign: 'center',
  },

  detalheCasaLinha: {
    width: '65%',
    height: 1,
    backgroundColor: CORES.linha,
    marginVertical: 20,
  },

  detalheCasaFundadora: {
    color: CORES.textoSecundario,
    fontSize: 9,
    letterSpacing: 1.3,
    textAlign: 'center',
  },

  detalheCasaDescricao: {
    color: CORES.textoSecundario,
    fontSize: 14,
    lineHeight: 25,
    textAlign: 'center',
  },

  subtituloDetalhe: {
    color: CORES.dourado,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 14,
    textAlign: 'center',
  },

  infoCasaCard: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    padding: 18,
    marginBottom: 11,
  },

  infoCasaTitulo: {
    color: CORES.dourado,
    fontSize: 10,
    letterSpacing: 1.5,
    marginBottom: 10,
    fontWeight: 'bold',
  },

  infoCasaTexto: {
    color: CORES.texto,
    fontSize: 13,
    lineHeight: 22,
  },

  infoCasaComplemento: {
    color: CORES.textoFraco,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 8,
    fontStyle: 'italic',
  },

  // Pesquisa e API

  pesquisaCard: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    padding: 19,
    marginTop: 8,
  },

  pesquisaLegenda: {
    color: CORES.dourado,
    fontSize: 9,
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#17120E',
    borderWidth: 1,
    borderColor: CORES.linha,
    color: CORES.texto,
    padding: 14,
    fontSize: 14,
    marginBottom: 13,
  },

  botaoPesquisar: {
    backgroundColor: CORES.dourado,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 47,
  },

  botaoPesquisarTexto: {
    color: CORES.fundo,
    fontWeight: 'bold',
    fontSize: 10,
    letterSpacing: 1.5,
  },

  botaoLimpar: {
    alignItems: 'center',
    paddingVertical: 13,
  },

  botaoLimparTexto: {
    color: CORES.textoFraco,
    fontSize: 9,
    letterSpacing: 1.5,
  },

  resultados: {
    marginTop: 28,
  },

  resultadosTitulo: {
    color: CORES.dourado,
    fontSize: 12,
    letterSpacing: 2,
    textAlign: 'center',
  },

  resultadosContagem: {
    color: CORES.textoFraco,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
  },

  personagemCard: {
    backgroundColor: CORES.painel,
    borderWidth: 1,
    borderColor: CORES.linha,
    marginBottom: 16,
    overflow: 'hidden',
  },

  personagemImagem: {
    width: '100%',
    height: 220,
    backgroundColor: CORES.fundoSecundario,
  },

  personagemSemImagem: {
    height: 120,
    backgroundColor: CORES.fundoSecundario,
    alignItems: 'center',
    justifyContent: 'center',
  },

  personagemSemImagemTexto: {
    color: CORES.dourado,
    fontSize: 40,
  },

  personagemConteudo: {
    padding: 18,
  },

  personagemNome: {
    color: CORES.douradoClaro,
    fontSize: 21,
    fontWeight: '300',
  },

  personagemApelido: {
    color: CORES.textoSecundario,
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 5,
  },

  personagemLinha: {
    height: 1,
    backgroundColor: CORES.linha,
    marginVertical: 14,
  },

  personagemInfo: {
    color: CORES.textoSecundario,
    fontSize: 11,
    lineHeight: 21,
  },

  pesquisaVazia: {
    alignItems: 'center',
    paddingVertical: 35,
  },

  pesquisaVaziaSimbolo: {
    color: CORES.douradoEscuro,
    fontSize: 48,
    marginBottom: 12,
  },

  pesquisaVaziaTitulo: {
    color: CORES.dourado,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 10,
  },

  pesquisaVaziaTexto: {
    color: CORES.textoFraco,
    fontSize: 12,
    lineHeight: 21,
    textAlign: 'center',
  },

  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 35,
  },

  loadingSimbolo: {
    color: CORES.dourado,
    fontSize: 42,
  },

  loadingTexto: {
    color: CORES.textoSecundario,
    fontSize: 11,
    marginTop: 12,
  },

  // Rodapé

  rodape: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 10,
  },

  rodapeOrnamento: {
    color: CORES.dourado,
    fontSize: 20,
    marginBottom: 12,
  },

  rodapeTexto: {
    color: CORES.douradoClaro,
    fontSize: 12,
    letterSpacing: 4,
  },

  rodapeSubtexto: {
    color: CORES.textoFraco,
    fontSize: 10,
    fontStyle: 'italic',
    marginTop: 8,
    textAlign: 'center',
  },
});

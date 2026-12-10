export type Game = {
  slug: string;
  title: string;
  description: string;
  grade?: string;
  skills: string[];
  difficulty: string;
  credits: number;
  thumbnail?: string;
  gameUrl: string;
  free?: boolean;
  // Matéria do jogo — todos os jogos atuais são de inglês, por isso o
  // campo é opcional e trata ausência como "ingles". Jogos de matemática
  // (ainda não cadastrados) vão marcar "matematica" explicitamente.
  subject?: "ingles" | "matematica";
  // Conteúdo mais completo (opcional) para a futura página de detalhe
  // redesenhada — preenchido game a game conforme a Dani manda o
  // conteúdo do site antigo.
  aprenderA?: string[];
  porQue?: string;
};

export const GAMES: Game[] = [
  {
    slug: "spelling-bee",
    title: "Spelling Bee - list 3",
    description: "Ouça cada palavra ou frase e escreva — digitando nas Fases 1/2, ou clicando nas letras embaralhadas na ordem certa no Challenge.",
    skills: ["Vocabulário", "Escrita", "Escuta"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/spelling-bee-mascot.png",
    gameUrl: "https://mrsdani.com.br/games/spelling-bee/index.html",
    aprenderA: [
      "Reconhecer palavras e frases em inglês pelo som, usando áudio real.",
      "Praticar a grafia e a pontuação corretas em inglês digitando o que ouviu.",
      "Identificar exatamente qual palavra de uma frase precisa ser corrigida.",
      "Reconstruir a ortografia de uma palavra embaralhada clicando suas letras na ordem certa.",
      "Revisar e repetir itens errados até fixar a ortografia correta.",
    ],
    porQue: "Combina duas formas de praticar ortografia pelo ouvido: digitar o que ouve e remontar uma palavra embaralhada letra por letra.",
  },
  {
    slug: "what-time-is-it",
    title: "What Time Is It?",
    description: "Olhe para o relógio e escolha a resposta certa para praticar como dizer as horas em inglês.",
    grade: "4º ano",
    skills: ["Vocabulário", "Escuta"],
    difficulty: "Iniciante",
    credits: 0,
    thumbnail: "/assets/games/what-time-is-it-screenshot.jpg",
    gameUrl: "/game-content/what-time-is-it",
    free: true,
    aprenderA: [
      "Ler as horas em um relógio analógico em inglês.",
      "Responder corretamente \"What time is it?\" para diferentes horários.",
    ],
    porQue: "A repetição direta da leitura do relógio traz confiança para dizer as horas rapidamente.",
  },
  {
    slug: "connectors-past-tenses",
    title: "Revisão: Connectors & Past Tenses",
    description: "Revisão completa para a prova com regras, exercícios, frases para desembaralhar e interpretação de texto sobre conectores e tempos verbais no passado. O progresso fica salvo automaticamente.",
    grade: "5º ano",
    skills: ["Gramática", "Leitura"],
    difficulty: "Intermediário",
    credits: 10,
    thumbnail: "/assets/games/connectors-past-tenses-screenshot.jpg",
    gameUrl: "/game-content/connectors-past-tenses",
    aprenderA: [
      "Revisar as regras de uso dos conectores e dos tempos verbais no passado.",
      "Praticar com exercícios, frases desembaralhadas e interpretação de texto.",
    ],
    porQue: "Reúne todos os formatos que uma revisão precisa — regras, exercícios e leitura — em uma só página organizada por abas.",
  },
  {
    slug: "emergency-helpers",
    title: "Emergency Helpers • Past Continuous",
    description: "Cinco minijogos rápidos para escolher was ou were corretamente, inclusive em sujeitos mais difíceis, e praticar o passado contínuo.",
    grade: "5º ano",
    skills: ["Gramática"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/emergency-helpers-screenshot.jpg",
    gameUrl: "/game-content/emergency-helpers",
    aprenderA: [
      "Escolher corretamente was ou were para pronomes, nomes e sujeitos difíceis.",
      "Reorganizar frases embaralhadas no passado contínuo.",
    ],
    porQue: "Isola o erro mais comum do passado contínuo (was vs. were) e treina em vários ângulos diferentes.",
  },
  {
    slug: "past-simple-vs-continuous-quiz",
    title: "Past Simple vs Past Continuous — Quiz de Revisão",
    description: "Quiz de revisão para a prova sobre WHEN, WHILE, WAS e WERE, comparando o passado simples e o passado contínuo.",
    grade: "5º ano",
    skills: ["Gramática"],
    difficulty: "Intermediário",
    credits: 10,
    thumbnail: "/assets/games/past-simple-vs-continuous-quiz-screenshot.jpg",
    gameUrl: "/game-content/past-simple-vs-continuous-quiz",
    aprenderA: [
      "Reconhecer quando usar WHEN e WHILE com o passado simples e contínuo.",
      "Revisar o uso de WAS e WERE no passado contínuo.",
    ],
    porQue: "Foca nos conectores que indicam qual tempo verbal usar, e não só nas formas verbais em si.",
  },
  {
    slug: "prepositions-of-time",
    title: "Prepositions of Time: IN, ON, AT",
    description: "Aprenda as regras de uso de IN, ON e AT para falar sobre tempo em inglês e depois pratique.",
    grade: "5º ano",
    skills: ["Gramática"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/prepositions-of-time-screenshot.jpg",
    gameUrl: "/game-content/prepositions-of-time",
    aprenderA: [
      "Compreender quando usar AT, ON e IN para expressar tempo em inglês.",
      "Aplicar as regras em frases práticas do dia a dia.",
    ],
    porQue: "Apresenta as regras primeiro — horários exatos, dias, períodos mais longos — antes de testá-las na prática.",
  },
  {
    slug: "preposicoes-in-on-at",
    title: "Preposições — IN, ON, AT",
    description: "Descubra quando usar IN, ON e AT organizando expressões de tempo como dias, meses, estações e horários exatos.",
    grade: "5º ano",
    skills: ["Gramática"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/preposicoes-in-on-at-screenshot.jpg",
    gameUrl: "/game-content/preposicoes-in-on-at",
    aprenderA: [
      "Classificar expressões de tempo nas categorias corretas de AT, ON e IN.",
      "Reforçar o uso de preposições de tempo com exemplos do dia a dia.",
    ],
    porQue: "Uma segunda forma de praticar IN/ON/AT, por categorização — ótimo reforço depois de aprender as regras básicas.",
  },
  {
    slug: "simple-past-adventure",
    title: "Simple Past Adventure",
    description: "Aprenda e pratique verbos regulares no passado simples em inglês.",
    grade: "5º ano",
    skills: ["Gramática"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/simple-past-adventure-screenshot.jpg",
    gameUrl: "/game-content/simple-past-adventure",
    aprenderA: [
      "Conjugar verbos regulares no passado simples em inglês.",
      "Usar verbos no passado simples em frases completas.",
    ],
    porQue: "Um primeiro passo focado no passado simples, limitado aos verbos regulares em -ed, para construir uma base sólida.",
  },
  {
    slug: "a-voz-passiva",
    title: "A Voz Passiva — Ficha de Estudo",
    description: "Ficha de estudo sobre a voz passiva: veja como ela é montada e treine até memorizar.",
    grade: "8º ano",
    skills: ["Gramática"],
    difficulty: "Avançado",
    credits: 10,
    thumbnail: "/assets/games/a-voz-passiva-screenshot.jpg",
    gameUrl: "/game-content/a-voz-passiva",
    aprenderA: [
      "Compreender como a voz passiva é formada em inglês.",
      "Praticar frases na voz passiva até memorizar a estrutura.",
    ],
    porQue: "Uma ficha de referência clara para alunos que precisam da voz passiva explicada passo a passo antes de praticar.",
  },
  {
    slug: "o-caso-da-voz-oculta",
    title: "O Caso da Voz Oculta — Ativa vs. Passiva",
    description: "Uma investigação sobre Voz Ativa e Voz Passiva em inglês — treino de gramática e interpretação de texto, nível vestibular.",
    grade: "8º ano",
    skills: ["Gramática", "Leitura"],
    difficulty: "Avançado",
    credits: 10,
    thumbnail: "/assets/games/o-caso-da-voz-oculta-screenshot.jpg",
    gameUrl: "/game-content/o-caso-da-voz-oculta",
    aprenderA: [
      "Diferenciar a voz ativa da voz passiva em inglês.",
      "Identificar quando o agente aparece ou se esconde na frase.",
      "Interpretar textos usando pistas gramaticais.",
    ],
    porQue: "Transforma a parte mais difícil da voz passiva — perceber quando o agente se esconde — em um mistério de detetive.",
  },
  {
    slug: "growing-plants",
    title: "Growing Plants",
    description: "Explore um jardim em 8 minijogos sobre as partes de uma planta, água, luz, temperatura, plantas saudáveis e plantas com e sem flor.",
    grade: "3º ano",
    skills: ["Vocabulário", "Leitura", "Bilíngue"],
    difficulty: "Iniciante",
    credits: 0,
    thumbnail: "/assets/games/growing-plants-thumb.jpg",
    gameUrl: "https://mrsdani.com.br/games/growing-plants/index.html",
    free: true,
    aprenderA: [
      "Identificar as partes de uma planta (root, stem, leaves, flower) em inglês.",
      "Reconhecer o que uma planta precisa para crescer saudável: água, luz e temperatura adequada.",
      "Diferenciar plantas saudáveis de plantas que precisam de cuidado.",
      "Compreender o caminho da água dentro da planta, do solo até as folhas.",
      "Classificar plantas em flowering (com flor) e non-flowering (sem flor).",
    ],
    porQue: "Revisa toda a unidade de ciências \"Growing Plants\" com estágios práticos de arrastar e soltar, classificação e verdadeiro/falso, em inglês.",
  },
  {
    slug: "senses-staying-healthy",
    title: "Senses & Staying Healthy",
    description: "Revise as Unidades 5 \"Senses\" e 6 \"Staying Healthy\" com 34 minijogos: ligar, arrastar e soltar, ouvir e escolher, memória, soletrar e yes/no, com imagens e áudios.",
    grade: "3º ano",
    skills: ["Vocabulário", "Escuta", "Bilíngue"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/senses-staying-healthy-thumb.png",
    gameUrl: "https://mrsdani.com.br/bilingue/senses-staying-healthy/",
    aprenderA: [
      "Relacionar os cinco sentidos aos órgãos e às ações em inglês.",
      "Classificar palavras de sabor (sweet, sour, salty, bitter) e de tato (rough, smooth, soft, sticky, cold).",
      "Identificar grupos alimentares e seus nutrientes.",
      "Reconhecer hábitos saudáveis e a função de cada nutriente.",
    ],
    porQue: "Muita prática variada com o mesmo vocabulário (sentidos, sabores, texturas, grupos alimentares, nutrientes e hábitos saudáveis) para ajudar na memorização.",
  },
  {
    slug: "grammar-adventure-1",
    title: "Grammar Adventure 1",
    description: "Seis minijogos para praticar have got, a/an, like/love/don't like, and/but e perguntas de sim/não — montando frases, respondendo sobre uma cena de quarto e falando as respostas em voz alta.",
    grade: "3º ano",
    skills: ["Gramática", "Vocabulário", "Escuta"],
    difficulty: "Iniciante",
    credits: 10,
    thumbnail: "/assets/games/grammar-adventure-1-thumb.png",
    gameUrl: "https://mrsdani.com.br/games/grammar-adventure-1/index.html",
    aprenderA: [
      "Praticar \"I like / I love / I don't like\" com o artigo a/an correto antes do alimento.",
      "Usar \"have got\" e \"has got\" para falar sobre objetos, pertences e características (afirmativa e negativa).",
      "Responder perguntas de sim/não com \"Have you got...?\" observando uma cena, e unir frases com \"and\" e \"but\".",
      "Falar em voz alta frases e perguntas com \"have got\", incluindo um desafio bônus de montar e dizer perguntas com \"has/have got\".",
    ],
    porQue: "Combina montagem de frases, leitura de imagem e prática de fala em uma só aventura, para a criança ver a mesma estrutura have got em diferentes contextos (comida, objetos, um quarto, uma mochila) antes de falar em voz alta.",
  },
  {
    slug: "mission-starlight",
    title: "Mission Starlight: Cadet Training",
    description: "Treine como Space Cadet em 5 missões e uma Boss Battle: palavras-chave sobre espaço e natureza, academic words, be going to vs will, frases com and / but, interpretação de texto e listening. Ganhe XP, estrelas e um certificado de Commander.",
    grade: "3º ano",
    skills: ["Gramática", "Leitura", "Escuta", "Bilíngue"],
    difficulty: "Intermediário",
    credits: 10,
    thumbnail: "/assets/games/mission-starlight-thumb.png",
    gameUrl: "https://mrsdani.com.br/bilingue/mission-starlight/",
    aprenderA: [
      "Aprender palavras-chave e academic words (sphere, craters, rotates, canoe, phenomenon, traditional...).",
      "Usar be going to para planos e previsões, e diferenciar will.",
      "Formar frases afirmativas, negativas, perguntas e respostas curtas e completas.",
      "Unir frases com and e but.",
      "Treinar interpretação de texto encontrando a evidência no texto.",
    ],
    porQue: "Muita prática variada para provas: desembaralhar frases, escolher a forma correta, respostas curtas e completas, reescrever, além de interpretação de texto que mostra a evidência no texto.",
  },
];

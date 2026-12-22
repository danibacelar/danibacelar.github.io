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
  // Matéria do jogo — o campo é opcional e trata ausência como "ingles".
  // Jogos de matemática marcam "matematica" explicitamente.
  subject?: "ingles" | "matematica";
  // Conteúdo mais completo (opcional) para a futura página de detalhe
  // redesenhada — preenchido game a game conforme a Dani manda o
  // conteúdo do site antigo.
  aprenderA?: string[];
  porQue?: string;
};

export const GAMES: Game[] = [
  {
    slug: "verbo-to-be-presente",
    title: "Verbo To Be — Presente",
    description: "Converse com a Nina e aprenda o verbo to be (I am, you are, he is...) em 4 exercícios curtos: repare, complete, monte frases e escute. Com áudio normal e devagar, e seu progresso fica salvo.",
    skills: ["Gramática", "Escuta"],
    difficulty: "Iniciante",
    credits: 0,
    thumbnail: "/assets/games/verbo-to-be-presente-thumb.jpg",
    gameUrl: "/game-content/verbo-to-be-presente",
    free: true,
    aprenderA: [
      "Usar I am, you are, he is, she is, it is, we are e they are no presente.",
      "Entender que o to be vale tanto para \"ser\" quanto para \"estar\".",
      "Montar frases simples em inglês a partir do português e só de ouvir.",
    ],
    porQue: "Em vez de decorar uma tabela, a pessoa vê, ouve e usa cada forma do to be logo na hora, com dicas gentis da Nina quando erra.",
  },
  {
    slug: "tabuada-3-5-7",
    title: "Tabuada do 3, 5 e 7",
    description: "Explore o mapa com o Leo e treine as tabuadas do 3, do 5 e do 7 em 3 aventuras diferentes: borboleta e flores, pomar de maçãs e geleira. Com dicas do Leo, estrelas e seu progresso salvo.",
    grade: "3º ano",
    skills: ["Multiplicação", "Tabuada"],
    difficulty: "Iniciante",
    credits: 0,
    thumbnail: "/assets/games/tabuada-3-5-7-thumb.jpg",
    gameUrl: "/game-content/tabuada-3-5-7",
    free: true,
    subject: "matematica",
    aprenderA: [
      "Decorar a tabuada do 3, do 5 e do 7 jogando, sem decoreba chata.",
      "Usar truques do Leo, como somar de novo e de novo, para chegar ao resultado.",
      "Perceber qual tabuada ainda dá trabalho e treinar até ficar craque.",
    ],
    porQue: "O 5 é a mais fácil, o 3 é média e o 7 é uma das mais difíceis de decorar. Assim a criança pratica um pouco de cada nível, com dicas do Leo quando erra.",
  },
  {
    slug: "tabuada-completa",
    title: "Aventura da Tabuada — Completa",
    description: "A aventura inteira com o Leo: as 10 tabuadas (do 1 ao 10), cada uma num mini-game diferente, mais o Challenge final que mistura tudo. Estrelas, combos e progresso salvo.",
    grade: "3º ano",
    skills: ["Multiplicação", "Tabuada"],
    difficulty: "Iniciante a intermediário",
    credits: 10,
    thumbnail: "/assets/games/tabuada-completa-thumb.jpg",
    gameUrl: "/game-content/tabuada-completa",
    subject: "matematica",
    aprenderA: [
      "Treinar todas as tabuadas, do 1 ao 10, em 11 áreas de um mapa de aventura.",
      "Praticar com mais frequência as contas em que a criança mais erra.",
      "Mostrar tudo o que aprendeu no Challenge final, que mistura todas as tabuadas.",
    ],
    porQue: "Cada tabuada vira um mini-game diferente, então treinar não cansa. O Leo dá a dica certa na hora do erro, e quem jogou o grátis continua de onde parou.",
  },
];

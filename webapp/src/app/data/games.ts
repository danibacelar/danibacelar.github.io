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
];

/* ============================================================
   VERBO TO BE — PRESENTE · CONTEÚDO DO JOGO
   Este é o único arquivo que você precisa editar para mudar
   frases, dicas, opções e textos. O motor do jogo fica em
   /_jogo_arquivos/verbo-to-be-presente/index.html

   Como editar:
   - Textos entre aspas "..." podem ter <b>negrito</b> e emojis.
   - "img"   = nome de uma ilustração em /img  (sem .webp)
   - "audio" = nome de um áudio em /audio      (sem .mp3)
   - "___"   = o espaço em branco da frase
   - Cada passo tem um "t" (tipo). Tipos disponíveis:
       say        → Nina fala uma mensagem
       menu       → Nina fala e a pessoa escolhe um botão
       repare     → cartão de explicação (frase, áudio, tradução, dica)
       escolha    → completar a frase escolhendo uma opção
       desafio    → várias frases seguidas (as erradas voltam no final)
       padrao     → cartão "o padrão" com os grupos
       montar     → montar a frase com peças (a partir do português)
       escutar    → ouvir o áudio e montar a frase
       conquista  → tela de comemoração
   ============================================================ */

window.GAME_CONTENT = {
  // Pasta dos arquivos (imagens, áudios) — não mude, a menos que mova a pasta.
  base: "/assets/games/verbo-to-be-presente/",

  // Nome usado para salvar o progresso no navegador.
  storageKey: "mrsdani-verbo-to-be-presente-v1",

  // 🎙️ FALAS DA NINA (ElevenLabs): troque para true quando os arquivos de /audio/nina existirem.
  // Com "false" o jogo toca só as frases em inglês (e a intro).
  voz: { ativa: false },

  // ▶ BOTÃO "QUERO CONTINUAR" DA TELA FINAL — troque o link aqui:
  cta: {
    label: "Quero continuar",
    url: "/jogos",
  },

  // ---------------- INTRODUÇÃO (áudio da Nina) ----------------
  intro: {
    audio: "intro",
    button: "Continuar ➜",
    texto:
      "Você sabia que o verbo <b>to be</b> equivale a dois verbos em português? Ele é o <b>ser</b> e o <b>estar</b>! " +
      "Por exemplo, dizemos “eu sou feliz” e “eu estou feliz”. Em inglês, as duas frases ficam iguais: <b>I am happy!</b> " +
      "Viu como é simples? Agora, vamos praticar com alguns exercícios!",
  },

  // ---------------- EXERCÍCIOS ----------------
  exercises: [
    // ======================================================
    // EXERCÍCIO 1 · I am, you are, he is, she is
    // ======================================================
    {
      titulo: "I am, you are, he is, she is",
      steps: [
        {
          t: "menu",
          id: "ex1-abertura",
          fala: "abertura-ex1",
          pose: "greeting",
          text: "Hi! 👋 Eu sou a Nina. Vem praticar o <b>to be</b> comigo!",
          buttons: [
            { label: "Vamos!" },
            { label: "Já conheço, ir pro desafio", goto: "ex1-desafio" },
          ],
        },

        { t: "repare", img: "pron-i", en: "I am happy.", pt: "Eu estou feliz.", audio: "i-am-happy", fala: "repare-i",
          tip: "<b>I</b> = eu, <b>am</b> = sou ou estou" },
        { t: "escolha", img: "pron-i", frase: "I ___ happy.", options: ["am", "is"], resp: "am", dicaFala: "dica-i",
          ok: "Isso! <b>I am happy.</b>",
          dica: "Quase! Com <b>I</b>, usamos <b>am</b>. Tenta de novo 😊" },

        { t: "repare", img: "pron-you", en: "You are happy.", pt: "Você está feliz.", audio: "you-are-happy", fala: "repare-you",
          tip: "<b>You</b> = você, <b>are</b> = é ou está" },
        { t: "escolha", img: "pron-you", frase: "You ___ happy.", options: ["are", "am"], resp: "are", dicaFala: "dica-you",
          ok: "Isso! <b>You are happy.</b>",
          dica: "Quase! Com <b>you</b>, usamos <b>are</b>. Tenta de novo 😊" },

        { t: "repare", img: "pron-he", en: "He is happy.", pt: "Ele está feliz.", audio: "he-is-happy", fala: "repare-he",
          tip: "<b>He</b> = ele, <b>is</b> = é ou está" },
        { t: "escolha", img: "pron-he", frase: "He ___ happy.", options: ["is", "are"], resp: "is", dicaFala: "dica-he",
          ok: "Isso! <b>He is happy.</b>",
          dica: "Quase! Com <b>he</b>, usamos <b>is</b>. Tenta de novo 😊" },

        { t: "repare", img: "pron-she", en: "She is happy.", pt: "Ela está feliz.", audio: "she-is-happy", fala: "repare-she",
          tip: "<b>She</b> = ela. Com <b>he</b> e <b>she</b>, usamos <b>is</b>." },
        { t: "escolha", img: "pron-she", frase: "She ___ happy.", options: ["is", "am"], resp: "is", dicaFala: "dica-she",
          ok: "Isso! <b>She is happy.</b>",
          dica: "Quase! Com <b>she</b>, usamos <b>is</b>. Tenta de novo 😊" },

        {
          t: "desafio",
          id: "ex1-desafio",
          fala: "desafio-ex1",
          intro: "Agora um desafio! Escolha <b>am</b>, <b>is</b> ou <b>are</b> 💪",
          options: ["am", "is", "are"],
          aleatorio: false,
          grupos: false,
          itens: [
            { img: "pron-i",   frase: "I ___ happy.",   resp: "am", dicaFala: "dica-i",  dica: "Com <b>I</b>, usamos <b>am</b>." },
            { img: "pron-she", frase: "She ___ happy.", resp: "is", dicaFala: "dica-she",  dica: "Com <b>he</b> e <b>she</b>, usamos <b>is</b>." },
            { img: "pron-you", frase: "You ___ happy.", resp: "are", dicaFala: "dica-you", dica: "Com <b>you</b>, usamos <b>are</b>." },
            { img: "pron-he",  frase: "He ___ happy.",  resp: "is", dicaFala: "dica-he",  dica: "Com <b>he</b> e <b>she</b>, usamos <b>is</b>." },
          ],
        },

        {
          t: "conquista",
          titulo: "🎉 Olha o que você já sabe!",
          fala: "conquista-ex1",
          itens: [
            { en: "I am", audio: "i-am" },
            { en: "You are", audio: "you-are" },
            { en: "He is", audio: "he-is" },
            { en: "She is", audio: "she-is" },
          ],
          button: "Próximo: it, we, they ➡️",
        },
      ],
    },

    // ======================================================
    // EXERCÍCIO 2 · it is, we are, they are
    // ======================================================
    {
      titulo: "it is, we are, they are",
      steps: [
        {
          t: "menu",
          pose: "encouraging",
          fala: "abertura-ex2",
          text: "Você já sabe 4! Faltam só 3. Vamos?",
          buttons: [{ label: "Vamos!" }],
        },

        { t: "repare", img: "pron-it", en: "It is happy.", pt: "Ele está feliz. (o cachorro)", audio: "it-is-happy", fala: "repare-it",
          tip: "<b>It</b> = ele ou ela, para animais e coisas. Usamos <b>is</b>, igual a he e she." },
        { t: "escolha", img: "pron-it", frase: "It ___ happy.", options: ["is", "are"], resp: "is", dicaFala: "dica-it",
          ok: "Isso! <b>It is happy.</b>",
          dica: "Quase! <b>It</b> funciona como he e she: usamos <b>is</b>. Tenta de novo 😊" },

        { t: "repare", img: "pron-we", en: "We are happy.", pt: "Nós estamos felizes.", audio: "we-are-happy", fala: "repare-we",
          tip: "<b>We</b> = nós, <b>are</b> = somos ou estamos" },
        { t: "escolha", img: "pron-we", frase: "We ___ happy.", options: ["are", "is"], resp: "are", dicaFala: "dica-we",
          ok: "Isso! <b>We are happy.</b>",
          dica: "Quase! Com <b>we</b>, usamos <b>are</b>. Tenta de novo 😊" },

        { t: "repare", img: "pron-they", en: "They are happy.", pt: "Eles estão felizes.", audio: "they-are-happy", fala: "repare-they",
          tip: "<b>They</b> = eles ou elas. Em português muda, em inglês é <b>they</b> para os dois." },
        { t: "escolha", img: "pron-they", frase: "They ___ happy.", options: ["are", "am"], resp: "are", dicaFala: "dica-they",
          ok: "Isso! <b>They are happy.</b>",
          dica: "Quase! Com <b>they</b>, usamos <b>are</b>. Tenta de novo 😊" },

        {
          t: "padrao",
          fala: "padrao",
          pose: "proud",
          text: "Percebeu? São só <b>3 palavrinhas</b>!",
          grupos: [
            { verbo: "AM",  pronomes: "I",             cor: "#E67B32" },
            { verbo: "IS",  pronomes: "he, she, it",   cor: "#305D60" },
            { verbo: "ARE", pronomes: "you, we, they", cor: "#9C5F3C" },
          ],
        },

        {
          t: "desafio",
          id: "ex2-desafio",
          fala: "desafio-ex2",
          intro: "Agora um pronome por vez, em ordem surpresa. Se errar, eu ajudo e ele volta no final 😉",
          options: ["am", "is", "are"],
          aleatorio: true,
          grupos: true, // mostra o botão "Ver os grupos"
          itens: [
            { img: "pron-i",    frase: "I ___ happy.",    resp: "am", dicaFala: "dica-i",  dica: "Com <b>I</b>, usamos <b>am</b>." },
            { img: "pron-you",  frase: "You ___ happy.",  resp: "are", dicaFala: "dica-you", dica: "Com <b>you</b>, usamos <b>are</b>." },
            { img: "pron-he",   frase: "He ___ happy.",   resp: "is", dicaFala: "dica-he",  dica: "Com <b>he</b>, usamos <b>is</b>." },
            { img: "pron-she",  frase: "She ___ happy.",  resp: "is", dicaFala: "dica-she",  dica: "Com <b>she</b>, usamos <b>is</b>." },
            { img: "pron-it",   frase: "It ___ happy.",   resp: "is", dicaFala: "dica-it",  dica: "Com <b>it</b>, usamos <b>is</b>, igual a he e she." },
            { img: "pron-we",   frase: "We ___ happy.",   resp: "are", dicaFala: "dica-we", dica: "Com <b>we</b>, usamos <b>are</b>." },
            { img: "pron-they", frase: "They ___ happy.", resp: "are", dicaFala: "dica-they", dica: "Com <b>they</b>, usamos <b>are</b>." },
          ],
        },

        {
          t: "conquista",
          titulo: "🎉 Você completou o to be!",
          fala: "conquista-ex2",
          texto: "I am · you are · he is · she is · it is · we are · they are",
          button: "Próximo: ser ou estar? ➡️",
        },
      ],
    },

    // ======================================================
    // EXERCÍCIO 3 · Como fica em inglês?
    // ======================================================
    {
      titulo: "Como fica em inglês?",
      steps: [
        {
          t: "say",
          pose: "explaining",
          fala: "intro-ex3",
          text: "Agora você monta as frases! Veja em português e toque nas <b>peças</b> para formar a frase em inglês.",
        },

        { t: "repare", img: "scene-doctor", en: "I am a doctor.", pt: "Eu sou médica.", audio: "i-am-a-doctor", fala: "repare-doctor",
          tip: "Em inglês, colocamos <b>a</b> antes da profissão." },

        { t: "montar", img: "scene-home", pt: "Eu estou em casa.", ptFala: "pt-casa",
          pecas: ["I am", "at", "home"], audio: "i-am-at-home" },
        { t: "montar", img: "scene-doctor", pt: "Eu sou médica.", ptFala: "pt-medica-eu",
          pecas: ["I", "am", "a", "doctor"], audio: "i-am-a-doctor" },
        { t: "montar", img: "scene-teacher", pt: "Ela é professora.", ptFala: "pt-professora",
          pecas: ["She", "is", "a", "teacher"], audio: "she-is-a-teacher" },
        { t: "montar", img: "scene-tired", pt: "Ele está cansado.", ptFala: "pt-cansado",
          pecas: ["He", "is", "tired"], audio: "he-is-tired" },
        { t: "montar", img: "pron-we", pt: "Nós somos amigos.", ptFala: "pt-amigos",
          pecas: ["We", "are", "friends"], audio: "we-are-friends" },
        { t: "montar", img: "scene-work", pt: "Eles estão no trabalho.", ptFala: "pt-trabalho",
          pecas: ["They", "are", "at", "work"], extras: ["is"], audio: "they-are-at-work" },

        {
          t: "conquista",
          titulo: "🎉 Muito bem!",
          fala: "conquista-ex3",
          texto: "Você montou frases com <b>ser</b> e com <b>estar</b>, e usou o mesmo verbo nos dois!",
          button: "Próximo: escute e monte ➡️",
        },
      ],
    },

    // ======================================================
    // EXERCÍCIO 4 · Escute e desembaralhe a frase
    // ======================================================
    {
      titulo: "Escute e monte a frase",
      steps: [
        {
          t: "menu",
          pose: "listening",
          fala: "abertura-ex4",
          text: "Agora é com o ouvido! 🎧 Escute e monte a frase.",
          buttons: [{ label: "Vamos!" }],
        },

        { t: "escutar", audio: "i-am-happy",       pt: "Eu estou feliz.", ptFala: "pt-feliz",
          pecas: ["I", "am", "happy"] },
        { t: "escutar", audio: "he-is-tired",      pt: "Ele está cansado.", ptFala: "pt-cansado",
          pecas: ["He", "is", "tired"] },
        { t: "escutar", audio: "she-is-a-doctor",  pt: "Ela é médica.", ptFala: "pt-medica-ela",
          pecas: ["She", "is", "a", "doctor"] },
        { t: "escutar", audio: "we-are-at-home",   pt: "Nós estamos em casa.", ptFala: "pt-casa-nos",
          pecas: ["We", "are", "at", "home"] },
        { t: "escutar", audio: "they-are-at-work", pt: "Eles estão no trabalho.", ptFala: "pt-trabalho",
          pecas: ["They", "are", "at", "work"], extras: ["is"] },
        { t: "escutar", audio: "it-is-a-dog",      pt: "É um cachorro.", ptFala: "pt-cachorro",
          pecas: ["It", "is", "a", "dog"], extras: ["are"] },

        {
          t: "conquista",
          titulo: "🎉 Você entendeu 6 frases em inglês só de ouvir!",
          fala: "conquista-ex4",
          itens: [
            { en: "I am happy.",       pt: "Eu estou feliz.",       audio: "i-am-happy" },
            { en: "He is tired.",      pt: "Ele está cansado.",     audio: "he-is-tired" },
            { en: "She is a doctor.",  pt: "Ela é médica.",         audio: "she-is-a-doctor" },
            { en: "We are at home.",   pt: "Nós estamos em casa.",  audio: "we-are-at-home" },
            { en: "They are at work.", pt: "Eles estão no trabalho.", audio: "they-are-at-work" },
            { en: "It is a dog.",      pt: "É um cachorro.",        audio: "it-is-a-dog" },
          ],
          button: "Ver o que vem depois ➡️",
        },
      ],
    },
  ],

  // ---------------- TELA FINAL ----------------
  final: {
    titulo: "🎉 Você completou a primeira fase!",
    fala: "final",
    texto:
      "Você já usa o <b>to be</b> no presente afirmativo. Que tal continuar? Ainda tem mais pela frente:",
    bloqueados: ["Negativa", "Perguntas", "Desafio final"],
    jogarDeNovo: "Jogar de novo",
  },
};

# 🐝 Spelling Bee - Week 8

Jogo de ortografia (spelling bee) em inglês: a criança ouve a palavra
ou frase (áudio real gerado com ElevenLabs) e digita o que ouviu. Tem 4
modos, escolhidos na tela inicial: "Practice" (Letter Scramble), "Phase
1"/"Phase 2" (digitar a palavra ouvida) e "Sentence Buzz" (digitar a
frase inteira ouvida).

Vocabulário desta lista: 40 palavras terminadas em "-ity" (obscenity,
amenity, serenity, dignity, indignity, maternity/maternal, eternity/
eternal, unity, community, immunity, necessity/necessary/necessarily,
charity, opportunity, irregularity, peculiarity, sincerity/insincerity,
celebrity, sensitivity, creativity, authority, majority, minority, e
suas formas plurais -ies).

Sem backend, sem login, sem build step — arquivos estáticos que funcionam
em qualquer navegador, prontos para GitHub Pages.

## 📁 Estrutura

```
index.html                   → estrutura do jogo (início, jogo, resultado)
css/style.css                 → visual (tema abelha/colmeia)
js/game-data.js                → vocabulário + frases (EDITAR AQUI)
js/game.js                     → motor do jogo (lógica, pontuação, áudio)
assets/audio/words/             → um arquivo .mp3 por palavra
assets/audio/sentences/          → um arquivo .mp3 por frase (Sentence Buzz)
assets/img/                       → mascote Buzzy (bee-mascot.png)
```

## ✏️ Editando o vocabulário

Mesmo formato das semanas anteriores: `js/game-data.js` tem
`SPELLING_PHASES` (Phase 1/2), `CHALLENGE_WORDS` (Practice) e `SENTENCES`
(Sentence Buzz). Veja o README da Week 6 para a explicação completa dos
campos `word`/`audio`/`hintEN`/`properWords`.

## 🎮 Como funciona

Igual à Week 6/7 (Phase 1/Phase 2/Sentence Buzz digitando, Practice com
letras embaralhadas, mesmo sistema de pontos, confete, som, "_"
sinalizando letra faltando, botão "Menu" nos resultados) — veja o README
da Week 6 para o passo a passo completo.

### Vírgulas não contam no "Sentence Buzz"

Como na Week 7, várias frases desta semana têm vírgulas internas (ex:
"Sincerity, dignity, and serenity make a good friend."). A professora
pediu — e mantivemos — que a vírgula nunca conte como erro: `js/game.js`
remove toda vírgula de cada palavra digitada e de cada palavra da
resposta certa antes de comparar (função `tokenize()`), então só a
ortografia das palavras importa.

## 🔊 Áudio

Um único áudio com as 40 palavras e um segundo único áudio com as 10
frases, ambos cortados por detecção de silêncio — igual ao processo das
semanas anteriores à Week 7.

Dada a bagunça que aconteceu na Week 7 com esse mesmo tipo de áudio
único, as 40 palavras foram verificadas com cuidado extra antes de
cortar: além de checar a contagem de segmentos em duas sensibilidades
diferentes de detecção de silêncio (sempre batendo em 40), calculamos a
proporção duração/sílabas de cada palavra e comparamos com as palavras
vizinhas — se o áudio estivesse embaralhado como na Week 7, essa
proporção dispararia de forma inconsistente nos pontos de troca. Aqui
todas as 40 proporções ficaram numa faixa estreita e consistente (0.14
a 0.25), sem nenhum salto suspeito, o que deu confiança de que a ordem
do áudio realmente bate com a lista de palavras, sem precisar pedir
áudios separados por palavra como na Week 7.

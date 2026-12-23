# Áudios do Leo — Tabuada (versão grátis e versão completa)

Os dois jogos usam **os mesmos arquivos**, numa pasta só:

`public/assets/games/tabuada/audio/leo/<id>.mp3`

O **id** é o nome do arquivo (ex.: `como-3.mp3`). Depois de salvar os mp3 nessa pasta,
troque `ativa: false` para `ativa: true` em `LEO_AUDIO`, no arquivo
`public/assets/games/tabuada/data.js`. Enquanto estiver `false`, o jogo roda só com texto.

- **Total: 48 áudios** cobrem os dois jogos. A versão grátis usa 28 deles e a completa usa 45
  (veja as colunas "Grátis" e "Completa"; algumas falas são só de um dos jogos, como a abertura).
- O texto de cada linha é exatamente o que aparece no balão do Leo. Se mudar a frase
  aqui, mude também no `data.js` (`LEO_*`) para o áudio e o texto continuarem iguais.

## Como o som funciona no jogo (padrão de todos os jogos)

1. Antes de tudo aparece a tela **"Este jogo tem som!"**, com dois botões:
   **🔊 Continuar com som** e **🔇 Continuar sem som**.
2. **Com som:** tudo toca sozinho (esse primeiro toque também libera o áudio no celular).
3. **Sem som:** nada toca; o jogo segue com os textos e a introdução de cada fase já abre o **"Ler o texto"**.
4. O botão **🔊 do topo** continua nos dois casos, para ligar ou silenciar a qualquer momento.

**O que o Leo explica antes de cada fase** (áudios `como-N` e depois `tip-N`): primeiro o que fazer
(arrastar o passarinho, clicar no balão...), depois o truque daquela tabuada.

## Prompt para a voz do Leo (cole no gerador de voz)

```
Voz do Leo: um menino brasileiro de uns 11 anos, simpático, animado e gentil, falando em
português do Brasil. É o parceiro de jogo de crianças pequenas (8 a 10 anos). Fala
em ritmo médio, claro e bem articulado, com sorriso na voz e entusiasmo natural — sem
exagerar e sem soar como locutor de TV. Nas explicações ("Como jogar" e "Truque") fala um
pouco mais devagar e calmo. Nos acertos fica empolgado; nos erros é acolhedor e
encorajador, nunca decepcionado. Frases curtas, pausas pequenas depois de vírgulas e
pontos. Pronuncie "×" como "vezes", "=" como "é igual a" e ignore a seta "→" (só faça uma pausa). Use sempre a MESMA voz em todos os arquivos.
```

Dicas: gere cada linha como um arquivo separado, exporte em **mp3**, deixe pouco silêncio no começo e no fim
(o jogo toca um áudio logo depois do outro), e dê o nome exato do **id**.

## 1. Abertura e mapa

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `home-free.mp3` | Oi, eu sou o Leo! Vem comigo: vamos treinar as tabuadas do 3, do 5 e do 7! | ✅ | — |
| `home-full.mp3` | Oi, eu sou o Leo! Vem comigo: vamos virar mestres da tabuada, do 1 ao 10! | — | ✅ |
| `home-volta.mp3` | Que bom te ver de novo! Bora continuar de onde a gente parou? | ✅ | ✅ |
| `mapa-free.mp3` | Escolha uma área brilhante do mapa para jogar. As áreas com cadeado fazem parte da Aventura Completa. | ✅ | — |
| `mapa-full.mp3` | Escolha uma área do mapa para jogar. Você pode começar por onde quiser! | — | ✅ |
| `area-trancada.mp3` | Essa área faz parte da Aventura da Tabuada completa. Quer conhecer? | ✅ | — |

## 2. Como jogar (antes de começar cada fase)

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `como-1.mp3` (tabuada do 1) | Clique no balão com a resposta certa! | — | ✅ |
| `como-2.mp3` (tabuada do 2) | Arraste o passarinho até a minhoca certa! | — | ✅ |
| `como-3.mp3` (tabuada do 3) | Arraste a borboleta até a flor certa! | ✅ | ✅ |
| `como-4.mp3` (tabuada do 4) | Arraste o monstro até o cogumelo certo! | — | ✅ |
| `como-5.mp3` (tabuada do 5) | Clique na maçã certa e veja ela cair na cesta! | ✅ | ✅ |
| `como-6.mp3` (tabuada do 6) | Clique no floco certo e ajude a construir o boneco de neve! | — | ✅ |
| `como-7.mp3` (tabuada do 7) | Arraste o esquiador até o número certo! Se demorar, os números trocam de lugar. | ✅ | ✅ |
| `como-8.mp3` (tabuada do 8) | Clique na bandeira certa! | — | ✅ |
| `como-9.mp3` (tabuada do 9) | Clique no cacto certo! | — | ✅ |
| `como-10.mp3` (tabuada do 10) | Arraste o resultado certo para dentro do vulcão! | — | ✅ |
| `como-11.mp3` (Challenge) | Clique no cristal certo! | — | ✅ |

## 3. Truque do Leo para cada tabuada (também na introdução da fase)

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `tip-1.mp3` (tabuada do 1) | Moleza: qualquer número vezes 1 fica do jeitinho que está! | — | ✅ |
| `tip-2.mp3` (tabuada do 2) | A tabuada do 2 é o dobro! 2 × 6 é o mesmo que 6 + 6. | — | ✅ |
| `tip-3.mp3` (tabuada do 3) | Na tabuada do 3, é só ir somando 3: 3, 6, 9, 12, 15... Conta nos dedos se precisar! | ✅ | ✅ |
| `tip-4.mp3` (tabuada do 4) | A do 4 é o dobro do dobro. Primeiro dobra, depois dobra de novo! | — | ✅ |
| `tip-5.mp3` (tabuada do 5) | Olha o segredo do 5: o resultado sempre termina em 0 ou em 5! | ✅ | ✅ |
| `tip-6.mp3` (tabuada do 6) | Dica: 6 × 5 é metade de 6 × 10. Começa por esse e vai ajustando! | — | ✅ |
| `tip-7.mp3` (tabuada do 7) | A do 7 é das mais difíceis, então vai devagar! | ✅ | ✅ |
| `tip-8.mp3` (tabuada do 8) | A do 8 é o dobro da do 4. Se você sabe a do 4, já está no meio do caminho! | — | ✅ |
| `tip-9.mp3` (tabuada do 9) | Você já sabe boa parte da do 9! Se lembrar das outras tabuadas, é só trocar a ordem: 3 × 9 é 27, e 9 × 3 também é 27! | — | ✅ |
| `tip-10.mp3` (tabuada do 10) | Essa é a mais fácil do mundo!!! é só colocar um zero no final! | — | ✅ |
| `tip-11.mp3` (Challenge) | Desafio final! Aqui vale a tabuada toda, de todas as áreas. Eu confio em você! | — | ✅ |

## 4. Quando a criança acerta

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `acerto-1.mp3` | Isso aí! | ✅ | ✅ |
| `acerto-2.mp3` | Mandou bem! | ✅ | ✅ |
| `acerto-3.mp3` | É isso mesmo! | ✅ | ✅ |
| `acerto-4.mp3` | Boa! Você é craque! | ✅ | ✅ |
| `acerto-5.mp3` | Perfeito! | ✅ | ✅ |
| `acerto-6.mp3` | Muito bem! | ✅ | ✅ |

## 5. Quando a criança erra, e dicas

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `dica-soma.mp3` | Olha a dica no balão: some o mesmo número várias vezes até chegar no resultado! | ✅ | ✅ |
| `dica-um.mp3` | Lembra? Qualquer número vezes 1 fica do mesmo jeito! | ✅ | ✅ |
| `erro-1.mp3` | Ops, vamos tentar de novo! | ✅ | ✅ |
| `erro-2.mp3` | Quase! Pensa mais um pouquinho. | ✅ | ✅ |
| `erro-3.mp3` | Sem pressa, você consegue! | ✅ | ✅ |
| `erro-4.mp3` | Foi por pouco! Tenta outra vez. | ✅ | ✅ |

## 6. Combos (sequência de acertos)

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `combo-3.mp3` | Combo de três! Você está pegando fogo! | ✅ | ✅ |
| `combo-5.mp3` | Combo de cinco! Que sequência incrível! | ✅ | ✅ |
| `combo-8.mp3` | Combo incrível! Ninguém te segura! | ✅ | ✅ |

## 7. Fim da rodada e desafio final

| Arquivo (id) | Fala do Leo | Grátis | Completa |
|---|---|:-:|:-:|
| `fim-3.mp3` | Uau, três estrelas! Você mandou muito bem! | ✅ | ✅ |
| `fim-2.mp3` | Muito bem! Joga de novo pra pegar a terceira estrela! | ✅ | ✅ |
| `fim-1.mp3` | Boa! Treinar é assim mesmo. Joga de novo, eu sei que você consegue! | ✅ | ✅ |
| `desbloqueou-challenge.mp3` | Você jogou todas as áreas! O Templo de Cristal, o desafio final, está desbloqueado! | — | ✅ |
| `challenge-parabens.mp3` | Você completou o desafio final! Que orgulho! Você é um mestre da tabuada! | — | ✅ |

## Lista corrida para colar (um por linha: id | fala)

```
home-free | Oi, eu sou o Leo! Vem comigo: vamos treinar as tabuadas do 3, do 5 e do 7!
home-full | Oi, eu sou o Leo! Vem comigo: vamos virar mestres da tabuada, do 1 ao 10!
home-volta | Que bom te ver de novo! Bora continuar de onde a gente parou?
mapa-free | Escolha uma área brilhante do mapa para jogar. As áreas com cadeado fazem parte da Aventura Completa.
mapa-full | Escolha uma área do mapa para jogar. Você pode começar por onde quiser!
area-trancada | Essa área faz parte da Aventura da Tabuada completa. Quer conhecer?
dica-soma | Olha a dica no balão: some o mesmo número várias vezes até chegar no resultado!
dica-um | Lembra? Qualquer número vezes 1 fica do mesmo jeito!
combo-3 | Combo de três! Você está pegando fogo!
combo-5 | Combo de cinco! Que sequência incrível!
combo-8 | Combo incrível! Ninguém te segura!
fim-3 | Uau, três estrelas! Você mandou muito bem!
fim-2 | Muito bem! Joga de novo pra pegar a terceira estrela!
fim-1 | Boa! Treinar é assim mesmo. Joga de novo, eu sei que você consegue!
desbloqueou-challenge | Você jogou todas as áreas! O Templo de Cristal, o desafio final, está desbloqueado!
challenge-parabens | Você completou o desafio final! Que orgulho! Você é um mestre da tabuada!
acerto-1 | Isso aí!
acerto-2 | Mandou bem!
acerto-3 | É isso mesmo!
acerto-4 | Boa! Você é craque!
acerto-5 | Perfeito!
acerto-6 | Muito bem!
erro-1 | Ops, vamos tentar de novo!
erro-2 | Quase! Pensa mais um pouquinho.
erro-3 | Sem pressa, você consegue!
erro-4 | Foi por pouco! Tenta outra vez.
como-1 | Clique no balão com a resposta certa!
tip-1 | Moleza: qualquer número vezes 1 fica do jeitinho que está!
como-2 | Arraste o passarinho até a minhoca certa!
tip-2 | A tabuada do 2 é o dobro! 2 × 6 é o mesmo que 6 + 6.
como-3 | Arraste a borboleta até a flor certa!
tip-3 | Na tabuada do 3, é só ir somando 3: 3, 6, 9, 12, 15... Conta nos dedos se precisar!
como-4 | Arraste o monstro até o cogumelo certo!
tip-4 | A do 4 é o dobro do dobro. Primeiro dobra, depois dobra de novo!
como-5 | Clique na maçã certa e veja ela cair na cesta!
tip-5 | Olha o segredo do 5: o resultado sempre termina em 0 ou em 5!
como-6 | Clique no floco certo e ajude a construir o boneco de neve!
tip-6 | Dica: 6 × 5 é metade de 6 × 10. Começa por esse e vai ajustando!
como-7 | Arraste o esquiador até o número certo! Se demorar, os números trocam de lugar.
tip-7 | A do 7 é das mais difíceis, então vai devagar!
como-8 | Clique na bandeira certa!
tip-8 | A do 8 é o dobro da do 4. Se você sabe a do 4, já está no meio do caminho!
como-9 | Clique no cacto certo!
tip-9 | Você já sabe boa parte da do 9! Se lembrar das outras tabuadas, é só trocar a ordem: 3 × 9 é 27, e 9 × 3 também é 27!
como-10 | Arraste o resultado certo para dentro do vulcão!
tip-10 | Essa é a mais fácil do mundo!!! é só colocar um zero no final!
como-11 | Clique no cristal certo!
tip-11 | Desafio final! Aqui vale a tabuada toda, de todas as áreas. Eu confio em você!
```

## Observações

- A **dica de soma** durante o jogo (ex.: "Pensa assim: 7 + 7 + 7 = ?") muda a cada conta e aparece só em texto no balão; o áudio `dica-soma` manda olhar a dica, então não precisa gravar cada número.
- Os áudios de acerto/erro/combo são curtos de propósito, porque a criança responde rápido e o próximo toca em seguida.
- Quando a Dani gravar áudios novos (ex.: outro jogo de matemática), é só repetir este padrão: tela de som + `🔊` no topo + pasta `audio/leo/`.

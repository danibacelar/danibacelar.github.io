# Pendências futuras — Mrs. Dani Webapp

Lista de itens combinados com a Dani para fazer depois, fora da ordem em
que forem chegando. Atualizar (riscar o que foi feito, adicionar o que
for pedido) a cada sessão.

## 🎮 JOGOS — leia isto primeiro se a conversa for sobre criar/revisar jogos
A Dani vai abrir uma conversa separada só pra mexer em jogos (esta aqui
fica só pra ajustes do site). O que já ficou combinado:

**Elenco de personagens novo** (gerado no Gemini pela Dani, salvo em
`public/assets/characters/`):
- `elenco-corpo-inteiro.jpg` — Leo, Nina, Pip e Dona Cora, corpo inteiro,
  fundo claro (referência de estilo/visual).
- `elenco-expressoes-sheet.jpg` — sheet com 8 poses/expressões de cada um
  (normal, saudação, acerto/feliz, pensando, erro/tentar de novo, dando
  dica, empolgado/level up, + uma pose extra por personagem). Precisam
  ser recortadas em imagens individuais (igual já foi feito com a
  raposinha em `public/assets/mascot/poses/`) antes de usar nos jogos.

**Papel de cada um** (decidido com a Dani):
- 🦊 Raposinha — continua sendo o mascote do SITE (home, menu, marketing).
  Não mexer nisso.
- Nina ("English & Culture") — narra/reage dentro dos jogos de **inglês**.
- Leo ("Math & Logic") — narra/reage dentro dos jogos de **matemática**.
- Pip (guaxinim curioso) e Dona Cora (vovó moderna) — apoio geral, podem
  aparecer em qualquer jogo (dica, comemoração, encorajamento), sem
  depender da matéria.

**Próximo jogo a criar: "Verbo To Be — Presente"** (vai ser o grátis de
gramática em inglês, narrado pela Nina). Esqueleto já combinado:
- Fase 0 — exemplo rápido e pulável (I am / You-We-They are / He-She-It is)
- Fase 1 — afirmativas, 8-10 perguntas múltipla escolha (ex: "She ___ happy")
- Fase 2 — negativas, 6-8 perguntas (isn't/aren't/am not)
- Fase 3 — perguntas, 6-8 perguntas ("___ you ready?")
- Tela final — placar + reação da Nina + gancho pro pacote futuro
  (passado/futuro do verbo To Be, quando esse pacote existir)
- Mecânica: múltipla escolha simples, mesmo padrão do jogo "What Time Is It"
- Feedback por pergunta: acertou → Nina comemora; errou → Nina incentiva
  e dá a dica, sem travar o jogo

Esse jogo ainda não foi construído (arquivo jogável) — só o planejamento
está pronto. A conversa nova pode seguir direto pra construção.

## 🔢 MATEMÁTICA — leia isto primeiro se a conversa for sobre criar/revisar jogos de matemática
A Dani abriu uma conversa separada só pra jogos de matemática (além da de
jogos de inglês e desta aqui, que cuida só do site). O que já ficou
combinado:

**Personagem:** Leo ("Math & Logic") narra/reage dentro dos jogos de
matemática — igual a Nina faz nos jogos de inglês. Sprites/poses de Leo
vêm do mesmo elenco novo salvo em `public/assets/characters/`
(`elenco-corpo-inteiro.jpg` e `elenco-expressoes-sheet.jpg`, com 8
poses/expressões por personagem) — ainda precisam ser recortadas em
imagens individuais (igual já foi feito com a raposinha em
`public/assets/mascot/poses/`) antes de usar no jogo.

**Sprites do Leo — FEITO:** recortados da folha de expressões em
`public/assets/characters/leo/` (`leo-<pose>.png` e `.webp`, fundo
transparente, SEM os balões em inglês que vinham desenhados): `normal`,
`greeting`, `happy`, `thinking`, `oops`, `hint`, `excited`, `curious`.
Pip e Dona Cora ainda não foram recortados.

**Jogo da tabuada — FEITO (2 jogos no catálogo, 1 motor):** a tabuada
original da Dani (repo `danibacelar/3ano-tabuada_math`) virou
`public/assets/games/tabuada/` (style.css, data.js, game.js, img/). Os dois
jogos só mudam o `index.html` (`window.TABUADA_MODE`):
- `tabuada-3-5-7` — GRÁTIS (`free: true`, `subject: "matematica"`): mapa
  completo, mas só as fases 3, 5 e 7 jogáveis; as outras aparecem
  trancadas e o Leo oferece a versão completa. Sem Challenge.
- `tabuada-completa` — PAGO (10 créditos, confirmado pela Dani):
  fases 1 a 10 + Challenge.
- O progresso usa a mesma chave de `localStorage` nos dois: quem joga o
  grátis e compra depois continua de onde parou.
- O Leo aparece na abertura, na tela de cada fase (truque da tabuada),
  reage a acerto/erro, dá dica de soma repetida no 2º erro e comenta o
  resultado da rodada.
- Em ambos os modos, para mudar o texto do Leo mexa em `data.js` (`LEO_*`).

**Padrão de som (vale para TODOS os jogos):** antes de tudo aparece a tela
"Este jogo tem som!" com "🔊 Continuar com som" / "🔇 Continuar sem som".
Com som, tudo toca sozinho (o toque também libera o áudio no celular);
sem som, nada toca e a introdução já abre o "Ler o texto". O botão 🔊 do
topo fica nos dois casos. Implementado na Nina (verbo-to-be-presente) e
na tabuada (`soundAsk()` / `setMuted()` em `assets/games/tabuada/game.js`).
Todo jogo novo, de inglês ou matemática, segue isso.

**Áudios do Leo na tabuada — FEITO:** os 48 mp3 estão em
`public/assets/games/tabuada/audio/leo/<id>.mp3` e `LEO_AUDIO.ativa` está
`true` em `data.js`. Lista de falas e prompt de voz em `webapp/AUDIOS-TABUADA.md`.
Se mudar o texto de uma fala em `data.js`, regravar o mp3 de mesmo id e
subir a versão (`?v=`) dos scripts nos dois `index.html`.

**Vídeos de abertura do Leo (tabuada):** a Dani editou um vídeo para cada
jogo, que substitui a imagem e o balão do Leo na tela inicial, com a fala
já dentro dele. Ficam em `public/assets/games/tabuada/intro/`:
`leo-intro.*` (grátis, fala = `home-free`) e `leo-intro-full.*` (completa,
fala = `home-full`, a confirmar com a Dani), cada um com .mp4, .webm e
-poster.jpg, configurados em `HOME_VIDEOS` (`data.js`). Aparecem só na 1ª
vez (sem progresso); depois volta a imagem + balão + áudio `home-volta`.
Sem som: poster com "▶ Assistir ao vídeo" e "Ler o texto" aberto.
A transcrição em `HOME_VIDEOS.<modo>.text` precisa ser igual à fala do
vídeo (grátis: confirmada pela Dani). Originais 1920×1080 (~6 MB)
reduzidos para 960 px (~0,4 MB); no do grátis foram cortadas as barras
pretas do primeiro segundo.

**Tabuada do 5 — arte nova (FEITO):** cenário de pomar em DUAS versões
(`fase5_cenario_celular.jpg` 9:16 e `fase5_cenario_pc.jpg` 16:9; o jogo usa a
vertical quando a tela está em pé e troca se girar — `bgImagePortrait` em
`data.js`), 10 maçãs numeradas 5–50 (`fase5_apple_<n>.png`) e cesta em duas
camadas (`fase5_cesta_fundo.png` + `fase5_cesta_frente.png`, com as maçãs
coletadas ENTRE as duas, para parecerem dentro). Como as maçãs têm o número
na imagem, as respostas erradas da fase 5 são múltiplos de 5 (igual às
flores do 3). Originais em `webapp/arte-original/tabuada-fase5/` (fora do
`public`, não vão pro ar). Prompts usados: estilo "neutro" (nem
feminino/masculino, nem infantil/adulto), fundo magenta para recorte.

**Tabuada do 7 — arte nova (FEITO):** "Geleira Brilhante" agora tem cenário
vertical + horizontal (`fase7_cenario_celular.jpg` / `fase7_cenario_pc.jpg`),
10 pinguins com plaquinha numerada 7–70 (`fase7_penguin_<n>.png`, são as
respostas) e uma foca que desce a encosta (`fase7_foca.png`, é o que a
criança arrasta). Layout: foca no alto, pinguins espalhados pelo cenário (`targetScatter`),
ficam parados (sem trocar de lugar, por ser uma das mais difíceis). Originais em `arte-original/tabuada-fase7/`.
**Áudio `como-7` regerado e instalado (FEITO)** (texto: "Arraste a foca até o pinguim com
o número certo!").

**Tabuada do 3 — tema novo (FEITO):** trocamos "Jardim das Flores"
(borboleta + flores, lido como feminino) por **"Lagoa dos Sapos"**: sapo de
olhos vermelhos (`fase3_sapo.png`, o que a criança arrasta), 10 vitórias-régias
numeradas 3–30 (`fase3_leaf_<n>.png`, as respostas) e cenário de lagoa
vertical + horizontal (`fase3_cenario_celular.jpg` / `fase3_cenario_pc.jpg`).
Mesmo esquema da fase 7: ponto de partida fixo, respostas espalhadas e
paradas, posição da certa em rodízio. Áudio `como-3` regerado e instalado.
Originais em `arte-original/tabuada-fase3/`. **Regra de ouro dos cenários:
sempre neutros** (nem feminino/masculino, nem infantil/adulto).

**Cenários das fases 1 e 2 (a fazer):** os fundos antigos (`fase1_cenario`,
`fase2_tabuada`) são só 16:9 e, no celular em pé, mostram
só os ~25% do meio da imagem. Refazer cada um em versão vertical + horizontal,
como a fase 5 (já existe o suporte `bgImagePortrait`).

**Pendências da tabuada:**
- Preço da versão completa CONFIRMADO pela Dani: 10 créditos. A versão
  paga é o jogo COMPLETO de 1 a 10 (não só o complemento).
- Imagens do jogo estão pesadas (~7 MB no total, balões/flores em PNG de
  ~180 KB cada): vale otimizar/converter pra webp depois.
- Se a Dani criar mais jogos de matemática, reaproveitar os sprites do Leo
  e o padrão grátis/pago deste.

## Próximo item já combinado
- Aviso de expiração de créditos por e-mail: mandar aviso ~3 dias antes
  de um jogo comprado vencer (hoje ele simplesmente trava sem avisar
  ninguém). Precisa de uma rotina que roda sozinha todo dia (Cron) +
  template de e-mail no mesmo estilo dos outros (Resend).

## Feedback dos amigos beta-testers
A Dani avisou que "tem mais algumas" sugestões vindo, ainda não enviadas.

## Ideias do documento "scrum" que um amigo mandou
Avaliado com a Dani — são para puxar uma de cada vez quando fizer sentido,
não para seguir como plano de sprints formal. Vale considerar:
- Histórico de compras visível para a família
- Prévias gratuitas jogáveis de todos os jogos (e tirar o selo
  "Prévia em breve" de quem ainda não tem)
- Área admin para a Dani cadastrar/editar jogos sem precisar pedir
  deploy (hoje o catálogo é um arquivo de código, `data/games.ts`)
- Testes automatizados, CI/CD mais robusto, monitoramento de erros,
  performance, acessibilidade — ir fazendo aos poucos, sem meta de
  sprint/cobertura numérica

**Descartado** (conflita com decisões já tomadas no projeto):
- i18n completo PT/EN — o site é pra ensinar inglês pra quem fala
  português; UI em português e jogos em inglês é intencional, não
  uma lacuna.
- "Perfis de aluno" — decisão explícita da Dani de não guardar
  nenhum dado pessoal de criança; a compra pertence à conta toda da
  família, de propósito.

## Design / sistema visual
- Escala tipográfica baseada na proporção áurea (limite da sequência de
  Fibonacci, ~1.618) definida em `site-style.css` (`--fs-xs` até
  `--fs-3xl`). Por pedido da Dani, por enquanto só a home usa essa
  escala (eyebrow e títulos de seção). Quando for mexer nas outras
  páginas, trocar os tamanhos de fonte soltos (`fontSize` inline, ou os
  valores fixos em `h1/h2/h3/.eyebrow`) pelas variáveis da escala, pra
  manter proporção em todo o site.

## Catálogo — revisão estratégica e pacotes
A Dani vai revisar os jogos existentes (muitos vieram de aulas particulares
e têm conteúdo demais pra um produto vendável). Combinado:
- Usar a "ficha de revisão" (problema específico, nome/série, matéria, ano,
  habilidade, dificuldade, tempo de sessão ~10-15min, tela de instrução,
  tela de resultado, bundle ou fatiado, candidato a grátis) pra cada jogo
  revisado ou criado.
- **Preço**: manter créditos avulsos, mas (1) destacar que o acesso é
  "ilimitado por 30 dias" (jogar quantas vezes quiser, não só uma vez);
  (2) oferecer pacotes de créditos com desconto por volume (ex: 30
  créditos por R$75 em vez de R$90); (4) se os jogos ficarem bem
  menores, considerar preço avulso menor (ex: 5 créditos) pra jogos
  pequenos, reservando 10 créditos pra jogos "pacote" com várias
  atividades. **Não** comunicar como "por família" — ela quer que
  famílias com filhos de idades diferentes comprem jogos diferentes.
- **Pacotes de jogos relacionados** (ideia nova, ainda sem conteúdo
  real — exemplo usado: "Verbo To Be" com jogos separados de presente/
  passado/futuro, mais um pacote dos 3 juntos com desconto): vender o
  pacote mais barato que a soma dos avulsos, com um botão "Veja os
  pacotes" (no menu e/ou na página de jogos que fazem parte de algum
  pacote). Combinado com a Dani: **esperar ela ter um grupo real de
  jogos relacionados prontos antes de construir isso** — não adianta
  montar a estrutura técnica em cima de exemplo fictício. Quando for
  construir, vai precisar de: um jeito de agrupar jogos num "pacote" no
  catálogo, uma página/seção de pacotes, e uma função nova de compra
  que libera vários jogos de uma vez (a atual `comprar_jogo_com_creditos`
  só faz 1 jogo por chamada).

## Catálogo — jogos de matemática
- Sugestão de uma mãe beta-testadora: adicionar jogos de matemática,
  além dos de inglês. O título da home já foi ajustado para "Pratique
  o inglês e a matemática...". Ainda faltam: os jogos de matemática em
  si (conteúdo/imagens a serem combinados com a Dani), e repensar os
  filtros de `/jogos` — hoje não existe filtro de "matéria" (assumia
  que tudo era inglês); com duas matérias, provavelmente vai precisar
  de um filtro novo.

## Bugs/conteúdo encontrados, ainda não resolvidos
- Rodapé da home (`src/app/page.tsx`): o link de contato mostra
  literalmente `[INFORMAÇÕES DE CONTATO]` — é um placeholder que nunca
  foi preenchido. Perguntar pra Dani o que colocar ali (e-mail? Instagram?
  WhatsApp?) ou remover a coluna "Contato" do rodapé.
- Jogo "Preposições — IN, ON, AT": os campos "o que vai aprender" e
  "por que essa atividade" estão duplicados com outro jogo (Prepositions
  of Time). Esperando a Dani mandar o texto certo desse jogo.
- O toggle de idioma PT/EN no menu (`.lang-toggle`) ainda não funciona de
  verdade — só visual.

## Catálogo de jogos
- 15 jogos foram removidos do ar (a Dani disse que ia "arrumar" o
  conteúdo deles) — podem voltar a ser pedidos no futuro.

## Infraestrutura / produção (mexer só quando a Dani pedir)
- Trocar credenciais do Mercado Pago de teste para produção
  (`MERCADOPAGO_MODO_TESTE`) quando ela decidir cobrar de verdade.
- Migrar o domínio `mrsdani.com.br` pra apontar pro novo site, quando
  ela decidir fazer a troca oficial do site antigo pelo novo.

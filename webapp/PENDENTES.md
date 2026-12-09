# Pendências futuras — Mrs. Dani Webapp

Lista de itens combinados com a Dani para fazer depois, fora da ordem em
que forem chegando. Atualizar (riscar o que foi feito, adicionar o que
for pedido) a cada sessão.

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

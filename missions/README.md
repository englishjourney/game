# EnglishJourney — Trilha de missões

Esta pasta reúne os documentos das novas missões. A sequência abaixo é o roteiro pedagógico de referência para a produção dos materiais; os registros antigos da tabela \`missions\` permanecem ativos até que os novos documentos sejam adicionados e a substituição seja feita.

## Progressão proposta

Cada etapa combina um campo de vocabulário com um objetivo gramatical. A trilha alterna foco lexical e gramatical sem tratar os assuntos como conteúdos isolados.

| Etapa | Tema e vocabulário | Foco gramatical / comunicativo |
|---|---|---|
| 01 | Days of the Week — dias da semana, sequência semanal e weekdays / weekend | Vocabulário básico de calendário e referência a dias |
| 02 | Months of the Year — meses do ano, números de 1 a 12 e sequência do calendário | Ordem dos meses e associação entre mês e número |
| 03 | Alphabet and Numbers — alfabeto, nomes e sons das letras, sílabas simples e números de 0 a 20 | Reconhecimento de sons iniciais, sílabas e formação de números com dezenas + unidades |
| 04 | Prices — money, penny, coin, cash, cards, voucher, currency e vocabulário de compras | Perguntar e responder preços, formas de pagamento e compreensão de uma conversa no supermercado |
| 05 | Countries and Nationalities — continentes, países e gentílicos em inglês | Reconhecer continentes, associar países às nacionalidades e usar *from* para indicar origem |
| 06 | Colors — cores primárias, secundárias e terciárias | Reconhecer nomes de cores em inglês e compreender misturas no modelo tradicional de tintas |
| 07 | Possessives — posse, proprietários, objetos e relações | Possessive 's, possessive adjectives e possessive pronouns |
| 08 | Body Parts — partes do corpo, cabeça, rosto, tronco, mãos, pernas e pés | Vocabulário do corpo, singular e plural irregular (foot/feet, tooth/teeth) |
| 09 | Places in town — lugares da cidade e serviços | There is / there are e preposições de lugar |
| 10 | Food & meals — alimentos, bebidas e refeições | Countable / uncountable nouns, some / any |
| 11 | People & descriptions — personalidade, aparência e características | Adjectives, equatives e comparatives |
| 12 | Abilities & technology — habilidades, dispositivos e ações digitais | Can / can't e perguntas sobre habilidades |
| 13 | Home & actions — cômodos, móveis e tarefas domésticas | Present continuous e contraste com simple present |
| 14 | Travel & directions — transporte, lugares e deslocamento | Imperatives, prepositions of movement e instruções |
| 15 | Past experiences — eventos, atividades e experiências | Simple past: verbos regulares e marcadores de tempo |
| 16 | Stories & memories — acontecimentos, sentimentos e narrativa | Simple past: verbos irregulares, negativas e perguntas |
| 17 | Media, opinions & plans — mídia, opiniões e planos | Future with *going to*, *should* e conectores de opinião |

## Regras de progresso e recompensa

- Apenas as missões desta trilha podem registrar resultados na tabela \`missions\`.
- Os jogos de \`otherGames/\` são recreativos: podem manter pontuação local durante a partida, mas não registram missões nem alteram \`users.score\`.
- Uma primeira conclusão válida de missão concede **+2 estrelas** em \`users.stars\`.
- A recompensa é única por aluno e por missão. Uma conclusão ou tentativa já registrada em \`done\` ou \`fail\` não concede novamente as estrelas.
- A coluna \`mission_score\` define apenas a meta de pontuação dentro do jogo da missão; ela não é somada a \`users.score\`.
- Na missão 02, o jogo da memória contém 24 cartas (12 números e 12 meses), concede 10 pontos por par e exige encontrar os 12 pares; o resultado final é 120 pontos e a meta cadastrada é 100.
- As missões registram o resultado por `recordMissionResult()` em `components/config.js`. A função usa um token temporário criado após validar usuário e senha, envia a conclusão à Edge Function `the-city-sleeps` e só o servidor chama o RPC transacional `record_mission_result` com a identidade validada do aluno. O RPC não fica disponível diretamente ao papel público `anon`.
- A função transacional impede recompensas duplicadas por reenvio ou chamadas simultâneas. Sessões sem token válido precisam ser renovadas com novo login antes do registro da missão.

## Padrão de efeitos sonoros de resposta

- Toda questão, quiz ou desafio avaliativo de uma missão deve reproduzir um efeito sonoro ao responder.
- A função compartilhada fica em \`components/feedback.js\`: importe \`playAnswerSound\` e chame \`playAnswerSound(true)\` quando a resposta for correta e \`playAnswerSound(false)\` quando for incorreta.
- A mesma regra vale para jogos dentro das missões, como combinações, memória e desafios de pontuação: reproduza o efeito somente quando o resultado da tentativa for confirmado.
- O som é sintetizado localmente com Web Audio, sem depender de arquivos externos. A implementação deve ser reutilizada pelas próximas missões, sem criar efeitos isolados em cada página.

## Missão 03 — Alphabet and Numbers

- Lição 1: alfabeto inglês (26 letras), diferença entre nome da letra e som inicial, e cinco sílabas simples com exemplos em áudio (MA, ME, MI, MO, MU).
- Lição 2: números de 0 a 20, dezenas de 20 a 90 e formação de números compostos com hífen, como *twenty-one* e *fifty-six*.
- Prática: nove questões com quatro alternativas cada — três sobre sons iniciais das letras, três sobre sílabas e três sobre identificação/formação de números.
- O resultado é calculado em percentual; a meta usa \`mission_score\` da tabela \`missions\` (80% como padrão local enquanto a missão não estiver cadastrada). A conclusão registrada concede as duas estrelas uma única vez.

## Missão 04 — Prices

- Lição 1: 12 termos de dinheiro e compras (penny, coin, money, cash, cash out, credit card, debit card, gift card, voucher, pay, payment e currency), apresentados por ilustrações e três opções por imagem. As opções incorretas usam vocabulário já visto nas missões anteriores.
- Lição 2: perguntas para descobrir preços (*How much is it?*, *How much does it cost?*, *How much is this T-shirt?*), respostas com valores e expressões usadas no caixa.
- Listening: vídeo incorporado do YouTube com uma conversa simples no supermercado e uma questão de compreensão sobre o preço das maçãs.
- Prática: 21 questões no total — 12 associações imagem/palavra, três sobre perguntas de preço, cinco sobre respostas e pagamento e uma de compreensão do vídeo. A meta padrão local é 80% enquanto a missão não estiver cadastrada.
- Observação de vocabulário: a forma verbal mais comum é *cash out*, escrita em duas palavras.

## Missão 05 — Countries and Nationalities

- Lição: sete continentes em inglês (Africa, Antarctica, Asia, Europe, North America, South America e Oceania), com explicação de que Antarctica não possui países.
- Vocabulário: 15 países e seus gentílicos/nacionalidades — Brazil/Brazilian, Argentina/Argentinian, the United States/American, Canada/Canadian, Mexico/Mexican, France/French, Germany/German, Portugal/Portuguese, Egypt/Egyptian, Nigeria/Nigerian, China/Chinese, Japan/Japanese, India/Indian, Australia/Australian e New Zealand/New Zealander.
- Uso em contexto: *I am from Brazil. I am Brazilian.*; *She is from Japan. She is Japanese.*
- Exercício: 15 questões de múltipla escolha, com três opções cada, sobre continentes, países e nacionalidades. A meta usa `mission_score` da tabela `missions` (80% como padrão local enquanto a missão não estiver cadastrada). A conclusão registrada concede as duas estrelas uma única vez.

## Missão 06 — Colors

- Lição 1: cores primárias no modelo tradicional de tintas e pigmentos — red, yellow e blue; inclui uma observação para diferenciar esse modelo do modelo RGB usado em telas e luz.
- Exercício 1: três questões simples para reconhecer as cores primárias e identificar uma cor que não pertence ao grupo.
- Lição 2: cores secundárias — orange (red + yellow), green (yellow + blue) e purple (blue + red).
- Exercício 2: três questões de associação entre as cores primárias misturadas e o resultado secundário.
- Lição 3: cores terciárias — red-orange, yellow-orange, yellow-green, blue-green, blue-violet e red-violet.
- Exercício 3: três questões sobre a mistura de uma cor primária com uma cor secundária vizinha.
- Desafio final: Colors Battle Royale, incorporado em iframe a partir de `otherGames/colors.html`. O jogo inicia automaticamente quando incorporado e sinaliza a vitória à missão. É recreativo e não concede score ou estrelas extras.
- A avaliação possui nove questões, usa `mission_score` da tabela `missions` (30% cadastrado para esta missão) e concede as duas estrelas da plataforma somente após a avaliação aprovada, a vitória no jogo e o registro transacional único.

## Missão 07 — Possessives

- Lição 1: uso de possessive 's para indicar posse, com proprietários no singular (*Maria's book*) e plurais terminados em -s (*the students' classroom*).
- Lição 2: possessive adjectives — my, your, his, her, its, our e their; posição antes do substantivo e diferença entre its e it's.
- Lição 3: possessive pronouns — mine, yours, his, hers, ours e theirs; substituição do substantivo e contraste entre *my book* e *mine*.
- Prática: nove questões de múltipla escolha, três para cada lição, com explicação após cada resposta e efeitos sonoros de acerto/erro.
- A avaliação usa a meta de 80% cadastrada em `mission_score`; a conclusão aprovada concede duas estrelas uma única vez por aluno.

## Missão 08 — Body Parts

- Lição 1: cabeça e rosto — head, hair, forehead, eye, ear, nose, mouth, tongue, chin, tooth e teeth.
- Lição 2: tronco e mãos — shoulders, chest, belly, bottom, hand, fingers e fingernails.
- Lição 3: pernas e pés — thigh, knees, foot e feet. Inclui o contraste entre os plurais irregulares foot → feet e tooth → teeth.
- Prática: nove questões de múltipla escolha, três por lição, com figuras, explicações em português e efeitos sonoros de resposta.
- Desafio final: jogo da memória com 44 cartas e 22 pares. Uma carta de cada par mostra uma ilustração da parte do corpo e a outra apresenta o nome em inglês. Todos os pares devem ser encontrados para concluir a missão.
- A meta de aprovação é 80% no quiz; o jogo da memória não adiciona pontos extras. A primeira conclusão válida concede duas estrelas uma única vez por aluno.

## Organização dos documentos

- Um documento por missão, com numeração no início do nome: `01-days-of-a-week`, `02-months-of-the-year`, `03-alphabet-and-numbers`, `04-prices`, `05-countries-and-nationalities`, `06-colors`, `07-possessives`, `08-body-parts` e assim por diante.
- Cada documento deve informar objetivo, vocabulário-alvo, explicação gramatical curta, exemplos contextualizados e atividade de aplicação.
- A dificuldade deve crescer de forma gradual: reconhecer e compreender, praticar com apoio e, por fim, aplicar em contexto.
- Os jogos de \`otherGames/\` ficam separados da trilha curricular e servem como atividades de diversão.

## Estado da migração

A interface da aba Missões já pode usar o mapa para mostrar progresso, missão atual, missões anteriores e etapas bloqueadas. Os links e conteúdos antigos da tabela \`missions\` não foram apagados nem substituídos nesta etapa.

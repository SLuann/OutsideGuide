// ─────────────────────────────────────────────
// Conquistas dos objetivos (id do objetivo → conquista)
// Os marcos (★) de cada dia continuam sendo as conquistas "grandes".
// Para colocar ícone: icone: "/icones/nome.png"
// ─────────────────────────────────────────────
const CONQUISTAS = {
  "d1-1": { nome: "Casa, Doce Casa?", descricao: "Você conheceu o vizinho que só mostra um olho e aprendeu a regra de ouro: não olhe pela janela.", icone: null },
  "d1-2": { nome: "Rastro Vermelho", descricao: "Seguiu a mancha de sangue até o fim do corredor e ainda saiu inteiro.", icone: null },
  "d1-3": { nome: "Descendo as Escadas", descricao: "Atravessou a porta grande e chegou ao F2. O prédio é bem maior do que parecia.", icone: null },

  "d2-1": { nome: "Amigo de Pelúcia", descricao: "Um ursinho valeu mais que qualquer arma: Joel agora luta ao seu lado.", icone: null },
  "d2-2": { nome: "Cliente Fiel", descricao: "Eugene abriu a loja. Até no fim do mundo existe comércio.", icone: null },
  "d2-3": { nome: "Boa Vizinhança", descricao: "Ouviu o pedido de ajuda de Jeanne e deu um jeito no Vicente e na Testemunha.", icone: null },

  "d3-1": { nome: "Vício Saudável", descricao: "Passou o dia jogando e voltou mais forte. Isso não é preguiça, é estratégia.", icone: null },
  "d3-2": { nome: "Alguém Precisa de Você", descricao: "Seguiu a pichação \"Help you\" e viu algo que não devia sumir tão rápido no escuro.", icone: null },
  "d3-3": { nome: "Voz no Cano", descricao: "Uma voz feminina falou pelo encanamento. No final, ela só queria papel e caneta.", icone: null },

  "d4-1": { nome: "Bem-vindo ao Labirinto", descricao: "Explorou o F1 sem se perder (muito) e conheceu Aurelius e Frederic.", icone: null },

  "d5-1": { nome: "Antes do Meio-Dia", descricao: "Conferiu as mudanças do F3 antes que o apartamento 32 se fechasse.", icone: null },
  "d5-2": { nome: "Mochila Pronta", descricao: "Revisou cada diálogo e cada apartamento antes de descer de vez.", icone: null },

  "d6-1": { nome: "Margem de Folga", descricao: "Fechou as pendências do dia 6 sem pressa. Raro num mundo em colapso.", icone: null },

  "d7-1": { nome: "Rosa Murcha", descricao: "O prazo de Charan passou. Alguns finais ficam para outra campanha.", icone: null },
  "d7-2": { nome: "Olhos para o Céu", descricao: "Conheceu os astrônomos: o grupo que decide o destino do prédio.", icone: null },

  "d8-1": { nome: "Caverna Selada", descricao: "O tremor fechou a caverna do estacionamento. Algumas portas só abrem uma vez.", icone: null },

  "d9-1": { nome: "Sorriso de Dentes", descricao: "Viu o que sobrou do apartamento 32. Ele parece sorrir de volta.", icone: null },

  "d10-1": { nome: "Boca Faminta", descricao: "Alimentou a boca na parede, reuniu Terra e Marte e abriu o caminho para o térreo.", icone: null },

  "d11-1": { nome: "Parada Inesperada", descricao: "Um ônibus atravessou o saguão e você encontrou o líder dos astrônomos.", icone: null },
  "d11-2": { nome: "Inquilino em Dia", descricao: "Pagou o aluguel do jeito mais estranho possível e saiu com a chave do porão.", icone: null },

  "d12-1": { nome: "Fundo do Poço", descricao: "Desceu aos esgotos, venceu a Fungal Lair e voltou de lá com a fita.", icone: null },

  "d13-1": { nome: "Subindo!", descricao: "Venceu a criatura do elevador e reabriu a metade esquerda do F2.", icone: null },
  "d13-2": { nome: "Páginas Faltantes", descricao: "Reuniu o manuscrito certo e o trecho que faltava na máquina de escrever.", icone: null },

  "d14-1": { nome: "Olhos Fechados", descricao: "Entregou as quatro representações do Visitante sem encarar nenhuma delas.", icone: null },

  "d15-1": { nome: "Última Conferência", descricao: "Checou cada requisito e fez o save antes do telhado. Prudência é sobrevivência.", icone: null },
  "d15-2": { nome: "O Ritual Perfeito", descricao: "Subiu ao telhado e não há volta. Que o mundo lá fora responda.", icone: null },
};

// ─────────────────────────────────────────────
// Ajuda para montar um dia em sequência (A → B → C)
// Cada item vira um nó com id d{dia}-{n}, x = posição, y = 0.
// Você pode sobrescrever x, y, requer ou icone em qualquer item.
// ─────────────────────────────────────────────

function montarDia(numero, marco, itens) {
  return {
    numero,
    titulo: `Dia ${numero}`,
    marco,
    objetivos: itens.map((item, i) => {
      const id = `d${numero}-${i + 1}`;
      return {
        id,
        icone: null,
        x: i,
        y: 0,
        requer: i === 0 ? [] : [`d${numero}-${i}`],
        conquista: CONQUISTAS[id] ?? null,
        ...item,
      };
    }),
  };
}

export const dias = [
  // ───────────── DIA 1 ─────────────
  montarDia(
    1,
    {
      nome: "Conquista Misteriosa",
      descricao: "Descubra o que está por trás dos eventos estranhos no prédio.",
      icone: null,
    },
    [
      {
        nome: "Explore seu apartamento",
        descricao: `Converse com o "vizinho", o olho na fresta da parede. Ele é responsável pelo salvamento do jogo.

No laptop, leia o aviso: não olhe pela janela.

Escove os dentes e tome banho para ganhar pontos de higiene e outros status.

Pegue os itens iniciais:
• 20 em dinheiro (em cima da mesa)
• Kit de primeiros socorros

Cozinha: o forno prepara comidas que recuperam vida e outros status.
Sala: jogue videogame no primeiro dia. Jogar dá habilidades e a chance de alguém bater na porta (comerciante, NPC recrutável ou monstro).`,
      },
      {
        nome: "Mancha de sangue",
        descricao: `Depois de jogar videogame por 2h, alguém bate na porta, mas não há ninguém. Só uma mancha de sangue no corredor.

Siga a mancha pela esquerda até o apartamento aberto, derrote os primeiros inimigos e pegue:
• 2x Quarters e 2x Nickels
• Taco de beisebol (equipe antes de explorar)
• Tônico
• 4x Bandagens
• Faca (após derrotar o vizinho)
• Chave
• 100 em dinheiro (após derrotar o observador e pegar a chave na mesa)

Volte e salve. Depois, na frente da porta da mancha, explore a casa do Vicente:
• 3x Faca de arremesso, 2x Garfo de mesa, Garfo de escultura
• Prato, Clube de golfe, Pano
• Cartucho "Inferno dos magos: lágrimas arcanas"
• 2x Garrafa de uísque, Chocky bar

Evite lutar com o Vicente e com o monstro do quarto ao lado: suas chances ainda são baixas.
Volte, salve, recupere a vida, cozinhe e jogue videogame.`,
      },
      {
        nome: "F2",
        descricao: `À direita do seu apartamento há uma porta grande com 2 inimigos. Derrote-os e use a chave para abrir o acesso aos outros andares.

Você está no F3. Desça para o F2 e converse com o Aster (astrônomo), um dos personagens principais.

Explore o F2: pela esquerda você acha a chave do apartamento 21. Pegue e fuja da criatura que vai te perseguir.

No apartamento 21:
• Porucare
• Papel ortográfico
• NPC Lyle: pergunte sobre o local e negocie o papel ortográfico para quando tiver uma câmera.

Volte ao F3, jogue videogame e durma para ir ao dia 2.`,
      },
    ]
  ),

  // ───────────── DIA 2 ─────────────
  montarDia(
    2,
    {
      nome: "Primeiro Aliado",
      descricao: "Joel entrou para a sua equipe e o prédio ficou menos solitário.",
      icone: null,
    },
    [
      {
        nome: "Início do dia 2",
        descricao: `O olho na parede comenta os estrondos da noite. Novos locais foram liberados.

O apartamento à sua frente está com a porta caída e há um monstro do lado de fora. Derrote-o e entre. Itens:
• Boné de beisebol, Ursinho de pelúcia, Camiseta, Maçaneta

Há dois quartos: uma criança brincando e Joel escovando os dentes. Converse com Joel até começar o combate. Na aba de itens, jogue o ursinho para ele: vocês viram amigos e ele entra na equipe.

Com a maçaneta de Joel, vá ao lado oposto, abra o quarto da mãe de Joel e derrote-a. Itens:
• Soldado, Bálsamo, Bolsa

Depois, pela porta à esquerda da sala:
• 4x Cheez-Stix, Frigideira, 2x Jarra de vinagre

Leve o soldado ao quarto da criança, brinque com ela e receba um colar de dentes. Volte para casa, recupere vida, salve e cozinhe.`,
      },
      {
        nome: "Comerciante",
        descricao: `Perto do astrônomo, no F2, há um bilhete: "Visite a loja de Eugene! Agora aberta no andar 2, apartamento 24".

Vá ao apartamento 24. Lá você compra itens para batalhas e recuperação.

Dica: compre só o essencial. Se sobrar dinheiro, aí sim compre mais.`,
      },
      {
        nome: "Pedido de ajuda",
        descricao: `No F2, apartamento 20, alguém pede ajuda. Itens:
• Esfregão, Produtos de limpeza, Garfo de mesa
• Bolinho, Sabão, Cutelo

Jeanne pede que você pegue as roupas dele na lavanderia do térreo (recompensa: 50 em dinheiro). Lyle tem uma passagem até lá, então fale com ele. Não faça isso agora.

Volte ao F3, vá à esquerda (apartamento do Vicente) e derrote o Vicente e a Testemunha. Pegue os itens deixados antes, como a cobaia (hamster).

Volte, recupere vida e jogue videogame: é essencial para a sua evolução.`,
      },
    ]
  ),

  // ───────────── DIA 3 ─────────────
  montarDia(
    3,
    {
      nome: "Voz no Cano",
      descricao: "Você ouviu alguém pedindo ajuda pelos canos do prédio.",
      icone: null,
    },
    [
      {
        nome: "Videogames",
        descricao: `Comece o dia focado em jogar videogame para ganhar habilidades e recrutar membros para a equipe.

O jogo tem poucos recursos, então não gaste à toa. Fique jogando "Inferno dos magos: lágrimas arcanas" até as 20h e só depois explore as novidades do dia 3.

Lembre-se: a cada dia o prédio libera novas possibilidades de exploração.`,
      },
      {
        nome: "Help you",
        descricao: `Saia e vá para a direita no corredor. Uma porta aberta tem a pichação "Help you". Itens:
• 40 em moeda
• Caixa de suco
• Uma nota com escritas
• Disco de Plutão, Disco vazio
• Bastão de metal
• Jarra de vinagre
• Colírio, D-Clogger
• 3x Sabão

Depois, pegadas e símbolos se formam no chão apontando para o interruptor da casa. Ao acendê-lo, você vê a imagem de uma criatura que logo desaparece.`,
      },
      {
        nome: "De volta para a casa de Lyle",
        descricao: `Volte à casa da Lyle para terminar os cômodos que ficaram para trás. No segundo cômodo da esquerda para a direita, derrote a criatura do fim do cômodo (porta aberta com manchas de sangue). Itens:
• Remédios
• Medicinal
• Sabão

Pela porta há uma escada para a área de encanamento do prédio. Uma voz feminina fala pelo cano: inicie o diálogo. No final ela pede papel e caneta.

Aqui há uma passagem para o F1, que é muito perigoso. Recomendo ir só no dia 4, totalmente recuperado. Vá para casa e durma.`,
      },
    ]
  ),

  // ───────────── DIA 4 ─────────────
  montarDia(
    4,
    {
      nome: "Labirinto do F1",
      descricao: "Você sobreviveu ao primeiro andar do prédio.",
      icone: null,
    },
    [
      {
        nome: "Andar 1",
        descricao: `O dia inteiro é para explorar o F1, pela passagem da casa do Lyle.

Os monstros do F1 são mais fortes. Evite lutas para não gastar recursos. O F1 é um labirinto: consulte o mapa do site.

Primeira porta à direita:
• Molotov, 2x Lixo, Vassoura, Lata de gasolina, Cavaleiro
• Aurelius, um dos astrônomos. Converse com eles, pois contam muito da história.

No apartamento mais próximo (direita, em cima) está o pintor Frederic:
• 4x Faca de mesa, 4x Cheez-Stix
Ao falar com ele você recebe as chaves do apartamento dele. Entre na primeira porta à esquerda:
• Luvas de plástico, Chapéu de cowboy, Jaqueta corta-vento, 80 em dinheiro

Explore todos os apartamentos possíveis evitando combate.`,
      },
    ]
  ),

  // ───────────── DIA 5 ─────────────
  montarDia(
    5,
    {
      nome: "Portas que Fecham",
      descricao: "O terceiro andar mudou e você se preparou para descer.",
      icone: null,
    },
    [
      {
        nome: "Novas mudanças no F3",
        descricao: `• Apartamento 30: liberado no dia 5. Explore e registre os itens úteis.
• Apartamento 31: liberado no dia 3. Importante para a fotografia de Aster e áreas secretas.
• Apartamento 37: disponível após o evento do apartamento 36 (no modo Cursed pode estar aberto desde o início). Tem o kit de criação, o projetor e Cinnamon, a cobaia.
• Apartamento 32: fecha ao meio-dia do dia 5 e só reabre no dia 9, transformado em Teeth Hell.

Os eventos de Joel e do irmão mais novo já deveriam estar resolvidos nos dias 2 e 3. Não deixe o apartamento 32 para depois.`,
      },
      {
        nome: "Preparação para os andares inferiores",
        descricao: `Revise os apartamentos abertos e converse com quem ainda tem diálogos novos.

Lyle (apartamento 21, F2) será importante: ele fornece o papel fotográfico usado na oferenda de Aster.

A passagem para o F1 fica no banheiro do apartamento 21. O F1 é um labirinto: use os marcos visuais do mapa e não trate os corredores como uma sequência reta.`,
      },
    ]
  ),

  // ───────────── DIA 6 ─────────────
  montarDia(
    6,
    {
      nome: "Prazo da Rosa",
      descricao: "Você aproveitou a margem do dia 6 para fechar pendências.",
      icone: null,
    },
    [
      {
        nome: "Concluir eventos opcionais",
        descricao: `O dia 6 é uma boa margem para terminar eventos opcionais já disponíveis. Nenhum apartamento novo abre hoje.

Evento com prazo (rota Mask): para manter a chance do final Mask em outra campanha, entregue a rosa do Shadow a Charan até o dia 6. Para isso, desenvolva a relação com o Shadow e acesse a caverna do estacionamento. Não é requisito do Final Verdadeiro.

Para a rota principal, conheça os astrônomos disponíveis e anote as tarefas que cada um pedirá.`,
      },
    ]
  ),

  // ───────────── DIA 7 ─────────────
  montarDia(
    7,
    {
      nome: "Os Astrônomos",
      descricao: "Você conheceu o grupo que sabe o que está lá fora.",
      icone: null,
    },
    [
      {
        nome: "Último prazo de Charan",
        descricao: `A partir do dia 7, Charan sai mais cedo e a chance de entregar a rosa (rota Mask) se perde. O prazo final era o dia 6.

Se você segue só o Final Verdadeiro, pode continuar sem essa missão: ela pertence a outro final.`,
      },
      {
        nome: "Conhecer os astrônomos",
        descricao: `Até aqui você deve ter encontrado:
• Aster: no F2
• Aurelius: no F1, perto da área de Frederic
• Jasper: no escritório do saguão do térreo, quando estiver acessível
• Beryl: do grupo dos astrônomos, participa da etapa das oferendas

Converse com cada um e explore os diálogos. Para o Final Verdadeiro, as conversas sobre o que fazer com o Visitante são especiais: escolha as respostas que defendem uma postura violenta, acumulando pelo menos 4 escolhas assim. O mais simples é sugerir a cada astrônomo que o Visitante seja eliminado.`,
      },
    ]
  ),

  // ───────────── DIA 8 ─────────────
  montarDia(
    8,
    {
      nome: "A Terra Treme",
      descricao: "Um terremoto mudou o estacionamento para sempre.",
      icone: null,
    },
    [
      {
        nome: "Mudança no estacionamento",
        descricao: `No dia 8, um terremoto sela a caverna abaixo do buraco no estacionamento.

Consequência: a rota da rosa de Charan (final Mask) deixa de estar disponível se não foi concluída antes.

Para o Final Verdadeiro, essa caverna não é necessária. Continue explorando os andares e finalize tarefas pendentes.`,
      },
    ]
  ),

  // ───────────── DIA 9 ─────────────
  montarDia(
    9,
    {
      nome: "Teeth Hell",
      descricao: "O apartamento 32 reabriu e já não é o mesmo.",
      icone: null,
    },
    [
      {
        nome: "Teeth Hell",
        descricao: `No dia 9, o apartamento 32 reabre com o nome Teeth Hell. Dois moradores concluem a transformação e o local já não funciona como nos primeiros dias.

Visite para registrar a mudança no mapa e ver o que restou. Não confunda com o apartamento original, que era importante para os eventos de Joel e do irmão dele.`,
      },
    ]
  ),

  // ───────────── DIA 10 ─────────────
  montarDia(
    10,
    {
      nome: "Discos Planetários",
      descricao: "Terra e Marte abriram o caminho para o térreo.",
      icone: null,
    },
    [
      {
        nome: "Abrir caminho para o térreo",
        descricao: `O acesso ao térreo exige dois discos planetários que somam 3: Terra (1) e Marte (2). A rota passa pelo F1.

Apartamento 13: A boca na parede
Leve o filhote de rato da área infestada por ratos. A boca exige uma oferenda e, depois, entrega o Disco da Terra.

Apartamento 11: Disco de Marte
Use o Disco da Terra para abrir o apartamento 11. Lá está o Disco de Marte, associado ao Rat Freak.

Com os dois discos, volte à escadaria e abra a passagem ao térreo.

Itens de progressão: Disco da Terra e Disco de Marte.`,
      },
    ]
  ),

  // ───────────── DIA 11 ─────────────
  montarDia(
    11,
    {
      nome: "O Saguão",
      descricao: "Você chegou ao térreo e encontrou o líder dos astrônomos.",
      icone: null,
    },
    [
      {
        nome: "O saguão e Jasper",
        descricao: `Na primeira entrada no térreo, um ônibus atravessa as portas do saguão. Os passageiros saem e se espalham pelo andar nas oito horas seguintes.

Localize o escritório de Jasper, líder dos astrônomos, e converse para entender como o grupo pretende lidar com o Visitante e quais oferendas serão necessárias.

Locais importantes:
• Saguão principal: área do acidente com o ônibus
• Escritório de Jasper
• Mutt's Fish and Chips: loja com estoque especial variável
• Apartamento do proprietário: necessário para chegar à chave do porão`,
      },
      {
        nome: "A chave do porão",
        descricao: `O apartamento do proprietário é uma sequência de áreas ligadas ao pagamento do aluguel. Avance pelos cômodos e cumpra as etapas exigidas até encontrar a chave do porão.

Com a chave, volte à passagem do porão e libere o acesso.`,
      },
    ]
  ),

  // ───────────── DIA 12 ─────────────
  montarDia(
    12,
    {
      nome: "Sob o Prédio",
      descricao: "O porão revelou os segredos escondidos abaixo de você.",
      icone: null,
    },
    [
      {
        nome: "Explorar o porão",
        descricao: `O porão conecta várias regiões: esgotos, estacionamento, sala da caldeira, Fungal Lair e outras passagens. Explore em etapas e anote no mapa do site os caminhos que ainda não visitou.

Esgotos: há um acampamento de sobreviventes amigáveis. Também está David, um professor que procura seus alunos. Converse com todos e registre os pedidos de David para voltar quando tiver novas pistas.

Fungal Lair: a entrada tem a chave da loja de conveniência. O labirinto guarda o Disco de Netuno. Com a chave, volte ao térreo e entre na loja. Na sala dos fundos está a fita VHS em branco, necessária para a oferenda de Beryl.

Itens importantes:
• Chave da loja de conveniência
• Disco de Netuno
• Fita VHS em branco`,
      },
    ]
  ),

  // ───────────── DIA 13 ─────────────
  montarDia(
    13,
    {
      nome: "Elevador Restaurado",
      descricao: "A metade esquerda do F2 voltou a ficar acessível.",
      icone: null,
    },
    [
      {
        nome: "Liberar o elevador",
        descricao: `O elevador fica no porão, a oeste do estacionamento. Só volta a funcionar depois que você vencer a criatura que o bloqueia.

Com ele funcionando, a metade esquerda do F2 fica acessível (estava isolada pelo desabamento):
• Apartamento 27: residência do Typewrither, com o manuscrito para Jasper
• Apartamento 28: apartamento alagado de Summer
• Outras passagens antes isoladas do F2`,
      },
      {
        nome: "Preparar a oferenda de Jasper",
        descricao: `No apartamento 27, procure o manuscrito solto e a parte que falta na máquina de escrever, no cômodo sudeste.

Os documentos "limpo" e "amassado" são distrações: o objetivo é reunir o manuscrito correto e o trecho faltante.

Guarde o material para entregar a Jasper quando terminar a preparação das oferendas.`,
      },
    ]
  ),

  // ───────────── DIA 14 ─────────────
  montarDia(
    14,
    {
      nome: "Quatro Oferendas",
      descricao: "Cada astrônomo recebeu a sua representação do Visitante.",
      icone: null,
    },
    [
      {
        nome: "As quatro oferendas",
        descricao: `Cada astrônomo recebe uma representação do Visitante. Não olhe diretamente as imagens verdadeiras: é fatal para Sam.

ASTER, fotografia
• Papel fotográfico com Lyle (apt. 21)
• Apt. 31: apague as luzes principais e ache o disco do vazio
• Use o telescópio para registrar o negativo apontado para fora
• Apt. 37: negativo no projetor, cabeça para baixo, papel fotográfico, ligue
• Leve a Lyle para revelar e busque na manhã seguinte
• Não examine a fotografia pronta

AURELIUS, pintura
• Converse com Frederic no F1 e conclua o evento dos autorretratos (bolsa de telas)
• No estúdio escuro, ache a tela correta sem olhar a imagem (deixa tinta azul nas mãos de Sam)
• Leve a tela protegida a Aurelius

JASPER, manuscrito
• Elevador funcionando, apt. 27, evento do Typewrither
• Manuscrito solto + parte que falta na máquina de escrever (sudeste)
• Os manuscritos limpo e amassado são falsos

BERYL, gravação de câmera
• Chave da loja de conveniência na Fungal Lair, fita VHS na sala dos fundos
• Escritório de segurança: pares de discos planetários com a mesma soma
• Coloque Cinnamon na cadeira e troque de canal até ela reagir
• Grave por um minuto real e entregue a Beryl
• Essa oferenda consome Cinnamon e é incompatível com a rota XIN-AMON no mesmo arquivo. Mantenha um save separado antes de gravar.`,
      },
    ]
  ),

  // ───────────── DIA 15 ─────────────
  montarDia(
    15,
    {
      nome: "Final Verdadeiro",
      descricao: "Você chegou ao telhado e completou o Ritual Perfeito.",
      icone: null,
    },
    [
      {
        nome: "Conferência antes do telhado",
        descricao: `Ao dormir no dia 15, o jogo avisa que é o último dia. Antes de avançar, confira o Final Verdadeiro:

• Conversou com os 4 astrônomos
• Pelo menos 4 escolhas de diálogo a favor de eliminar o Visitante
• Conseguiu o cartucho Massacre Princess Catholicon com o Gamer que bate à porta
• Terminou Massacre Princess (cerca de 12 sessões, ~29h no jogo: comece assim que tiver o cartucho)
• Preparou fotografia (Aster), pintura (Aurelius), manuscrito (Jasper) e gravação (Beryl)
• Entregou as 4 oferendas corretas
• Fez um save antes de subir ao telhado

Só sobreviver 15 dias leva ao final No Going Back, não ao Final Verdadeiro.`,
      },
      {
        nome: "O telhado e o ritual",
        descricao: `Depois que todos os astrônomos receberem as oferendas, Jasper entrega a chave do telhado. Se ele estiver vivo, fale com ele após as entregas.

Salve antes de subir: ao entrar no telhado não dá para voltar ao prédio.

Com as 4 oferendas corretas você segue a rota do Ritual Perfeito. O Final Verdadeiro exige também as escolhas de diálogo violentas, Massacre Princess concluído e uma condição especial ligada à habilidade Meteor Strike. Sem os requisitos, o jogo pode levar a outra variação do ritual.

Final pretendido: Final Verdadeiro (True Ending).`,
      },
    ]
  ),
];

export function diaCompleto(dia, cumpridos) {
  return dia.objetivos.every((obj) => cumpridos.includes(obj.id));
}

export function diaLiberado(numeroDia, cumpridos) {
  if (numeroDia === 1) return true;

  const diaAnterior = dias.find((d) => d.numero === numeroDia - 1);
  if (!diaAnterior) return false;

  return diaCompleto(diaAnterior, cumpridos);
}

const ESPACO_ROTULO = 0.75;
const ESPACO_MARCO = 1.5;

export function montarArvore() {
  const diasComConteudo = dias.filter((d) => d.objetivos.length > 0);
  const nos = [];
  const faixas = [];
  let yInicio = 0;
  let idMarcoAnterior = null;

  diasComConteudo.forEach((dia) => {
    const maxX = dia.objetivos.reduce((m, o) => Math.max(m, o.x), 0);
    const maxY = dia.objetivos.reduce((m, o) => Math.max(m, o.y), 0);
    const yObjetivos = yInicio + ESPACO_ROTULO;

    dia.objetivos.forEach((obj) => {
      nos.push({
        ...obj,
        y: yObjetivos + obj.y,
        requer:
          obj.requer.length === 0 && idMarcoAnterior
            ? [idMarcoAnterior]
            : obj.requer,
      });
    });

    const idsUsados = new Set(dia.objetivos.flatMap((o) => o.requer));
    const saidas =
      dia.saidas ??
      dia.objetivos.filter((o) => !idsUsados.has(o.id)).map((o) => o.id);

    const idMarco = `marco-${dia.numero}`;
    const yMarco = yObjetivos + maxY + ESPACO_MARCO;

    nos.push({
      id: idMarco,
      nome: dia.marco?.nome ?? `Conquista do ${dia.titulo}`,
      descricao:
        dia.marco?.descricao ??
        "Complete todos os objetivos do dia para desbloquear esta conquista.",
      icone: dia.marco?.icone ?? null,
      rotulo: "★",
      marco: true,
      completa: dia.objetivos.map((o) => o.id),
      x: maxX / 2,
      y: yMarco,
      requer: saidas,
    });

    faixas.push({ numero: dia.numero, titulo: dia.titulo, y: yInicio, yObjetivos });

    yInicio = yMarco + 1;
    idMarcoAnterior = idMarco;
  });

  return { nos, faixas };
}
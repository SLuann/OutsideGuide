// Conteúdo do 3º andar (F3) — Look Outside
// Ordem dos atributos em todas as tabelas de inimigos:
// HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK, EXP ("—" = sem valor informado)

export const guiaF3 = {
  colunasStats: ["HP", "STM", "ATK", "DEF", "BAL", "B.DEF", "AGI", "LCK", "EXP"],

  // ───────────────────────── 1. VISÃO GERAL ─────────────────────────
  visaoGeral: {
    paragrafos: [
      "O terceiro andar é o ponto inicial da exploração em Look Outside. É nele que fica o Apartamento 33, onde Sam mora. Ao longo dos dias, novos apartamentos são liberados e os acontecimentos do andar mudam.",
    ],
    listaTitulo: "O andar contém",
    lista: [
      "Apartamento 33, a residência de Sam.",
      "Apartamentos 30 a 38 (o 39 aparece apenas associado à transformação da Família Dentes).",
      "O armário do zelador.",
      "Uma máquina de venda automática.",
      "A escadaria que leva aos outros andares.",
    ],
    cronologia: {
      titulo: "Cronologia de abertura dos apartamentos",
      colunas: ["Dia", "Acontecimento"],
      linhas: [
        ["Dia 1", "Apartamentos 33, 35 e 36 estão acessíveis."],
        ["Dia 2", "Apartamento 32 é aberto; Clint aparece no corredor."],
        [
          "Dia 3",
          "Apartamento 31 é aberto. É o último dia para encontrar os meninos da Família Dentes antes do fechamento do apartamento.",
        ],
        ["Dia 4", "Louis retorna ao Apartamento 38, que é liberado."],
        [
          "Dia 5",
          "Apartamento 30 é liberado. O Apartamento 32 é tomado pelos dentes e fica fechado ao meio-dia.",
        ],
        ["Dia 9", "Apartamento 32 reabre em sua versão transformada, chamada Teeth Hell."],
      ],
    },
  },

  // ───────────────────────── 2. LOCAIS E APARTAMENTOS ─────────────────────────
  locais: [
    {
      nome: "Apartamento 33 — Residência de Sam",
      paragrafos: [
        "É o apartamento do protagonista e funciona como sua base durante o jogo. Sam deve retornar para cá depois de explorar o edifício.",
        "É possível utilizar o apartamento para descansar, organizar itens e realizar outras atividades de preparação.",
      ],
    },
    {
      nome: "Apartamento 32 — Família Dentes",
      abertura: "Dia 2",
      paragrafos: [
        "É a residência de Clint, Madison e seus filhos: Joel, Benjamin e Rosie, posteriormente conhecida como Baby Teeth. O apartamento possui acontecimentos importantes relacionados aos membros da família e à progressão de suas mutações.",
      ],
      listas: [
        {
          titulo: "Linha do tempo",
          itens: [
            "Dia 2: Clint aparece no corredor e o apartamento fica acessível.",
            "Dias 2 e 3: período importante para interagir com Joel e Benjamin.",
            "Dia 5: o apartamento é tomado por dentes e fica inacessível.",
            "Dia 9: reabre como Teeth Hell, uma área completamente transformada.",
          ],
        },
      ],
    },
    {
      nome: "Apartamento 31 — Antiga residência de Edwin",
      abertura: "Dia 3",
      paragrafos: [
        "Pertencia a Edwin, que alugava equipamentos fotográficos e trabalhava com os Astrônomos desde a descoberta do Visitante.",
        "Na parte externa, há uma mensagem pintada na parede: “HELP YOU”, acompanhada de uma seta indicando a entrada.",
      ],
      listas: [
        {
          titulo: "O apartamento contém",
          itens: [
            "Sala de astronomia e telescópio.",
            "Câmara escura.",
            "Áreas relacionadas ao Disco de Plutão e ao Disco do Vazio.",
            "A criatura Stargazer e outros monstros.",
          ],
        },
      ],
      observacao:
        "O telescópio é importante para a obtenção do negativo fotográfico utilizado na oferenda de Aster.",
    },
    {
      nome: "Apartamento 30 — Taxidermia",
      abertura: "Dia 5",
      paragrafos: [
        "É conhecido como o apartamento da Taxidermia. Uma figura estranha e imóvel aparece diante da porta.",
        "O local contém diversas criaturas relacionadas à taxidermia, incluindo Wirecutter, Needles, Scissors, Crow, Crocodile, Limbs e Tiger.",
        "A figura que permanece no corredor também está relacionada ao encontro com o chefe Taxidermy.",
      ],
    },
    {
      nome: "Apartamento 34 — Apartamento Congelado",
      abertura: "Entrada bloqueada por gelo",
      paragrafos: [
        "O acesso ao apartamento está bloqueado por uma camada de gelo. Existem diferentes alternativas dentro do jogo para liberar a entrada, incluindo itens de fogo, sal derretedor de gelo ou a presença de Monty no grupo.",
        "O local contém criaturas associadas ao frio, como Tuque, Trapper Hat, Balaclava, Scarf, Earmuffs, Triscarf e Pompom.",
      ],
      observacao:
        "Importante: o gelo encontrado dentro do apartamento possui uma condição diferente. Ele só pode ser derretido com Ice Melt Salt.",
    },
    {
      nome: "Apartamento 35 — Residência de Sybil",
      paragrafos: [
        "É a residência de Sybil, vizinha de Sam. Ela conversa com o protagonista por meio de um buraco na parede.",
        "Sybil é importante porque funciona como ponto de salvamento nos modos Survivor e Cursed. Ela não abre a porta diretamente, mas é possível entrar no apartamento por meio de uma chave encontrada nos fundos do Apartamento 12.",
      ],
    },
    {
      nome: "Apartamento 36 — Vizinho Ferido",
      abertura: "Dia 1",
      paragrafos: [
        "É o primeiro apartamento explorável após sair da residência de Sam.",
        "Um rastro de sangue começa próximo à escadaria trancada e conduz até a entrada do apartamento. O local contém o Wounded Neighbor, um dos primeiros encontros importantes do jogo.",
        "Ao concluir o evento do apartamento, a porta do Apartamento 37 é liberada nos modos Explorer e Survivor. No modo Cursed, o Apartamento 37 já fica acessível desde o início.",
      ],
    },
    {
      nome: "Apartamento 37 — Residência de Vincent",
      paragrafos: [
        "É a residência de Vincent. Nos modos Explorer e Survivor, o apartamento é aberto após a conclusão do evento do Apartamento 36.",
      ],
      listas: [
        {
          titulo: "O local possui",
          itens: [
            "Uma sala com projetor.",
            "O kit de criação (Crafting Kit).",
            "Cinnamon, o porquinho-da-índia.",
          ],
        },
      ],
      observacao:
        "O projetor é utilizado em um dos processos necessários para preparar a fotografia oferecida a Aster.",
    },
    {
      nome: "Apartamento 38 — Residência de Louis e seus colegas",
      abertura: "Dia 4",
      paragrafos: [
        "No Dia 4, Louis é visto carregando sacolas pelo corredor, saindo da região do Apartamento 33 e entrando em sua residência. Depois desse acontecimento, a porta fica acessível.",
        "O apartamento é compartilhado por Louis, Charlie, Pierre e Kaeley. Cada personagem possui acontecimentos próprios e áreas relacionadas à sua história.",
      ],
    },
    {
      nome: "Armário do zelador",
      paragrafos: ["Fica no extremo leste do corredor do terceiro andar."],
      listas: [{ titulo: "Contém", itens: ["Uma Simple Key.", "Uma carteira com $120."] }],
    },
  ],

  maquina: {
    nome: "Máquina de venda automática",
    paragrafos: [
      "Fica no corredor, entre os Apartamentos 35 e 37. Vende lanches por 75 centavos cada. Os produtos e suas quantidades variam de acordo com a dificuldade escolhida.",
    ],
    colunas: ["Produto", "Explorer", "Survivor", "Cursed"],
    linhas: [
      ["Saco de batatas fritas", 5, 3, 2],
      ["Chips picantes", 6, 4, 3],
      ["Gummi Bears", 5, 3, 2],
      ["Cheez-Stix", 4, 2, 1],
      ["Onion-Os", 5, 3, 2],
    ],
  },

  // ───────────────────────── 3. PERSONAGENS E NPCs ─────────────────────────
  personagens: {
    colunas: ["Personagem", "Local", "Informações"],
    linhas: [
      [
        "Sybil",
        "Apartamento 35",
        "Vizinha de Sam. Conversa com ele através de uma abertura na parede e funciona como ponto de salvamento nos modos Survivor e Cursed.",
      ],
      ["Clint", "Apartamento 32", "Pai da Família Dentes. Aparece no corredor no Dia 2."],
      ["Madison", "Apartamento 32", "Mãe da Família Dentes e esposa de Clint."],
      [
        "Joel",
        "Apartamento 32",
        "Filho mais velho, de 8 anos. Pode ser recrutado, mas sua oportunidade está limitada aos Dias 2 e 3.",
      ],
      [
        "Benjamin",
        "Apartamento 32",
        "Filho do meio. Pode interagir com Sam por meio de uma brincadeira em seu quarto.",
      ],
      [
        "Louis",
        "Apartamento 38",
        "Morador conhecido de Sam da lavanderia e fã dos cereais Chocorocks.",
      ],
      [
        "Charlie",
        "Apartamento 38",
        "Divide a residência com Louis, Pierre e Kaeley. Sua mutação progride ao longo dos dias.",
      ],
      [
        "Pierre",
        "Apartamento 38",
        "Palhaço que possui uma sequência de eventos relacionada à fobia de Sam.",
      ],
      [
        "Kaeley",
        "Apartamento 38",
        "Moradora que construiu um labirinto de portas trancadas e convida Sam a explorá-lo.",
      ],
      ["Vincent", "Apartamento 37", "Morador que se tornou hostil após olhar para fora."],
    ],
    observacao:
      "Joel só pode ser recrutado nos Dias 2 e 3. Visite o Apartamento 32 dentro desse período caso queira recrutá-lo.",
  },

  // ───────────────────────── 4. INIMIGOS ─────────────────────────
  // rotulo = título da primeira coluna da tabela de atributos
  inimigos: [
    {
      area: "Corredor, Apartamentos 36 e 37",
      criaturas: [
        {
          nome: "Onlookers",
          descricao:
            "Criaturas recorrentes com aparência de olhos, que podem surgir pelo corredor e evoluir para formas mais avançadas. Suas variações incluem Onlooker, Observer, Gawker, Witness e Eternal Eye.",
          fraquezas:
            "Piercing, Bullet e Armor Piercing. Witness e Eternal Eye também apresentam fraqueza a Shadow.",
          drops:
            "Variam conforme o estágio. Podem incluir tecido, moedas e, no caso do Eternal Eye, um Olho.",
          rotulo: "Variação",
          linhas: [
            ["Onlooker — Stage 1", 40, 0, 8, 0, 0, 0, 5, 10, 10],
            ["Onlooker — Stage 2", 40, 0, 8, 1, 0, 0, 6, 12, 15],
            ["Observer — Stage 1", 60, 0, 14, 2, 0, 0, 8, 14, 20],
            ["Observer — Stage 2", 80, 0, 14, 3, 0, 0, 10, 16, 30],
            ["Gawker", 100, 0, 16, 4, 0, 0, 12, 20, 40],
            ["Witness", 120, 0, 18, 4, 0, 0, 14, 25, 60],
            ["Eternal Eye", 140, 0, 20, 5, 0, 0, 16, 30, 120],
          ],
        },
        {
          nome: "Wounded Neighbor",
          descricao:
            "Vizinho encontrado no Apartamento 36. É um dos primeiros encontros importantes do jogo e está relacionado ao rastro de sangue que conduz até o apartamento.",
          fraquezas: "Flesh, Shadow, Bullet e Armor Piercing.",
          drops: "$5",
          rotulo: "Criatura",
          linhas: [["Wounded Neighbor", 400, 0, 10, 0, 0, 0, 5, 10, 20]],
        },
        {
          nome: "Vincent",
          descricao:
            "Morador do Apartamento 37 que se tornou hostil após olhar para fora. O encontro também envolve os olhos que surgem em seu corpo, identificados como Big Eye e Small Eye.",
          fraquezas: "Piercing, Bullet e Armor Piercing.",
          drops: "$5, Camisa Polo, Tecido e Sanduíche de Frango.",
          rotulo: "Criatura",
          linhas: [
            ["Vincent", 100, 0, 18, 2, 10, 0, 4, 10, "—"],
            ["Big Eye", 40, 0, 12, 0, 10, 0, 4, 10, "—"],
            ["Small Eye", 10, 0, 8, 0, 10, 0, 4, 10, "—"],
          ],
        },
      ],
    },

    {
      area: "Apartamento 32 — Família Dentes",
      intro:
        "As criaturas desse apartamento estão relacionadas às mutações da família de Clint. A maioria dos inimigos listados nessa área apresenta fraqueza a Piercing.",
      nota:
        "Também são registrados nessa área Tooth Fairy, Rotten Tooth e Baby Teeth II, ainda sem detalhes neste guia.",
      criaturas: [
        {
          nome: "Toothling e Teratoma",
          descricao:
            "Toothlings são pequenas criaturas encontradas no Apartamento 32. Teratomas são versões maiores e mais resistentes.",
          resistencias: "Slashing, imunidade a Corruption e resistência a Stun.",
          fraquezas: "Piercing.",
          rotulo: "Criatura",
          linhas: [
            ["Toothling", 15, 1, 12, 2, 8, 0, 4, 10, 5],
            ["Teratoma", 50, 1, 24, 4, 8, 0, 4, 10, 20],
          ],
        },
        {
          nome: "Clint",
          descricao:
            "Pai da Família Dentes. Não olhou para fora, mas foi infectado após ser mordido pela própria filha bebê. Sua mutação evolui em diferentes estágios.",
          resistencias: "Slashing, imunidade a Corruption e resistência a Stun e paralisia.",
          fraquezas: "Piercing.",
          drops: "$5, Trapos no Estágio 1 e Tooth Knife no Estágio 3.",
          rotulo: "Estágio",
          linhas: [
            ["Stage 1", 60, 1, 12, 2, 8, 0, 10, 10, 20],
            ["Stage 2", 180, 80, 40, 5, 30, 5, 5, 10, 50],
            ["Stage 3", 800, 80, 40, 5, 30, 5, 5, 10, 300],
          ],
        },
        {
          nome: "Madison",
          descricao:
            "Mãe da Família Dentes, esposa de Clint e mãe de Joel, Benjamin e Rosie. Foi infectada após ser mordida pela bebê ao tentar amamentá-la.",
          resistencias: "Slashing, imunidade a Corruption e resistência a Stun e paralisia.",
          fraquezas: "Piercing.",
          drops: "$5 e Tooth Hammer no Estágio 3.",
          rotulo: "Estágio",
          linhas: [
            ["Stage 1", 120, 10, 16, 2, 8, 0, 12, 10, 40],
            ["Stage 2", 240, 80, 40, 5, 30, 5, 5, 10, 50],
            ["Stage 3", 680, 80, 40, 5, 30, 5, 5, 10, 300],
          ],
        },
        {
          nome: "Joel — Recrutável",
          descricao:
            "Filho mais velho da Família Dentes, com 8 anos. Pode ser encontrado no banheiro escovando os dentes. Caso seja estabilizado, pode entrar no grupo.",
          resistencias: "Slashing e imunidade a Corruption.",
          fraquezas: "Piercing.",
          drops: "Maçaneta, $5 a partir do Dia 5 e Tooth Whip no Dia 9.",
          rotulo: "Forma",
          linhas: [
            ["Joel", 40, 1, 14, 2, 8, 0, 6, 10, 10],
            ["Joel — Dia 5", 160, 80, 40, 5, 30, 5, 5, 10, 50],
            ["Joel — Dia 9", 420, 80, 60, 8, 50, 8, 32, 20, 150],
          ],
        },
        {
          nome: "Benjamin",
          descricao:
            "Filho do meio da Família Dentes. Pode ser encontrado brincando em seu quarto. Existe um evento de brincadeira com um soldadinho de brinquedo, no qual o jogador precisa prestar atenção aos personagens representados e às escolhas feitas durante a interação. No Dia 9, Benjamin aparece associado à criatura Mound of Teeth and Gums, que ocupa o Apartamento 39.",
          resistencias: "Slashing e imunidade a Corruption.",
          fraquezas: "Piercing.",
          drops: "$5 no Dia 9.",
          rotulo: "Criatura",
          linhas: [
            ["Benjamin", 60, 1, 12, 2, 8, 0, 6, 10, 10],
            ["Mound of Teeth and Gums", 1200, 129, 60, 8, 50, 8, 32, 20, 150],
          ],
        },
        {
          nome: "Baby Teeth",
          descricao:
            "Anteriormente chamada Rosie, é a bebê da Família Dentes. Sua infecção está relacionada ao momento em que olhou para o Visitante pela janela do berço. Segundo Joel, ela desapareceu sob o assoalho e continuou sofrendo mutações.",
          resistencias: "Slashing, imunidade a Corruption e resistência a Stun e paralisia.",
          fraquezas: "Piercing.",
          drops: "Jawbone Club na primeira aparição.",
          rotulo: "Criatura",
          linhas: [
            ["Baby Teeth", 320, 2, 18, 5, 10, 0, 5, 10, 100],
            ["Baby Teeth — Tunnel", 2400, 80, 60, 8, 50, 8, 32, 20, 300],
            ["Arms", 320, 80, 50, 8, 50, 8, 32, 20, "—"],
            ["Tongues", 420, 80, 40, 0, 30, 0, 32, 20, "—"],
          ],
        },
        {
          nome: "Tooth Leech",
          descricao:
            "Criatura encontrada nos túneis de carne sob o Apartamento 32, acessíveis a partir do Dia 9. Aparece acompanhada de quatro Toothlings.",
          resistencias: "Slashing, imunidade a Corruption e resistência a Stun e paralisia.",
          fraquezas: "Piercing.",
          drops: "$20.",
          rotulo: "Criatura",
          linhas: [["Tooth Leech", 260, 1, 32, 6, 12, 0, 16, 15, 120]],
        },
        {
          nome: "Masticator",
          descricao:
            "Criatura encontrada nos túneis de carne abaixo do Apartamento 32 a partir do Dia 9. Pode aparecer acompanhada de uma Tooth Fairy ou de dois Teratomas.",
          resistencias: "Slashing, imunidade a Corruption e resistência a Stun e paralisia.",
          fraquezas: "Piercing.",
          drops: "$40.",
          rotulo: "Criatura",
          linhas: [["Masticator", 320, 50, 48, 8, 24, 4, 12, 15, 240]],
        },
      ],
    },

    {
      area: "Apartamento 31 — Astronomia",
      criaturas: [
        {
          nome: "Stargazer",
          descricao:
            "Criatura encontrada no Apartamento 31. Permanece invisível enquanto está na escuridão, mas pode ser percebida por seus sons e pela movimentação das portas. Sua história está relacionada a Edwin e aos equipamentos fotográficos utilizados pelos Astrônomos.",
          fraquezas: "Shadow e Armor Piercing.",
          drops: "$50.",
          rotulo: "Criatura",
          linhas: [["Stargazer", 480, 48, 30, 4, 26, 0, 14, 12, 250]],
        },
        {
          nome: "Confusion",
          descricao: "Criatura encontrada na câmara escura do Apartamento 31.",
          resistencias: "Crushing.",
          fraquezas: "Slashing e Cold.",
          drops: "$10.",
          rotulo: "Criatura",
          linhas: [["Confusion", 240, 80, 30, 2, 20, 5, 30, 10, 80]],
        },
        {
          nome: "Stretchface",
          descricao: "Criatura encontrada na câmara escura do Apartamento 31.",
          resistencias: "Crushing.",
          fraquezas: "Slashing e Cold.",
          drops: "$10.",
          rotulo: "Criatura",
          linhas: [["Stretchface", 300, 80, 32, 6, 20, 5, 30, 10, 60]],
        },
        {
          nome: "Spine",
          descricao:
            "Criatura encontrada na área escura do Apartamento 31, na sala de estar da réplica ensanguentada do apartamento vizinho. Sua presença é percebida antes do encontro por meio de mensagens que indicam que algo está próximo de Sam. Caso seja poupada, oferece a possibilidade de Sam permanecer em sua casa e tornar-se como ela.",
          resistencias: "Crushing.",
          fraquezas: "Slashing e Cold.",
          drops: "$10.",
          rotulo: "Criatura",
          linhas: [["Spine", 600, 80, 40, 2, 20, 5, 30, 10, 120]],
        },
      ],
    },

    {
      area: "Apartamento 30 — Taxidermia",
      intro:
        "As criaturas desse apartamento estão relacionadas à taxidermia e apresentam fraqueza a Slashing, Fire, Acid e Cold e resistência a Crushing.",
      nota:
        "Também são registrados nessa área Abomination, Rogue Taxidermy, Satyr, Mannikin e Hideface, ainda sem detalhes neste guia.",
      criaturas: [
        {
          nome: "Wirecutter",
          descricao: "Criatura encontrada no quarto do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Wirecutter", 200, 60, 65, 5, 10, 5, 15, 10, 60]],
        },
        {
          nome: "Needles",
          descricao: "Criatura encontrada no banheiro do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Needles", 240, 60, 50, 5, 10, 5, 15, 10, 75]],
        },
        {
          nome: "Scissors",
          descricao: "Criatura encontrada na cozinha do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Scissors", 280, 60, 55, 5, 10, 5, 15, 10, 90]],
        },
        {
          nome: "Crow",
          descricao: "Criatura encontrada nas salas de peles do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Crow", 360, 90, 55, 0, 60, 5, 25, 10, 160]],
        },
        {
          nome: "Crocodile",
          descricao: "Criatura encontrada nas salas de peles do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Crocodile", 280, 90, 80, 0, 10, 5, 15, 10, 160]],
        },
        {
          nome: "Limbs",
          descricao: "Criatura encontrada nas salas de peles do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Limbs", 420, 60, 45, 0, 20, 5, 15, 10, 160]],
        },
        {
          nome: "Tiger",
          descricao: "Criatura encontrada nas salas de peles do Apartamento 30.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Tiger", 480, 30, 60, 0, 10, 5, 15, 10, 200]],
        },
        {
          nome: "Taxidermy — Chefe",
          descricao:
            "Chefe do Apartamento 30. Inicialmente aparece no corredor como uma estátua aparentemente inanimada. Dentro do apartamento, passa a acompanhar Sam quando não está sendo observada. Após o retorno da Skin Room, revela sua verdadeira forma.",
          resistencias: "Crushing.",
          fraquezas: "Slashing, Fire, Acid e Cold.",
          drops: "$120, Kit de Costura e Pele de Rinoceronte, caso Audrey esteja no grupo.",
          rotulo: "Forma",
          linhas: [
            ["Taxidermy", 600, 120, 60, 2, 10, 5, 15, 10, 240],
            ["Suture Wire", 600, 120, 65, 6, 25, 5, 15, 10, "—"],
            ["Moose", 500, 150, 30, 4, 30, 2, 25, 10, "—"],
            ["Rhinoceros", 250, 60, 50, 8, 15, 2, 25, 10, "—"],
            ["Grizzly", 250, 60, 50, 4, 15, 2, 25, 10, "—"],
          ],
        },
      ],
    },

    {
      area: "Apartamento 34 — Apartamento Congelado",
      intro:
        "As criaturas desse apartamento estão associadas ao frio: todas resistem a Crushing e Cold e têm fraqueza a Fire.",
      criaturas: [
        {
          nome: "Tuque",
          descricao:
            "Criatura encontrada no Apartamento 34, geralmente acompanhada de outros monstros congelados.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "Luvas e Touca de lã.",
          rotulo: "Criatura",
          linhas: [["Tuque", 40, 15, 18, 0, 12, 0, 15, 10, 30]],
        },
        {
          nome: "Trapper Hat",
          descricao: "Criatura encontrada na cozinha do Apartamento 34.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "$10 e Botas de inverno.",
          rotulo: "Criatura",
          linhas: [["Trapper Hat", 90, 30, 24, 3, 16, 3, 20, 10, 60]],
        },
        {
          nome: "Balaclava",
          descricao:
            "Criatura encontrada na cozinha do Apartamento 34, acompanhada de um Tuque.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "$10, Luvas e Botas de inverno.",
          rotulo: "Criatura",
          linhas: [["Balaclava", 60, 30, 24, 2, 16, 2, 18, 10, 60]],
        },
        {
          nome: "Scarf",
          descricao:
            "Criatura encontrada no banheiro do Apartamento 34, acompanhada de um Tuque.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "$10 e Cachecol.",
          rotulo: "Criatura",
          linhas: [["Scarf", 100, 30, 42, 8, 16, 8, 20, 10, 60]],
        },
        {
          nome: "Earmuffs",
          descricao: "Criatura encontrada no quarto do Apartamento 34.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "$10 e Botas de inverno.",
          rotulo: "Criatura",
          linhas: [["Earmuffs", 80, 30, 28, 2, 16, 2, 16, 10, 60]],
        },
        {
          nome: "Triscarf",
          descricao:
            "Criatura encontrada na sala de TV do Apartamento 34, acompanhada de um Tuque.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "$10 e Cachecol.",
          rotulo: "Criatura",
          linhas: [["Triscarf", 80, 30, 32, 8, 16, 8, 20, 10, 60]],
        },
        {
          nome: "Pompom",
          descricao:
            "Criatura mais forte do Apartamento 34, encontrada em um dos quartos, bloqueando o caminho para o Disco de Mercúrio.",
          resistencias: "Crushing e Cold.",
          fraquezas: "Fire.",
          drops: "$40, Gorro de lã, Cachecol e Luvas.",
          rotulo: "Criatura",
          linhas: [["Pompom", 480, 30, 38, 6, 30, 4, 26, 10, 180]],
        },
      ],
    },

    {
      area: "Apartamento 38 — Louis e seus colegas",
      criaturas: [
        {
          nome: "Louis",
          descricao:
            "Morador do Apartamento 38, conhecido de Sam desde os encontros na lavanderia. É fã dos cereais Chocorocks e acaba se fundindo à fantasia do mascote. Caso seja derrotado, suas partes podem aparecer separadas pelo terceiro andar na manhã seguinte.",
          fraquezas: "Crushing.",
          drops: "Partes do traje de dragão, incluindo tronco, cabeça, pés e cauda.",
          rotulo: "Forma",
          linhas: [
            ["Louis", 320, 50, 40, 6, 30, 0, 12, 15, 160],
            ["Metade superior", 240, 50, 32, 6, 24, 0, 12, 15, 120],
            ["Metade inferior", 240, 50, 32, 6, 24, 0, 12, 15, 120],
            ["Cabeça", 160, 50, 32, 6, 24, 0, 12, 15, 60],
            ["Torso", 160, 50, 32, 6, 24, 0, 12, 15, 60],
          ],
        },
        {
          nome: "Charlie — Hive Man",
          descricao:
            "Morador do Apartamento 38 que divide a residência com Louis, Pierre e Kaeley. Sua mutação progride ao longo dos dias. No Dia 10, passa a ser identificado como Hive Man.",
          resistencias: "Fire.",
          drops: "$15, Pano e Favo de mel.",
          rotulo: "Estágio",
          linhas: [
            ["Stage 1 e 2", 160, 80, 16, 0, 10, 0, 10, 10, "—"],
            ["Stage 3", 200, 80, 30, 2, 15, 2, 15, 10, "—"],
            ["Stage 4", 320, 120, 36, 4, 20, 4, 15, 10, "—"],
            ["Stage 5 — Hive Man", 640, 160, 48, 6, 35, 6, 18, 10, "—"],
          ],
        },
        {
          nome: "Pierre",
          descricao:
            "Palhaço que mora no Apartamento 38. Possui uma sequência de eventos relacionada à fobia de palhaços de Sam. Durante esses acontecimentos, Pierre tenta ajudar Sam a lidar com seu medo.",
          fraquezas: "Flesh, Shadow, Bullet, Armor Piercing e Piercing.",
          drops: "Peruca de Palhaço, Nariz de Palhaço e $50.",
          rotulo: "Criatura",
          linhas: [
            ["Pierre", 1200, 400, 50, 0, 20, 0, 20, 20, 200],
            ["Clown Tail", 1200, 200, 50, 0, 20, 0, 15, 10, "—"],
          ],
        },
        {
          nome: "Kaeley",
          descricao:
            "Moradora do Apartamento 38 que transformou um dos quartos em um labirinto de portas trancadas, convidando Sam a explorá-lo. Ela não permite o uso de lockpicks durante a exploração do labirinto e pode se tornar hostil caso seja atacada ou caso o jogador insista em utilizá-los.",
          resistencias: "Crushing, imunidade a Flesh e resistência a Stun e paralisia.",
          fraquezas: "Bullet, Armor Piercing, Cold e Corruption.",
          drops: "$40 e Simple Key.",
          rotulo: "Criatura",
          linhas: [["Kaeley", 480, 80, 42, 4, 26, 0, 12, 8, 240]],
        },
      ],
    },
  ],

  // ───────────────────────── 5. OBSERVAÇÕES ─────────────────────────
  notas: [
    "Apartamento 30: a cronologia segue o Dia 5, mas algumas fontes indicam o apartamento como disponível já no Dia 3.",
    "Pierre: o valor de EXP (200) vem do bestiário; o material original indicava que ele não concedia experiência.",
    "Os atributos dos inimigos seguem sempre a ordem HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK e EXP. “—” indica valor não informado.",
  ],
};
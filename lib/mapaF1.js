// Conteúdo do 1º andar (F1) — Look Outside
// Ordem dos atributos em todas as tabelas de inimigos:
// HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK, EXP ("—" = sem valor informado)

export const guiaF1 = {
  colunasStats: ["HP", "STM", "ATK", "DEF", "BAL", "B.DEF", "AGI", "LCK", "EXP"],

  // ───────────────────────── 1. VISÃO GERAL E NAVEGAÇÃO ─────────────────────────
  visaoGeral: {
    paragrafos: [
      "O primeiro andar é um labirinto distorcido pelo Visitante. Seus corredores se repetem tanto na horizontal quanto na vertical, dificultando a orientação. Apesar disso, existem pontos de referência importantes, como as placas de saída de emergência, a passagem com crescimento avermelhado e alguns apartamentos ligados à progressão.",
      "O acesso inicial acontece pelo Apartamento 21, no segundo andar, através de uma passagem conectada ao banheiro de Lyle. A escadaria do primeiro andar começa trancada pelo lado de dentro, por isso essa é a única entrada no começo.",
      "A influência do Visitante distorceu a estrutura do andar, fazendo com que o jogador possa passar por trechos semelhantes sem perceber que está retornando ao mesmo lugar.",
      "O Rat King percorre os corredores e persegue o jogador quando se aproxima. Sua presença pode ser percebida pelo som, que fica mais intenso conforme ele chega perto. É um dos encontros mais perigosos do andar, principalmente no início da exploração.",
    ],
    listaTitulo: "Pontos que ajudam a encontrar o caminho",
    lista: [
      "Placas de saída de emergência: indicam a direção do acesso à escadaria.",
      "Crescimento avermelhado: começa na sala da Passagem, passa por uma placa de saída e segue até o Apartamento 13.",
      "Passagem: conecta partes do corredor e contém uma carta deixada por Edwin, além de um caminho escondido para o Rat Hole.",
      "Modo Cursed: acrescenta corredores extras, tornando a navegação ainda mais confusa.",
    ],
  },

  // ───────────────────────── 2. LOCAIS E APARTAMENTOS ─────────────────────────
  locais: [
    {
      lado: "Apartamento",
      nome: "Apartamento 18 — Hellen",
      paragrafos: [
        "Apartamento tomado por uma vegetação anormal que cresceu por praticamente todos os cômodos. É uma das principais áreas do andar e possui diversos inimigos relacionados às plantas.",
      ],
    },
    {
      lado: "Apartamento",
      nome: "Apartamento 15 — Beryl",
      paragrafos: [
        "O apartamento é mencionado no livro de registros encontrado no Apartamento 31. Apesar de possuir identificação, não há informações adicionais relevantes sobre o local e ele permanece inacessível.",
      ],
    },
    {
      lado: "Apartamento",
      nome: "Apartamento 13 — The Mouth (A Boca)",
      paragrafos: [
        "Um pequeno apartamento que abriga uma criatura conhecida como The Mouth. Ela pede uma criança e está diretamente ligada à obtenção do Disco da Terra.",
        "Caso o jogador entre no apartamento carregando o Bebê Rato, tentar sair fará com que o cômodo se transforme em um corredor aparentemente infinito. A passagem só volta ao normal quando o jogador retorna até a Boca.",
      ],
    },
    {
      lado: "Apartamento",
      nome: "Apartamento 12 — Apartamento das Vinhas",
      paragrafos: [
        "Possui crescimentos estranhos e carnudos espalhados pela porta e pelo interior. Há uma mesa com suprimentos e uma porta misteriosa bloqueada por esses crescimentos.",
      ],
    },
    {
      lado: "Apartamento",
      nome: "Apartamento 11 — Apartamento do Disco",
      paragrafos: [
        "Possui uma fechadura que exige o Disco da Terra. O chão é formado por grades metálicas quebradas, suspensas sobre um vazio aparentemente infinito. No interior está o Disco de Marte, protegido pelo Rat Freak.",
      ],
    },
    {
      lado: "Apartamento",
      nome: "Apartamento de Frederic",
      paragrafos: [
        "É a residência de Frederic, um pintor. O local contém uma das quatro oferendas solicitadas pelos astrônomos: a pintura desejada por Aurelius.",
        "O apartamento também abriga diversos autorretratos que ganharam vida após Frederic testemunhar o Visitante. A história desses retratos é uma das partes mais importantes do andar.",
      ],
    },

    // ── outras áreas ──
    {
      lado: "Outra área",
      nome: "Apartamento Destruído",
      paragrafos: [
        "É o caminho inicial para chegar ao primeiro andar. Possui uma conexão com o banheiro de Lyle e é onde Rafta pode ser encontrado.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Esconderijo de Ernest",
      paragrafos: [
        "Um cômodo com setas brancas apontando para a entrada. É onde Ernest vive com seu companheiro, Coronel Squeakums.",
        "O esconderijo possui uma fogueira no centro, pôsteres de bandas, uma tentativa de mapa do primeiro andar e um baú escondido com queijo. Acima dele ficam o elevador e a máquina de vendas Audrey.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Armário do Zelador",
      paragrafos: [
        "Local onde Aurelius, um dos astrônomos, está se abrigando. Há alguns suprimentos espalhados pelo cômodo e uma estatueta de Dustin.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Passagem (Passageway)",
      paragrafos: [
        "Uma conexão entre dois pontos do andar, com paredes tomadas por ratos. Contém uma carta descartada por Edwin e um caminho secreto que leva ao Rat Hole.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Rat Hole",
      paragrafos: [
        "Uma área escondida acessada pela Passagem. É relacionada aos ratos que habitam o primeiro andar.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Rat Lair — Covil dos Ratos",
      paragrafos: [
        "Um local decadente, com paredes deterioradas e grande quantidade de ratos. Caso o jogador esteja usando a Rusty Crown, pode encontrar um burrito e duas fatias de queijo diariamente.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Apartamento Infestado de Ratos",
      paragrafos: [
        "Outro cômodo tomado por ratos. É onde o jogador encontra o Rat Child, também chamado de Bebê Rato.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Rat Hell",
      paragrafos: [
        "Uma área com uma infestação extremamente grande de ratos, encontrada após um buraco aberto na parede pelo Coronel Squeakums.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Corredor das Portas em Loop",
      paragrafos: [
        "Trecho em que as portas trancadas, posicionadas acima e abaixo do corredor, parecem se repetir conforme o jogador caminha. Duas delas podem ser abertas.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Sala do Olho",
      paragrafos: [
        "Uma sala que contém um olho gigante e uma Simple Key. Permanecer no local por tempo suficiente pode liberar a conquista Oculus. Com determinado item, também é possível acessar uma área adicional.",
      ],
    },
    {
      lado: "Outra área",
      nome: "Sala dos Dutos de Ar",
      paragrafos: [
        "Um cômodo aparentemente comum, com grades de ventilação em todas as paredes. Permanece trancado até ser aberto pelo Worm Hand.",
      ],
    },
  ],

  // ───────────────────────── 3. ITENS E OBJETOS ─────────────────────────
  itens: {
    colunas: ["Local", "Item ou objeto", "Observação"],
    linhas: [
      ["Esconderijo de Ernest", "Cheese Wedge", "Quatro unidades disponíveis"],
      ["Armário do Zelador", "Dustin Figure", "Encontrada no cômodo de Aurelius"],
      ["Armário do Zelador", "First Aid Kit", "Encontrado no cômodo de Aurelius"],
      ["Armário do Zelador", "Broom e Junk", "Itens encontrados no local"],
      ["Sala do Olho", "Simple Key", "Item importante para exploração"],
      ["Esconderijo de Ernest", "Baú escondido", "Contém queijo"],
      ["Rat Lair", "Burrito e Cheese Wedge", "Disponíveis diariamente com a Rusty Crown"],
    ],
  },

  // ───────────────────────── 4. NPCs E PERSONAGENS ─────────────────────────
  personagens: {
    colunas: ["Personagem", "Local", "Informações"],
    linhas: [
      [
        "Rafta",
        "Apartamento Destruído",
        "Encontrado próximo à entrada do primeiro andar.",
      ],
      [
        "Aurelius",
        "Armário do Zelador",
        "Um dos astrônomos. Está escondido no Armário do Zelador e solicita uma pintura como oferenda.",
      ],
      [
        "Frederic",
        "Apartamento de Frederic",
        "Pintor que vive em seu próprio apartamento. Sua história está ligada aos autorretratos que ganharam vida.",
      ],
      [
        "Ernest",
        "Esconderijo de Ernest",
        "Mora no esconderijo do primeiro andar junto de Coronel Squeakums. Sua história continua em Rat Hell.",
      ],
      [
        "Coronel Squeakums",
        "Esconderijo de Ernest",
        "Companheiro de Ernest, responsável por abrir o caminho até Rat Hell.",
      ],
      [
        "Hellen",
        "Apartamento 18",
        "Personagem associada ao Apartamento 18 e à vegetação que tomou conta do local.",
      ],
      [
        "Bebê Rato (Rat Child)",
        "Apartamento Infestado de Ratos",
        "Está relacionado ao evento da Boca no Apartamento 13.",
      ],
      [
        "Audrey",
        "Perto do elevador",
        "Máquina de vendas localizada acima do Esconderijo de Ernest, perto do elevador.",
      ],
    ],
    observacao:
      "O primeiro andar também possui personagens e eventos que se conectam diretamente à progressão principal, especialmente Aurelius, Frederic, Ernest e o Bebê Rato.",
  },

  // ───────────────────────── 5. INIMIGOS ─────────────────────────
  // rotulo = título da primeira coluna da tabela de atributos
  // exp = EXP em texto, para criaturas sem tabela de atributos
  inimigos: [
    {
      area: "Corredores e encontros gerais",
      criaturas: [
        {
          nome: "Rat King",
          descricao:
            "Conhecido anteriormente como Fabrice, é uma criatura que percorre os corredores do primeiro andar. Sua aproximação pode ser percebida pelo som de seus movimentos. Ao encontrá-lo, o jogador pode escolher como reagir à sua exigência de respeito. A Coroa Enferrujada está relacionada ao resultado desse encontro: quando obtida, permite conversar com os ratos e impede que eles sejam hostis.",
          resistencias: "Corruption.",
          fraquezas: "Crushing.",
          drops: "Coroa Enferrujada, Crânio de Rato Gigante, Anel Sujo e dinheiro.",
          rotulo: "Criatura",
          linhas: [["Rat King", 700, 12, 40, 2, 20, 2, 14, 10, 300]],
        },
      ],
    },

    {
      area: "Apartamento 18 — Vegetação",
      intro:
        "Os inimigos desta área estão relacionados à vegetação que tomou conta do apartamento. A maioria apresenta características semelhantes (resistência a Crushing, Piercing e Bullets e fraqueza a Fire e Acid), mas cada criatura possui um comportamento próprio.",
      criaturas: [
        {
          nome: "Skull Flower",
          descricao: "Criatura vegetal encontrada no apartamento.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Potting Soil.",
          exp: "50.",
        },
        {
          nome: "Ribcage Bloom",
          descricao: "Criatura vegetal que pode atingir um personagem com um ataque ácido.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Nenhum.",
          exp: "50.",
        },
        {
          nome: "Great Flower",
          descricao:
            "Inimigo encontrado em um cômodo junto de uma Skull Flower e uma Ribcage Bloom. Possui 320 de HP. Seus ataques podem atingir vários membros do grupo e causar efeitos negativos.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Potting Soil, com 50% de chance.",
          exp: "300.",
        },
        {
          nome: "Moss Freak",
          descricao:
            "Encontrado no depósito do Apartamento 18. Após o primeiro turno, dois Mosslings entram no combate. Tanto ele quanto os Mosslings possuem regeneração gradual.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Mossy Hammer (50%) e Potting Soil (25%).",
          rotulo: "Inimigo",
          linhas: [
            ["Moss Freak", 120, 30, 25, 2, 25, 2, 10, 15, 100],
            ["Mossling", 60, 30, 20, 2, 25, 2, 10, 15, "—"],
          ],
        },
        {
          nome: "Seed Freak",
          descricao:
            "Encontrado no depósito do apartamento, geralmente acompanhado por uma Skull Flower. Pode lançar sementes que atingem diferentes membros do grupo.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Potting Soil (25%).",
          exp: "100.",
        },
        {
          nome: "Root Freak",
          descricao:
            "Encontrado na cozinha ou na sala de TV, acompanhado por uma Ribcage Bloom. Possui ataques de natureza ácida e pode atingir mais de um personagem.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Potting Soil (25%).",
          exp: "100.",
        },
        {
          nome: "Grass Freak",
          descricao:
            "Encontrado na sala de estar dos fundos. Diferentemente dos demais inimigos, permanece imóvel e só reage quando o jogador passa diretamente ao seu lado.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Potting Soil (25%).",
          exp: "100.",
        },
        {
          nome: "Crimson Bloom",
          descricao:
            "Encontrado no banheiro do Apartamento 18. Seus ataques podem atingir todo o grupo e recuperar parte de sua própria vida.",
          resistencias: "Crushing, Piercing e Bullets.",
          fraquezas: "Fire e Acid.",
          drops: "Potting Soil (50%).",
          exp: "200.",
        },
        {
          nome: "Marvin",
          descricao:
            "Encontrado na cozinha. Marvin estava procurando comida no primeiro andar quando foi afetado pela vegetação. Sua transformação progride com o passar dos dias e se completa no Dia 10, quando se torna um inimigo.",
          resistencias: "Crushing, Piercing e Armor-Piercing.",
          fraquezas: "Fire e Acid.",
          drops: "Invulnerable Syringe.",
          rotulo: "Criatura",
          linhas: [["Marvin", 640, 120, 50, 0, 40, 0, 15, 15, 300]],
        },
      ],
    },

    {
      area: "Apartamento de Frederic",
      intro:
        "O apartamento de Frederic possui diversos autorretratos que ganharam vida. Cada um representa uma característica ou estado emocional diferente. O objetivo da história é descobrir qual deles é o Frederic verdadeiro e entender o que aconteceu com o pintor.",
      criaturas: [
        {
          nome: "Face Taker",
          descricao:
            "Um autorretrato chamado Faceless, que roubou o rosto do Frederic original. Ele se apresenta como o verdadeiro pintor e pede que Sam elimine os outros retratos. Conforme perde vida, muda de forma. O Frederic original está preso em uma oficina nos fundos do apartamento.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Canvas Carry Bag, Torn-Off Face, Paint-Stained Apron, Beret e dinheiro.",
          rotulo: "Criatura",
          linhas: [["Face Taker", 720, 120, 40, 2, 32, 2, 18, 10, 120]],
        },
        {
          nome: "Wriggly Fred",
          descricao:
            "Autorretrato chamado Confusion, encontrado dentro da geladeira. Tenta convencer Sam de que é o Frederic original. Caso seja o último retrato restante, torna-se amigável e passa a ajudar Sam na preparação de comidas.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Wriggly Fred", 120, 60, 20, 1, 20, 2, 20, 10, 80]],
        },
        {
          nome: "Tumor Fred",
          descricao:
            "Autorretrato chamado Agony, encontrado no banheiro. Não apresenta ataques comuns e possui regeneração, sendo um dos retratos com comportamento mais incomum.",
          resistencias: "Crushing.",
          fraquezas: "Acid.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Tumor Fred", 200, 20, 0, 4, 0, 4, 0, 0, 10]],
        },
        {
          nome: "Scared Fred",
          descricao:
            "Autorretrato chamado Fear, escondido em um armário no depósito. É bastante paranoico e precisa ser convencido a sair do esconderijo. Caso seja o último retrato restante, entrega as Cowardly Boots.",
          resistencias: "Nenhuma.",
          fraquezas: "Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Scared Fred", 140, 60, 30, 0, 20, 0, 20, 10, 80]],
        },
        {
          nome: "Bright Fred",
          descricao:
            "Autorretrato chamado Blinding Light. Diferentemente dos demais, é pacífico e oferece cura diária ao grupo. Sua recompensa melhora conforme outros retratos são eliminados.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Bright Fred", 120, 60, 20, 1, 20, 2, 20, 10, 80]],
        },
        {
          nome: "Shadow Fred",
          descricao:
            "Autorretrato chamado Darkness, encontrado no estúdio escuro. É hostil e possui habilidades relacionadas ao sono. No modo Cursed, é acompanhado por dois Shadowlings.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Shadow Fred", 120, 60, 20, 1, 20, 2, 20, 10, 80]],
        },
        {
          nome: "Fred Who Bites",
          descricao:
            "Autorretrato chamado Rage, encontrado no fundo do corredor. Seu comportamento é agressivo e está relacionado à raiva descontrolada. Caso seja o último retrato restante, recupera o controle e entrega a Rage Armor.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Fred Who Bites", 120, 60, 25, 1, 20, 2, 20, 10, 80]],
        },
        {
          nome: "Godhead Fred",
          descricao:
            "Autorretrato chamado Divine. Finge ser uma divindade e tenta convencer Sam a eliminar os outros retratos.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Godhead Fred", 240, 60, 40, 1, 20, 2, 20, 10, 120]],
        },
        {
          nome: "Toxic Fred",
          descricao:
            "Autorretrato chamado Treachery. É a criatura responsável por controlar os Paintlings espalhados pelo apartamento. Após o primeiro turno, divide-se em três partes: Upper Fred, Left Fred e Right Fred. Sua derrota definitiva depende também dos Paintlings.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro e Stained Key.",
          rotulo: "Inimigo",
          linhas: [
            ["Toxic Fred", 120, 60, 20, 1, 20, 2, 20, 10, 80],
            ["Upper Fred", 180, 20, 34, 0, 10, 5, 25, 20, "—"],
            ["Left Fred", 120, 20, 26, 0, 10, 5, 20, 20, "—"],
            ["Right Fred", 120, 20, 26, 0, 10, 5, 20, 20, "—"],
          ],
        },
        {
          nome: "Paintlings",
          descricao:
            "Pequenas criaturas verdes ligadas ao Toxic Fred. Aparecem em diferentes tamanhos e precisam ser derrotadas para que ele possa ser eliminado definitivamente.",
          resistencias: "Nenhuma.",
          fraquezas: "Acid.",
          drops: "Nenhum.",
          rotulo: "Variação",
          linhas: [
            ["Pequeno", 60, 20, 25, 0, 10, 5, 30, 15, 40],
            ["Alto", 80, 20, 35, 0, 10, 5, 20, 15, 40],
            ["Médio", 50, 20, 30, 0, 10, 5, 25, 15, 40],
            ["Grande", 50, 20, 35, 0, 10, 5, 15, 20, 40],
          ],
        },
        {
          nome: "Not a Cowboy Hat",
          descricao:
            "Um Paintling disfarçado de chapéu encontrado em um depósito. Sua aparência esconde sua verdadeira natureza, e sua história está diretamente ligada ao Toxic Fred.",
          resistencias: "Poison.",
          fraquezas: "Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Not a Cowboy Hat", 240, 60, 35, 2, 30, 2, 40, 30, 120]],
        },
        {
          nome: "Faceless Fred",
          descricao:
            "É o Frederic original, reconhecido pelo anel vermelho e pela boina cinza. Está preso na oficina dos fundos após ter seu rosto roubado pelo Face Taker. Depois que seu rosto é devolvido, volta a falar normalmente. Se os outros nove retratos forem eliminados, oferece duplicar um equipamento do jogador.",
          resistencias: "Crushing.",
          fraquezas: "Fire e Acid.",
          drops: "Dinheiro.",
          rotulo: "Criatura",
          linhas: [["Faceless Fred", 120, 60, 20, 1, 20, 2, 20, 10, 80]],
        },
      ],
    },

    {
      area: "Apartamento 11",
      criaturas: [
        {
          nome: "Rat Freak",
          descricao:
            "Criatura encontrada no Apartamento 11, protegendo o Disco de Marte. Caso o jogador esteja usando a Rusty Crown, o Rat Freak não será hostil e poderá entregar as Rat Claws como oferenda.",
          resistencias: "Corruption.",
          fraquezas: "Crushing.",
          drops: "Dinheiro e itens relacionados aos ratos.",
          rotulo: "Criatura",
          linhas: [["Rat Freak", 260, 8, 24, 0, 0, 0, 8, 10, 140]],
        },
      ],
    },

    {
      area: "Rat Lair e Apartamento Infestado de Ratos",
      intro:
        "Essas áreas possuem diversas variações de ratos. A Rusty Crown permite conversar com eles e impede que sejam hostis.",
      criaturas: [
        {
          nome: "Ratos do Rat Lair",
          descricao: "Variações de rato encontradas no Rat Lair.",
          rotulo: "Inimigo",
          linhas: [
            ["Rat", 8, 0, 8, 0, 0, 0, 10, 10, 5],
            ["Big Rat", 24, 1, 12, 0, 0, 0, 12, 10, 10],
            ["Eye Rat", 50, 0, 18, 0, 10, 0, 10, 10, 30],
            ["Teeth Rat", 30, 2, 28, 0, 0, 0, 15, 10, 40],
            ["Belly Rat", 50, 0, 24, 0, 10, 0, 10, 10, 60],
            ["Giant Rat", 80, 4, 32, 4, 0, 0, 8, 10, 80],
            ["Rat Guardian", 120, 4, 40, 4, 0, 0, 10, 10, 100],
          ],
        },
        {
          nome: "Ratos do Apartamento Infestado",
          descricao: "Variações de rato encontradas no Apartamento Infestado de Ratos.",
          rotulo: "Inimigo",
          linhas: [
            ["Rat", 8, 0, 8, 0, 0, 0, 10, 10, 5],
            ["Big Rat", 24, 1, 12, 0, 0, 0, 12, 10, 10],
            ["Tail Rat", 50, 0, 22, 0, 10, 0, 10, 10, 60],
            ["Throat Rat", 50, 0, 20, 1, 10, 1, 10, 10, 60],
            ["Mouth Rat", 50, 0, 20, 1, 10, 1, 10, 10, 60],
          ],
        },
      ],
    },

    {
      area: "Rat Hell",
      intro:
        "Rat Hell possui inimigos próprios, incluindo criaturas que aparecem em grupos e dois chefes que representam caminhos alternativos para avançar.",
      criaturas: [
        {
          nome: "Rat Swarm",
          descricao:
            "Uma grande concentração de ratos que aparece na entrada da área. Conforme o encontro avança, divide-se em Rat Clumps.",
          rotulo: "Criatura",
          linhas: [["Rat Swarm", 320, 0, 0, 0, 0, 0, 0, 0, 240]],
        },
        {
          nome: "Poison Rat",
          descricao:
            "Encontrado junto do Lantern Rat. Suas falas podem ser compreendidas com a Rusty Crown.",
          rotulo: "Criatura",
          linhas: [["Poison Rat", 140, 60, 32, 4, 24, 2, 12, 12, 120]],
        },
        {
          nome: "Lantern Rat",
          descricao:
            "Também encontrado junto do Poison Rat. Suas falas podem ser compreendidas com a Rusty Crown.",
          rotulo: "Criatura",
          linhas: [["Lantern Rat", 200, 60, 28, 6, 28, 2, 12, 12, 120]],
        },
        {
          nome: "Ratiarus",
          descricao:
            "Um dos gladiadores encontrados em Rat Hell, acompanhado por Brainrattler e Rodencutor.",
          rotulo: "Criatura",
          linhas: [["Ratiarus", 120, 60, 32, 2, 24, 2, 12, 12, 180]],
        },
        {
          nome: "Rodencutor",
          descricao: "Outro gladiador da área, capaz de oferecer proteção aos demais inimigos.",
          rotulo: "Criatura",
          linhas: [["Rodencutor", 220, 60, 32, 12, 24, 2, 12, 12, 180]],
        },
        {
          nome: "Brainrattler",
          descricao: "Enfrentado junto de Ratiarus e Rodencutor.",
          rotulo: "Criatura",
          linhas: [["Brainrattler", 160, 60, 32, 6, 24, 2, 24, 12, 180]],
        },
        {
          nome: "Rat Beast — Chefe",
          descricao:
            "Também conhecida como Rat Chimera. É um dos dois chefes que o jogador pode enfrentar para liberar a passagem.",
          rotulo: "Criatura",
          linhas: [["Rat Beast", 420, 60, 46, 8, 24, 2, 8, 8, 480]],
        },
        {
          nome: "Rat Champion — Chefe",
          descricao:
            "Chefe que representa a outra opção de confronto. A batalha ocorre em um duelo individual, com apenas um membro do grupo participando.",
          rotulo: "Criatura",
          linhas: [["Rat Champion", 140, 60, 30, 8, 30, 4, 20, 20, 480]],
        },
      ],
    },
  ],

  // ───────────────────────── 6. PROGRESSÃO ─────────────────────────
  progressao: {
    paragrafos: [
      "A sequência abaixo reúne os principais acontecimentos relacionados à exploração do primeiro andar.",
    ],
    passos: [
      {
        titulo: "Acesso ao andar",
        texto:
          "entre pelo banheiro do Apartamento 21, no segundo andar. A porta da escadaria ainda estará trancada pelo lado de dentro.",
      },
      {
        titulo: "Exploração dos corredores",
        texto:
          "utilize as placas de saída e o crescimento avermelhado como referências para se localizar.",
      },
      {
        titulo: "Encontro com Ernest",
        texto:
          "encontre seu esconderijo e conheça Coronel Squeakums. A história de Ernest continua depois que o jogador chega ao Ground Floor.",
      },
      {
        titulo: "Apartamento 13",
        texto:
          "encontre The Mouth. O evento está relacionado ao Bebê Rato e à obtenção do Disco da Terra.",
      },
      {
        titulo: "Apartamento 11",
        texto: "utilize o Disco da Terra para abrir a entrada e encontrar o Disco de Marte.",
      },
      {
        titulo: "Rat Freak",
        texto:
          "o inimigo protege o Disco de Marte. A Rusty Crown permite uma interação diferente com ele.",
      },
      {
        titulo: "Aurelius",
        texto:
          "encontre-o no Armário do Zelador. Sua oferenda está relacionada à pintura de Frederic.",
      },
      {
        titulo: "Frederic",
        texto:
          "explore seu apartamento e descubra a história dos autorretratos. A Canvas Carry Bag faz parte da sequência relacionada à oferenda de Aurelius.",
      },
      {
        titulo: "Ground Floor",
        texto: "com os discos necessários, será possível avançar para o andar térreo.",
      },
    ],
    observacao:
      "O Disco da Terra e o Disco de Marte possuem valores que, juntos, liberam a passagem para o Ground Floor.",
  },

  // ───────────────────────── 7. MISSÕES E OBJETIVOS ─────────────────────────
  missoes: {
    colunas: ["Missão ou objetivo", "Local", "Resultado"],
    linhas: [
      ["Encontrar Aurelius", "Armário do Zelador", "Conhecer o pedido do astrônomo"],
      ["Conseguir a pintura", "Apartamento de Frederic", "Obter a oferenda de Aurelius"],
      [
        "Encontrar o Bebê Rato",
        "Apartamento Infestado de Ratos",
        "Desbloquear o evento relacionado à Boca",
      ],
      ["Resolver o pedido de The Mouth", "Apartamento 13", "Conseguir o Disco da Terra"],
      ["Encontrar o Disco de Marte", "Apartamento 11", "Avançar na progressão do edifício"],
      ["Encontrar Ernest", "Esconderijo de Ernest", "Iniciar sua sequência de eventos"],
      ["Explorar Rat Hell", "Rat Hell", "Avançar na história de Ernest"],
      [
        "Investigar o Apartamento 18",
        "Apartamento 18",
        "Descobrir o que aconteceu com Marvin e a vegetação",
      ],
    ],
  },

  // ───────────────────────── 8. OBSERVAÇÕES ─────────────────────────
  notas: [
    "Os atributos dos inimigos seguem a ordem HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK e EXP. “—” indica valor não informado.",
    "Nas criaturas do Apartamento 18 que aparecem sem tabela, apenas os efeitos, as fraquezas, os drops e o EXP estão registrados.",
  ],
};
// Conteúdo do 2º andar (F2) — Look Outside
// Ordem dos atributos em todas as tabelas de inimigos:
// HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK, EXP ("—" = sem valor informado)

export const guiaF2 = {
  colunasStats: ["HP", "STM", "ATK", "DEF", "BAL", "B.DEF", "AGI", "LCK", "EXP"],

  // ───────────────────────── 1. VISÃO GERAL ─────────────────────────
  visaoGeral: {
    paragrafos: [
      "O segundo andar é uma das áreas mais preservadas do edifício. Diferentemente de outros pisos, sua aparência continua relativamente normal, mas um desabamento bloqueia a passagem entre os dois lados do corredor.",
      "Por causa desse bloqueio, inicialmente só é possível explorar o lado direito. O lado esquerdo fica inacessível até que o elevador seja consertado.",
      "O andar possui nove apartamentos numerados de 20 a 28, além do armário do zelador.",
    ],
    listaTitulo: "Divisão do andar",
    lista: [
      "Lado direito: Apartamentos 20, 21, 22, 23 e 24.",
      "Lado esquerdo: Apartamentos 25, 27 e 28, além do Apartamento 26, que é mencionado no registro de moradores, mas não pode ser aberto.",
      "Corredor: contém o bloqueio causado pelo desabamento e o encontro com Aster.",
    ],
  },

  // ───────────────────────── 2. LOCAIS E APARTAMENTOS ─────────────────────────
  locais: [
    {
      lado: "Corredor",
      nome: "Corredor leste — Aster",
      paragrafos: [
        "Aster pode ser encontrado no corredor leste do segundo andar.",
        "Depois do encontro com a Grinning Beast, alguns itens podem aparecer próximos a ele. A disponibilidade e a quantidade variam conforme a dificuldade e o resultado do encontro.",
      ],
    },

    // ── lado direito ──
    {
      lado: "Lado direito",
      nome: "Apartamento 24 — Eugene",
      paragrafos: [
        "É a residência de Eugene, que administra uma loja dentro do próprio apartamento.",
        "A loja abre no dia seguinte ao encontro com a Grinning Beast. O primeiro cômodo foi organizado para receber visitantes, com mesas contendo diversos produtos disponíveis para compra.",
      ],
    },
    {
      lado: "Lado direito",
      nome: "Apartamento 23 — Leigh",
      abertura: "Acesso condicionado",
      paragrafos: [
        "É a residência de Leigh. Para encontrar a entrada, é necessário derrotar a Grinning Beast e segui-la até o apartamento.",
        "Caso o jogador não conclua essas condições, a porta desaparece misteriosamente e não poderá ser acessada novamente durante a partida.",
        "Após concluir a missão secundária de Leigh, o ambiente muda: o espaço passa a ter uma aparência mais comum, com um sofá e uma carta sobre a mesa.",
      ],
    },
    {
      lado: "Lado direito",
      nome: "Apartamento 22 — Harriet e Sophie",
      paragrafos: [
        "É a residência de Harriet e sua filha Sophie.",
        "O apartamento pode ser acessado após encontrar Harriet em sua forma não corrompida durante um encontro de porta.",
        "O ambiente é relativamente normal e contém alguns lanches e dinheiro. Caso o jogador já tenha alcançado o térreo, o quarto passa a apresentar uma alteração relacionada a Jeanne.",
      ],
    },
    {
      lado: "Lado direito",
      nome: "Apartamento 21 — Lyle",
      paragrafos: [
        "É a residência de Lyle, um personagem interessado em fotografia.",
        "O acesso é liberado após encontrar a chave do apartamento no lado direito do bloqueio do corredor.",
        "O apartamento possui um laboratório fotográfico particular e criaturas relacionadas à sua transformação.",
      ],
    },
    {
      lado: "Lado direito",
      nome: "Apartamento 20 — Jeanne",
      paragrafos: [
        "É a residência de Jeanne, uma moradora cuja condição se altera conforme a progressão do jogador pelos andares.",
        "Jeanne pede que Sam busque suas roupas na lavanderia, oferecendo $50 pelo serviço.",
        "Sua transformação avança quando o jogador chega ao primeiro andar e, posteriormente, ao térreo. Seu estágio final está relacionado à criatura Hydra.",
      ],
    },

    // ── lado esquerdo ──
    {
      lado: "Lado esquerdo",
      nome: "Apartamento 28 — Summer",
      paragrafos: [
        "É a residência de Summer, antiga amiga de Sam.",
        "O apartamento está completamente inundado, aparentemente devido à transformação de sua moradora. A água chega até a porta de entrada e se espalha pelo corredor.",
        "O local possui diversas criaturas aquáticas e uma área mais profunda, onde acontece o encontro com Lethargy.",
      ],
    },
    {
      lado: "Lado esquerdo",
      nome: "Apartamento 27 — Typewrither",
      paragrafos: [
        "É a residência do autor de um manuscrito que descreve a aparência do Visitante.",
        "O apartamento contém uma das quatro oferendas solicitadas pelos Astrônomos: o manuscrito destinado a Jasper.",
      ],
    },
    {
      lado: "Lado esquerdo",
      nome: "Apartamento 26 — Jasper",
      paragrafos: [
        "É identificado como o apartamento de Jasper por meio do registro encontrado no Apartamento 31.",
        "Apesar dessa identificação, a porta não pode ser aberta e não há outras informações confirmadas sobre o interior do local.",
      ],
    },
    {
      lado: "Lado esquerdo",
      nome: "Apartamento 25 — Dan e sua mãe",
      abertura: "Acesso por missão secundária",
      paragrafos: [
        "É a residência de Dan e sua mãe, Bernadette.",
        "O acesso depende da missão secundária de Dan: ele precisa estar no grupo e pedir que Sam recupere seu NeoDuo.",
        "O apartamento é bastante desorganizado, com papéis e garrafas espalhados pelo chão. Depois que a missão é concluída, o local deixa de ser acessível.",
      ],
    },
    {
      nome: "Armário do zelador",
      paragrafos: [
        "O segundo andar também possui um armário do zelador. Os itens encontrados nele ainda não foram registrados neste guia.",
      ],
    },
  ],

  // ───────────────────────── 3. PERSONAGENS E NPCs ─────────────────────────
  personagens: {
    colunas: ["Personagem", "Local", "Informações"],
    linhas: [
      [
        "Aster",
        "Corredor leste",
        "Um dos quatro Astrônomos. Pode ser encontrado no segundo andar e participa da sequência de oferendas.",
      ],
      ["Eugene", "Apartamento 24", "Comerciante que administra uma loja dentro de sua residência."],
      [
        "Leigh",
        "Apartamento 23",
        "Personagem que pode ser recrutada após o encontro com a Grinning Beast.",
      ],
      [
        "Lyle",
        "Apartamento 21",
        "Fotógrafo que mantém um laboratório de revelação em sua residência. Pode ser recrutado.",
      ],
      [
        "Jeanne",
        "Apartamento 20",
        "Moradora cuja transformação progride conforme Sam avança pelos andares.",
      ],
      [
        "Harriet",
        "Apartamento 22",
        "Procura sua filha Sophie e pode aparecer em encontros de porta.",
      ],
      [
        "Sophie",
        "Apartamento 22",
        "Filha de Harriet. Também pode aparecer em encontros de porta.",
      ],
      [
        "Summer",
        "Apartamento 28",
        "Antiga amiga de Sam, que se isolou em seu apartamento antes dos acontecimentos principais.",
      ],
      [
        "Dan",
        "Apartamento 25",
        "Personagem cuja missão secundária permite acessar o apartamento que divide com sua mãe.",
      ],
      [
        "Bernadette",
        "Apartamento 25",
        "Mãe de Dan, encontrada durante a missão secundária dele.",
      ],
      [
        "Piranha Guy",
        "Apartamento 28",
        "Personagem encontrado em uma área especial do apartamento inundado.",
      ],
    ],
    detalhes: [
      {
        nome: "Aster",
        texto:
          "É um dos Astrônomos. Sua presença no segundo andar está relacionada à progressão da história e à obtenção das oferendas solicitadas pelo grupo.",
      },
      {
        nome: "Eugene",
        texto:
          "Sua loja abre no dia seguinte ao encontro com a Grinning Beast. O apartamento foi adaptado para funcionar como um pequeno comércio, com diversos itens disponíveis para compra.",
      },
      {
        nome: "Leigh",
        texto:
          "A residência de Leigh está relacionada ao encontro com a Grinning Beast. Caso o jogador consiga concluir o evento e encontre Leigh em seu apartamento, ela poderá ser recrutada. Se a oportunidade for perdida, a porta desaparece pelo restante da partida.",
      },
      {
        nome: "Lyle",
        texto:
          "É apaixonado por fotografia e possui um laboratório fotográfico particular. Apesar de se apresentar como uma pessoa amigável e prestativa, esconde um comportamento obsessivo. Sua história está relacionada à fotografia de Sam e à obtenção de papel fotográfico.",
      },
      {
        nome: "Jeanne",
        texto:
          "Antes da chegada do Visitante, Jeanne era uma motociclista. Sua transformação progride conforme Sam alcança o primeiro andar e, posteriormente, o térreo. Seu estágio final está associado à Hydra.",
      },
      {
        nome: "Harriet e Sophie",
        texto:
          "Harriet procura sua filha desaparecida, Sophie. Ambas podem aparecer em encontros de porta. Após reunir as duas em suas formas não corrompidas, Harriet recompensa Sam com itens de cura.",
      },
      {
        nome: "Summer",
        texto:
          "Era amiga de Sam e trabalhava em uma loja de animais. Possuía vários aquários e, antes dos acontecimentos do jogo, passou a se isolar em seu apartamento. Sua história é explorada durante a visita às áreas inundadas de sua residência.",
      },
      {
        nome: "Dan e Bernadette",
        texto:
          "O apartamento da família só pode ser acessado durante a missão secundária de Dan. Bernadette acompanha as transmissões e aventuras do filho e tenta impedir que o grupo deixe a residência durante o evento.",
      },
      {
        nome: "Piranha Guy",
        texto:
          "É encontrado na área chamada Twilight Zone, dentro do Apartamento 28. Seu evento está relacionado a uma transformação que dá origem a um encontro com criaturas aquáticas.",
      },
    ],
  },

  // ───────────────────────── 4. INIMIGOS ─────────────────────────
  // rotulo = título da primeira coluna da tabela de atributos
  inimigos: [
    {
      area: "Corredor — Grinning Beast",
      criaturas: [
        {
          nome: "Grinning Beast — Recrutável",
          descricao:
            "Criatura inicialmente encontrada atrás da porta do Apartamento 23. Depois que Sam obtém a chave do Apartamento 21 e atravessa o corredor, ocorre um encontro de perseguição. Caso o jogador consiga concluir o evento e seguir a criatura até sua residência, poderá descobrir sua identidade e recrutá-la.",
          resistencias: "Crushing e imunidade a Flesh.",
          fraquezas: "Bullet, Piercing, Cold e Slashing. Piercing e Cold causam dano dobrado.",
          drops: "$40.",
          rotulo: "Criatura",
          linhas: [["Grinning Beast", 350, 50, 25, 4, 10, 0, 4, 5, 200]],
        },
      ],
    },

    {
      area: "Apartamento 21 — Lyle",
      criaturas: [
        {
          nome: "Lokjaw",
          descricao:
            "Criatura encontrada no depósito localizado no canto inferior esquerdo do Apartamento 21.",
          resistencias: "Crushing e imunidade a Flesh.",
          fraquezas: "Slashing e Cold.",
          drops: "$2 e Porco Cru.",
          rotulo: "Criatura",
          linhas: [["Lokjaw", 80, 40, 24, 2, 5, 0, 10, 10, 40]],
        },
        {
          nome: "Eyecluster",
          descricao:
            "Criatura encontrada no banheiro alongado, no canto superior esquerdo do Apartamento 21. Suas mordidas possuem chance de causar infecção.",
          resistencias: "Crushing e resistência a atordoamento e paralisia.",
          fraquezas: "Bullet, Armor Piercing e Cold.",
          drops: "$10, Goma de Mascar, Olho e Amuleto Ocular.",
          rotulo: "Criatura",
          linhas: [["Eyecluster", 120, 20, 20, 3, 2, 0, 6, 4, 60]],
        },
        {
          nome: "Tumorhead",
          descricao:
            "Criatura encontrada no quarto do Apartamento 21. Possui regeneração de vida durante o combate.",
          resistencias:
            "Crushing, imunidade a Flesh e resistência a atordoamento e paralisia.",
          fraquezas: "Slashing e Cold.",
          drops: "$10 e Bife Cru.",
          rotulo: "Criatura",
          linhas: [["Tumorhead", 240, 0, 16, 2, 2, 0, 4, 4, 60]],
        },
        {
          nome: "Lyle e suas formas",
          descricao:
            "Lyle é um morador do Apartamento 21 que possui uma sequência de eventos relacionada à fotografia. Durante essa sequência, aparecem formas associadas à sua transformação. Shutterbug é a segunda fase do encontro e tem fraqueza a Shadow, Fire, Shock e Armor Piercing.",
          resistencias: "Slashing e Piercing.",
          fraquezas: "Corruption. Sem a proteção, também apresenta fraquezas adicionais.",
          drops: "$20 (Shutterbug).",
          rotulo: "Forma",
          linhas: [
            ["Lyle", 320, 80, 10, 8, 10, 2, 15, 10, "—"],
            ["Shutterbug", 420, 200, 25, 8, 20, 4, 15, 10, 40],
            ["Polaroid", 200, 0, 0, 0, 0, 0, 0, 0, "—"],
          ],
        },
      ],
    },

    {
      area: "Apartamento 20 — Jeanne e Hydra",
      criaturas: [
        {
          nome: "Hydra",
          descricao:
            "Estágio final da transformação de Jeanne. A criatura é composta por um corpo principal e cabeças independentes. A história desse encontro está relacionada à condição de Jeanne e aos acontecimentos que ocorrem em outros apartamentos.",
          drops: "O corpo concede $4. As cabeças não possuem recompensa em dinheiro.",
          rotulo: "Forma",
          linhas: [
            ["Hydra Head", 150, 60, 40, 4, 20, 4, 15, 10, 60],
            ["Hydra Body", 400, 60, 32, 4, 20, 4, 10, 10, 120],
          ],
        },
        {
          nome: "Jeanne — estágios anteriores",
          descricao:
            "Formas de Jeanne antes de chegar à Hydra, conforme a transformação avança pelos andares.",
          rotulo: "Estágio",
          linhas: [
            ["Jeanne — Stage 1", 120, 40, 15, 0, 15, 0, 10, 10, "—"],
            ["Jeanne — Stage 2", 240, 60, 20, 0, 20, 0, 10, 10, "—"],
            ["Jeanne — Stage 3", 150, 60, 40, 2, 20, 2, 15, 10, "—"],
          ],
        },
      ],
    },

    {
      area: "Apartamento 25 — Bernadette",
      criaturas: [
        {
          nome: "Dan's Mom — Bernadette",
          descricao:
            "Mãe de Dan, encontrada durante a missão secundária do Apartamento 25. Ela acompanha as transmissões e aventuras do filho e tenta impedir que Sam e seu grupo deixem o local durante o evento.",
          resistencias: "Imunidade a morte instantânea.",
          fraquezas: "Flesh, Shadow, Bullet, Armor Piercing e Piercing.",
          drops: "$20.",
          rotulo: "Criatura",
          linhas: [["Dan's Mom", 500, 50, 60, 5, 60, 5, 25, 25, 10]],
        },
      ],
    },

    {
      area: "Apartamento 27 — Typewrither",
      criaturas: [
        {
          nome: "Typewrither",
          descricao:
            "Forma transformada do autor do manuscrito que descreve a aparência do Visitante. É encontrado no Apartamento 27 e está relacionado à oferenda solicitada por Jasper. Durante o encontro, a criatura escreve um rascunho que faz parte de sua sequência de ataques.",
          resistencias: "Slashing e Piercing.",
          fraquezas: "Armor Piercing e Shock.",
          drops: "$20 e Manuscrito Solto.",
          rotulo: "Criatura",
          linhas: [["Typewrither", 1200, 0, 40, 6, 40, 6, 20, 10, 240]],
        },
      ],
    },

    {
      area: "Apartamento 28 — Apartamento Inundado",
      intro:
        "As criaturas dessa área estão relacionadas ao ambiente aquático. Piercing e Shock são fraquezas recorrentes entre os inimigos do apartamento.",
      criaturas: [
        {
          nome: "Piranha",
          descricao:
            "Pequenas criaturas aquáticas encontradas pelo Apartamento 28, geralmente em grupos.",
          fraquezas: "Piercing e Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Piranha", 120, 60, 30, 2, 20, 5, 25, 10, 20]],
        },
        {
          nome: "Crab",
          descricao: "Criatura encontrada em diferentes áreas do Apartamento Inundado.",
          fraquezas: "Piercing e Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Crab", 320, 100, 32, 8, 20, 5, 15, 10, 40]],
        },
        {
          nome: "Dragonfish",
          descricao: "Criatura aquática encontrada pelo Apartamento 28.",
          fraquezas: "Piercing e Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Dragonfish", 480, 100, 48, 4, 24, 5, 20, 10, 80]],
        },
        {
          nome: "Jellyfish",
          descricao:
            "Criatura encontrada no Apartamento Inundado. Seus ataques possuem chance de causar paralisia.",
          fraquezas: "Piercing e Shock.",
          rotulo: "Criatura",
          linhas: [["Jellyfish", 320, 100, 60, 0, 20, 5, 20, 10, 140]],
        },
        {
          nome: "Octopus",
          descricao: "Criatura encontrada em um dos quartos do Apartamento Inundado.",
          fraquezas: "Piercing e Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Octopus", 420, 100, 20, 1, 20, 5, 20, 10, 120]],
        },
        {
          nome: "Seastar",
          descricao: "Criatura encontrada em um dos quartos do Apartamento Inundado.",
          fraquezas: "Piercing e Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Seastar", 640, 100, 32, 4, 20, 6, 20, 10, 120]],
        },
        {
          nome: "Shark",
          descricao: "Criatura encontrada em uma grande sala aberta do Apartamento Inundado.",
          fraquezas: "Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Shark", 1200, 200, 64, 10, 40, 8, 30, 10, 240]],
        },
        {
          nome: "Shrimp Knight",
          descricao: "Criatura aquática encontrada no Apartamento Inundado.",
          fraquezas: "Piercing e Shock.",
          rotulo: "Criatura",
          linhas: [["Shrimp Knight", 800, 240, 52, 12, 48, 12, 20, 10, 320]],
        },
        {
          nome: "Lethargy — Summer",
          descricao:
            "Forma assumida por Summer durante o encontro principal nas profundezas do Apartamento 28. É o chefe da área e está diretamente relacionado à história da antiga amiga de Sam. Os ataques dos tentáculos possuem chance de causar paralisia.",
          fraquezas: "Piercing e Shock.",
          rotulo: "Criatura",
          linhas: [["Lethargy", 1000, 0, 60, 15, 60, 0, 25, 25, 480]],
        },
        {
          nome: "Drowning",
          descricao:
            "Entidade que aparece no Apartamento Inundado quando o temporizador de quatro minutos, relacionado ao oxigênio disponível durante a exploração, chega ao fim. Sua aparição pode interromper outros encontros da área. Concluir esse encontro remove permanentemente o temporizador do apartamento. Caso o jogador escape, os integrantes do grupo retornam para fora, mas o temporizador continua ativo.",
          resistencias: "Imunidade a Fire e resistência a Corruption.",
          fraquezas: "Piercing e Shock.",
          drops: "Nenhum.",
          rotulo: "Criatura",
          linhas: [["Drowning", 3000, 300, 50, 5, 50, 5, 4, 4, 480]],
        },
      ],
    },
  ],

  // ───────────────────────── 5. OBSERVAÇÕES ─────────────────────────
  notas: [
    "O segundo andar é acessado pela escadaria do terceiro andar.",
    "A abertura do lado esquerdo depende do conserto do elevador. O Apartamento 28 só pode ser explorado depois dessa liberação.",
    "A loja de Eugene abre no dia seguinte ao encontro com a Grinning Beast.",
    "A chave do Apartamento 21 inicia o evento que determina se a oportunidade de encontrar Leigh continuará disponível.",
    "Os atributos dos inimigos são do modo Survivor e seguem a ordem HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK e EXP; outros modos podem apresentar diferenças. “—” indica valor não informado.",
  ],
};
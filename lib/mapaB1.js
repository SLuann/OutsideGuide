// Conteúdo do Porão (B1) — Look Outside (v2.3 build 12)
// Os valores de HP e demais atributos não foram informados no material,
// então as tabelas de inimigos do Porão usam apenas EXP e Observações.
// Para incluir os atributos depois, troque colunasStats por
// ["HP", "STM", "ATK", "DEF", "BAL", "B.DEF", "AGI", "LCK", "EXP"]
// e preencha as linhas na mesma ordem ("—" = sem valor informado).

export const guiaB1 = {
  colunasStats: ["EXP", "Observações"],
  tituloLocais: "Locais e áreas",
  tituloInimigos: "Inimigos e chefes do Porão",

  // ───────────────────────── 1. VISÃO GERAL ─────────────────────────
  visaoGeral: {
    paragrafos: [
      "O Porão é o nível mais baixo do prédio e um dos maiores e mais complexos andares de Look Outside. Ele é acessado pela escadaria depois de obter a Chave do Porão (Basement Key), encontrada no Apartamento do Senhorio, no Térreo.",
      "O andar reúne diversas áreas com características próprias, incluindo residências, salas de manutenção, esgotos, garagem e o Covil Fúngico. Além de abrigar diferentes grupos de sobreviventes, contém caminhos importantes para a progressão da história e para o acesso ao elevador.",
    ],
    listaTitulo: "Principais áreas do Porão",
    lista: [
      "Corredor de Apartamentos",
      "Escritório de Segurança",
      "Armazenamento do Porão",
      "Esgotos",
      "Sala de Caldeira",
      "Covil Fúngico",
      "Estacionamento",
      "Oficina de Stuart",
      "Poço (The Pit)",
    ],
    cronologia: {
      titulo: "Como acessar o Porão",
      colunas: ["Etapa", "O que fazer"],
      linhas: [
        ["1", "Encontrar a Chave do Porão no Apartamento do Senhorio, no Térreo."],
        ["2", "Seguir até a escadaria que leva ao nível inferior."],
        ["3", "Utilizar a chave para liberar a entrada."],
      ],
    },
  },

  // ───────────────────────── 2. LOCAIS ─────────────────────────
  locais: [
    {
      lado: "Corredor de Apartamentos",
      nome: "Apartamento de Antoine",
      paragrafos: [
        "Apartamento de um único cômodo repleto de memorabilia de anime, incluindo pôsteres, mangás e action figures. Antoine guarda sua coleção no local.",
      ],
      observacao: "No modo Cursed, Esther e Noah também aparecem no apartamento.",
    },
    {
      lado: "Corredor de Apartamentos",
      nome: "Apartamento Arthropod",
      paragrafos: [
        "Área residencial ocupada por criaturas invertebradas mutantes. Possui uma seção própria e deve ser explorada como uma área independente.",
      ],
    },
    {
      lado: "Corredor de Apartamentos",
      nome: "Apartamento de Maurice",
      paragrafos: [
        "Abriga Maurice, conhecido como o Homem Infinito. Possui uma geladeira com suprimentos alimentares.",
      ],
      observacao:
        "No modo Casanova, o banheiro também apresenta um encontro especial com o Sultan of Kissing.",
    },
    {
      lado: "Sudeste do corredor",
      nome: "Armazenamento do Porão",
      paragrafos: [
        "Sala repleta de sucata e tubulações. Ao entrar, o jogador encontra Steve.",
      ],
      listas: [
        {
          titulo: "Armários trancados",
          itens: [
            "Um exige uma Simple Key ou lockpick.",
            "Um utiliza uma fechadura de discos planetários com soma 5.",
            "Um utiliza uma fechadura com soma 16, está congelado e é guardado por Argot.",
          ],
        },
        {
          titulo: "Saídas",
          itens: [
            "Porta sul: leva aos Esgotos.",
            "Porta oeste: conecta à Sala de Caldeira, inicialmente acessível pelo outro lado.",
          ],
        },
      ],
    },
    {
      nome: "Escritório de Segurança",
      paragrafos: [
        "Sala importante para a missão de Beryl e a gravação do Visitante. Abriga Panopticon, um antigo segurança do prédio.",
        "Há um monitor que transmite imagens do lado de fora, e a cadeira diante dele é usada durante a gravação da fita VHS do Visitante.",
      ],
      listas: [
        {
          titulo: "Fechaduras planetárias",
          itens: [
            "Entrada: fechadura com sinal de igualdade (=). É preciso organizar quatro discos em dois pares, de forma que os dois lados tenham a mesma soma.",
            "Sala interna de suprimentos: outra fechadura planetária, com soma necessária 18.",
          ],
        },
      ],
      observacao:
        "O escritório é necessário para produzir a gravação pedida por Beryl, usando a Blank VHS Tape e Cinnamon, o porquinho-da-índia do Apartamento 37.",
    },
    {
      lado: "Acesso pelo Armazenamento do Porão",
      nome: "Esgotos (Sewers)",
      paragrafos: [
        "Sistema subterrâneo e uma das áreas mais extensas do andar, com diversas salas, passagens e criaturas. É preciso atravessá-lo e acionar uma alavanca para liberar o caminho até a Sala de Caldeira.",
        "O local abriga o acampamento do professor David e seus alunos: são oito estudantes espalhados pela região, além de Roxie, o cão-guia de Zachary.",
      ],
      listas: [
        {
          titulo: "Pontos importantes",
          itens: [
            "Covil de David: local onde o professor pode ser encontrado.",
            "Plataforma sudeste: abriga Roxie e um encontro obrigatório com a Sewer Beast.",
            "Fornalha: área central relacionada às linhas de combustível e a um chefe opcional.",
            "Sala do Enforcer: fica a oeste da Fornalha.",
          ],
        },
      ],
      observacao:
        "A Fornalha só pode ser despertada depois de resolver o problema das linhas de combustível.",
    },
    {
      nome: "Sala de Caldeira (Boiler Room)",
      paragrafos: [
        "Área de manutenção responsável pelos sistemas de aquecimento de água do prédio. Também é um dos principais refúgios do Porão, abrigando um grupo de sobreviventes liderado por Placide.",
      ],
      listas: [
        {
          titulo: "Principais características",
          itens: [
            "Acampamento seguro onde o jogador encontra diversos NPCs.",
            "Musette oferece sopa ao grupo uma vez por dia.",
            "Estudantes jogam pôquer e permitem a participação do jogador.",
            "Área congelada com Snowman e Snowman Stack.",
            "Sala selada por barreira orgânica: exige Herbicide e contém Fangipede e Ice Melt Salt.",
            "Passagem que leva ao Covil Fúngico.",
          ],
        },
      ],
    },
    {
      nome: "Covil Fúngico (Fungal Lair)",
      paragrafos: [
        "Área subterrânea dominada por fungos e criaturas mutantes. É um dos locais mais importantes do Porão, pela quantidade de encontros e pelos acontecimentos relacionados aos sobreviventes.",
        "A câmara mais profunda abriga Spore Mother. Depois de derrotá-la, as criaturas fúngicas e os esporos do Covil deixam de representar uma ameaça.",
      ],
      listas: [
        {
          titulo: "Características principais",
          itens: [
            "Caminho de fungos que conecta diferentes câmaras.",
            "Sobreviventes presos em estruturas fúngicas.",
            "Itens importantes: Chave da Loja de Conveniência e Disco de Netuno.",
            "Esporos e criaturas que dificultam a exploração.",
          ],
        },
        {
          titulo: "Outros encontros",
          itens: [
            "Laughing Mold: criatura opcional que pode entregar um Elixir se o jogador aprovar suas piadas.",
            "Spore Guardian: protege a entrada da câmara da Spore Mother.",
            "Swordmaster Comatus: chefe opcional, em uma passagem secreta na área final.",
          ],
        },
      ],
    },
    {
      lado: "Parte profunda do prédio",
      nome: "Estacionamento (Parking Garage)",
      abertura: "Após liberar a passagem pela Sala de Caldeira",
      paragrafos: [
        "Beryl pode ser encontrada na entrada do estacionamento. A área tem veículos e estruturas transformados em criaturas, além de diversos encontros opcionais e obrigatórios.",
        "Dá acesso à Oficina de Stuart, ao Poço e ao Elevador, e possui uma passagem para o Meat World.",
      ],
      observacao:
        "O acesso ao elevador está bloqueado por Elevator Thing. É preciso derrotá-la para consertar e liberar o elevador.",
    },
    {
      lado: "Região do estacionamento",
      nome: "Oficina de Stuart (Stuart's Workshop)",
      paragrafos: [
        "Fica próxima ao acesso ao Poço. Stuart trabalha como comerciante e vende equipamentos exclusivos para Audrey.",
        "Charan também pode ser encontrado na região e tem uma interação secundária.",
      ],
      observacao: "Charan deixa o local no Dia 8.",
    },
    {
      lado: "Perto da Oficina de Stuart",
      nome: "Poço (The Pit)",
      paragrafos: [
        "Área subterrânea conectada ao estacionamento e à Oficina de Stuart, acessada por uma passagem próxima à oficina. Está relacionada a interações com Charan e faz parte das áreas secundárias do Porão.",
      ],
    },
  ],

  // ───────────────────────── 3. ITENS ─────────────────────────
  itens: {
    colunas: ["Item", "Localização", "Importância"],
    linhas: [
      ["Basement Key", "Apartamento do Senhorio, Térreo", "Libera o acesso ao Porão"],
      ["Blank VHS Tape", "Obtida anteriormente no prédio", "Utilizada na gravação do Visitante"],
      ["Planetary Discs", "Diferentes áreas do prédio", "Abrem portas com fechaduras planetárias"],
      ["Neptune Disc", "Covil Fúngico", "Item necessário para progressão"],
      ["Convenience Store Key", "Covil Fúngico", "Abre a Loja de Conveniência no Térreo"],
      ["Simple Key", "Diversas áreas", "Abre determinados armários e portas"],
      ["Ice Melt Salt", "Sala de Caldeira", "Item encontrado na sala selada"],
      ["Iris Key", "Fornalha", "Recompensa do encontro com a Fornalha"],
      ["Plumbing Tools", "Esgotos", "Item encontrado em encontros da região"],
      ["Mycelium Cloak", "Spore Mother", "Recompensa por derrotar a chefe"],
      ["Whisperblade", "Swordmaster Comatus", "Recompensa do duelo opcional"],
      [
        "Geladeira de Maurice",
        "Apartamento de Maurice",
        "Suprimentos garantidos: 2 Instant Noodles, 2 Can o' Beans e 1 Bread",
      ],
    ],
  },

  // ───────────────────────── 4. PERSONAGENS E NPCs ─────────────────────────
  personagens: {
    colunas: ["Personagem", "Local", "Informações"],
    linhas: [
      ["Antoine", "Corredor de Apartamentos", "Morador do apartamento repleto de itens de anime."],
      ["Maurice", "Corredor de Apartamentos", "Conhecido como o Homem Infinito, encontrado em seu apartamento."],
      ["Sultan of Kissing", "Banheiro de Maurice", "Encontrado exclusivamente no modo Casanova."],
      ["Beryl", "Entrada do Estacionamento", "Integrante dos Quatro Astrônomos."],
      ["Stuart", "Oficina de Stuart", "Comerciante, responsável por vender equipamentos exclusivos para Audrey."],
      ["Charan", "Oficina de Stuart e Poço", "Tem uma interação secundária; deixa o local no Dia 8."],
      ["Placide", "Sala de Caldeira", "Líder do acampamento seguro."],
      ["Musette", "Sala de Caldeira", "Responsável pela cozinha comunitária; oferece sopa diariamente."],
      ["Michael", "Sala de Caldeira", "Morador do acampamento que permanece ao lado dos amigos."],
      ["Robert", "Sala de Caldeira", "Guitarrista que perdeu a voz após a mutação."],
      ["Carlos, Laurent e Rana", "Sala de Caldeira", "Estudantes que jogam pôquer."],
      [
        "Henri",
        "Sala de Caldeira",
        "Responsável por cuidar dos carrapatos; pode remover Tickle das costas de Sam.",
      ],
      [
        "David",
        "Esgotos",
        "Professor que pede ajuda para encontrar seus oito alunos.",
      ],
      [
        "Alice, Coralie, Florence, Oliver, Thomas, Tristan, Victor e Zachary",
        "Esgotos",
        "Estudantes espalhados pelos Esgotos.",
      ],
      ["Roxie", "Esgotos", "Cão-guia de Zachary."],
      ["Charlie", "Esgotos", "Encontrado nas coordenadas X=0, Y=3."],
      ["Claire, Jean-Pierre e Sylvain", "Covil Fúngico", "Sobreviventes que podem ser resgatados."],
      ["Danielle e Roderigue", "Covil Fúngico", "Exploradores encontrados presos nas estruturas fúngicas."],
      [
        "Phillippe",
        "Covil Fúngico",
        "Acompanha o grupo inicialmente, mas revela sua verdadeira natureza na câmara final.",
      ],
      [
        "Laughing Mold",
        "Covil Fúngico",
        "Criatura que pode se tornar amigável caso o jogador aprove suas piadas.",
      ],
      [
        "Swordmaster Comatus",
        "Covil Fúngico",
        "Antigo instrutor de yoga que pode passar a frequentar o acampamento após seu duelo.",
      ],
    ],
    detalhes: [
      {
        nome: "Sobreviventes do Covil Fúngico",
        texto:
          "Claire, Jean-Pierre e Sylvain podem ser resgatados. Danielle e Roderigue já estão mortos quando são encontrados. Phillippe acompanha o grupo inicialmente, mas sua verdadeira natureza é revelada depois.",
      },
      {
        nome: "Alunos de David",
        texto:
          "São oito estudantes espalhados pelos Esgotos: Alice, Coralie, Florence, Oliver, Thomas, Tristan, Victor e Zachary, que tem Roxie como cão-guia.",
      },
    ],
  },

  // ───────────────────────── 5. INIMIGOS ─────────────────────────
  // rotulo = título da primeira coluna da tabela (colunas seguintes: EXP e Observações)
  inimigos: [
    {
      area: "Corredor de Apartamentos",
      criaturas: [
        {
          nome: "Moradores",
          descricao: "Encontros ligados aos apartamentos e ao Armazenamento do Porão.",
          rotulo: "Inimigo",
          linhas: [
            ["Antoine", 500, "Guarda seu apartamento; no modo Cursed, Esther aparece durante o encontro"],
            ["Maurice", 216, "Possui diversas cópias que continuam aparecendo"],
            ["Steve", 400, "Encontrado no Armazenamento do Porão; pode ser pacificado por meio de uma troca"],
          ],
        },
      ],
    },

    {
      area: "Escritório de Segurança",
      criaturas: [
        {
          nome: "Panopticon e Cinnamon",
          descricao: "Encontros ligados à missão de Beryl e à gravação do Visitante.",
          rotulo: "Inimigo",
          linhas: [
            ["Panopticon", 150, "Chefe da Sala de Segurança"],
            ["Cinnamon", 120, "Encontro relacionado à gravação do Visitante"],
          ],
        },
      ],
    },

    {
      area: "Armazenamento do Porão",
      criaturas: [
        {
          nome: "Argot",
          descricao: "Guarda o armário congelado do Armazenamento do Porão.",
          rotulo: "Inimigo",
          linhas: [["Argot", 120, "Encontrado no armário congelado"]],
        },
      ],
    },

    {
      area: "Sala de Caldeira",
      criaturas: [
        {
          nome: "Área congelada e sala selada",
          descricao:
            "Snowman e Snowman Stack ficam na área congelada. Fangipede fica na sala selada por barreira orgânica.",
          rotulo: "Inimigo",
          linhas: [
            ["Fangipede", 140, "Encontrado na sala selada"],
            ["Snowman", 80, "Chefe opcional da área congelada"],
            ["Snowman Stack", 120, "Enfrentado junto de Snowman"],
          ],
        },
      ],
    },

    {
      area: "Estacionamento",
      intro:
        "Veículos e estruturas transformados em criaturas, com encontros obrigatórios e opcionais.",
      criaturas: [
        {
          nome: "Criaturas comuns",
          descricao: "Inimigos disfarçados de objetos e veículos mutantes.",
          rotulo: "Inimigo",
          linhas: [
            ["Tirepede", 60, "Disfarçado como uma pilha de pneus"],
            ["Traffic Crab", 40, "Disfarçado como um cone de trânsito"],
            ["Underbody", 150, "Veículo mutante"],
            ["Roadkill", 50, "Criatura encontrada na parte sul"],
            ["Rowdy Biker", 120, "Encontrado próximo à área de utilidades"],
          ],
        },
        {
          nome: "Chefes",
          descricao:
            "Elevator Thing é obrigatório para liberar o elevador. Os demais são opcionais, exceto o Garbage Worm, ligado à Sala de Recebimento.",
          rotulo: "Inimigo",
          linhas: [
            ["Cop Car", 250, "Chefe opcional"],
            ["SWAT Truck", 250, "Chefe opcional"],
            ["Hellride", "300 + bônus", "Chefe opcional com várias fases"],
            ["Elevator Thing", 200, "Chefe obrigatório para liberar o elevador"],
            ["Garbage Worm", "200–250", "Chefe relacionado à Sala de Recebimento"],
          ],
        },
      ],
    },

    {
      area: "Covil Fúngico",
      criaturas: [
        {
          nome: "Criaturas fúngicas",
          descricao:
            "Os Spores guardam os sobreviventes presos e bloqueiam passagens da área.",
          rotulo: "Inimigo",
          linhas: [
            ["Infected", 50, "Criatura fúngica comum"],
            ["Spore Torso", 50, "Guarda Sylvain"],
            ["Spore Head", 50, "Guarda Jean-Pierre"],
            ["Spore Brain", 50, "Guarda Claire"],
            ["Spore Shambler", 50, "Bloqueia a passagem para o sul"],
          ],
        },
        {
          nome: "Chefes do Covil",
          descricao: "Spore Mother é a chefe principal. Laughing Mold e Comatus são opcionais.",
          rotulo: "Inimigo",
          linhas: [
            ["Laughing Mold", 200, "Chefe opcional; pode entregar um Elixir"],
            ["Spore Guardian", 200, "Protege a entrada da câmara final"],
            ["Spore Mother", 250, "Chefe principal do Covil Fúngico"],
            ["Swordmaster Comatus", 240, "Superchefe opcional"],
          ],
        },
      ],
    },

    {
      area: "Esgotos",
      criaturas: [
        {
          nome: "Criaturas dos Esgotos",
          descricao: "Inimigos comuns espalhados pelas salas e corredores.",
          rotulo: "Inimigo",
          linhas: [
            ["Drain Fly", 40, "Encontrada em dupla"],
            ["Leech", 120, "Encontrada no braço esquerdo dos Esgotos"],
            ["Floating Corpse", 120, "Encontrados no corredor leste"],
            ["Harvestman", 180, "Encontrado nas salas próximas à Fornalha"],
          ],
        },
        {
          nome: "Carrapatos das linhas de combustível",
          descricao:
            "Parasitam as oito linhas de combustível que precisam ser liberadas para despertar a Fornalha.",
          rotulo: "Inimigo",
          linhas: [
            ["Small Tick", 10, "Parasita das linhas de combustível"],
            ["Furnace Tick", 15, "Parasita das linhas de combustível"],
            ["Big Tick", 20, "Parasita das linhas de combustível"],
            ["Boss Tick", 30, "Parasita das linhas de combustível"],
            ["Tickle", 5, "Parasita amigável que pode se tornar aliado"],
          ],
        },
        {
          nome: "Chefes dos Esgotos",
          descricao: "Boiler Beast é liberado ao acionar a alavanca. Os demais são opcionais.",
          rotulo: "Inimigo",
          linhas: [
            ["Boiler Beast", 400, "Chefe liberado ao acionar a alavanca"],
            ["Sewer Beast", 240, "Chefe opcional relacionado a Roxie"],
            ["Enforcer", 160, "Chefe opcional encontrado próximo à Fornalha"],
            ["Furnace", 800, "Superchefe opcional"],
          ],
        },
      ],
    },

    {
      area: "Evento de Blackout",
      criaturas: [
        {
          nome: "Olm",
          descricao: "Chefe exclusivo do evento de Blackout.",
          rotulo: "Inimigo",
          linhas: [["Olm", 500, "Chefe exclusivo do evento de Blackout"]],
        },
      ],
    },
  ],

  // ───────────────────────── 6. MISSÕES E EVENTOS ─────────────────────────
  missoes: {
    colunas: ["Missão ou evento", "Local", "Como funciona"],
    linhas: [
      [
        "Gravação do Visitante (Beryl)",
        "Escritório de Segurança",
        "Obtenha a Blank VHS Tape, leve Cinnamon ao escritório e use o monitor para identificar a transmissão correta. A gravação produz a fita VHS que Beryl pediu.",
      ],
      [
        "Resgate dos alunos de David",
        "Esgotos",
        "Converse com David e pergunte como identificar os alunos antes de procurá-los. Depois de encontrados, eles voltam ao acampamento do professor. Roxie, cão-guia de Zachary, também participa.",
      ],
      [
        "Acampamento da Sala de Caldeira",
        "Sala de Caldeira",
        "Placide lidera o grupo, Musette oferece sopa uma vez por dia e os estudantes aceitam o jogador no pôquer. Henri pode remover Tickle se o jogador não quiser continuar com o parasita.",
      ],
      [
        "Resgate dos sobreviventes do Covil",
        "Covil Fúngico",
        "Claire, Jean-Pierre e Sylvain podem ser libertados. Phillippe acompanha o grupo, mas tem uma reviravolta. Danielle e Roderigue já estão mortos.",
      ],
      [
        "Laughing Mold",
        "Covil Fúngico",
        "Avalie as piadas da criatura. Se aprovar, ela entrega um Elixir sem lutar. Depois da derrota de Spore Mother, pode passar a frequentar o acampamento da Sala de Caldeira.",
      ],
      [
        "Swordmaster Comatus",
        "Covil Fúngico",
        "Fica numa passagem secreta na parede direita da câmara final. Encontro opcional de grande dificuldade; depois do duelo, pode passar a frequentar o acampamento e ensinar a postura Tadasana a Sam.",
      ],
      [
        "Evento de Blackout",
        "Escadaria e corredor",
        "Olm aparece na região da escadaria e bloqueia o caminho na direção do estacionamento. Derrotá-lo é necessário para continuar avançando durante o apagão.",
      ],
      [
        "Fornalha",
        "Esgotos",
        "Superchefe opcional. Libere as oito linhas de combustível parasitadas por carrapatos para despertá-la. Tickle pode ser tratado de forma diferente dos demais. A vitória concede a Iris Key e outras recompensas.",
      ],
      [
        "Liberar o elevador",
        "Estacionamento",
        "Derrote Elevator Thing para consertar e liberar o elevador.",
      ],
    ],
  },

  // ───────────────────────── 7. OBSERVAÇÕES ─────────────────────────
  notas: [
    "Conquista: Depths (Profundezas), obtida ao chegar ao Porão pela primeira vez.",
    "Cinnamon: o destino dele depende de como o jogador realiza a gravação. Usá-lo direto no ritual do telhado, em vez do procedimento de gravação, provoca um resultado diferente.",
    "Covil Fúngico: ao libertar alguém das estruturas fúngicas, o jogador fica preso na região até conseguir abrir caminho para sair.",
    "O Porão é um dos andares com maior quantidade de áreas secundárias e caminhos interligados, e a Sala de Caldeira é um dos principais pontos de apoio.",
    "O elevador só pode ser utilizado depois do encontro com Elevator Thing.",
    "A missão de David depende de perguntar previamente como identificar os alunos.",
    "Os modos Cursed e Casanova modificam determinados encontros e interações.",
    "Os valores de HP e demais atributos dos inimigos não foram informados no material, por isso as tabelas mostram só EXP e observações.",
  ],
};
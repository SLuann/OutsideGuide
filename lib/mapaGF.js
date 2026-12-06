// Conteúdo do Térreo (GF) — Look Outside
// Ordem dos atributos em todas as tabelas de inimigos:
// HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK, EXP ("—" = sem valor informado)
// Valores do modo Survivor, conforme o bestiário da versão 2.3.

export const guiaGF = {
  colunasStats: ["HP", "STM", "ATK", "DEF", "BAL", "B.DEF", "AGI", "LCK", "EXP"],
  tituloInimigos: "Inimigos do Térreo",

  // ───────────────────────── 1. VISÃO GERAL ─────────────────────────
  visaoGeral: {
    paragrafos: [
      "O Térreo é uma das principais áreas de exploração do edifício. Diferentemente dos corredores distorcidos do primeiro andar, ele tem uma estrutura mais convencional, com dois grandes corredores que conectam apartamentos, estabelecimentos comerciais, banheiros e salas de serviço.",
      "O andar também concentra diversos sobreviventes que chegam ao edifício após um acidente envolvendo um ônibus. Conforme o tempo passa, novos personagens aparecem e alguns eventos se desenvolvem, o que torna o andar importante tanto para a exploração quanto para a progressão das missões.",
      "Algumas áreas começam bloqueadas por formações orgânicas, portas trancadas e mecanismos relacionados aos Discos Planetários.",
    ],
    listaTitulo: "Pontos importantes para a navegação",
    lista: [
      "Lobby: principal ponto de referência do andar, com acesso a diferentes corredores.",
      "Corredor Leste: reúne a Loja de Conveniência, a Lavanderia, o Apartamento do Proprietário e os banheiros.",
      "Corredor Oeste: conecta a Sala de Correspondências, o Depósito, a Sala de Recebimento e outras áreas.",
      "Mutt's Fish and Chips: estabelecimento comercial na região sudoeste.",
      "Elevador: permite acessar os demais andares do edifício.",
    ],
    cronologia: {
      titulo: "Chegada dos sobreviventes",
      colunas: ["Momento", "Acontecimento"],
      linhas: [
        ["Primeira entrada", "Ao chegar ao Lobby acontece o acidente envolvendo o ônibus."],
        [
          "Horas seguintes",
          "Os sobreviventes chegam gradualmente e se espalham pelo Térreo. Nem todos os personagens estarão disponíveis de imediato.",
        ],
        [
          "Cerca de 4 horas depois",
          "O Apartamento do Proprietário fica disponível pela primeira vez.",
        ],
      ],
    },
  },

  // ───────────────────────── 2. LOCAIS ─────────────────────────
  locais: [
    {
      lado: "Centro",
      nome: "Lobby",
      paragrafos: [
        "É a área central do Térreo e um dos primeiros locais explorados. Conecta os corredores leste e oeste e dá acesso ao escritório, aos banheiros e a outras áreas do edifício.",
      ],
      listas: [
        {
          titulo: "O Lobby contém",
          itens: [
            "Acidente do ônibus: acontece na primeira entrada no Térreo.",
            "Sobreviventes: novos personagens aparecem gradualmente após o acidente.",
            "Escritório: fica na região norte, onde Jasper pode ser encontrado.",
            "Banheiro masculino: abriga Marshall e Nestor.",
            "Banheiro feminino: inicialmente bloqueado por uma formação orgânica.",
          ],
        },
      ],
    },
    {
      lado: "Lobby, região norte",
      nome: "Escritório do Lobby",
      paragrafos: [
        "É uma área importante para a história dos Quatro Astrônomos. Jasper pode ser encontrado aqui e está relacionado às oferendas solicitadas pelo grupo.",
      ],
      listas: [
        {
          titulo: "O local possui",
          itens: [
            "Uma sala de armazenamento com uma criatura e alguns itens.",
            "Um banheiro bloqueado por uma formação orgânica.",
            "Um Elixir no banheiro, acessível depois que a passagem é liberada.",
          ],
        },
      ],
    },
    {
      lado: "Corredor Leste",
      nome: "Loja de Conveniência",
      paragrafos: [
        "Uma pequena loja com uma área principal e um depósito nos fundos. É habitada por criaturas que aparecem durante a exploração.",
      ],
      listas: [
        {
          titulo: "O local contém",
          itens: [
            "Entrada que exige uma chave encontrada no Fungal Lair, no porão.",
            "Fita VHS em Branco no depósito dos fundos.",
            "Um cofre com dinheiro e um Bracelete de Cobre.",
          ],
        },
      ],
    },
    {
      lado: "Corredor Leste",
      nome: "Lavanderia",
      paragrafos: [
        "Estabelecimento relacionado à personagem Jeanne, com máquinas de lavar espalhadas pelo ambiente. É habitada por uma criatura conhecida como Worm.",
      ],
      observacao:
        "Uma máquina com luz verde está relacionada à missão de Jeanne.",
    },
    {
      lado: "Corredor Leste",
      nome: "Apartamento do Proprietário",
      abertura: "Cerca de 4 horas após o acidente",
      paragrafos: [
        "É a residência de Mr. Henderson, proprietário do edifício. A exploração do apartamento está ligada à história dele e à sequência do aluguel, e esse caminho permite obter a Chave do Porão.",
      ],
      observacao:
        "O Disco de Júpiter só é obtido depois de quitar o aluguel, não na primeira exploração.",
    },
    {
      lado: "Corredor Leste",
      nome: "Banheiro Masculino",
      paragrafos: [
        "Local onde podem ser encontrados Marshall, conhecido por suas conversas e conselhos, e Nestor, que tem uma missão própria.",
        "Papineau pode aparecer aqui caso o jogador chegue ao Térreo com menos de dois integrantes no grupo. Caso contrário, ele fica no Depósito do Zelador.",
      ],
    },
    {
      lado: "Corredor Leste",
      nome: "Banheiro Feminino",
      paragrafos: [
        "Inicialmente bloqueado por uma formação orgânica que impede a entrada. Depois de liberar a passagem, é possível explorar o interior.",
      ],
      observacao:
        "O Herbicida pode ser encontrado do lado de fora, próximo à entrada.",
    },
    {
      lado: "Região sudoeste",
      nome: "Mutt's Fish and Chips",
      paragrafos: [
        "Estabelecimento administrado por Mutt, que funciona como uma das lojas do edifício. Mutt também tem mercadorias especiais que variam conforme o momento da exploração.",
      ],
      listas: [
        {
          titulo: "Áreas do local",
          itens: [
            "Área principal: onde Mutt atende os clientes.",
            "Cozinha: área interna do estabelecimento.",
            "Armazenamento: espaço reservado aos materiais da loja.",
            "Banheiro: contém o Disco de Urano.",
          ],
        },
      ],
    },
    {
      lado: "Corredor Oeste",
      nome: "Sala de Correspondências",
      paragrafos: [
        "Local relacionado à missão de Rafta, com materiais de papelaria importantes para a sequência. O telefone da área está ligado a uma missão envolvendo integrantes do grupo.",
      ],
      observacao:
        "É aqui que ficam o Disco do Sol e a fechadura de cinco espaços que guarda o Disco de Saturno.",
    },
    {
      lado: "Corredor Oeste",
      nome: "Depósito",
      paragrafos: [
        "Área de armazenamento que possui um mecanismo relacionado ao Disco de Saturno. Também contém outros itens importantes para a exploração e a progressão.",
      ],
    },
    {
      lado: "Corredor Oeste",
      nome: "Sala de Recebimento",
      paragrafos: [
        "Área que inicialmente pode ser acessada pelo outro lado. Gaston pode ser encontrado aqui e tem um evento relacionado à sua presença no Térreo.",
      ],
    },
    {
      lado: "Próximo aos banheiros",
      nome: "Depósito do Zelador",
      paragrafos: [
        "Sala de serviço localizada próxima à região dos banheiros. Aurelius pode se esconder aqui, dependendo do momento da exploração.",
        "Papineau também pode aparecer neste local caso não esteja no banheiro masculino.",
      ],
    },
    {
      nome: "Sala dos Fundos",
      paragrafos: [
        "Área com portas protegidas por mecanismos relacionados à soma dos Discos Planetários. O local contém itens importantes para a exploração.",
      ],
      listas: [
        {
          titulo: "Portas protegidas",
          itens: [
            "Uma das portas exige uma soma de 29 pontos.",
            "Outra porta exige uma soma de 15 pontos.",
          ],
        },
      ],
    },
    {
      nome: "Elevador",
      paragrafos: [
        "Uma das principais conexões entre os andares do edifício. Permite acessar outras áreas conforme a progressão avança.",
      ],
    },
  ],

  // ───────────────────────── 3. ITENS ─────────────────────────
  itens: {
    colunas: ["Local", "Item ou objeto", "Observação"],
    linhas: [
      ["Loja de Conveniência", "Fita VHS em Branco", "Encontrada no depósito dos fundos"],
      ["Loja de Conveniência", "Bracelete de Cobre", "Encontrado no cofre"],
      ["Loja de Conveniência", "Dinheiro", "O valor do cofre varia conforme a dificuldade"],
      ["Banheiro do escritório", "Elixir", "Encontrado após liberar o acesso"],
      ["Sala de Correspondências", "Stationery (Papelaria)", "Relacionada à missão de Rafta"],
      ["Escritório do Lobby", "Discos Planetários", "A área possui mecanismos que verificam a soma dos discos"],
      ["Sala dos Fundos", "Itens de exploração", "Área acessível por portas com combinações planetárias"],
      ["Memorial", "Dog Tags", "Utilizadas em uma troca por dinheiro"],
      ["Apartamento do Proprietário", "Chave do Porão", "Obtida durante a sequência de eventos de Mr. Henderson"],
      ["Depósito do Zelador", "Itens de suprimento", "Materiais disponíveis durante a exploração"],
      ["Mutt's Fish and Chips (banheiro)", "Disco de Urano (valor 28)", "Nos modos Explorer e Survivor"],
      ["Sala de Correspondências (escritório)", "Disco do Sol (valor 13)", "Relacionado aos mecanismos do edifício"],
      [
        "Sala de Correspondências (mecanismo de cinco espaços)",
        "Disco de Saturno (valor 146)",
        "Fica atrás de uma fechadura que exige uma combinação de cinco discos",
      ],
      [
        "Apartamento do Proprietário",
        "Disco de Júpiter (valor 95)",
        "Obtido depois de quitar o aluguel",
      ],
    ],
  },

  // ───────────────────────── 4. PERSONAGENS E NPCs ─────────────────────────
  personagens: {
    colunas: ["Personagem", "Local", "Informações"],
    linhas: [
      ["Mutt", "Mutt's Fish and Chips", "Comerciante responsável pelo estabelecimento."],
      ["Clémence", "Mutt's Fish and Chips", "Sobrevivente que frequenta o estabelecimento."],
      ["Alex", "Mutt's Fish and Chips", "Faz parte do grupo de sobreviventes que se reúne no local."],
      ["Lisa", "Mutt's Fish and Chips", "Também frequenta o estabelecimento."],
      ["Ghislain", "Mutt's Fish and Chips", "Oferece informações sobre condições e efeitos físicos."],
      ["Simon", "Mutt's Fish and Chips", "Sobrevivente que comenta sobre o acesso ao porão."],
      ["Norm", "Mutt's Fish and Chips", "Oferece informações sobre condições e efeitos mentais."],
      ["Ludovic", "Mutt's Fish and Chips", "Sobrevivente que acompanha Norm."],
      ["Emmanuel", "Mutt's Fish and Chips", "Personagem relacionado a trocas envolvendo fitas cassete."],
      ["Jasper", "Escritório do Lobby", "Líder dos Quatro Astrônomos."],
      ["Marshall", "Banheiro masculino", "Personagem conhecido por suas conversas e conselhos."],
      ["Nestor", "Banheiro masculino", "Está relacionado a uma missão própria."],
      [
        "Papineau",
        "Banheiro masculino ou Depósito do Zelador",
        "Sua localização depende da composição do grupo.",
      ],
      ["Gaston", "Sala de Recebimento", "Personagem encontrado na área de recebimento."],
      [
        "Mr. Henderson",
        "Apartamento do Proprietário",
        "Proprietário do edifício, ligado à sequência do aluguel.",
      ],
      ["Jeanne", "Lavanderia", "Personagem relacionada à missão das roupas."],
    ],
    observacao:
      "Os personagens do Mutt's Fish and Chips têm histórias próprias e ajudam a apresentar diferentes informações sobre o edifício.",
    detalhes: [
      {
        nome: "Papineau",
        texto:
          "Se o jogador chegar ao Térreo com menos de dois integrantes no grupo, ele aparece no banheiro masculino. Caso contrário, pode ser encontrado no Depósito do Zelador.",
      },
      {
        nome: "Emmanuel, Ghislain e Norm",
        texto:
          "Emmanuel realiza trocas envolvendo fitas cassete, enquanto Ghislain e Norm explicam os efeitos físicos e mentais do jogo.",
      },
    ],
  },

  // ───────────────────────── 5. INIMIGOS ─────────────────────────
  inimigos: [
    {
      area: "Lobby",
      intro:
        "Os inimigos do Lobby são passageiros do ônibus que sofreram transformações após o acidente. Conforme o tempo passa, novas criaturas aparecem e se espalham pelo Térreo; algumas deixam o Lobby e surgem em outros corredores.",
      criaturas: [
        {
          nome: "Passageiros transformados",
          descricao:
            "Os primeiros inimigos do Lobby aparecem em várias etapas. Graspers existem em variações com características diferentes, Feely pode deixar o Lobby e aparecer em outras partes do andar, e Crawling Hand é considerado um dos principais encontros da área.",
          rotulo: "Criatura",
          linhas: [
            ["Graspers", 60, 40, 18, 1, 20, 2, 20, 10, 60],
            ["Main Gauche", 100, 40, 22, 1, 20, 2, 20, 10, 120],
            ["Touchy", 120, 50, 26, 1, 20, 2, 20, 10, 140],
            ["Feely", 160, 60, 24, 1, 20, 2, 20, 10, 160],
            ["Elbows", 200, 80, 28, 1, 20, 2, 20, 10, 180],
            ["High Five", 280, 80, 28, 1, 20, 2, 20, 10, 200],
            ["Armknot", 240, 60, 26, 1, 20, 2, 20, 10, 160],
            ["Crawling Hand", 420, 80, 48, 2, 20, 5, 32, 10, 250],
            ["Milledoigts", 480, 80, 30, 1, 20, 2, 20, 10, 200],
          ],
        },
      ],
    },

    {
      area: "Loja de Conveniência",
      criaturas: [
        {
          nome: "Scuttling e Centifingers",
          descricao:
            "Scuttling é encontrada na área da loja. Centifingers é uma criatura mais resistente que também habita o estabelecimento.",
          rotulo: "Criatura",
          linhas: [
            ["Scuttling", 180, 60, 60, 6, 32, 5, 25, 10, 40],
            ["Centifingers", 640, 200, 72, 8, 50, 5, 30, 10, 160],
          ],
        },
      ],
    },

    {
      area: "Lavanderia",
      criaturas: [
        {
          nome: "Worm",
          descricao:
            "Criatura encontrada na lavanderia, associada a uma das máquinas de lavar do estabelecimento.",
          rotulo: "Criatura",
          linhas: [["Worm", 240, 0, 32, 5, 20, 5, 30, 10, 120]],
        },
      ],
    },

    {
      area: "Banheiro Feminino",
      criaturas: [
        {
          nome: "Famine",
          descricao: "Criatura encontrada em uma das cabines do banheiro feminino.",
          rotulo: "Criatura",
          linhas: [["Famine", 320, 80, 48, 2, 20, 5, 30, 10, 120]],
        },
      ],
    },

    {
      area: "Apartamento do Proprietário",
      intro:
        "O apartamento de Mr. Henderson tem diversos inimigos relacionados à temática militar e à transformação do local. Alguns encontros estão associados às etapas da missão do proprietário, que evolui conforme o jogador avança na sequência do aluguel.",
      criaturas: [
        {
          nome: "Tropas",
          descricao:
            "Criaturas da temática militar do local. Heavy Armored tem maior resistência em comparação às criaturas iniciais do apartamento.",
          rotulo: "Criatura",
          linhas: [
            ["Attacker", 60, 40, 32, 1, 20, 2, 20, 10, 80],
            ["Bloated Attacker", 120, 40, 32, 1, 20, 2, 20, 10, 80],
            ["Landmite", 60, 60, 25, 8, 22, 4, 20, 10, 20],
            ["Soldier", 120, 30, 24, 1, 24, 2, 24, 10, 60],
            ["Gatling", 260, 40, 28, 2, 28, 3, 20, 10, 100],
            ["Man at Arms", 340, 60, 34, 3, 40, 4, 20, 10, 150],
            ["Bayonet", 100, 30, 32, 2, 32, 4, 28, 10, 60],
            ["Heavy Armored", 460, 60, 42, 7, 60, 7, 20, 10, 200],
          ],
        },
        {
          nome: "Surgeon, Bandaged e Crutches",
          descricao:
            "Os três aparecem juntos no mesmo encontro, com Surgeon como a criatura principal.",
          rotulo: "Criatura",
          linhas: [
            ["Surgeon", 320, 100, 32, 5, 28, 5, 20, 10, 200],
            ["Bandaged", 120, 50, 28, 2, 24, 3, 20, 10, 80],
            ["Crutches", 120, 50, 28, 2, 24, 3, 20, 10, 80],
          ],
        },
        {
          nome: "Outras variações",
          descricao: "Outros inimigos presentes no apartamento.",
          rotulo: "Criatura",
          linhas: [
            ["Commando", 200, 30, 32, 1, 32, 2, 32, 10, 80],
            ["Rider", 520, 60, 34, 6, 32, 4, 20, 10, 80],
            ["Headface", 120, 50, 28, 2, 24, 3, 20, 10, 80],
            ["Facehead", 60, 50, 25, 3, 24, 3, 20, 10, 40],
          ],
        },
        {
          nome: "APC e Tank",
          descricao: "Criaturas relacionadas à região de guerra do apartamento.",
          rotulo: "Criatura",
          linhas: [
            ["APC", 640, 30, 80, 10, 40, 10, 32, 10, 280],
            ["Tank", 480, 80, 80, 12, 50, 12, 24, 10, 280],
          ],
        },
        {
          nome: "Trench Digger",
          descricao:
            "Um dos encontros mais importantes da sequência final do Apartamento do Proprietário.",
          rotulo: "Criatura",
          linhas: [["Trench Digger", 820, 80, 60, 4, 48, 2, 16, 10, 320]],
        },
      ],
    },

    {
      area: "Sala de Recebimento",
      criaturas: [
        {
          nome: "Garbage Worm",
          descricao:
            "Criatura encontrada na Sala de Recebimento. O bestiário apresenta duas partes distintas para esse inimigo.",
          rotulo: "Parte",
          linhas: [
            ["Garbage Worm (Head)", 1400, 400, 50, 12, 30, 6, 10, 10, 200],
            ["Garbage Worm (Body)", 800, 0, 40, 4, 25, 5, 10, 10, 200],
          ],
        },
      ],
    },
  ],

  // ───────────────────────── 6. PROGRESSÃO ─────────────────────────
  progressao: {
    paragrafos: [
      "A sequência abaixo reúne os principais acontecimentos relacionados à exploração do Térreo.",
    ],
    passos: [
      {
        titulo: "Desbloquear o acesso",
        texto:
          "obtenha o Disco da Terra e o Disco de Marte no primeiro andar. A soma dos dois permite abrir o acesso ao Térreo.",
      },
      {
        titulo: "Primeira entrada no Lobby",
        texto: "ao chegar ao andar, acontece o acidente envolvendo o ônibus.",
      },
      {
        titulo: "Explorar os corredores",
        texto: "conheça os estabelecimentos e as áreas residenciais do Térreo.",
      },
      {
        titulo: "Acompanhar os sobreviventes",
        texto: "retorne ao Lobby e observe a chegada gradual de novos personagens.",
      },
      {
        titulo: "Conhecer Mutt",
        texto:
          "visite o Mutt's Fish and Chips e conheça os sobreviventes que frequentam o estabelecimento.",
      },
      {
        titulo: "Encontrar Jasper",
        texto: "visite o escritório do Lobby e conheça o líder dos Quatro Astrônomos.",
      },
      {
        titulo: "Explorar a Sala de Correspondências",
        texto: "investigue a área relacionada à missão de Rafta e aos Discos Planetários.",
      },
      {
        titulo: "Encontrar Gaston",
        texto: "explore a Sala de Recebimento e conheça o personagem.",
      },
      {
        titulo: "Investigar o Apartamento do Proprietário",
        texto: "acompanhe a sequência de eventos envolvendo Mr. Henderson e o aluguel.",
      },
      {
        titulo: "Obter a Chave do Porão",
        texto:
          "avance na missão do proprietário para conseguir acesso à próxima etapa da exploração.",
      },
      {
        titulo: "Continuar a progressão dos discos",
        texto: "encontre os discos disponíveis no Térreo e utilize-os nos mecanismos correspondentes.",
      },
    ],
    observacao:
      "O acesso ao Térreo é liberado pela combinação Terra + Marte. Já os discos encontrados nesse andar são importantes para mecanismos posteriores, incluindo os do escritório e da Sala de Correspondências.",
  },

  // ───────────────────────── 7. MISSÕES ─────────────────────────
  missoes: {
    colunas: ["Missão ou objetivo", "Local", "Resultado"],
    linhas: [
      ["Conhecer os sobreviventes", "Lobby", "Acompanhar a chegada dos passageiros após o acidente"],
      ["Conhecer Mutt", "Mutt's Fish and Chips", "Acessar o estabelecimento e conhecer seu comerciante"],
      ["Conhecer Jasper", "Escritório do Lobby", "Iniciar a sequência relacionada aos Quatro Astrônomos"],
      ["Encontrar as oferendas dos Astrônomos", "Diferentes áreas do edifício", "Avançar na missão das oferendas"],
      ["Missão de Nestor", "Banheiro masculino", "Conhecer e avançar na sequência do personagem"],
      ["Missão de Rafta", "Sala de Correspondências", "Encontrar os materiais relacionados à missão"],
      ["Missão de Jeanne", "Lavanderia", "Avançar na sequência relacionada às roupas"],
      ["Missão de Beryl", "Loja de Conveniência", "Encontrar a Fita VHS em Branco relacionada à personagem"],
      ["Evento de Gaston", "Sala de Recebimento", "Conhecer o personagem e sua sequência"],
      ["Missão de Mr. Henderson", "Apartamento do Proprietário", "Avançar na sequência do aluguel"],
      ["Obter a Chave do Porão", "Apartamento do Proprietário", "Liberar a próxima etapa da progressão"],
      ["Encontrar o Disco de Urano", "Mutt's Fish and Chips", "Obter um dos discos planetários"],
      ["Encontrar o Disco do Sol", "Sala de Correspondências", "Obter um disco relacionado aos mecanismos do edifício"],
      ["Encontrar o Disco de Saturno", "Sala de Correspondências", "Avançar na sequência do mecanismo de cinco discos"],
      ["Encontrar o Disco de Júpiter", "Apartamento do Proprietário", "Obter um disco após concluir a sequência do aluguel"],
      ["Trocar Dog Tags", "Memorial", "Receber dinheiro pela troca"],
    ],
  },

  // ───────────────────────── 8. OBSERVAÇÕES ─────────────────────────
  notas: [
    "Chegada dos sobreviventes: os passageiros aparecem gradualmente após o acidente. O Lobby recebe novas ondas de inimigos, e alguns deles podem aparecer em outros locais do edifício.",
    "Apartamento do Proprietário: fica disponível algumas horas depois do acidente (cerca de quatro horas, segundo a wiki). A sequência completa do aluguel exige mais progressão.",
    "Disco de Urano: sua localização depende da dificuldade. Nos modos Explorer e Survivor fica no banheiro do Mutt's Fish and Chips; no Cursed passa para o banheiro do Arthropod Apartment.",
    "Disco de Saturno: não deve ser confundido com o mecanismo de outras salas do escritório. Ele está relacionado à fechadura de cinco espaços na Sala de Correspondências.",
    "Disco de Júpiter: não está disponível na primeira exploração do apartamento. É obtido depois de concluir a sequência de pagamentos do aluguel.",
    "Great Flower não pertence ao Térreo: ela fica no Apartamento 18 do primeiro andar.",
    "APC: o valor correto no bestiário é 640 HP (e 280 EXP), e não 520 HP.",
    "Itens perigosos e equipamentos de combate foram deixados de fora da tabela de itens, e os inimigos exclusivos de modos especiais não estão todos listados.",
    "Os atributos dos inimigos seguem sempre a ordem HP, STM, ATK, DEF, BAL, B.DEF, AGI, LCK e EXP, com valores do modo Survivor (bestiário v2.3).",
  ],
};
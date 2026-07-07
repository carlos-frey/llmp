export const RANK_MAP: Record<string, number> = {
  "give up":1,"go on":2,"come back":3,"go back":4,"come up":5,
  "pick up":6,"get up":7,"take off":8,"look up":9,"find out":10,
  "put on":11,"turn out":12,"work out":13,"go through":14,"take on":15,
  "get along":16,"run out of":17,"set up":18,"show up":19,"carry on":20,
  "bring up":21,"put off":22,"turn down":23,"break down":24,"come up with":25,
  "look after":26,"catch up":27,"take care of":28,"make up":29,"deal with":30,
  "get over":31,"look forward to":32,"go ahead":33,"figure out":34,"put up with":35,
  "come across":36,"end up":37,"turn up":38,"hold on":39,"take up":40,
  "check out":41,"check in":42,"grow up":43,"keep up":44,"look into":45,
  "run into":46,"back up":47,"get in":48,"point out":49,"sign up":50,
  "get away":51,"break up":52,"take over":53,"calm down":54,"stand out":55,
  "get rid of":56,"sort out":57,"fill in":58,"hand in":59,"give in":60,
  "go off":61,"come from":62,"make out":63,"put away":64,"look up to":65,
  "fall apart":66,"turn into":67,"bring about":68,"wrap up":69,"call off":70,
  "hang on":71,"get out of":72,"get by":73,"look out":74,"call back":75,
  "fall behind":76,"open up":77,"think about":78,"give back":79,"bring back":80,
  "put forward":81,"go over":82,"mix up":83,"push through":84,"try out":85,
  "take back":86,"wind up":87,"step up":88,"fall through":89,"put out":90,
  "slow down":91,"fall for":92,"bear with":93,"hold back":94,"pass on":95,
  "count on":96,"look down on":97,"come down with":98,"hold on to":99,"get along with":100,
  "point at":49,"draw up":81,"stand up for":88
};

export const data: any[] = [
  {
    verb: "give up",
    translation: "desistir; abandonar",
    cat: "action",
    meanings: [
      {
        def: "parar de tentar; desistir de algo",
        examples: [
          ["Don't give up on your dreams, no matter how hard it gets.", "Não desista dos seus sonhos, não importa quão difícil seja."],
          ["She gave up smoking after 10 years.", "Ela parou de fumar depois de 10 anos."],
          ["The team refused to give up even when losing by 3 goals.", "O time se recusou a desistir mesmo perdendo por 3 gols."]
        ]
      },
      {
        def: "abrir mão de algo; entregar voluntariamente",
        examples: [
          ["He gave up his seat on the train for an elderly woman.", "Ele cedeu seu lugar no trem para uma senhora idosa."],
          ["The suspect gave himself up to the police.", "O suspeito se entregou à polícia."]
        ]
      }
    ]
  },
  {
    verb: "look up",
    translation: "pesquisar; buscar informação",
    cat: "mental",
    meanings: [
      {
        def: "buscar informação em livro, dicionário ou internet",
        examples: [
          ["I didn't know the word, so I looked it up in the dictionary.", "Eu não sabia a palavra, então a procurei no dicionário."],
          ["Look up the store's opening hours before going.", "Pesquise os horários da loja antes de ir."],
          ["She looked up his phone number online.", "Ela procurou o número de telefone dele online."]
        ]
      },
      {
        def: "levantar os olhos; olhar para cima",
        examples: [
          ["He looked up from his book when she entered the room.", "Ele levantou os olhos do livro quando ela entrou na sala."],
          ["Look up! There's a bird on your roof.", "Olhe para cima! Tem um pássaro no seu telhado."]
        ]
      },
      {
        def: "melhorar (situação); recuperar-se",
        examples: [
          ["Things are looking up — I just got a job offer.", "As coisas estão melhorando — acabei de receber uma oferta de emprego."],
          ["The economy is looking up after the recession.", "A economia está se recuperando após a recessão."]
        ]
      }
    ]
  },
  {
    verb: "come up with",
    translation: "criar; inventar; sugerir",
    cat: "mental",
    meanings: [
      {
        def: "inventar ou criar uma ideia, plano ou solução",
        examples: [
          ["She came up with a brilliant marketing strategy.", "Ela criou uma estratégia de marketing brilhante."],
          ["Can you come up with a better excuse than that?", "Você consegue inventar uma desculpa melhor que essa?"],
          ["The team came up with three possible solutions.", "A equipe sugeriu três soluções possíveis."]
        ]
      }
    ]
  },
  {
    verb: "take off",
    translation: "decolar; tirar; ter sucesso repentino",
    cat: "movement",
    meanings: [
      {
        def: "decolar (avião)",
        examples: [
          ["The plane took off 30 minutes late due to fog.", "O avião decolou 30 minutos atrasado por causa da neblina."],
          ["We watched the rocket take off from the launch pad.", "Assistimos ao foguete decolar da plataforma de lançamento."]
        ]
      },
      {
        def: "tirar, remover (roupa ou objeto)",
        examples: [
          ["Take off your shoes before entering the house.", "Tire os sapatos antes de entrar em casa."],
          ["He took off his jacket because it was too hot.", "Ele tirou o casaco porque estava muito quente."]
        ]
      },
      {
        def: "ter sucesso rápido; disparar",
        examples: [
          ["Her career really took off after the viral video.", "Sua carreira decolou de verdade após o vídeo viral."],
          ["The startup took off in its second year.", "A startup disparou no seu segundo ano."]
        ]
      },
      {
        def: "ir embora rapidamente; escapar",
        examples: [
          ["He took off without saying goodbye.", "Ele foi embora sem se despedir."],
          ["The thief took off on a motorcycle.", "O ladrão fugiu numa moto."]
        ]
      }
    ]
  },
  {
    verb: "bring up",
    translation: "mencionar; criar (filho); vomitar",
    cat: "communication",
    meanings: [
      {
        def: "mencionar um assunto em conversa",
        examples: [
          ["Why did you bring up that embarrassing story?", "Por que você mencionou aquela história embaraçosa?"],
          ["She brought up the salary issue in the meeting.", "Ela levantou a questão de salário na reunião."],
          ["Don't bring up politics at the dinner table.", "Não fale de política na mesa de jantar."]
        ]
      },
      {
        def: "criar, educar uma criança",
        examples: [
          ["She was brought up in a small town in the south.", "Ela foi criada em uma cidade pequena no sul."],
          ["His grandparents brought him up after his parents died.", "Seus avós o criaram depois que os pais morreram."]
        ]
      }
    ]
  },
  {
    verb: "put off",
    translation: "adiar; postergar; desanimar",
    cat: "action",
    meanings: [
      {
        def: "adiar; protelar algo para depois",
        examples: [
          ["Stop putting off your homework — do it now!", "Pare de adiar seu dever de casa — faça agora!"],
          ["The meeting was put off until next week.", "A reunião foi adiada para a próxima semana."],
          ["He kept putting off going to the dentist.", "Ele ficou protelando a visita ao dentista."]
        ]
      },
      {
        def: "desanimar alguém; fazer perder o entusiasmo",
        examples: [
          ["The smell in the kitchen really put me off eating.", "O cheiro na cozinha me tirou o apetite completamente."],
          ["Don't let one bad experience put you off trying again.", "Não deixe uma má experiência te desanimar de tentar de novo."]
        ]
      }
    ]
  },
  {
    verb: "break down",
    translation: "quebrar; desmoronar; desabar emocionalmente",
    cat: "action",
    meanings: [
      {
        def: "parar de funcionar (máquina ou carro)",
        examples: [
          ["My car broke down on the highway.", "Meu carro quebrou na estrada."],
          ["The elevator broke down and we had to use the stairs.", "O elevador quebrou e tivemos que usar as escadas."]
        ]
      },
      {
        def: "desabar emocionalmente; chorar",
        examples: [
          ["She broke down when she heard the news.", "Ela desabou quando ouviu a notícia."],
          ["He broke down in tears during the speech.", "Ele desabou em lágrimas durante o discurso."]
        ]
      },
      {
        def: "dividir em partes menores; analisar",
        examples: [
          ["Let's break down the problem into smaller steps.", "Vamos dividir o problema em etapas menores."],
          ["The teacher broke down the topic clearly.", "O professor explicou o tema de forma detalhada."]
        ]
      }
    ]
  },
  {
    verb: "work out",
    translation: "resolver; malhar; funcionar",
    cat: "action",
    meanings: [
      {
        def: "resolver um problema ou calcular",
        examples: [
          ["Can you work out how much we owe each person?", "Você consegue calcular quanto devemos a cada pessoa?"],
          ["We need to work out a plan before the deadline.", "Precisamos elaborar um plano antes do prazo."]
        ]
      },
      {
        def: "fazer exercício físico",
        examples: [
          ["She works out at the gym three times a week.", "Ela malha na academia três vezes por semana."],
          ["He worked out for two hours this morning.", "Ele treinou por duas horas esta manhã."]
        ]
      },
      {
        def: "dar certo; funcionar bem",
        examples: [
          ["I hope everything works out for you.", "Espero que tudo dê certo para você."],
          ["Their relationship didn't work out.", "O relacionamento deles não funcionou."],
          ["The plan worked out perfectly in the end.", "O plano funcionou perfeitamente no final."]
        ]
      }
    ]
  },
  {
    verb: "set up",
    translation: "configurar; montar; estabelecer",
    cat: "action",
    meanings: [
      {
        def: "montar, instalar ou configurar algo",
        examples: [
          ["Can you help me set up my new laptop?", "Você pode me ajudar a configurar meu novo laptop?"],
          ["They set up the equipment before the concert.", "Eles montaram o equipamento antes do show."]
        ]
      },
      {
        def: "criar ou estabelecer uma organização",
        examples: [
          ["She set up her own business at 25.", "Ela fundou sua própria empresa aos 25 anos."],
          ["The government set up a committee to investigate.", "O governo estabeleceu um comitê para investigar."]
        ]
      },
      {
        def: "armar uma armadilha; incriminar alguém",
        examples: [
          ["He was set up by his own partner.", "Ele foi incriminado pelo próprio sócio."],
          ["It was a setup — she was framed.", "Foi uma armação — ela foi incriminada."]
        ]
      }
    ]
  },
  {
    verb: "go through",
    translation: "passar por; examinar; sofrer",
    cat: "mental",
    meanings: [
      {
        def: "passar por uma experiência difícil",
        examples: [
          ["She's going through a really tough time right now.", "Ela está passando por um momento muito difícil agora."],
          ["He went through a lot to get where he is.", "Ele passou por muito para chegar onde está."]
        ]
      },
      {
        def: "examinar ou revisar cuidadosamente",
        examples: [
          ["Let me go through the contract before signing.", "Deixa eu revisar o contrato antes de assinar."],
          ["The teacher went through the exercises one by one.", "A professora revisou os exercícios um por um."]
        ]
      },
      {
        def: "consumir completamente; usar tudo",
        examples: [
          ["We went through three bottles of wine at dinner.", "Tomamos três garrafas de vinho no jantar."],
          ["He went through all his savings in one month.", "Ele gastou todas as economias em um mês."]
        ]
      }
    ]
  },
  {
    verb: "turn up",
    translation: "aparecer; aumentar o volume",
    cat: "movement",
    meanings: [
      {
        def: "aparecer; chegar (especialmente de surpresa ou atraso)",
        examples: [
          ["He didn't turn up for the interview.", "Ele não apareceu para a entrevista."],
          ["She turned up late to the party as usual.", "Ela chegou atrasada para a festa como sempre."],
          ["Surprisingly, my lost keys turned up in the couch.", "Surpreendentemente, minhas chaves perdidas apareceram no sofá."]
        ]
      },
      {
        def: "aumentar o volume ou intensidade",
        examples: [
          ["Turn up the music — I love this song!", "Aumenta o volume — adoro essa música!"],
          ["Can you turn up the heat? It's freezing.", "Você pode aumentar o aquecimento? Está gelado."]
        ]
      }
    ]
  },
  {
    verb: "hold on",
    translation: "esperar; aguentar; segurar",
    cat: "action",
    meanings: [
      {
        def: "esperar; aguardar um momento",
        examples: [
          ["Hold on, I'll be right with you.", "Espera, já estou com você."],
          ["Hold on a second — let me check this.", "Espera um segundo — deixa eu verificar isso."]
        ]
      },
      {
        def: "segurar firme; não soltar",
        examples: [
          ["Hold on tight when the rollercoaster starts!", "Segure firme quando a montanha-russa começar!"],
          ["She held on to the railing to avoid falling.", "Ela se segurou no corrimão para não cair."]
        ]
      },
      {
        def: "aguentar; persistir em situação difícil",
        examples: [
          ["Just hold on — help is on the way.", "Aguente — a ajuda está chegando."],
          ["He held on until the ambulance arrived.", "Ele aguentou até a ambulância chegar."]
        ]
      }
    ]
  },
  {
    verb: "turn down",
    translation: "recusar; diminuir o volume",
    cat: "communication",
    meanings: [
      {
        def: "recusar, rejeitar uma oferta ou pedido",
        examples: [
          ["She turned down the job offer.", "Ela recusou a oferta de emprego."],
          ["He asked her out but she turned him down.", "Ele chamou ela para sair mas ela recusou."],
          ["The bank turned down my loan application.", "O banco recusou minha solicitação de empréstimo."]
        ]
      },
      {
        def: "diminuir o volume ou intensidade",
        examples: [
          ["Turn down the TV — people are sleeping.", "Abaixa a TV — as pessoas estão dormindo."],
          ["Can you turn down the air conditioning?", "Você pode diminuir o ar-condicionado?"]
        ]
      }
    ]
  },
  {
    verb: "point out",
    translation: "apontar; indicar; chamar a atenção para",
    cat: "communication",
    meanings: [
      {
        def: "chamar atenção para algo; indicar",
        examples: [
          ["She pointed out several errors in the report.", "Ela apontou vários erros no relatório."],
          ["He pointed out that we were going in the wrong direction.", "Ele indicou que estávamos indo na direção errada."],
          ["I'd like to point out that this was not my idea.", "Gostaria de ressaltar que essa não foi minha ideia."]
        ]
      }
    ]
  },
  {
    verb: "get along",
    translation: "se dar bem; progredir",
    cat: "relationship",
    meanings: [
      {
        def: "ter um bom relacionamento; se entender bem",
        examples: [
          ["Do you get along well with your colleagues?", "Você se dá bem com seus colegas?"],
          ["The kids get along great with each other.", "As crianças se dão muito bem entre si."],
          ["I never got along with my stepfather.", "Nunca me dei bem com meu padrasto."]
        ]
      },
      {
        def: "progredir; avançar em algo",
        examples: [
          ["How are you getting along with your project?", "Como está indo seu projeto?"],
          ["She's getting along well in her new job.", "Ela está se saindo bem no novo emprego."]
        ]
      }
    ]
  },
  {
    verb: "catch up",
    translation: "alcançar; colocar-se em dia",
    cat: "movement",
    meanings: [
      {
        def: "alcançar alguém que estava à frente",
        examples: [
          ["Run faster — we need to catch up with the group!", "Corra mais rápido — precisamos alcançar o grupo!"],
          ["She studied hard to catch up with her classmates.", "Ela estudou muito para alcançar seus colegas."]
        ]
      },
      {
        def: "colocar-se em dia com notícias, trabalho ou amigos",
        examples: [
          ["Let's get coffee and catch up!", "Vamos tomar um café e colocar o papo em dia!"],
          ["I need to catch up on my emails after the holiday.", "Preciso colocar em dia meus e-mails depois das férias."],
          ["He watched three episodes to catch up on the show.", "Ele assistiu três episódios para se atualizar na série."]
        ]
      }
    ]
  },
  {
    verb: "look forward to",
    translation: "aguardar com expectativa; estar ansioso por",
    cat: "mental",
    meanings: [
      {
        def: "esperar algo com prazer e entusiasmo",
        examples: [
          ["I'm looking forward to the holidays.", "Estou ansioso pelas férias."],
          ["She looks forward to her morning run every day.", "Ela espera pela corrida matinal com entusiasmo todo dia."],
          ["We look forward to hearing from you.", "Aguardamos seu retorno com expectativa."]
        ]
      }
    ]
  },
  {
    verb: "put up with",
    translation: "suportar; tolerar; aguentar",
    cat: "mental",
    meanings: [
      {
        def: "tolerar algo desagradável",
        examples: [
          ["I can't put up with this noise anymore.", "Não aguento mais esse barulho."],
          ["She put up with his bad attitude for years.", "Ela tolerou a má atitude dele por anos."],
          ["How do you put up with such rude customers?", "Como você suporta clientes tão grosseiros?"]
        ]
      }
    ]
  },
  {
    verb: "find out",
    translation: "descobrir; averiguar",
    cat: "mental",
    meanings: [
      {
        def: "descobrir uma informação ou fato",
        examples: [
          ["How did you find out about the party?", "Como você ficou sabendo da festa?"],
          ["She found out she was pregnant on her birthday.", "Ela descobriu que estava grávida no dia do aniversário."],
          ["The police found out who the suspect was.", "A polícia descobriu quem era o suspeito."],
          ["Find out what time the train leaves.", "Descubra que horas o trem parte."]
        ]
      }
    ]
  },
  {
    verb: "run out of",
    translation: "ficar sem; esgotar",
    cat: "action",
    meanings: [
      {
        def: "ficar sem suprimento de algo",
        examples: [
          ["We ran out of coffee this morning.", "Ficamos sem café esta manhã."],
          ["His phone ran out of battery during the trip.", "O celular dele ficou sem bateria durante a viagem."],
          ["Don't run out of ideas — keep brainstorming.", "Não deixe as ideias acabarem — continue o brainstorm."],
          ["The gas station had run out of fuel.", "O posto de combustível havia ficado sem combustível."]
        ]
      }
    ]
  },
  {
    verb: "carry on",
    translation: "continuar; prosseguir",
    cat: "action",
    meanings: [
      {
        def: "continuar fazendo algo; não parar",
        examples: [
          ["Carry on with your work while I make a call.", "Continue com seu trabalho enquanto eu faço uma ligação."],
          ["Despite the difficulties, she carried on.", "Apesar das dificuldades, ela continuou."],
          ["Carry on — I'll catch up with you in a moment.", "Continue — eu te alcanço em um momento."]
        ]
      }
    ]
  },
  {
    verb: "take on",
    translation: "assumir; contratar; enfrentar",
    cat: "action",
    meanings: [
      {
        def: "assumir responsabilidade ou tarefa",
        examples: [
          ["She took on too many projects at once.", "Ela assumiu projetos demais ao mesmo tempo."],
          ["Are you ready to take on more responsibility?", "Você está pronto para assumir mais responsabilidade?"]
        ]
      },
      {
        def: "contratar alguém",
        examples: [
          ["The company took on 50 new employees.", "A empresa contratou 50 novos funcionários."]
        ]
      },
      {
        def: "enfrentar ou competir contra",
        examples: [
          ["Brazil will take on Argentina in the final.", "O Brasil vai enfrentar a Argentina na final."],
          ["He took on three opponents and won.", "Ele enfrentou três oponentes e venceu."]
        ]
      }
    ]
  },
  {
    verb: "go on",
    translation: "continuar; acontecer; vá em frente",
    cat: "action",
    meanings: [
      {
        def: "continuar falando ou fazendo algo",
        examples: [
          ["Please go on — I'm listening.", "Por favor, continue — estou ouvindo."],
          ["Go on! You were about to say something important.", "Continue! Você estava prestes a dizer algo importante."]
        ]
      },
      {
        def: "acontecer; ocorrer",
        examples: [
          ["What's going on here?", "O que está acontecendo aqui?"],
          ["Something strange is going on next door.", "Algo estranho está acontecendo na casa ao lado."]
        ]
      },
      {
        def: "durar; passar (tempo)",
        examples: [
          ["The meeting went on for three hours.", "A reunião durou três horas."],
          ["How long has this been going on?", "Há quanto tempo isso está acontecendo?"]
        ]
      }
    ]
  },
  {
    verb: "look after",
    translation: "cuidar de; tomar conta de",
    cat: "relationship",
    meanings: [
      {
        def: "tomar conta de alguém ou algo",
        examples: [
          ["Can you look after my dog this weekend?", "Você pode tomar conta do meu cachorro neste fim de semana?"],
          ["She looks after her elderly parents.", "Ela cuida dos pais idosos."],
          ["Look after yourself — you're all I have.", "Cuide-se — você é tudo que eu tenho."]
        ]
      }
    ]
  },
  {
    verb: "make up",
    translation: "compor; inventar; se reconciliar; maquiar",
    cat: "action",
    meanings: [
      {
        def: "inventar algo (história, desculpa)",
        examples: [
          ["He made up an excuse for being late.", "Ele inventou uma desculpa por ter se atrasado."],
          ["Stop making things up — tell the truth.", "Para de inventar — diga a verdade."]
        ]
      },
      {
        def: "reconciliar-se após uma briga",
        examples: [
          ["After the argument, they made up and went to dinner.", "Após a discussão, eles se reconciliaram e foram jantar."],
          ["Did you two ever make up?", "Vocês dois se reconciliaram?"]
        ]
      },
      {
        def: "compor; formar parte de",
        examples: [
          ["Women make up 60% of the workforce.", "As mulheres compõem 60% da força de trabalho."],
          ["The committee is made up of five members.", "O comitê é composto por cinco membros."]
        ]
      }
    ]
  },
  {
    verb: "get over",
    translation: "superar; se recuperar; atravessar",
    cat: "mental",
    meanings: [
      {
        def: "superar uma dificuldade, doença ou tristeza",
        examples: [
          ["It took her months to get over the breakup.", "Levou meses para ela superar o término."],
          ["I still haven't gotten over the jet lag.", "Ainda não me recuperei do jet lag."],
          ["He couldn't get over the loss of his dog.", "Ele não conseguia superar a perda do cachorro."]
        ]
      },
      {
        def: "atravessar um obstáculo",
        examples: [
          ["We need to get over this hurdle before moving forward.", "Precisamos superar esse obstáculo antes de avançar."]
        ]
      }
    ]
  },
  {
    verb: "pick up",
    translation: "pegar; buscar; aprender; melhorar",
    cat: "action",
    meanings: [
      {
        def: "pegar algo do chão ou de um lugar",
        examples: [
          ["Can you pick up that pen you dropped?", "Você pode pegar aquela caneta que caiu?"],
          ["She picked up the children from school.", "Ela buscou as crianças na escola."]
        ]
      },
      {
        def: "aprender algo de forma natural",
        examples: [
          ["He picked up Spanish just by watching TV shows.", "Ele aprendeu espanhol assistindo séries."],
          ["Kids pick up languages incredibly fast.", "Crianças aprendem línguas incrivelmente rápido."]
        ]
      },
      {
        def: "melhorar; recuperar o ritmo",
        examples: [
          ["Sales have picked up since the new campaign.", "As vendas melhoraram desde a nova campanha."],
          ["Let's pick up the pace — we're behind schedule.", "Vamos acelerar — estamos atrasados."]
        ]
      }
    ]
  },
  {
    verb: "come across",
    translation: "encontrar por acaso; parecer; transmitir impressão",
    cat: "action",
    meanings: [
      {
        def: "encontrar ou deparar-se com algo por acaso",
        examples: [
          ["I came across an old photo while cleaning.", "Encontrei uma foto antiga enquanto limpava."],
          ["She came across a great article on meditation.", "Ela se deparou com um ótimo artigo sobre meditação."]
        ]
      },
      {
        def: "causar uma determinada impressão",
        examples: [
          ["He comes across as very confident in interviews.", "Ele parece muito confiante em entrevistas."],
          ["She didn't want to come across as rude.", "Ela não queria parecer grossa."]
        ]
      }
    ]
  },
  {
    verb: "take care of",
    translation: "cuidar de; tratar de; resolver",
    cat: "action",
    meanings: [
      {
        def: "cuidar, tratar ou ser responsável por alguém",
        examples: [
          ["Who will take care of the kids while we're away?", "Quem vai cuidar das crianças enquanto estivermos fora?"],
          ["Take care of yourself first.", "Cuide-se primeiro."]
        ]
      },
      {
        def: "resolver ou lidar com uma situação",
        examples: [
          ["Don't worry, I'll take care of it.", "Não se preocupe, eu resolvo isso."],
          ["She took care of all the paperwork.", "Ela cuidou de toda a burocracia."]
        ]
      }
    ]
  },
  {
    verb: "run into",
    translation: "encontrar por acaso; colidir com",
    cat: "movement",
    meanings: [
      {
        def: "encontrar alguém por acidente",
        examples: [
          ["I ran into my ex at the supermarket.", "Encontrei meu ex no supermercado por acaso."],
          ["You'll never guess who I ran into today.", "Você nunca vai adivinhar quem encontrei hoje."]
        ]
      },
      {
        def: "colidir com; bater em",
        examples: [
          ["The car ran into the barrier.", "O carro colidiu com a barreira."]
        ]
      },
      {
        def: "encontrar problemas ou obstáculos",
        examples: [
          ["We've run into some unexpected problems.", "Encontramos alguns problemas inesperados."],
          ["The project ran into delays from the start.", "O projeto encontrou atrasos desde o início."]
        ]
      }
    ]
  },
  {
    verb: "show up",
    translation: "aparecer; chegar; se destacar",
    cat: "movement",
    meanings: [
      {
        def: "aparecer; chegar a um lugar",
        examples: [
          ["He showed up an hour late with no apology.", "Ele apareceu uma hora atrasado sem se desculpar."],
          ["Only five people showed up to the event.", "Apenas cinco pessoas apareceram no evento."],
          ["She always shows up when you need her most.", "Ela sempre aparece quando você mais precisa."]
        ]
      }
    ]
  },
  {
    verb: "think about",
    translation: "pensar em; considerar",
    cat: "mental",
    meanings: [
      {
        def: "considerar; refletir sobre",
        examples: [
          ["I've been thinking about changing careers.", "Tenho pensado em mudar de carreira."],
          ["Think about the consequences before you act.", "Pense nas consequências antes de agir."],
          ["She's thinking about moving abroad.", "Ela está pensando em morar no exterior."]
        ]
      }
    ]
  },
  {
    verb: "break up",
    translation: "terminar um relacionamento; se dispersar; separar",
    cat: "relationship",
    meanings: [
      {
        def: "terminar um relacionamento amoroso",
        examples: [
          ["They broke up after five years together.", "Eles terminaram depois de cinco anos juntos."],
          ["She broke up with him by text message.", "Ela terminou com ele por mensagem de texto."]
        ]
      },
      {
        def: "dividir, separar algo em partes",
        examples: [
          ["Break up the group into teams of four.", "Divida o grupo em equipes de quatro."],
          ["The ice broke up as the weather warmed.", "O gelo se fragmentou com o aquecimento do clima."]
        ]
      },
      {
        def: "dispersar uma multidão ou evento",
        examples: [
          ["The police broke up the protest.", "A polícia dispersou o protesto."],
          ["The party broke up around midnight.", "A festa se dispersou por volta da meia-noite."]
        ]
      }
    ]
  },
  {
    verb: "call off",
    translation: "cancelar; desmarcar",
    cat: "action",
    meanings: [
      {
        def: "cancelar um evento ou atividade planejada",
        examples: [
          ["The concert was called off due to heavy rain.", "O show foi cancelado por causa da chuva forte."],
          ["She called off the wedding at the last minute.", "Ela cancelou o casamento no último minuto."],
          ["The strike was called off after negotiations.", "A greve foi cancelada após as negociações."]
        ]
      }
    ]
  },
  {
    verb: "deal with",
    translation: "lidar com; tratar de; resolver",
    cat: "action",
    meanings: [
      {
        def: "enfrentar, lidar ou resolver um problema",
        examples: [
          ["How do you deal with stress at work?", "Como você lida com o estresse no trabalho?"],
          ["She deals with difficult clients every day.", "Ela lida com clientes difíceis todos os dias."],
          ["We need to deal with this issue immediately.", "Precisamos resolver esse problema imediatamente."]
        ]
      }
    ]
  },
  {
    verb: "stand out",
    translation: "se destacar; sobressair",
    cat: "action",
    meanings: [
      {
        def: "ser notavelmente diferente; destacar-se",
        examples: [
          ["Her red dress made her stand out in the crowd.", "O vestido vermelho dela fez com que se destacasse na multidão."],
          ["He stood out from other candidates in the interview.", "Ele se destacou dos outros candidatos na entrevista."],
          ["That painting really stands out in the gallery.", "Essa pintura realmente se destaca na galeria."]
        ]
      }
    ]
  },
  {
    verb: "look into",
    translation: "investigar; examinar com cuidado",
    cat: "mental",
    meanings: [
      {
        def: "investigar ou examinar mais a fundo",
        examples: [
          ["The police are looking into the case.", "A polícia está investigando o caso."],
          ["I'll look into it and get back to you.", "Vou verificar e te retorno."],
          ["We need to look into cheaper alternatives.", "Precisamos investigar alternativas mais baratas."]
        ]
      }
    ]
  },
  {
    verb: "make out",
    translation: "entender; ver com dificuldade; escrever",
    cat: "mental",
    meanings: [
      {
        def: "conseguir ver, ouvir ou entender algo com dificuldade",
        examples: [
          ["I couldn't make out what she was saying.", "Não consegui entender o que ela estava dizendo."],
          ["Can you make out the writing on that sign?", "Você consegue ler o que está escrito naquela placa?"]
        ]
      },
      {
        def: "ir bem; se sair; progredir",
        examples: [
          ["How did you make out at the interview?", "Como você se saiu na entrevista?"],
          ["They're making out well in their new city.", "Eles estão indo bem na nova cidade."]
        ]
      }
    ]
  },
  {
    verb: "put on",
    translation: "vestir; colocar; adicionar; exibir",
    cat: "action",
    meanings: [
      {
        def: "vestir-se; colocar uma peça de roupa",
        examples: [
          ["Put on your coat — it's cold outside.", "Vista o casaco — está frio lá fora."],
          ["She put on her earrings and left.", "Ela colocou os brincos e saiu."]
        ]
      },
      {
        def: "ligar um aparelho; reproduzir música ou filme",
        examples: [
          ["Can you put on some music?", "Você pode colocar uma música?"],
          ["She put on a documentary about penguins.", "Ela colocou um documentário sobre pinguins."]
        ]
      },
      {
        def: "ganhar peso",
        examples: [
          ["I put on 5 kilos during the holidays.", "Engordei 5 quilos durante as férias."]
        ]
      }
    ]
  },
  {
    verb: "turn out",
    translation: "resultar; acontecer; revelar-se",
    cat: "action",
    meanings: [
      {
        def: "revelar-se; resultar de determinada forma",
        examples: [
          ["It turned out she was right all along.", "Aconteceu que ela estava certa o tempo todo."],
          ["The event turned out to be a huge success.", "O evento acabou sendo um enorme sucesso."],
          ["Things turned out better than expected.", "As coisas resultaram melhor do que o esperado."]
        ]
      },
      {
        def: "comparecer; aparecer em grande número",
        examples: [
          ["Thousands turned out for the protest.", "Milhares compareceram ao protesto."],
          ["A huge crowd turned out for the parade.", "Uma grande multidão apareceu para o desfile."]
        ]
      }
    ]
  },
  {
    verb: "check in",
    translation: "fazer check-in; registrar chegada",
    cat: "action",
    meanings: [
      {
        def: "registrar chegada em hotel ou aeroporto",
        examples: [
          ["We checked in at the hotel around noon.", "Fizemos check-in no hotel por volta do meio-dia."],
          ["You must check in two hours before your flight.", "Você deve fazer o check-in duas horas antes do voo."]
        ]
      },
      {
        def: "entrar em contato para verificar como alguém está",
        examples: [
          ["I'll check in with you tomorrow morning.", "Vou entrar em contato com você amanhã de manhã."],
          ["He checked in on his parents every day.", "Ele verificava como seus pais estavam todos os dias."]
        ]
      }
    ]
  },
  {
    verb: "come up",
    translation: "surgir; aparecer; subir",
    cat: "action",
    meanings: [
      {
        def: "surgir; aparecer inesperadamente",
        examples: [
          ["Something urgent came up and I had to leave.", "Algo urgente surgiu e eu tive que sair."],
          ["His name keeps coming up in our conversations.", "O nome dele continua surgindo em nossas conversas."]
        ]
      },
      {
        def: "aproximar-se; chegar (de evento ou prazo)",
        examples: [
          ["The deadline is coming up fast.", "O prazo está chegando rápido."],
          ["Summer is coming up — time to plan a trip.", "O verão está chegando — hora de planejar uma viagem."]
        ]
      }
    ]
  },
  {
    verb: "end up",
    translation: "acabar; terminar em; resultar em",
    cat: "action",
    meanings: [
      {
        def: "resultar numa situação (geralmente inesperada)",
        examples: [
          ["We got lost and ended up in the wrong city.", "Nos perdemos e terminamos na cidade errada."],
          ["She ended up getting the promotion after all.", "Ela acabou conseguindo a promoção afinal."],
          ["If you keep doing this, you'll end up in trouble.", "Se continuar fazendo isso, vai acabar em apuros."]
        ]
      }
    ]
  },
  {
    verb: "take up",
    translation: "começar um hobby; ocupar espaço/tempo; adotar",
    cat: "action",
    meanings: [
      {
        def: "começar uma atividade ou hobby",
        examples: [
          ["He took up photography during the pandemic.", "Ele começou a fotografar durante a pandemia."],
          ["She's taken up yoga to manage her stress.", "Ela adotou o yoga para controlar o estresse."]
        ]
      },
      {
        def: "ocupar espaço ou tempo",
        examples: [
          ["That couch takes up too much space.", "Aquele sofá ocupa espaço demais."],
          ["Meetings take up most of my day.", "Reuniões tomam a maior parte do meu dia."]
        ]
      }
    ]
  },
  {
    verb: "grow up",
    translation: "crescer; amadurecer",
    cat: "mental",
    meanings: [
      {
        def: "tornar-se adulto; crescer",
        examples: [
          ["Where did you grow up?", "Onde você cresceu?"],
          ["She grew up in a small fishing village.", "Ela cresceu em um pequeno vilarejo de pescadores."]
        ]
      },
      {
        def: "amadurecer; comportar-se como adulto",
        examples: [
          ["Grow up! You can't always get what you want.", "Cresça! Você não pode sempre ter o que quer."],
          ["He really grew up after becoming a father.", "Ele realmente amadureceu depois de se tornar pai."]
        ]
      }
    ]
  },
  {
    verb: "keep up",
    translation: "manter o ritmo; continuar; acompanhar",
    cat: "action",
    meanings: [
      {
        def: "manter o mesmo ritmo; acompanhar",
        examples: [
          ["Slow down — I can't keep up!", "Devagar — não consigo acompanhar!"],
          ["She struggled to keep up with the class.", "Ela teve dificuldade em acompanhar a turma."]
        ]
      },
      {
        def: "manter algo; continuar fazendo",
        examples: [
          ["Keep up the great work!", "Continue com o ótimo trabalho!"],
          ["He kept up his exercise routine even on vacation.", "Ele manteve sua rotina de exercícios mesmo de férias."]
        ]
      }
    ]
  },
  {
    verb: "fill in",
    translation: "preencher; substituir; informar",
    cat: "action",
    meanings: [
      {
        def: "preencher um formulário",
        examples: [
          ["Fill in all the required fields in the form.", "Preencha todos os campos obrigatórios do formulário."],
          ["Please fill in your details below.", "Por favor, preencha seus dados abaixo."]
        ]
      },
      {
        def: "substituir alguém temporariamente",
        examples: [
          ["Can you fill in for me while I'm on leave?", "Você pode me substituir enquanto estou de licença?"]
        ]
      },
      {
        def: "informar alguém sobre o que aconteceu",
        examples: [
          ["Fill me in on what happened at the meeting.", "Me coloque a par do que aconteceu na reunião."]
        ]
      }
    ]
  },
  {
    verb: "hand in",
    translation: "entregar; submeter",
    cat: "action",
    meanings: [
      {
        def: "entregar formalmente algo (tarefa, pedido de demissão)",
        examples: [
          ["You must hand in your assignment by Friday.", "Você deve entregar sua tarefa até sexta-feira."],
          ["He handed in his resignation yesterday.", "Ele entregou sua carta de demissão ontem."],
          ["Please hand in your exam papers when you're done.", "Por favor, entregue sua prova quando terminar."]
        ]
      }
    ]
  },
  {
    verb: "get rid of",
    translation: "se livrar de; eliminar; descartar",
    cat: "action",
    meanings: [
      {
        def: "eliminar algo ou afastar-se de algo indesejável",
        examples: [
          ["I need to get rid of all this old furniture.", "Preciso me livrar de todos esses móveis velhos."],
          ["She finally got rid of her toxic relationship.", "Ela finalmente se livrou do relacionamento tóxico."],
          ["How do I get rid of this headache?", "Como me livro dessa dor de cabeça?"]
        ]
      }
    ]
  },
  {
    verb: "look up to",
    translation: "admirar; olhar com respeito",
    cat: "relationship",
    meanings: [
      {
        def: "admirar e respeitar alguém",
        examples: [
          ["She looks up to her older sister a lot.", "Ela admira muito a irmã mais velha."],
          ["Children look up to their teachers.", "As crianças olham para seus professores com admiração."],
          ["He has always looked up to Mandela.", "Ele sempre admirou Mandela."]
        ]
      }
    ]
  },
  {
    verb: "get away",
    translation: "escapar; partir; ir embora",
    cat: "movement",
    meanings: [
      {
        def: "escapar; conseguir sair de algum lugar",
        examples: [
          ["The thief got away before the police arrived.", "O ladrão escapou antes da polícia chegar."],
          ["I couldn't get away from the meeting early.", "Não consegui sair da reunião mais cedo."]
        ]
      },
      {
        def: "partir para uma viagem; tirar férias",
        examples: [
          ["We need to get away for a few days.", "Precisamos escapar por alguns dias."],
          ["They got away to the mountains for the weekend.", "Eles foram para as montanhas no fim de semana."]
        ]
      }
    ]
  },
  {
    verb: "calm down",
    translation: "se acalmar; tranquilizar",
    cat: "mental",
    meanings: [
      {
        def: "ficar mais calmo; perder a agitação",
        examples: [
          ["Please calm down — everything will be fine.", "Por favor, se acalme — tudo vai ficar bem."],
          ["It took her an hour to calm down after the argument.", "Levou uma hora para ela se acalmar após a discussão."],
          ["Calm down! There's no need to panic.", "Calma! Não há necessidade de entrar em pânico."]
        ]
      }
    ]
  },
  {
    verb: "figure out",
    translation: "descobrir; entender; resolver",
    cat: "mental",
    meanings: [
      {
        def: "descobrir como algo funciona; resolver",
        examples: [
          ["I can't figure out how to use this app.", "Não consigo descobrir como usar esse aplicativo."],
          ["She finally figured out the solution.", "Ela finalmente descobriu a solução."],
          ["We need to figure out a way to reduce costs.", "Precisamos descobrir uma forma de reduzir custos."],
          ["I can't figure him out at all.", "Não consigo entendê-lo de jeito nenhum."]
        ]
      }
    ]
  },
  {
    verb: "fall apart",
    translation: "desabar; se desfazer; entrar em colapso",
    cat: "action",
    meanings: [
      {
        def: "se desfazer fisicamente",
        examples: [
          ["The old sofa is falling apart.", "O sofá velho está se desmontando."],
          ["The book's cover has fallen apart.", "A capa do livro se desfez."]
        ]
      },
      {
        def: "desmoronar emocionalmente ou socialmente",
        examples: [
          ["After the divorce, he fell apart completely.", "Após o divórcio, ele desmoronou completamente."],
          ["The company fell apart after the scandal.", "A empresa entrou em colapso após o escândalo."],
          ["Their friendship fell apart over money.", "A amizade deles se desfez por causa de dinheiro."]
        ]
      }
    ]
  },
  {
    verb: "wrap up",
    translation: "finalizar; embrulhar; concluir",
    cat: "action",
    meanings: [
      {
        def: "concluir; finalizar algo",
        examples: [
          ["Let's wrap up the meeting — it's already 6 PM.", "Vamos encerrar a reunião — já são 18h."],
          ["She wrapped up the project ahead of schedule.", "Ela concluiu o projeto antes do prazo."],
          ["Can we wrap this up? I have another call.", "Podemos concluir? Tenho outra ligação."]
        ]
      },
      {
        def: "embrulhar; cobrir",
        examples: [
          ["Wrap up warm — it's snowing outside.", "Agasalhe-se bem — está nevando lá fora."],
          ["He wrapped up the gift in colorful paper.", "Ele embrulhou o presente com papel colorido."]
        ]
      }
    ]
  },
  {
    verb: "give in",
    translation: "ceder; desistir; capitular",
    cat: "mental",
    meanings: [
      {
        def: "ceder à pressão; desistir de resistir",
        examples: [
          ["Don't give in to peer pressure.", "Não ceda à pressão dos amigos."],
          ["After hours of debate, he finally gave in.", "Após horas de debate, ele finalmente cedeu."],
          ["She gave in and let her kids have ice cream.", "Ela cedeu e deixou os filhos comer sorvete."]
        ]
      }
    ]
  },
  {
    verb: "back up",
    translation: "fazer backup; apoiar; dar ré",
    cat: "action",
    meanings: [
      {
        def: "fazer cópia de segurança (arquivos)",
        examples: [
          ["Always back up your files before updating.", "Sempre faça backup dos arquivos antes de atualizar."],
          ["I back up my photos to the cloud every week.", "Faço backup das minhas fotos na nuvem toda semana."]
        ]
      },
      {
        def: "apoiar, confirmar ou corroborar",
        examples: [
          ["The data backs up our hypothesis.", "Os dados corroboram nossa hipótese."],
          ["Can you back me up on this?", "Você pode me apoiar nisso?"]
        ]
      },
      {
        def: "dar ré; mover para trás",
        examples: [
          ["Back up a little — I can't see the screen.", "Recue um pouco — não consigo ver a tela."],
          ["The truck backed up to the loading dock.", "O caminhão deu ré até a doca de carga."]
        ]
      }
    ]
  },
  {
    verb: "hang on",
    translation: "esperar; se segurar; persistir",
    cat: "action",
    meanings: [
      {
        def: "esperar um momento",
        examples: [
          ["Hang on — I forgot my wallet.", "Espera — esqueci minha carteira."],
          ["Hang on a minute, that doesn't make sense.", "Espera um minuto, isso não faz sentido."]
        ]
      },
      {
        def: "persistir; manter-se firme",
        examples: [
          ["Hang on — things will get better.", "Aguente — as coisas vão melhorar."],
          ["She hung on until the rescue team arrived.", "Ela aguentou até a equipe de resgate chegar."]
        ]
      }
    ]
  },
  {
    verb: "check out",
    translation: "verificar; dar uma olhada; fazer checkout",
    cat: "action",
    meanings: [
      {
        def: "verificar; dar uma olhada em algo",
        examples: [
          ["Check out this amazing restaurant I found!", "Dê uma olhada nesse restaurante incrível que encontrei!"],
          ["You should check out her new album.", "Você deveria conferir o novo álbum dela."]
        ]
      },
      {
        def: "fazer o checkout (hotel)",
        examples: [
          ["We need to check out by 11 AM.", "Precisamos fazer o checkout até às 11h."]
        ]
      },
      {
        def: "investigar, examinar",
        examples: [
          ["The police checked out the scene.", "A polícia examinou o local."],
          ["His story checks out — he was there.", "A história dele se confirma — ele estava lá."]
        ]
      }
    ]
  },
  {
    verb: "get by",
    translation: "se virar; sobreviver; passar",
    cat: "action",
    meanings: [
      {
        def: "se virar com o que tem; sobreviver financeiramente",
        examples: [
          ["We barely got by on one salary.", "Mal nos viramos com um salário."],
          ["How do people get by in such expensive cities?", "Como as pessoas se viram em cidades tão caras?"]
        ]
      },
      {
        def: "passar com habilidade mínima",
        examples: [
          ["My Spanish isn't great, but I get by.", "Meu espanhol não é ótimo, mas me viro."],
          ["He got by with just a basic understanding.", "Ele se virou com apenas um entendimento básico."]
        ]
      }
    ]
  },
  {
    verb: "bring about",
    translation: "causar; provocar; acarretar",
    cat: "action",
    meanings: [
      {
        def: "causar ou gerar uma mudança",
        examples: [
          ["Social media brought about a revolution in communication.", "As redes sociais provocaram uma revolução na comunicação."],
          ["What brought about this sudden change in attitude?", "O que causou essa mudança repentina de atitude?"],
          ["The new law brought about significant reforms.", "A nova lei acarretou reformas significativas."]
        ]
      }
    ]
  },
  {
    verb: "fall behind",
    translation: "ficar para trás; atrasar-se",
    cat: "movement",
    meanings: [
      {
        def: "atrasar-se em relação a outros ou a um prazo",
        examples: [
          ["He fell behind on his rent payments.", "Ele atrasou nos pagamentos do aluguel."],
          ["She fell behind in class after being sick.", "Ela ficou para trás na aula depois de ficar doente."],
          ["We can't afford to fall behind our competitors.", "Não podemos nos dar ao luxo de ficar atrás dos concorrentes."]
        ]
      }
    ]
  },
  {
    verb: "point at",
    translation: "apontar para; indicar com o dedo",
    cat: "communication",
    meanings: [
      {
        def: "direcionar o dedo ou algo para indicar",
        examples: [
          ["It's rude to point at people.", "É grosseiro apontar para as pessoas."],
          ["She pointed at the map and said 'here'.", "Ela apontou para o mapa e disse 'aqui'."]
        ]
      }
    ]
  },
  {
    verb: "get in",
    translation: "entrar; chegar; ser aceito",
    cat: "movement",
    meanings: [
      {
        def: "entrar num veículo",
        examples: [
          ["Get in — we're already late!", "Entre — já estamos atrasados!"],
          ["She got in the taxi and gave the address.", "Ela entrou no táxi e deu o endereço."]
        ]
      },
      {
        def: "chegar; aterrissar (voo)",
        examples: [
          ["What time does your flight get in?", "Que horas chega seu voo?"],
          ["He got in very late last night.", "Ele chegou muito tarde ontem à noite."]
        ]
      },
      {
        def: "ser aceito (escola, clube)",
        examples: [
          ["She got into Harvard on a full scholarship.", "Ela entrou em Harvard com bolsa integral."],
          ["He applied to three programs and got into all of them.", "Ele se candidatou a três programas e foi aceito em todos."]
        ]
      }
    ]
  },
  {
    verb: "call back",
    translation: "ligar de volta; retornar uma chamada",
    cat: "communication",
    meanings: [
      {
        def: "retornar uma chamada telefônica",
        examples: [
          ["I'll call you back in five minutes.", "Te ligo de volta em cinco minutos."],
          ["She called me back as soon as she saw the missed call.", "Ela me ligou de volta assim que viu a chamada perdida."],
          ["The recruiter called back to offer the position.", "O recrutador ligou de volta para oferecer a vaga."]
        ]
      }
    ]
  },
  {
    verb: "put away",
    translation: "guardar; colocar no lugar; economizar",
    cat: "action",
    meanings: [
      {
        def: "guardar algo no lugar adequado",
        examples: [
          ["Put away your toys when you're done playing.", "Guarde seus brinquedos quando terminar de brincar."],
          ["She put away the dishes after washing them.", "Ela guardou os pratos depois de lavá-los."]
        ]
      },
      {
        def: "economizar; poupar dinheiro",
        examples: [
          ["He puts away $500 every month for retirement.", "Ele economiza R$500 todo mês para a aposentadoria."],
          ["Try to put away some money for emergencies.", "Tente guardar algum dinheiro para emergências."]
        ]
      }
    ]
  },
  {
    verb: "leave out",
    translation: "omitir; excluir; deixar de fora",
    cat: "action",
    meanings: [
      {
        def: "excluir ou não incluir algo ou alguém",
        examples: [
          ["He left out the most important detail.", "Ele omitiu o detalhe mais importante."],
          ["Don't leave anyone out of the invitation list.", "Não exclua ninguém da lista de convites."],
          ["She felt left out at the party.", "Ela se sentiu excluída na festa."]
        ]
      }
    ]
  },
  {
    verb: "come back",
    translation: "voltar; retornar",
    cat: "movement",
    meanings: [
      {
        def: "retornar a um lugar ou situação",
        examples: [
          ["Come back when you're ready.", "Volte quando estiver pronto."],
          ["She came back from Paris a changed person.", "Ela voltou de Paris uma pessoa diferente."],
          ["Can this discussion come back to the main point?", "Podemos voltar ao ponto principal?"]
        ]
      }
    ]
  },
  {
    verb: "get out of",
    translation: "sair de; evitar; escapar de",
    cat: "movement",
    meanings: [
      {
        def: "sair de um lugar ou situação",
        examples: [
          ["Get out of the car slowly!", "Saia do carro devagar!"],
          ["She got out of the meeting early.", "Ela saiu da reunião cedo."]
        ]
      },
      {
        def: "evitar uma obrigação ou compromisso",
        examples: [
          ["He always tries to get out of doing the dishes.", "Ele sempre tenta escapar de lavar a louça."],
          ["She got out of the presentation by pretending to be sick.", "Ela escapou da apresentação fingindo estar doente."]
        ]
      }
    ]
  },
  {
    verb: "take over",
    translation: "assumir controle; tomar posse",
    cat: "action",
    meanings: [
      {
        def: "assumir o controle de algo",
        examples: [
          ["The new manager took over the department.", "A nova gerente assumiu o departamento."],
          ["A large corporation took over the small company.", "Uma grande corporação adquiriu a pequena empresa."],
          ["Can you take over while I take a break?", "Você pode assumir enquanto faço uma pausa?"]
        ]
      }
    ]
  },
  {
    verb: "put forward",
    translation: "propor; apresentar; sugerir",
    cat: "communication",
    meanings: [
      {
        def: "apresentar ou propor uma ideia ou candidatura",
        examples: [
          ["She put forward a proposal for the new project.", "Ela apresentou uma proposta para o novo projeto."],
          ["He was put forward for the award.", "Ele foi indicado para o prêmio."],
          ["They put forward several arguments in their favor.", "Eles apresentaram vários argumentos em seu favor."]
        ]
      }
    ]
  },
  {
    verb: "go off",
    translation: "disparar; explodir; sair correndo; estragar (comida)",
    cat: "action",
    meanings: [
      {
        def: "soar (alarme); disparar (arma)",
        examples: [
          ["My alarm went off at 6 AM.", "Meu alarme disparou às 6h."],
          ["The smoke detector went off during cooking.", "O detector de fumaça disparou durante o cozimento."]
        ]
      },
      {
        def: "estragar (comida, bebida)",
        examples: [
          ["This milk has gone off — smell it.", "Esse leite estragou — cheira."],
          ["The meat went off because the fridge broke.", "A carne estragou porque a geladeira quebrou."]
        ]
      },
      {
        def: "acontecer; ocorrer (evento)",
        examples: [
          ["The event went off without any problems.", "O evento aconteceu sem nenhum problema."]
        ]
      }
    ]
  },
  {
    verb: "bring back",
    translation: "trazer de volta; recordar; evocar",
    cat: "mental",
    meanings: [
      {
        def: "trazer de volta fisicamente",
        examples: [
          ["Bring back some souvenirs from your trip.", "Traga de volta algumas lembranças da sua viagem."],
          ["They brought back the original recipe.", "Eles trouxeram de volta a receita original."]
        ]
      },
      {
        def: "evocar memórias; fazer lembrar",
        examples: [
          ["This song brings back so many memories.", "Essa música evoca tantas memórias."],
          ["The smell of rain brings back my childhood.", "O cheiro de chuva me lembra a infância."]
        ]
      }
    ]
  },
  {
    verb: "look out",
    translation: "prestar atenção; ter cuidado; vigiar",
    cat: "action",
    meanings: [
      {
        def: "ficar atento; tomar cuidado com um perigo",
        examples: [
          ["Look out — there's a car coming!", "Cuidado — tem um carro vindo!"],
          ["Look out for pickpockets in crowded areas.", "Fique atento a batedor de carteiras em áreas movimentadas."]
        ]
      },
      {
        def: "vigiar ou cuidar de alguém",
        examples: [
          ["Look out for your little brother while I'm out.", "Vigie seu irmão mais novo enquanto eu saio."],
          ["Always look out for each other.", "Sempre cuidem uns dos outros."]
        ]
      }
    ]
  },
  {
    verb: "slow down",
    translation: "desacelerar; diminuir o ritmo",
    cat: "action",
    meanings: [
      {
        def: "reduzir velocidade ou ritmo",
        examples: [
          ["Slow down! You're driving too fast.", "Devagar! Você está dirigindo rápido demais."],
          ["The economy has slowed down significantly.", "A economia desacelerou significativamente."],
          ["You need to slow down — you're burning out.", "Você precisa diminuir o ritmo — está esgotado."]
        ]
      }
    ]
  },
  {
    verb: "give back",
    translation: "devolver; retribuir",
    cat: "action",
    meanings: [
      {
        def: "devolver algo a alguém",
        examples: [
          ["Give me back my pen!", "Me devolve minha caneta!"],
          ["She gave back everything she borrowed.", "Ela devolveu tudo que havia emprestado."]
        ]
      },
      {
        def: "retribuir; contribuir para a comunidade",
        examples: [
          ["He gives back by teaching free classes.", "Ele retribui dando aulas gratuitas."],
          ["She felt the need to give back to society.", "Ela sentiu necessidade de retribuir à sociedade."]
        ]
      }
    ]
  },
  {
    verb: "wind up",
    translation: "terminar; acabar; encerrar",
    cat: "action",
    meanings: [
      {
        def: "terminar numa situação (geralmente inesperada)",
        examples: [
          ["We wound up eating at a random street stall.", "Acabamos comendo em uma barraca de rua aleatória."],
          ["He wound up working for his own competitor.", "Ele acabou trabalhando para seu próprio concorrente."]
        ]
      },
      {
        def: "encerrar; fechar (empresa, atividade)",
        examples: [
          ["They wound up the company after 20 years.", "Eles encerraram a empresa após 20 anos."]
        ]
      }
    ]
  },
  {
    verb: "go ahead",
    translation: "prosseguir; ir em frente; avançar",
    cat: "action",
    meanings: [
      {
        def: "prosseguir; continuar com um plano",
        examples: [
          ["Feel free to go ahead without me.", "Fique à vontade para prosseguir sem mim."],
          ["We've decided to go ahead with the launch.", "Decidimos prosseguir com o lançamento."],
          ["Go ahead — I'm listening.", "Pode falar — estou ouvindo."]
        ]
      }
    ]
  },
  {
    verb: "hang up",
    translation: "desligar o telefone; pendurar",
    cat: "communication",
    meanings: [
      {
        def: "desligar o telefone",
        examples: [
          ["She hung up before I could finish my sentence.", "Ela desligou antes de eu terminar minha frase."],
          ["Don't hang up — I'm almost done.", "Não desligue — já estou terminando."]
        ]
      },
      {
        def: "pendurar algo",
        examples: [
          ["Hang up your coat on the hook.", "Pendure o casaco no gancho."],
          ["She hung up the Christmas decorations.", "Ela pendurou as decorações de Natal."]
        ]
      }
    ]
  },
  {
    verb: "take back",
    translation: "retirar o que disse; devolver; reconsiderar",
    cat: "communication",
    meanings: [
      {
        def: "retirar o que foi dito",
        examples: [
          ["I take back everything I said — I was wrong.", "Retiro tudo o que disse — eu estava errado."],
          ["She took back her accusation after realizing the truth.", "Ela retirou a acusação depois de entender a verdade."]
        ]
      },
      {
        def: "devolver um produto",
        examples: [
          ["You can take it back to the store for a refund.", "Você pode devolver à loja para reembolso."],
          ["I took the shirt back because it was the wrong size.", "Devolvi a camiseta porque era o tamanho errado."]
        ]
      }
    ]
  },
  {
    verb: "mix up",
    translation: "confundir; misturar; embaralhar",
    cat: "mental",
    meanings: [
      {
        def: "confundir uma coisa com outra",
        examples: [
          ["I always mix up their names.", "Sempre confundo os nomes deles."],
          ["He mixed up the dates and came a day early.", "Ele confundiu as datas e chegou um dia antes."],
          ["Sorry, I think there's been a mix-up.", "Desculpe, acho que houve uma confusão."]
        ]
      }
    ]
  },
  {
    verb: "get up",
    translation: "levantar; acordar",
    cat: "movement",
    meanings: [
      {
        def: "levantar da cama; acordar",
        examples: [
          ["What time do you usually get up?", "Que horas você costuma se levantar?"],
          ["She gets up at 5 AM to work out.", "Ela se levanta às 5h para treinar."],
          ["I couldn't get up this morning — I was exhausted.", "Não consegui me levantar esta manhã — estava exausto."]
        ]
      },
      {
        def: "levantar-se de uma posição sentada",
        examples: [
          ["Get up — your seat is needed.", "Levante-se — precisam do seu lugar."],
          ["He got up to answer the door.", "Ele se levantou para atender a porta."]
        ]
      }
    ]
  },
  {
    verb: "push through",
    translation: "persistir; fazer aprovar; superar",
    cat: "action",
    meanings: [
      {
        def: "persistir apesar das dificuldades",
        examples: [
          ["She pushed through the pain to finish the race.", "Ela persistiu apesar da dor para terminar a corrida."],
          ["Just push through — you're almost there.", "Continue — você está quase lá."]
        ]
      },
      {
        def: "forçar aprovação de algo",
        examples: [
          ["The bill was pushed through despite opposition.", "O projeto foi aprovado apesar da oposição."]
        ]
      }
    ]
  },
  {
    verb: "sign up",
    translation: "se inscrever; se registrar",
    cat: "action",
    meanings: [
      {
        def: "se registrar ou inscrever em algo",
        examples: [
          ["Sign up for the newsletter to get updates.", "Se inscreva no boletim para receber atualizações."],
          ["She signed up for a cooking class.", "Ela se inscreveu em uma aula de culinária."],
          ["How do I sign up for this program?", "Como me inscrevo neste programa?"]
        ]
      }
    ]
  },
  {
    verb: "come from",
    translation: "ser de; provir de; ter origem em",
    cat: "movement",
    meanings: [
      {
        def: "ter origem em; ser proveniente de",
        examples: [
          ["Where do you come from?", "De onde você é?"],
          ["This recipe comes from my grandmother.", "Esta receita vem da minha avó."],
          ["The word 'samba' comes from African languages.", "A palavra 'samba' vem das línguas africanas."]
        ]
      }
    ]
  },
  {
    verb: "go back",
    translation: "voltar; retornar; remontar a",
    cat: "movement",
    meanings: [
      {
        def: "retornar a um lugar ou situação",
        examples: [
          ["I want to go back to Brazil someday.", "Quero voltar ao Brasil algum dia."],
          ["She went back to school at 35.", "Ela voltou a estudar aos 35 anos."],
          ["Can we go back to what you said earlier?", "Podemos voltar ao que você disse antes?"]
        ]
      },
      {
        def: "remontar a; ter história desde",
        examples: [
          ["Our friendship goes back to high school.", "Nossa amizade remonta ao colégio."],
          ["This tradition goes back centuries.", "Esta tradição remonta a séculos."]
        ]
      }
    ]
  },
  {
    verb: "sort out",
    translation: "resolver; organizar; separar",
    cat: "action",
    meanings: [
      {
        def: "resolver um problema ou situação confusa",
        examples: [
          ["We need to sort out this misunderstanding.", "Precisamos resolver este mal-entendido."],
          ["She sorted out the billing issue quickly.", "Ela resolveu o problema de faturamento rapidamente."],
          ["Let me sort this out for you.", "Deixa eu resolver isso para você."]
        ]
      },
      {
        def: "organizar ou separar coisas",
        examples: [
          ["Sort out your clothes before packing.", "Organize suas roupas antes de fazer as malas."]
        ]
      }
    ]
  },
  {
    verb: "fall for",
    translation: "se apaixonar; cair em (golpe)",
    cat: "mental",
    meanings: [
      {
        def: "se apaixonar por alguém",
        examples: [
          ["He fell for her the moment they met.", "Ele se apaixonou por ela no momento em que se conheceram."],
          ["She fell for someone at work.", "Ela se apaixonou por alguém no trabalho."]
        ]
      },
      {
        def: "cair em um golpe ou enganação",
        examples: [
          ["I can't believe you fell for that scam.", "Não acredito que você caiu nessa fraude."],
          ["She fell for his fake story completely.", "Ela acreditou completamente na história falsa dele."]
        ]
      }
    ]
  },
  {
    verb: "go over",
    translation: "revisar; examinar; passar por cima",
    cat: "mental",
    meanings: [
      {
        def: "revisar ou examinar detalhadamente",
        examples: [
          ["Let's go over the plan one more time.", "Vamos revisar o plano mais uma vez."],
          ["The teacher went over the test answers.", "A professora revisou as respostas da prova."],
          ["Go over the contract carefully before signing.", "Revise o contrato com cuidado antes de assinar."]
        ]
      }
    ]
  },
  {
    verb: "put out",
    translation: "apagar; publicar; incomodar",
    cat: "action",
    meanings: [
      {
        def: "apagar (fogo, cigarro, luz)",
        examples: [
          ["Put out the cigarette before entering.", "Apague o cigarro antes de entrar."],
          ["The firefighters put out the blaze in two hours.", "Os bombeiros apagaram o incêndio em duas horas."]
        ]
      },
      {
        def: "publicar; lançar",
        examples: [
          ["The company put out a statement yesterday.", "A empresa divulgou uma nota ontem."],
          ["She put out her debut album at 22.", "Ela lançou seu álbum de estreia aos 22 anos."]
        ]
      }
    ]
  },
  {
    verb: "step up",
    translation: "intensificar; assumir responsabilidade; dar um passo à frente",
    cat: "action",
    meanings: [
      {
        def: "assumir uma responsabilidade ou desafio maior",
        examples: [
          ["When the manager quit, she stepped up.", "Quando o gerente saiu, ela assumiu."],
          ["Step up your game — competition is fierce.", "Eleve seu nível — a concorrência é feroz."],
          ["He stepped up to help without being asked.", "Ele se voluntariou para ajudar sem ser solicitado."]
        ]
      }
    ]
  },
  {
    verb: "open up",
    translation: "abrir; se abrir emocionalmente",
    cat: "communication",
    meanings: [
      {
        def: "abrir física ou metaforicamente",
        examples: [
          ["A new café opened up on our street.", "Um novo café abriu na nossa rua."],
          ["The market opened up many opportunities.", "O mercado abriu muitas oportunidades."]
        ]
      },
      {
        def: "revelar sentimentos; se abrir",
        examples: [
          ["It took him years to open up about his struggles.", "Levou anos para ele se abrir sobre suas dificuldades."],
          ["She finally opened up to her therapist.", "Ela finalmente se abriu com sua terapeuta."],
          ["He's very private and doesn't open up easily.", "Ele é muito reservado e não se abre facilmente."]
        ]
      }
    ]
  },
  {
    verb: "fall through",
    translation: "fracassar; não se concretizar",
    cat: "action",
    meanings: [
      {
        def: "não se realizar; fracassar",
        examples: [
          ["The deal fell through at the last minute.", "O negócio fracassou no último minuto."],
          ["Our vacation plans fell through because of work.", "Nossos planos de férias não se concretizaram por causa do trabalho."],
          ["The merger fell through after months of negotiations.", "A fusão não se concretizou após meses de negociações."]
        ]
      }
    ]
  },
  {
    verb: "pass on",
    translation: "transmitir; repassar; recusar; falecer",
    cat: "communication",
    meanings: [
      {
        def: "transmitir ou repassar informações",
        examples: [
          ["Pass on the message to whoever arrives first.", "Repasse a mensagem para quem chegar primeiro."],
          ["Traditions are passed on from generation to generation.", "As tradições são transmitidas de geração em geração."]
        ]
      },
      {
        def: "recusar uma oferta",
        examples: [
          ["I'll pass on dessert tonight, thanks.", "Vou passar na sobremesa esta noite, obrigado."],
          ["She passed on the job — the salary was too low.", "Ela recusou o emprego — o salário era muito baixo."]
        ]
      }
    ]
  },
  {
    verb: "try out",
    translation: "testar; experimentar; fazer um teste seletivo",
    cat: "action",
    meanings: [
      {
        def: "testar algo para ver se funciona",
        examples: [
          ["Try out this new coffee — it's amazing.", "Experimente esse café novo — é incrível."],
          ["She tried out the new gym before signing up.", "Ela testou a academia nova antes de se inscrever."]
        ]
      },
      {
        def: "fazer teste seletivo para equipe ou peça",
        examples: [
          ["He tried out for the basketball team.", "Ele fez o teste seletivo para o time de basquete."],
          ["She tried out for the lead role in the play.", "Ela fez o teste para o papel principal da peça."]
        ]
      }
    ]
  },
  {
    verb: "lay off",
    translation: "demitir; parar de fazer; largar",
    cat: "action",
    meanings: [
      {
        def: "demitir funcionários",
        examples: [
          ["The company laid off 200 workers.", "A empresa demitiu 200 funcionários."],
          ["She was laid off during the economic crisis.", "Ela foi demitida durante a crise econômica."]
        ]
      },
      {
        def: "parar de fazer algo; largar",
        examples: [
          ["Lay off the sugar — your doctor said so.", "Para com o açúcar — seu médico disse isso."],
          ["Lay off me! I'm doing my best.", "Para comigo! Estou fazendo o meu melhor."]
        ]
      }
    ]
  },
  {
    verb: "bear with",
    translation: "ter paciência; aguardar",
    cat: "mental",
    meanings: [
      {
        def: "pedir paciência a alguém",
        examples: [
          ["Bear with me — I'll find the file.", "Tenha paciência comigo — vou encontrar o arquivo."],
          ["Bear with us while we fix the issue.", "Aguarde conosco enquanto resolvemos o problema."],
          ["Just bear with the slow internet a bit longer.", "Aguente mais um pouco com a internet lenta."]
        ]
      }
    ]
  },
  {
    verb: "hold back",
    translation: "conter; reprimir; reter",
    cat: "action",
    meanings: [
      {
        def: "conter ou reprimir um sentimento ou reação",
        examples: [
          ["She held back her tears during the speech.", "Ela conteve as lágrimas durante o discurso."],
          ["He couldn't hold back his laughter.", "Ele não conseguiu conter o riso."]
        ]
      },
      {
        def: "impedir o progresso de alguém",
        examples: [
          ["Don't let fear hold you back.", "Não deixe o medo te impedir."],
          ["His lack of confidence is holding him back.", "A falta de confiança está impedindo seu progresso."]
        ]
      }
    ]
  },
  {
    verb: "look down on",
    translation: "menosprezar; olhar de cima para baixo",
    cat: "relationship",
    meanings: [
      {
        def: "considerar inferior; desprezar",
        examples: [
          ["Don't look down on people who earn less than you.", "Não menospreze pessoas que ganham menos do que você."],
          ["She felt others looked down on her background.", "Ela sentia que outros a desprezavam por sua origem."],
          ["He looks down on anyone who didn't go to college.", "Ele menospreza quem não foi à faculdade."]
        ]
      }
    ]
  },
  {
    verb: "come down with",
    translation: "pegar (doença); ficar doente com",
    cat: "action",
    meanings: [
      {
        def: "contrair uma doença",
        examples: [
          ["He came down with a cold last week.", "Ele pegou um resfriado na semana passada."],
          ["She came down with the flu and missed work.", "Ela pegou gripe e faltou ao trabalho."],
          ["Half the team came down with food poisoning.", "Metade da equipe pegou intoxicação alimentar."]
        ]
      }
    ]
  },
  {
    verb: "count on",
    translation: "contar com; depender de; confiar em",
    cat: "relationship",
    meanings: [
      {
        def: "confiar ou depender de alguém",
        examples: [
          ["You can always count on me.", "Você sempre pode contar comigo."],
          ["I'm counting on you to deliver this on time.", "Estou contando com você para entregar isso no prazo."],
          ["Don't count on him — he always lets people down.", "Não conte com ele — ele sempre decepciona as pessoas."]
        ]
      }
    ]
  },
  {
    verb: "get along with",
    translation: "se dar bem com; conviver bem",
    cat: "relationship",
    meanings: [
      {
        def: "ter um bom relacionamento; se entender",
        examples: [
          ["Do you get along with your neighbors?", "Você se dá bem com seus vizinhos?"],
          ["I get along with most people at work.", "Me dou bem com a maioria das pessoas no trabalho."],
          ["The two dogs didn't get along at first.", "Os dois cachorros não se davam bem no começo."]
        ]
      }
    ]
  },
  {
    verb: "turn into",
    translation: "transformar-se em; tornar-se",
    cat: "action",
    meanings: [
      {
        def: "transformar ou se transformar em algo diferente",
        examples: [
          ["The tadpole turned into a frog.", "O girino se transformou em sapo."],
          ["What turned into a small argument became a big fight.", "O que começou como uma briga pequena virou uma briga grande."],
          ["She turned her hobby into a successful business.", "Ela transformou seu hobby em um negócio de sucesso."]
        ]
      }
    ]
  },
  {
    verb: "hold on to",
    translation: "segurar; manter; não abrir mão de",
    cat: "action",
    meanings: [
      {
        def: "guardar ou manter algo consigo",
        examples: [
          ["Hold on to your ticket — you'll need it later.", "Guarde seu ingresso — você vai precisar dele depois."],
          ["She held on to every letter he wrote.", "Ela guardou cada carta que ele escreveu."]
        ]
      },
      {
        def: "não desistir de algo ou alguém",
        examples: [
          ["Hold on to your dreams — they matter.", "Não abra mão dos seus sonhos — eles importam."],
          ["He held on to his faith through the hardest times.", "Ele manteve a fé nos momentos mais difíceis."]
        ]
      }
    ]
  },
  {
    verb: "draw up",
    translation: "redigir; elaborar; preparar (documento)",
    cat: "action",
    meanings: [
      {
        def: "redigir ou preparar um documento formal",
        examples: [
          ["The lawyer drew up the contract.", "O advogado redigiu o contrato."],
          ["We need to draw up a proposal by Monday.", "Precisamos elaborar uma proposta até segunda-feira."],
          ["She drew up a list of potential suppliers.", "Ela elaborou uma lista de fornecedores potenciais."]
        ]
      }
    ]
  },
  {
    verb: "stand up for",
    translation: "defender; apoiar; tomar partido de",
    cat: "relationship",
    meanings: [
      {
        def: "defender alguém ou um princípio",
        examples: [
          ["Stand up for what you believe in.", "Defenda o que você acredita."],
          ["She stood up for her colleague during the meeting.", "Ela defendeu seu colega durante a reunião."],
          ["He stood up for the rights of workers.", "Ele defendeu os direitos dos trabalhadores."]
        ]
      }
    ]
  }
];

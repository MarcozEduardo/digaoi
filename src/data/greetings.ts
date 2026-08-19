export type Region =
  | "Américas"
  | "Europa"
  | "Ásia"
  | "África"
  | "Oceania"
  | "Inventados";

export interface Greeting {
  word: string;
  lang: string;
  place: string;
  pron: string;
  fact: string;
  region: Region;
}

export const REGIONS: Region[] = [
  "Américas",
  "Europa",
  "Ásia",
  "África",
  "Oceania",
  "Inventados",
];

export const GREETINGS: Greeting[] = [
  // Américas
  {
    word: "Oi!",
    lang: "Português",
    place: "Brasil",
    pron: "[ói]",
    fact: "Abre portas, conversas e flertes. Dois fonemas, zero contraindicações.",
    region: "Américas",
  },
  {
    word: "¡Hola!",
    lang: "Espanhol",
    place: "México",
    pron: "[ô-lá]",
    fact: "O H é mudo, mas o entusiasmo nunca. Vale de madrugada a Madri a Monterrey.",
    region: "Américas",
  },
  {
    word: "Hello!",
    lang: "Inglês",
    place: "Estados Unidos",
    pron: "[ré-lôu]",
    fact: "Nasceu como grito de caçadores e virou o cumprimento mais exportado do planeta.",
    region: "Américas",
  },
  {
    word: "Aloha!",
    lang: "Havaiano",
    place: "Havaí",
    pron: "[a-lô-rá]",
    fact: "É oi, é tchau, é amor e é respiração — tudo dentro da mesma palavra.",
    region: "Américas",
  },
  {
    word: "Mba'éichapa?",
    lang: "Guarani",
    place: "Paraguai",
    pron: "[mba-ei-tchá-pa]",
    fact: "Significa “como você está?” — o cumprimento já chega perguntando por você.",
    region: "Américas",
  },
  {
    word: "Mari mari",
    lang: "Mapudungun",
    place: "Chile / Argentina",
    pron: "[má-ri má-ri]",
    fact: "Literalmente “dez, dez”: um aperto de mãos ancestral do povo mapuche.",
    region: "Américas",
  },
  // Europa
  {
    word: "Ciao!",
    lang: "Italiano",
    place: "Itália",
    pron: "[tchau]",
    fact: "Vem de “schiavo”, “seu criado”: cortesia veneziana do século XVIII.",
    region: "Europa",
  },
  {
    word: "Salut!",
    lang: "Francês",
    place: "França",
    pron: "[sa-lü]",
    fact: "Da família do “saúde”: cumprimentar, em francês, é desejar que você esteja bem.",
    region: "Europa",
  },
  {
    word: "Cześć!",
    lang: "Polonês",
    place: "Polônia",
    pron: "[tchéshch]",
    fact: "Serve para oi e para tchau. Eficiência eslava em cinco letras.",
    region: "Europa",
  },
  {
    word: "Moi!",
    lang: "Finlandês",
    place: "Finlândia",
    pron: "[môi]",
    fact: "A Finlândia também cumprimenta com um aceno silencioso de cabeça. O “moi” é a versão falante.",
    region: "Europa",
  },
  {
    word: "Γειά σου",
    lang: "Grego",
    place: "Grécia",
    pron: "[iá su]",
    fact: "Literalmente “saúde para você”. Os gregos desejam bem-estar até no corredor.",
    region: "Europa",
  },
  {
    word: "Merhaba",
    lang: "Turco",
    place: "Turquia",
    pron: "[mér-ra-bá]",
    fact: "Herdado do árabe “marhaban”: “bem-vindo”. De Istambul, com as portas abertas.",
    region: "Europa",
  },
  // Ásia
  {
    word: "こんにちは",
    lang: "Japonês",
    place: "Japão",
    pron: "[kon-ni-tchi-wá]",
    fact: "Literalmente “hoje é…” — o resto da frase fica por conta do sorriso.",
    region: "Ásia",
  },
  {
    word: "안녕하세요",
    lang: "Coreano",
    place: "Coreia do Sul",
    pron: "[an-nyông-rra-sê-yô]",
    fact: "Pergunta “você está em paz?”. Coreia cumprimenta desejando sossego.",
    region: "Ásia",
  },
  {
    word: "你好",
    lang: "Mandarim",
    place: "China",
    pron: "[ní-ráo]",
    fact: "“Você” + “bem”. Direto, elegante e dito por mais de um bilhão de pessoas.",
    region: "Ásia",
  },
  {
    word: "नमस्ते",
    lang: "Hindi",
    place: "Índia",
    pron: "[na-mas-tê]",
    fact: "“Eu me inclino diante de você” — de preferência com as mãos juntas.",
    region: "Ásia",
  },
  {
    word: "สวัสดี",
    lang: "Tailandês",
    place: "Tailândia",
    pron: "[sa-wat-dí]",
    fact: "Vem do sânscrito “svasti”: bem-estar. Dica: termine com “khrap” ou “khá”.",
    region: "Ásia",
  },
  {
    word: "שלום",
    lang: "Hebraico",
    place: "Israel",
    pron: "[cha-lôm]",
    fact: "Shalom significa paz. Todo cumprimento já nasce como um desejo.",
    region: "Ásia",
  },
  {
    word: "გამარჯობა",
    lang: "Georgiano",
    place: "Geórgia",
    pron: "[ga-mar-djó-ba]",
    fact: "Quer dizer “que você vença”. O Cáucaso cumprimenta como quem torce.",
    region: "Ásia",
  },
  // África
  {
    word: "Habari!",
    lang: "Suaíli",
    place: "Quênia / Tanzânia",
    pron: "[rá-ba-ri]",
    fact: "“Novidades?” — na África Oriental, cumprimentar é pedir notícias da vida.",
    region: "África",
  },
  {
    word: "Sawubona",
    lang: "Zulu",
    place: "África do Sul",
    pron: "[sa-wu-bô-na]",
    fact: "“Eu vejo você.” A resposta: “Sikhona” — “agora eu existo”. De arrepiar.",
    region: "África",
  },
  {
    word: "Pẹlẹ o",
    lang: "Iorubá",
    place: "Nigéria",
    pron: "[pé-lé ô]",
    fact: "Um “oi” com calma embutida — a saudação pede que você desacelere.",
    region: "África",
  },
  {
    word: "ሰላም",
    lang: "Amárico",
    place: "Etiópia",
    pron: "[sé-lam]",
    fact: "“Paz” — primo-irmão do shalom e do salaam. A paz cumprimenta em três línguas.",
    region: "África",
  },
  {
    word: "Sannu",
    lang: "Hauçá",
    place: "Nigéria / Níger",
    pron: "[sân-nu]",
    fact: "Curto e caloroso. Seguido de “yaya dai?” — “e como vai tudo?”.",
    region: "África",
  },
  // Oceania
  {
    word: "Kia ora",
    lang: "Maori",
    place: "Nova Zelândia",
    pron: "[qui-a ô-ra]",
    fact: "“Tenha vida.” É tão querido que virou saudação oficial do país inteiro.",
    region: "Oceania",
  },
  {
    word: "Bula!",
    lang: "Fijiano",
    place: "Fiji",
    pron: "[mbu-la]",
    fact: "Significa “vida”. Dizer bula é desejar vida a quem chega — de preferência gritando.",
    region: "Oceania",
  },
  {
    word: "Talofa",
    lang: "Samoano",
    place: "Samoa",
    pron: "[ta-lô-fa]",
    fact: "Suave como a brisa do Pacífico. Quase dá para ouvir as palmeiras junto.",
    region: "Oceania",
  },
  {
    word: "Håfa adai",
    lang: "Chamorro",
    place: "Guam",
    pron: "[rá-fa a-dái]",
    fact: "Vem do espanhol “buenas”, atravessou o Pacífico e virou patrimônio da ilha.",
    region: "Oceania",
  },
  // Inventados
  {
    word: "Saluton!",
    lang: "Esperanto",
    place: "Planeta Terra",
    pron: "[sa-lu-ton]",
    fact: "Criado em 1887 para unir os povos. O “oi” mais democrático já inventado.",
    region: "Inventados",
  },
  {
    word: "nuqneH",
    lang: "Klingon",
    place: "Qo'noS",
    pron: "[nuk-nérr]",
    fact: "O único cumprimento klingon significa “o que você quer?”. Nada de conversa fiada.",
    region: "Inventados",
  },
  {
    word: "Sul sul!",
    lang: "Simlish",
    place: "The Sims",
    pron: "[sul sul]",
    fact: "O dialeto oficial dos Sims desde 2000. Dizem que abre até a porta do banheiro.",
    region: "Inventados",
  },
];

export const HERO_WORDS = [
  "OI!",
  "OLÁ!",
  "HELLO!",
  "CIAO!",
  "SALUT!",
  "ALOHA!",
  "HOLA!",
  "HALLO!",
  "BULA!",
  "KIA ORA!",
  "MERHABA!",
  "नमस्ते!",
  "안녕!",
  "こんにちは!",
  "SALUTON!",
  "HEJ!",
  "ΓΕΙΑ!",
  "SAWUBONA!",
];

export const MARQUEE_WORDS = [
  "OI!",
  "OLÁ",
  "HELLO",
  "CIAO",
  "SALUT",
  "ALOHA",
  "HOLA",
  "BULA",
  "KIA ORA",
  "SAWUBONA",
  "MERHABA",
  "HALLO",
  "SALUTON",
  "HEJ",
  "HABARI",
  "TALOFA",
  "SANNU",
  "PRIVET",
  "XIN CHÀO",
  "TERE",
];

export interface WorldClock {
  city: string;
  tz: string;
  greet: string;
}

export const WORLD_CLOCKS: WorldClock[] = [
  { city: "Tóquio", tz: "Asia/Tokyo", greet: "こんにちは" },
  { city: "Lagos", tz: "Africa/Lagos", greet: "Sannu!" },
  { city: "Cidade do México", tz: "America/Mexico_City", greet: "¡Hola!" },
  { city: "Sydney", tz: "Australia/Sydney", greet: "G'day!" },
  { city: "Helsinque", tz: "Europe/Helsinki", greet: "Moi!" },
  { city: "Nairóbi", tz: "Africa/Nairobi", greet: "Habari!" },
];

export interface TimelineItem {
  era: string;
  title: string;
  text: string;
}

export const TIMELINE: TimelineItem[] = [
  {
    era: "Roma antiga",
    title: "“Salve!” — oi com prescrição médica",
    text: "Os romanos se cumprimentavam com o imperativo de “estar bem”. Cumprimentar, já naquela época, era desejar saúde — o que explica muita coisa.",
  },
  {
    era: "1827",
    title: "O “hello” sai do papel",
    text: "Variação do “hallo”, grito usado para chamar gente e cachorro de caça, o “hello” aparece impresso pela primeira vez. Ninguém ainda atende telefone com ele — o telefone nem existe.",
  },
  {
    era: "1877",
    title: "A guerra do telefone: Edison × Bell",
    text: "Alexander Bell queria que o mundo atendesse a ligação com “Ahoy!”. Thomas Edison apostou em “Hello!”. Edison venceu — e todo “alô” do planeta descende dessa aposta.",
  },
  {
    era: "c. 1900",
    title: "O “alô” atravessa o Atlântico",
    text: "O telefone desembarca no Brasil trazendo o “alô” a tiracolo — primo direto do “hello” de Edison, com sotaque novo e zero pressa de desligar.",
  },
  {
    era: "século XX",
    title: "Nasce o “oi” brasileiro",
    text: "O Brasil encurta o “olá”, dispensa a formalidade e consagra o cumprimento mais econômico da língua: duas letras que resolvem elevador, padaria e reconciliação.",
  },
  {
    era: "1996",
    title: "“Oi, tudo bem?” cabe num SMS",
    text: "Com 160 caracteres por torpedo, o “oi” vira o abridor oficial dos romances digitais. Uma geração inteira namorou começando com essas duas letras.",
  },
  {
    era: "hoje",
    title: "O “oi sumido(a)”",
    text: "Virou meme, virou carinho, virou risco calculado. Milênios depois do “salve”, duas letras continuam movendo o mundo — e o seu crush.",
  },
];

export const DO_LIST = [
  "Responda o oi mesmo de quem você não lembra o nome. Improvise um “tudo bem?” e siga em paz.",
  "Acompanhe com contato visual — o sorriso costuma vir junto, de brinde.",
  "No elevador, o “bom dia” é lei não escrita. Válida para todos os andares.",
  "Aprenda um oi novo por semana. Sugestão de estreia: “ciao”, que serve até de tchau.",
];

export const DONT_LIST = [
  "Mandar “oi” e desaparecer. Isso não é cumprimento, é tortura digital.",
  "“Oi sumido” para quem foi você que sumiu primeiro. O universo cobra.",
  "Responder um “oi” com apenas outro “oi”. O oi pede sequência: um “tudo bem?” no mínimo.",
  "Cumprimentar olhando para o celular. Ele espera dois segundos. A pessoa, às vezes, não.",
];

export interface Rank {
  min: number;
  title: string;
}

export const RANKS: Rank[] = [
  { min: 0, title: "novato do aceno" },
  { min: 1, title: "primeiro oi" },
  { min: 10, title: "vizinho simpático" },
  { min: 25, title: "gente boa oficial" },
  { min: 50, title: "prefeito do bairro" },
  { min: 100, title: "embaixador do cumprimento" },
  { min: 250, title: "lenda viva do oi" },
];

export const FLOATING_WORDS = [
  "olá",
  "ciao",
  "habari",
  "bula!",
  "salut",
  "kia ora",
  "hola",
  "sawubona",
  "aloha",
  "merhaba",
  "talofa",
  "moí",
];

export const PARTICLE_WORDS = [
  "oi!",
  "e aí!",
  "olá!",
  "salve!",
  "opa!",
  "tudo bem?",
  "bom dia!",
  "boa tarde!",
];

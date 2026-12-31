/**
 * Copy and routes for the GemGame product pages under /gemgame.
 *
 * Every claim here has to be true of the version on the App Store. The app
 * itself is in English, so each translated page says so in its first screen.
 * GemGame "plays with VoiceOver"; never write "built for VoiceOver".
 */
export const GEMGAME_SITE = "https://www.georgewall.uk";
export const GEMGAME_NAME = "GemGame: Cozy Match 3 Puzzle";
export const GEMGAME_EMAIL = "georgewall1991@icloud.com";
/** No country in the path: Apple sends each visitor to their own storefront. */
export const GEMGAME_STORE = "https://apps.apple.com/app/id6761720994";
/** The old site, which still serves the terms and the pages behind older app versions' links. */
export const GEMGAME_POLICIES =
  "https://georgepwall1991.github.io/fleet-commander-site/gemgame";
export const GEMGAME_OG = "/og/gemgame-v1.jpg";

export interface Shot {
  src: string;
  width: number;
  height: number;
}

const shot = (name: string, height = 1652): Shot => ({
  src: `/apps/gemgame/v271/${name}.webp`,
  width: 760,
  height,
});

export const SHOTS = {
  cascade: shot("cascade"),
  board: shot("board"),
  specials: shot("specials"),
  gardenBefore: shot("garden-before"),
  gardenAfter: shot("garden-after"),
  guardian: shot("guardian"),
  worlds: shot("worlds"),
  dailyStar: shot("daily-star"),
  relicRun: shot("relic-run", 1651),
  lightlines: shot("lightlines"),
  eclipse: shot("eclipse"),
  stainedGlass: shot("stained-glass"),
} as const;

export interface Clip extends Shot {
  poster: string;
  seconds: number;
  /** Search listing for the video. */
  name: string;
  description: string;
}

const clip = (file: string, height: number, seconds: number, name: string, description: string): Clip => ({
  src: `/apps/gemgame/v271/clips/${file}.mp4`,
  poster: `/apps/gemgame/v271/clips/${file}.webp`,
  width: 720,
  height,
  seconds,
  name,
  description,
});

/** Silent gameplay from 2.7.1. The files are cached for good, so a new cut needs a new name. */
export const CLIPS = {
  jewels: clip("jewels", 794, 9, "GemGame match 3 gameplay", "Special jewels clear a match 3 board on iPhone, then a guardian level begins."),
  lightlines: clip("lightlines", 934, 7, "Lightlines puzzle in GemGame", "Linking five pairs of jewels until every tile on the board is lit."),
  eclipse: clip("eclipse", 934, 9, "Eclipse puzzle in GemGame", "Tilting two boards in opposite directions until both clear on the same swipe."),
  stainedGlass: clip("stained-glass", 1000, 7, "Stained glass puzzle in GemGame", "Swapping loose panes until a stained-glass picture is whole."),
} as const;

export const GUIDES = [
  { path: "/gemgame/how-to-play", label: "How to play" },
  { path: "/gemgame/match-3-tips", label: "Match 3 tips" },
  { path: "/gemgame/puzzles", label: "Logic puzzles" },
  { path: "/gemgame/no-ads", label: "No ads" },
  { path: "/gemgame/match-3-without-ads", label: "Games without ads" },
  { path: "/gemgame/no-time-limit", label: "No time limit" },
  { path: "/gemgame/offline", label: "Offline" },
  { path: "/gemgame/voiceover", label: "VoiceOver" },
  { path: "/gemgame/faq", label: "FAQ" },
] as const;

export interface HomeCopy {
  /** Path segment under /gemgame; empty for English. */
  slug: string;
  /** BCP 47 tag, used for <html lang> and hreflang. */
  lang: string;
  ogLocale: string;
  /** The language's own name, for the language list. */
  name: string;
  title: string;
  description: string;
  skip: string;
  h1: [string, string];
  lead: string;
  cta: string;
  terms: string;
  match: { h: string; p: string[]; alt: string; clip: string };
  garden: { h: string; p: string[]; before: string; after: string; altBefore: string; altAfter: string };
  worlds: { h: string; p: string[]; altWorlds: string; altGuardian: string };
  modes: { h: string; items: [string, string][] };
  free: { h: string; p: string[] };
  voiceover: { h: string; p: string[] };
  faq: { h: string; items: [string, string][] };
  close: string;
  guides: string;
  guidesNote?: string;
  languages: string;
  support: string;
  privacy: string;
  termsLink: string;
}

export const HOMES: HomeCopy[] = [
  {
    slug: "",
    lang: "en",
    ogLocale: "en_US",
    name: "English",
    title: "GemGame: Cozy Match 3 Puzzle for iPhone, No Ads",
    description:
      "GemGame is a free match 3 puzzle for iPhone with no ads. Swap jewels, chain cascades and restore a garden. Core puzzles play offline, and it plays with VoiceOver.",
    skip: "Skip to main content",
    h1: ["A cozy match 3", "with no ads"],
    lead: "Swap jewels, set off cascades and bring a ruined garden back to life. The core puzzles play offline, and nothing ever interrupts your next move.",
    cta: "Get GemGame on the App Store",
    terms: "Free for iPhone with iOS 18 or later. Optional in-app purchases.",
    match: {
      h: "Match three, then make it spectacular",
      p: [
        "Swap two neighboring jewels to line up three. Line up four and you make a striped jewel that clears a row or column. An L or T of five makes a wrapped jewel, five in a line makes a rainbow, and a square of four makes a comet.",
        "Then swap two of those into each other. Each level gives you a set number of moves and no countdown clock, so you can take as long as you like to find the big one.",
      ],
      alt: "GemGame board in the middle of a cascade, with a 3.5 times multiplier above rows of cut jewels",
      clip: "Jewel gameplay, no sound. A striped and a wrapped jewel clear the board together, then a boss level.",
    },
    garden: {
      h: "Your stars rebuild a garden",
      p: [
        "Finishing levels earns stars, and stars mend fountains, flower beds and benches. Butterflies and songbirds turn up as it grows.",
      ],
      before: "Before",
      after: "After",
      altBefore: "The GemGame garden in ruins, with a broken bench, dry fountain and empty flower beds",
      altAfter: "The same GemGame garden restored, with a rose bed, a carved bench and running fountains",
    },
    worlds: {
      h: "55 levels, five worlds, five guardians",
      p: [
        "The campaign runs from the Living Conservatory to the Heart of the Void. Each world ends with a guardian that fights back as it weakens. Beat it and the world wakes up for good.",
      ],
      altWorlds: "GemGame map of the Heart of the Void, the fifth world, with level 55 cleared",
      altGuardian: "GemGame boss level with the Aurora Watcher, an owl guardian, above the board",
    },
    modes: {
      h: "When you want something shorter",
      items: [
        ["Daily Star", "One new board a day, the same for everyone, and it costs no lives."],
        ["Relic Run", "Draft a power, then climb five boards with it."],
        ["Weekend Gauntlet", "A sudden-death ladder, open Friday to Sunday."],
        ["Jewel Lab", "Practice special jewels with unlimited retries."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 puzzles about linking, tilting and light. They open after level 8 and cost no lives."],
        ["Stained glass", "Swap panes to restore 15 pictures, then hang one on your Home screen in the game."],
      ],
    },
    free: {
      h: "What free means here",
      p: [
        "There are no banners, no video ads and no ad-removal fee. The campaign and the garden are free. You have five lives, a win gives the life back, and lost lives refill one every 30 minutes.",
        "If you want more, the Complete Collection is a single permanent purchase with extra reward tracks and 50 Hard Mode puzzles. Coin packs are optional too.",
      ],
    },
    voiceover: {
      h: "It plays with VoiceOver",
      p: [
        "Every jewel and obstacle has a spoken label, and each move is summed up once the board settles. Blind players have shaped how it sounds.",
      ],
    },
    faq: {
      h: "Questions people ask",
      items: [
        ["Is GemGame free?", "Yes. The campaign, the garden and the daily puzzle are free. Purchases are optional."],
        ["Can I play without Wi-Fi?", "Yes. Core puzzles and garden restoration work offline. Purchases and Game Center need a connection."],
        ["Is there an Android version?", "No. GemGame is on the App Store for iPhone."],
      ],
    },
    close: "Find your first cascade",
    guides: "Guides",
    languages: "Languages",
    support: "Support",
    privacy: "Privacy",
    termsLink: "Terms",
  },
  {
    slug: "es",
    lang: "es",
    ogLocale: "es_ES",
    name: "Español",
    title: "GemGame: juego match 3 sin anuncios para iPhone",
    description:
      "GemGame es un juego gratis de combinar gemas para iPhone, sin anuncios. Encadena cascadas y restaura un jardín. Los puzles principales funcionan sin internet.",
    skip: "Saltar al contenido",
    h1: ["Un match 3 tranquilo,", "sin anuncios"],
    lead: "Intercambia gemas, provoca cascadas y devuelve la vida a un jardín en ruinas. Los puzles principales funcionan sin conexión y nada interrumpe tu siguiente jugada.",
    cta: "Descargar GemGame en el App Store",
    terms: "Gratis para iPhone con iOS 18 o posterior. Compras opcionales. El juego está en inglés.",
    match: {
      h: "Combina tres gemas y ve a por más",
      p: [
        "Intercambia dos gemas vecinas para alinear tres. Con cuatro en línea creas una gema rayada que limpia una fila o una columna. Cinco en forma de L o T dan una gema envuelta, cinco en línea dan una arcoíris y un cuadrado de cuatro da un cometa.",
        "Después, junta dos de esas gemas especiales. Cada nivel tiene un número de movimientos y ninguna cuenta atrás, así que puedes pensar todo lo que quieras.",
      ],
      alt: "Tablero de GemGame en plena cascada, con un multiplicador de 3,5 sobre filas de gemas talladas",
      clip: "Vídeo del juego, sin sonido. Una gema rayada y una envuelta limpian juntas el tablero; después, un nivel de jefe.",
    },
    garden: {
      h: "Tus estrellas reconstruyen un jardín",
      p: ["Al superar niveles ganas estrellas, y con ellas reparas fuentes, parterres y bancos. A medida que crece, llegan mariposas y pájaros."],
      before: "Antes",
      after: "Después",
      altBefore: "El jardín de GemGame en ruinas, con un banco roto y una fuente seca",
      altAfter: "El mismo jardín restaurado, con rosas, un banco tallado y fuentes con agua",
    },
    worlds: {
      h: "55 niveles, cinco mundos, cinco guardianes",
      p: ["La campaña va del Living Conservatory al Heart of the Void. Cada mundo termina con un guardián que se defiende cuando empieza a debilitarse. Si lo vences, ese mundo despierta para siempre."],
      altWorlds: "Mapa del quinto mundo de GemGame, Heart of the Void",
      altGuardian: "Nivel de jefe de GemGame con un búho guardián sobre el tablero",
    },
    modes: {
      h: "Para partidas más cortas",
      items: [
        ["Daily Star", "Un tablero nuevo al día, igual para todos y sin gastar vidas."],
        ["Relic Run", "Elige un poder y supera cinco tableros con él."],
        ["Weekend Gauntlet", "Un desafío a muerte súbita, de viernes a domingo."],
        ["Jewel Lab", "Practica con gemas especiales y reintentos ilimitados."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 puzles de unir parejas, inclinar el tablero y guiar la luz. Se abren tras el nivel 8 y no gastan vidas."],
        ["Stained glass", "Intercambia los cristales para restaurar 15 vidrieras y cuelga una en la pantalla de inicio del juego."],
      ],
    },
    free: {
      h: "Qué significa aquí «gratis»",
      p: [
        "No hay banners, ni vídeos publicitarios, ni un pago para quitar anuncios. La campaña y el jardín son gratis. Tienes cinco vidas: si ganas, recuperas la que usaste, y las perdidas vuelven de una en una cada 30 minutos.",
        "Si quieres más, Complete Collection es una compra única y permanente con recompensas adicionales y 50 puzles en modo difícil. Los paquetes de monedas también son opcionales.",
      ],
    },
    voiceover: {
      h: "Se puede jugar con VoiceOver",
      p: ["Cada gema y cada obstáculo tienen una etiqueta hablada, en inglés, y al final de cada jugada escuchas un resumen. Personas ciegas han ayudado a definir cómo suena."],
    },
    faq: {
      h: "Preguntas frecuentes",
      items: [
        ["¿GemGame está en español?", "Todavía no. El juego está en inglés, aunque las reglas se entienden mirando el tablero."],
        ["¿Se puede jugar sin internet?", "Sí. Los puzles principales y el jardín funcionan sin conexión. Las compras y Game Center sí la necesitan."],
        ["¿Está disponible para Android?", "No. GemGame está en el App Store para iPhone."],
      ],
    },
    close: "Busca tu primera cascada",
    guides: "Guías",
    guidesNote: "en inglés",
    languages: "Idiomas",
    support: "Soporte",
    privacy: "Privacidad",
    termsLink: "Términos",
  },
  {
    slug: "pt-br",
    lang: "pt-BR",
    ogLocale: "pt_BR",
    name: "Português (Brasil)",
    title: "GemGame: jogo match 3 sem anúncios para iPhone",
    description:
      "GemGame é um jogo grátis de combinar joias para iPhone, sem anúncios. Monte cascatas e restaure um jardim. As fases principais funcionam offline.",
    skip: "Pular para o conteúdo",
    h1: ["Um match 3 tranquilo,", "sem anúncios"],
    lead: "Troque joias de lugar, dispare cascatas e traga um jardim em ruínas de volta à vida. As fases principais funcionam offline e nada interrompe a sua próxima jogada.",
    cta: "Baixar GemGame na App Store",
    terms: "Grátis para iPhone com iOS 18 ou posterior. Compras opcionais. O jogo está em inglês.",
    match: {
      h: "Combine três e depois capriche",
      p: [
        "Troque duas joias vizinhas para alinhar três. Quatro em linha criam uma joia listrada, que limpa uma linha ou coluna. Cinco em L ou T criam uma joia embrulhada, cinco em linha criam uma arco-íris e um quadrado de quatro cria um cometa.",
        "Depois, junte duas dessas joias especiais. Cada fase tem um número de movimentos e nenhuma contagem regressiva, então dá para pensar com calma.",
      ],
      alt: "Tabuleiro do GemGame no meio de uma cascata, com multiplicador de 3,5 acima das joias",
      clip: "Vídeo do jogo, sem som. Uma joia listrada e uma embrulhada limpam o tabuleiro juntas; depois, uma fase de chefe.",
    },
    garden: {
      h: "Suas estrelas reconstroem um jardim",
      p: ["Vencer fases rende estrelas, e com elas você conserta fontes, canteiros e bancos. Conforme o jardim cresce, chegam borboletas e passarinhos."],
      before: "Antes",
      after: "Depois",
      altBefore: "O jardim do GemGame em ruínas, com banco quebrado e fonte seca",
      altAfter: "O mesmo jardim restaurado, com rosas, banco entalhado e fontes funcionando",
    },
    worlds: {
      h: "55 fases, cinco mundos, cinco guardiões",
      p: ["A campanha vai do Living Conservatory até o Heart of the Void. Cada mundo termina com um guardião que reage quando começa a enfraquecer. Vença e aquele mundo desperta de vez."],
      altWorlds: "Mapa do quinto mundo do GemGame, Heart of the Void",
      altGuardian: "Fase de chefe do GemGame com uma coruja guardiã acima do tabuleiro",
    },
    modes: {
      h: "Para partidas mais curtas",
      items: [
        ["Daily Star", "Um tabuleiro novo por dia, igual para todo mundo e sem gastar vidas."],
        ["Relic Run", "Escolha um poder e encare cinco tabuleiros com ele."],
        ["Weekend Gauntlet", "Um desafio de morte súbita, de sexta a domingo."],
        ["Jewel Lab", "Treine com joias especiais e tentativas ilimitadas."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 quebra-cabeças de ligar pares, inclinar o tabuleiro e guiar a luz. Abrem depois da fase 8 e não gastam vidas."],
        ["Stained glass", "Troque os vidros de lugar para restaurar 15 vitrais e pendure um na tela inicial do jogo."],
      ],
    },
    free: {
      h: "O que é grátis de verdade",
      p: [
        "Não há banners, vídeos de propaganda nem taxa para remover anúncios. A campanha e o jardim são grátis. Você tem cinco vidas: ao vencer, recebe de volta a que usou, e as perdidas voltam uma a cada 30 minutos.",
        "Se quiser mais, a Complete Collection é uma compra única e permanente, com recompensas extras e 50 fases no modo difícil. Os pacotes de moedas também são opcionais.",
      ],
    },
    voiceover: {
      h: "Dá para jogar com o VoiceOver",
      p: ["Cada joia e cada obstáculo têm um rótulo falado, em inglês, e cada jogada é resumida quando o tabuleiro para. Pessoas cegas ajudaram a definir como o jogo fala."],
    },
    faq: {
      h: "Perguntas frequentes",
      items: [
        ["O GemGame está em português?", "Ainda não. O jogo está em inglês, mas dá para entender as regras olhando o tabuleiro."],
        ["Dá para jogar sem internet?", "Sim. As fases principais e o jardim funcionam offline. Compras e Game Center precisam de conexão."],
        ["Tem para Android?", "Não. O GemGame está na App Store para iPhone."],
      ],
    },
    close: "Encontre sua primeira cascata",
    guides: "Guias",
    guidesNote: "em inglês",
    languages: "Idiomas",
    support: "Suporte",
    privacy: "Privacidade",
    termsLink: "Termos",
  },
  {
    slug: "fr",
    lang: "fr",
    ogLocale: "fr_FR",
    name: "Français",
    title: "GemGame : match 3 sans pub pour iPhone",
    description:
      "GemGame est un match 3 gratuit et sans publicité pour iPhone. Alignez des joyaux, enchaînez les cascades et restaurez un jardin. Les puzzles principaux se jouent hors ligne.",
    skip: "Aller au contenu",
    h1: ["Un match 3 paisible,", "sans publicité"],
    lead: "Échangez des joyaux, déclenchez des cascades et redonnez vie à un jardin en ruine. Les puzzles principaux se jouent hors ligne et rien ne vient couper votre prochain coup.",
    cta: "Télécharger GemGame sur l’App Store",
    terms: "Gratuit pour iPhone avec iOS 18 ou version ultérieure. Achats facultatifs. Le jeu est en anglais.",
    match: {
      h: "Alignez trois joyaux, puis voyez plus grand",
      p: [
        "Échangez deux joyaux voisins pour en aligner trois. Quatre à la suite donnent un joyau rayé qui vide une ligne ou une colonne. Cinq en L ou en T donnent un joyau emballé, cinq à la suite un arc-en-ciel et un carré de quatre une comète.",
        "Ensuite, échangez deux de ces joyaux spéciaux entre eux. Chaque niveau se joue en un nombre de coups limité, sans compte à rebours : prenez le temps de réfléchir.",
      ],
      alt: "Plateau de GemGame en pleine cascade, avec un multiplicateur de 3,5 au-dessus des joyaux",
      clip: "Vidéo du jeu, sans son. Un joyau rayé et un joyau emballé vident le plateau ensemble, puis un niveau de boss.",
    },
    garden: {
      h: "Vos étoiles reconstruisent un jardin",
      p: ["Terminer des niveaux rapporte des étoiles, qui servent à réparer fontaines, massifs et bancs. Papillons et oiseaux arrivent à mesure que le jardin grandit."],
      before: "Avant",
      after: "Après",
      altBefore: "Le jardin de GemGame en ruine, avec un banc cassé et une fontaine à sec",
      altAfter: "Le même jardin restauré, avec des roses, un banc sculpté et des fontaines en eau",
    },
    worlds: {
      h: "55 niveaux, cinq mondes, cinq gardiens",
      p: ["La campagne va du Living Conservatory au Heart of the Void. Chaque monde se termine par un gardien qui riposte quand il faiblit. Battez-le et ce monde s’éveille pour de bon."],
      altWorlds: "Carte du cinquième monde de GemGame, Heart of the Void",
      altGuardian: "Niveau de boss de GemGame avec une chouette gardienne au-dessus du plateau",
    },
    modes: {
      h: "Pour les parties plus courtes",
      items: [
        ["Daily Star", "Un nouveau plateau par jour, le même pour tous, sans dépenser de vie."],
        ["Relic Run", "Choisissez un pouvoir et gravissez cinq plateaux avec lui."],
        ["Weekend Gauntlet", "Une échelle à élimination directe, du vendredi au dimanche."],
        ["Jewel Lab", "Entraînez-vous avec les joyaux spéciaux, sans limite d’essais."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 puzzles où l’on relie des paires, incline le plateau et guide la lumière. Ils s’ouvrent après le niveau 8, sans dépenser de vie."],
        ["Stained glass", "Échangez les morceaux de verre pour restaurer 15 vitraux, puis accrochez-en un à l’accueil du jeu."],
      ],
    },
    free: {
      h: "Ce que « gratuit » veut dire ici",
      p: [
        "Pas de bannières, pas de vidéos, pas de paiement pour retirer la pub. La campagne et le jardin sont gratuits. Vous avez cinq vies : une victoire rend la vie utilisée, et les vies perdues reviennent une par une toutes les 30 minutes.",
        "Pour aller plus loin, la Complete Collection est un achat unique et permanent, avec des récompenses en plus et 50 puzzles en mode difficile. Les packs de pièces sont eux aussi facultatifs.",
      ],
    },
    voiceover: {
      h: "Il se joue avec VoiceOver",
      p: ["Chaque joyau et chaque obstacle a une étiquette vocale, en anglais, et chaque coup est résumé une fois le plateau stabilisé. Des personnes aveugles ont aidé à régler ces annonces."],
    },
    faq: {
      h: "Questions fréquentes",
      items: [
        ["GemGame est-il en français ?", "Pas encore. Le jeu est en anglais, mais les règles se comprennent en regardant le plateau."],
        ["Peut-on jouer sans connexion ?", "Oui. Les puzzles principaux et le jardin fonctionnent hors ligne. Les achats et Game Center demandent une connexion."],
        ["Existe-t-il sur Android ?", "Non. GemGame est disponible sur l’App Store pour iPhone."],
      ],
    },
    close: "Déclenchez votre première cascade",
    guides: "Guides",
    guidesNote: "en anglais",
    languages: "Langues",
    support: "Assistance",
    privacy: "Confidentialité",
    termsLink: "Conditions",
  },
  {
    slug: "de",
    lang: "de",
    ogLocale: "de_DE",
    name: "Deutsch",
    title: "GemGame: Match-3-Spiel ohne Werbung fürs iPhone",
    description:
      "GemGame ist ein kostenloses Match-3-Spiel fürs iPhone, ganz ohne Werbung. Tausche Juwelen, löse Kaskaden aus und stelle einen Garten wieder her. Die Kernrätsel laufen offline.",
    skip: "Zum Inhalt springen",
    h1: ["Ein gemütliches Match 3", "ohne Werbung"],
    lead: "Tausche Juwelen, löse Kaskaden aus und erwecke einen verfallenen Garten zum Leben. Die Kernrätsel laufen offline, und nichts unterbricht deinen nächsten Zug.",
    cta: "GemGame im App Store laden",
    terms: "Kostenlos fürs iPhone ab iOS 18. Käufe sind freiwillig. Das Spiel ist auf Englisch.",
    match: {
      h: "Erst drei gewinnt, dann wird es groß",
      p: [
        "Tausche zwei benachbarte Juwelen, um drei in eine Reihe zu bringen. Vier in einer Reihe ergeben ein gestreiftes Juwel, das eine Zeile oder Spalte räumt. Fünf in L- oder T-Form ergeben ein umhülltes Juwel, fünf in einer Reihe einen Regenbogen und ein Viererquadrat einen Kometen.",
        "Danach tauschst du zwei dieser Spezialjuwelen miteinander. Jedes Level hat eine feste Zahl an Zügen und keinen Countdown. Du kannst also in Ruhe überlegen.",
      ],
      alt: "GemGame-Spielfeld mitten in einer Kaskade, mit 3,5-fachem Multiplikator über den Juwelen",
      clip: "Spielvideo ohne Ton. Ein gestreiftes und ein umhülltes Juwel räumen zusammen das Feld, danach ein Bosslevel.",
    },
    garden: {
      h: "Deine Sterne bauen einen Garten auf",
      p: ["Für geschaffte Level bekommst du Sterne. Damit reparierst du Brunnen, Beete und Bänke. Wächst der Garten, kommen Schmetterlinge und Singvögel dazu."],
      before: "Vorher",
      after: "Nachher",
      altBefore: "Der verfallene Garten in GemGame mit kaputter Bank und trockenem Brunnen",
      altAfter: "Derselbe Garten wiederhergestellt, mit Rosenbeet, geschnitzter Bank und laufenden Brunnen",
    },
    worlds: {
      h: "55 Level, fünf Welten, fünf Wächter",
      p: ["Die Kampagne führt vom Living Conservatory bis zum Heart of the Void. Am Ende jeder Welt wartet ein Wächter, der sich wehrt, sobald er schwächer wird. Besiegst du ihn, erwacht die Welt dauerhaft."],
      altWorlds: "Karte der fünften GemGame-Welt, Heart of the Void",
      altGuardian: "Bosslevel in GemGame mit einer Eule als Wächterin über dem Spielfeld",
    },
    modes: {
      h: "Für kürzere Runden",
      items: [
        ["Daily Star", "Jeden Tag ein neues Spielfeld, für alle gleich und ohne Lebensverlust."],
        ["Relic Run", "Wähle eine Kraft und nimm sie mit durch fünf Spielfelder."],
        ["Weekend Gauntlet", "Eine Leiter mit K.-o.-Regel, offen von Freitag bis Sonntag."],
        ["Jewel Lab", "Übe mit Spezialjuwelen, so oft du willst."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 Rätsel, in denen du Paare verbindest, das Feld kippst und Licht lenkst. Ab Level 8 und ohne Lebensverlust."],
        ["Stained glass", "Tausche Scheiben, bis 15 Glasbilder wieder ganz sind, und häng eines auf den Startbildschirm im Spiel."],
      ],
    },
    free: {
      h: "Was hier kostenlos heißt",
      p: [
        "Es gibt keine Banner, keine Werbevideos und keine Gebühr fürs Entfernen von Werbung. Kampagne und Garten sind kostenlos. Du hast fünf Leben. Gewinnst du, bekommst du das eingesetzte zurück, verlorene füllen sich alle 30 Minuten um eines auf.",
        "Wer mehr möchte, bekommt mit der Complete Collection einmalig und dauerhaft zusätzliche Belohnungen und 50 schwere Rätsel. Auch Münzpakete sind freiwillig.",
      ],
    },
    voiceover: {
      h: "Spielbar mit VoiceOver",
      p: ["Jedes Juwel und jedes Hindernis wird vorgelesen, auf Englisch, und nach jedem Zug hörst du eine kurze Zusammenfassung. Blinde Spielerinnen und Spieler haben mitgeprägt, wie das klingt."],
    },
    faq: {
      h: "Häufige Fragen",
      items: [
        ["Gibt es GemGame auf Deutsch?", "Noch nicht. Das Spiel ist auf Englisch, die Regeln erklären sich aber am Spielfeld."],
        ["Kann ich ohne Internet spielen?", "Ja. Kernrätsel und Garten funktionieren offline. Käufe und Game Center brauchen eine Verbindung."],
        ["Gibt es eine Android-Version?", "Nein. GemGame gibt es im App Store fürs iPhone."],
      ],
    },
    close: "Löse deine erste Kaskade aus",
    guides: "Anleitungen",
    guidesNote: "auf Englisch",
    languages: "Sprachen",
    support: "Hilfe",
    privacy: "Datenschutz",
    termsLink: "Nutzungsbedingungen",
  },
  {
    slug: "it",
    lang: "it",
    ogLocale: "it_IT",
    name: "Italiano",
    title: "GemGame: gioco match 3 senza pubblicità per iPhone",
    description:
      "GemGame è un gioco match 3 gratuito per iPhone, senza pubblicità. Abbina gemme, crea cascate e restaura un giardino. I puzzle principali funzionano offline.",
    skip: "Vai al contenuto",
    h1: ["Un match 3 rilassante,", "senza pubblicità"],
    lead: "Scambia le gemme, scatena cascate e riporta in vita un giardino in rovina. I puzzle principali funzionano offline e niente interrompe la tua prossima mossa.",
    cta: "Scarica GemGame dall’App Store",
    terms: "Gratis per iPhone con iOS 18 o successivo. Acquisti facoltativi. Il gioco è in inglese.",
    match: {
      h: "Abbina tre gemme, poi punta in alto",
      p: [
        "Scambia due gemme vicine per allinearne tre. Quattro in fila creano una gemma striata, che libera una riga o una colonna. Cinque a L o a T creano una gemma avvolta, cinque in fila una arcobaleno e un quadrato da quattro una cometa.",
        "Poi scambia tra loro due di queste gemme speciali. Ogni livello ha un numero di mosse e nessun conto alla rovescia, quindi puoi pensarci con calma.",
      ],
      alt: "Il tabellone di GemGame durante una cascata, con un moltiplicatore di 3,5 sopra le gemme",
      clip: "Video del gioco, senza audio. Una gemma striata e una avvolta liberano insieme il tabellone, poi un livello con boss.",
    },
    garden: {
      h: "Le tue stelle ricostruiscono un giardino",
      p: ["Completando i livelli guadagni stelle, con cui ripari fontane, aiuole e panchine. Man mano che il giardino cresce arrivano farfalle e uccellini."],
      before: "Prima",
      after: "Dopo",
      altBefore: "Il giardino di GemGame in rovina, con una panchina rotta e una fontana asciutta",
      altAfter: "Lo stesso giardino restaurato, con rose, una panchina intagliata e fontane in funzione",
    },
    worlds: {
      h: "55 livelli, cinque mondi, cinque guardiani",
      p: ["La campagna va dal Living Conservatory all’Heart of the Void. Ogni mondo finisce con un guardiano che reagisce quando si indebolisce. Battilo e quel mondo si risveglia per sempre."],
      altWorlds: "Mappa del quinto mondo di GemGame, Heart of the Void",
      altGuardian: "Livello con boss di GemGame, con un gufo guardiano sopra il tabellone",
    },
    modes: {
      h: "Per partite più brevi",
      items: [
        ["Daily Star", "Un tabellone nuovo al giorno, uguale per tutti e senza consumare vite."],
        ["Relic Run", "Scegli un potere e affronta cinque tabelloni."],
        ["Weekend Gauntlet", "Una scalata a eliminazione, dal venerdì alla domenica."],
        ["Jewel Lab", "Fai pratica con le gemme speciali, con tentativi illimitati."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 rompicapi in cui unisci coppie, inclini il tabellone e guidi la luce. Si aprono dopo il livello 8 e non consumano vite."],
        ["Stained glass", "Scambia i vetri per restaurare 15 vetrate, poi appendine una nella schermata iniziale del gioco."],
      ],
    },
    free: {
      h: "Che cosa è davvero gratis",
      p: [
        "Niente banner, niente video pubblicitari, niente pagamento per togliere la pubblicità. La campagna e il giardino sono gratis. Hai cinque vite: se vinci recuperi quella usata, e quelle perse tornano una ogni 30 minuti.",
        "Se vuoi di più, la Complete Collection è un acquisto unico e permanente con ricompense extra e 50 puzzle in modalità difficile. Anche i pacchetti di monete sono facoltativi.",
      ],
    },
    voiceover: {
      h: "Si gioca con VoiceOver",
      p: ["Ogni gemma e ogni ostacolo hanno un’etichetta vocale, in inglese, e ogni mossa viene riassunta quando il tabellone si ferma. Persone cieche hanno contribuito a definire gli annunci."],
    },
    faq: {
      h: "Domande frequenti",
      items: [
        ["GemGame è in italiano?", "Non ancora. Il gioco è in inglese, ma le regole si capiscono guardando il tabellone."],
        ["Si può giocare senza internet?", "Sì. I puzzle principali e il giardino funzionano offline. Per gli acquisti e Game Center serve la connessione."],
        ["C’è una versione per Android?", "No. GemGame è sull’App Store per iPhone."],
      ],
    },
    close: "Scatena la tua prima cascata",
    guides: "Guide",
    guidesNote: "in inglese",
    languages: "Lingue",
    support: "Assistenza",
    privacy: "Privacy",
    termsLink: "Termini",
  },
  {
    slug: "nl",
    lang: "nl",
    ogLocale: "nl_NL",
    name: "Nederlands",
    title: "GemGame: match 3-spel zonder reclame voor iPhone",
    description:
      "GemGame is een gratis match 3-spel voor iPhone, zonder reclame. Wissel juwelen, maak kettingreacties en herstel een tuin. De basispuzzels speel je offline.",
    skip: "Naar de inhoud",
    h1: ["Een rustig match 3-spel", "zonder reclame"],
    lead: "Wissel juwelen om, zet kettingreacties in gang en breng een vervallen tuin weer tot leven. De basispuzzels werken offline en niets onderbreekt je volgende zet.",
    cta: "Download GemGame in de App Store",
    terms: "Gratis voor iPhone met iOS 18 of nieuwer. Aankopen zijn optioneel. Het spel is in het Engels.",
    match: {
      h: "Drie op een rij, en dan groter",
      p: [
        "Wissel twee juwelen die naast elkaar liggen en maak een rij van drie. Vier op een rij geeft een gestreept juweel dat een rij of kolom leegmaakt. Vijf in een L of T geeft een ingepakt juweel, vijf op een rij een regenboog en een vierkant van vier een komeet.",
        "Wissel daarna twee van die speciale juwelen met elkaar. Elk level heeft een vast aantal zetten en geen aftelklok, dus je kunt rustig nadenken.",
      ],
      alt: "Het speelbord van GemGame tijdens een kettingreactie, met een vermenigvuldiger van 3,5 boven de juwelen",
      clip: "Speelvideo zonder geluid. Een gestreept en een ingepakt juweel maken samen het bord leeg, daarna een eindbaaslevel.",
    },
    garden: {
      h: "Je sterren bouwen een tuin op",
      p: ["Met levels verdien je sterren, en daarmee herstel je fonteinen, bloembedden en bankjes. Groeit de tuin, dan komen er vlinders en zangvogels bij."],
      before: "Voor",
      after: "Na",
      altBefore: "De vervallen tuin in GemGame met een kapot bankje en een droge fontein",
      altAfter: "Dezelfde tuin hersteld, met rozen, een bewerkt bankje en stromende fonteinen",
    },
    worlds: {
      h: "55 levels, vijf werelden, vijf wachters",
      p: ["De campagne loopt van het Living Conservatory tot het Heart of the Void. Aan het eind van elke wereld staat een wachter die terugvecht als hij zwakker wordt. Versla hem en de wereld blijft voorgoed wakker."],
      altWorlds: "Kaart van de vijfde wereld in GemGame, Heart of the Void",
      altGuardian: "Eindbaaslevel in GemGame met een uil als wachter boven het bord",
    },
    modes: {
      h: "Voor kortere potjes",
      items: [
        ["Daily Star", "Elke dag een nieuw bord, voor iedereen hetzelfde en zonder levens te verbruiken."],
        ["Relic Run", "Kies een kracht en neem hem mee over vijf borden."],
        ["Weekend Gauntlet", "Eén fout en je ligt eruit. Open van vrijdag tot en met zondag."],
        ["Jewel Lab", "Oefen met speciale juwelen, zo vaak je wilt."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 puzzels waarin je paren verbindt, het bord kantelt en licht stuurt. Ze openen na level 8 en kosten geen levens."],
        ["Stained glass", "Wissel ruitjes om en herstel 15 glas-in-loodramen. Hang er daarna een op het beginscherm van het spel."],
      ],
    },
    free: {
      h: "Wat gratis hier betekent",
      p: [
        "Geen banners, geen reclamefilmpjes en geen bedrag om reclame weg te halen. De campagne en de tuin zijn gratis. Je hebt vijf levens. Win je, dan krijg je het gebruikte leven terug, en verloren levens komen elke 30 minuten één voor één terug.",
        "Wil je meer, dan is de Complete Collection een eenmalige, blijvende aankoop met extra beloningen en 50 moeilijke puzzels. Muntpakketten zijn ook optioneel.",
      ],
    },
    voiceover: {
      h: "Te spelen met VoiceOver",
      p: ["Elk juweel en elk obstakel heeft een gesproken label, in het Engels, en na elke zet hoor je een korte samenvatting. Blinde spelers hebben meebepaald hoe dat klinkt."],
    },
    faq: {
      h: "Veelgestelde vragen",
      items: [
        ["Is GemGame in het Nederlands?", "Nog niet. Het spel is in het Engels, maar de regels begrijp je door naar het bord te kijken."],
        ["Kan ik zonder internet spelen?", "Ja. De basispuzzels en de tuin werken offline. Voor aankopen en Game Center heb je verbinding nodig."],
        ["Is er een Android-versie?", "Nee. GemGame staat in de App Store voor iPhone."],
      ],
    },
    close: "Maak je eerste kettingreactie",
    guides: "Uitleg",
    guidesNote: "in het Engels",
    languages: "Talen",
    support: "Hulp",
    privacy: "Privacy",
    termsLink: "Voorwaarden",
  },
  {
    slug: "pl",
    lang: "pl",
    ogLocale: "pl_PL",
    name: "Polski",
    title: "GemGame: gra match 3 bez reklam na iPhone’a",
    description:
      "GemGame to darmowa gra match 3 na iPhone’a, bez reklam. Łącz klejnoty, wywołuj kaskady i odbuduj ogród. Główne łamigłówki działają offline.",
    skip: "Przejdź do treści",
    h1: ["Spokojna gra match 3", "bez reklam"],
    lead: "Zamieniaj klejnoty, wywołuj kaskady i przywróć życie zrujnowanemu ogrodowi. Główne łamigłówki działają offline i nic nie przerywa kolejnego ruchu.",
    cta: "Pobierz GemGame z App Store",
    terms: "Za darmo na iPhone’a z systemem iOS 18 lub nowszym. Zakupy są opcjonalne. Gra jest po angielsku.",
    match: {
      h: "Połącz trzy, a potem celuj wyżej",
      p: [
        "Zamień miejscami dwa sąsiednie klejnoty, żeby ułożyć trzy w linii. Cztery w linii tworzą klejnot w paski, który czyści rząd lub kolumnę. Pięć w kształcie L lub T tworzy klejnot owinięty, pięć w linii tęczowy, a kwadrat z czterech kometę.",
        "Potem zamień ze sobą dwa takie klejnoty specjalne. Każdy poziom ma określoną liczbę ruchów i żadnego odliczania, więc możesz spokojnie pomyśleć.",
      ],
      alt: "Plansza GemGame w trakcie kaskady, z mnożnikiem 3,5 nad klejnotami",
      clip: "Nagranie z gry, bez dźwięku. Klejnot w paski i klejnot owinięty razem czyszczą planszę, potem poziom z bossem.",
    },
    garden: {
      h: "Twoje gwiazdki odbudowują ogród",
      p: ["Za ukończone poziomy dostajesz gwiazdki, a za nie naprawiasz fontanny, rabaty i ławki. Gdy ogród rośnie, przylatują motyle i ptaki."],
      before: "Przed",
      after: "Po",
      altBefore: "Zrujnowany ogród w GemGame z połamaną ławką i suchą fontanną",
      altAfter: "Ten sam ogród po odbudowie, z różami, rzeźbioną ławką i działającymi fontannami",
    },
    worlds: {
      h: "55 poziomów, pięć światów, pięciu strażników",
      p: ["Kampania prowadzi od Living Conservatory do Heart of the Void. Na końcu każdego świata czeka strażnik, który broni się, gdy słabnie. Pokonaj go, a ten świat przebudzi się na dobre."],
      altWorlds: "Mapa piątego świata GemGame, Heart of the Void",
      altGuardian: "Poziom z bossem w GemGame, z sową strażniczką nad planszą",
    },
    modes: {
      h: "Na krótszą chwilę",
      items: [
        ["Daily Star", "Codziennie nowa plansza, taka sama dla wszystkich i bez utraty żyć."],
        ["Relic Run", "Wybierz moc i przejdź z nią pięć plansz."],
        ["Weekend Gauntlet", "Drabinka do pierwszej porażki, od piątku do niedzieli."],
        ["Jewel Lab", "Ćwicz z klejnotami specjalnymi bez limitu prób."],
        ["Lightlines, Eclipse, Orbit, Lanterns", "85 łamigłówek: łączysz pary, przechylasz planszę i kierujesz światłem. Otwierają się po poziomie 8 i nie zabierają żyć."],
        ["Stained glass", "Zamieniaj szybki miejscami, odnów 15 witraży i powieś jeden na ekranie głównym gry."],
      ],
    },
    free: {
      h: "Co tu znaczy „za darmo”",
      p: [
        "Nie ma banerów, filmów reklamowych ani opłaty za usunięcie reklam. Kampania i ogród są darmowe. Masz pięć żyć. Po wygranej odzyskujesz to zużyte, a stracone wracają po jednym co 30 minut.",
        "Jeśli chcesz więcej, Complete Collection to jednorazowy, stały zakup z dodatkowymi nagrodami i 50 trudnymi łamigłówkami. Pakiety monet też są opcjonalne.",
      ],
    },
    voiceover: {
      h: "Można grać z VoiceOver",
      p: ["Każdy klejnot i każda przeszkoda mają etykietę czytaną po angielsku, a po każdym ruchu słychać krótkie podsumowanie. Niewidomi gracze pomogli ustalić, jak to brzmi."],
    },
    faq: {
      h: "Częste pytania",
      items: [
        ["Czy GemGame jest po polsku?", "Jeszcze nie. Gra jest po angielsku, ale zasady widać na planszy."],
        ["Czy można grać bez internetu?", "Tak. Główne łamigłówki i ogród działają offline. Zakupy i Game Center wymagają połączenia."],
        ["Czy jest wersja na Androida?", "Nie. GemGame jest w App Store na iPhone’a."],
      ],
    },
    close: "Wywołaj pierwszą kaskadę",
    guides: "Poradniki",
    guidesNote: "po angielsku",
    languages: "Języki",
    support: "Pomoc",
    privacy: "Prywatność",
    termsLink: "Warunki",
  },
  {
    slug: "ja",
    lang: "ja",
    ogLocale: "ja_JP",
    name: "日本語",
    title: "GemGame：広告なしの3マッチパズル（iPhone）",
    description:
      "GemGameは、広告なしで遊べる無料のiPhone向け3マッチパズルです。宝石をそろえて連鎖を起こし、荒れた庭を直していきます。メインのパズルはオフラインで遊べます。",
    skip: "本文へ移動",
    h1: ["広告なしで、ゆっくり", "3マッチパズル"],
    lead: "宝石を入れ替えて連鎖を起こし、荒れた庭をよみがえらせるゲームです。メインのパズルはオフラインで遊べて、途中で広告が入ることはありません。",
    cta: "App StoreでGemGameを入手",
    terms: "iOS 18以降のiPhoneで無料。アプリ内課金は任意です。ゲーム内の表示は英語です。",
    match: {
      h: "3つそろえて、もっと大きな連鎖へ",
      p: [
        "となり合う宝石を入れ替えて、3つ並べると消えます。4つ並べると、縦か横の1列を消すストライプの宝石ができます。L字やT字に5つでラップの宝石、一直線に5つでレインボー、2×2の正方形でコメットになります。",
        "できた特別な宝石どうしを入れ替えると、さらに大きく消えます。各レベルは手数制で、カウントダウンはありません。じっくり考えて大丈夫です。",
      ],
      alt: "連鎖中のGemGameの盤面。宝石の上に3.5倍の表示が出ている",
      clip: "ゲーム映像（音声なし）。2つの特別な宝石が盤面を一気に消し、続いてボスのレベルが映る",
    },
    garden: {
      h: "集めた星で庭を直す",
      p: ["レベルをクリアすると星がもらえます。星を使って噴水や花壇、ベンチを直していくと、蝶や小鳥がやってきます。"],
      before: "修復前",
      after: "修復後",
      altBefore: "壊れたベンチと水のない噴水がある、荒れたGemGameの庭",
      altAfter: "バラの花壇とベンチ、水の流れる噴水が戻った同じ庭",
    },
    worlds: {
      h: "55レベル、5つの世界、5体のガーディアン",
      p: ["Living ConservatoryからHeart of the Voidまで進みます。各世界の最後にはガーディアンが待っていて、弱ると反撃してきます。倒すと、その世界は目覚めたままになります。"],
      altWorlds: "GemGameの5つ目の世界、Heart of the Voidのマップ",
      altGuardian: "フクロウのガーディアンが盤面の上にいるGemGameのボスレベル",
    },
    modes: {
      h: "短い時間で遊ぶなら",
      items: [
        ["Daily Star", "毎日1つ、全員同じ盤面。ライフは減りません。"],
        ["Relic Run", "能力を1つ選び、5つの盤面に挑みます。"],
        ["Weekend Gauntlet", "金曜から日曜だけ開く、負けたら終わりの勝ち抜き戦。"],
        ["Jewel Lab", "特別な宝石を何度でも練習できます。"],
        ["Lightlines, Eclipse, Orbit, Lanterns", "ペアをつなぐ、盤面を傾ける、光を導く。全85問で、レベル8クリア後に遊べます。ライフは減りません。"],
        ["Stained glass", "ガラスを入れ替えて15枚のステンドグラスを修復。気に入った1枚をゲームのホーム画面に飾れます。"],
      ],
    },
    free: {
      h: "無料で遊べる範囲",
      p: [
        "バナーも動画広告も、広告を消すための課金もありません。キャンペーンと庭は無料です。ライフは5つ。クリアすれば使ったライフが戻り、失ったライフは30分に1つ回復します。",
        "もっと遊びたい方には、買い切りのComplete Collectionがあります。追加の報酬と、ハードモードのパズル50問が含まれます。コインの購入も任意です。",
      ],
    },
    voiceover: {
      h: "VoiceOverで遊べます",
      p: ["宝石と障害物には英語の読み上げラベルがあり、1手ごとに結果がまとめて読み上げられます。読み上げ方には、目の見えないプレイヤーの意見が生かされています。"],
    },
    faq: {
      h: "よくある質問",
      items: [
        ["日本語に対応していますか？", "まだ対応していません。表示は英語ですが、ルールは盤面を見ればわかります。"],
        ["オフラインで遊べますか？", "はい。メインのパズルと庭の修復はオフラインで遊べます。購入とGame Centerには通信が必要です。"],
        ["Android版はありますか？", "ありません。iPhone向けにApp Storeで配信しています。"],
      ],
    },
    close: "最初の連鎖を起こそう",
    guides: "ガイド",
    guidesNote: "英語",
    languages: "言語",
    support: "サポート",
    privacy: "プライバシー",
    termsLink: "利用規約",
  },
];

export const homePath = (home: Pick<HomeCopy, "slug">) =>
  home.slug ? `/gemgame/${home.slug}` : "/gemgame";

/** hreflang set for the landing page. The English page is also the default. */
export const homeAlternates = () => [
  ...HOMES.map((h) => ({ lang: h.lang, href: GEMGAME_SITE + homePath(h) })),
  { lang: "x-default", href: `${GEMGAME_SITE}/gemgame` },
];

/** The game as a schema.org entity. No rating is claimed. */
export const gameSchema = (description: string) => ({
  "@type": ["VideoGame", "MobileApplication"],
  "@id": `${GEMGAME_SITE}/gemgame#game`,
  name: GEMGAME_NAME,
  alternateName: "GemGame",
  description,
  url: `${GEMGAME_SITE}/gemgame`,
  sameAs: [GEMGAME_STORE],
  installUrl: GEMGAME_STORE,
  applicationCategory: "GameApplication",
  genre: ["Match 3", "Puzzle"],
  gamePlatform: "iPhone",
  operatingSystem: "iOS 18.0 or later",
  playMode: "SinglePlayer",
  inLanguage: "en",
  image: GEMGAME_SITE + GEMGAME_OG,
  screenshot: Object.values(SHOTS).map((s) => GEMGAME_SITE + s.src),
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP", url: GEMGAME_STORE },
  author: { "@id": `${GEMGAME_SITE}/#person` },
});

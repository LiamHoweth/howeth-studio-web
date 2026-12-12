export const elevenwardLocales = ["en", "es", "pt-br", "fr"] as const;
export type ElevenwardLocale = (typeof elevenwardLocales)[number];

export function isElevenwardLocale(value: string): value is ElevenwardLocale {
  return elevenwardLocales.includes(value as ElevenwardLocale);
}

export function elevenwardLanguageTag(locale: ElevenwardLocale): string {
  return locale === "pt-br" ? "pt-BR" : locale;
}

type Copy = {
  language: string;
  title: string;
  subtitle: string;
  intro: string;
  primaryAction: string;
  secondaryAction: string;
  appStoreAction: string;
  updateNotice: string;
  purchaseTitle: string;
  purchases: Array<[string, string]>;
  purchaseNote: string;
  pillars: Array<[string, string]>;
  loopTitle: string;
  loop: string[];
  worldTitle: string;
  worldBody: string;
  promiseTitle: string;
  promiseBody: string;
  supportTitle: string;
  supportBody: string;
  privacyTitle: string;
  privacyBody: string;
  deletionTitle: string;
  deletionBody: string;
  pressTitle: string;
  pressBody: string;
};

export const elevenwardCopy: Record<ElevenwardLocale, Copy> = {
  en: {
    language: "English",
    title: "Take the pitch. Decide the big moments.",
    subtitle: "3D Pro Player & Club Manager",
    intro: "Create your player and take the pitch in real-time 3D football matches. Thread your passes, aim your shot and decide the big moments. Then build a career that ends in the Hall of Fame.",
    primaryAction: "See the career",
    secondaryAction: "Contact support",
    appStoreAction: "Download on the App Store",
    updateNotice: "Elevenward 2.0: real-time 3D matches, played in landscape on iPhone and iPad. Every mode is free to play.",
    purchaseTitle: "Optional permanent passes.",
    purchases: [
      ["VIP Starter Pack", "1.5× development and income, five career slots instead of two, and premium cosmetics."],
      ["2× Development", "Doubles attribute development. Combines with VIP up to the 3× maximum."],
      ["2× Money", "Doubles positive income, including sponsor payouts. Combines with VIP up to the 3× maximum."],
      ["All-Access Pass", "3× development and income, five career slots, and premium cosmetics."],
    ],
    purchaseNote: "Four one-time purchases, and none of them is needed to play. Passes are not subscriptions. Boosts combine up to a maximum of 3×. The Store shows your storefront’s current price. Restore purchases through Store → Restore purchases using the same Apple Account. An internet connection is required for purchases and account features.",
    pillars: [
      ["Play the match", "Move, dribble, pass and shoot with touch controls made for iPhone and iPad. Choose who gets your pass, then aim with a target that shows your real accuracy."],
      ["Big moments", "Take penalties and direct free kicks with the same aim, power and curl. Play all 90 minutes, just the big moments, or skip to the result."],
      ["Your career", "Pick a position, a play style and your look. Train, earn upgrades, sign contracts, choose an agent, land sponsors and weigh offers from other clubs."],
      ["Your legacy", "Earn national team call-ups, collect awards and fill your trophy shelf. Follow every milestone on the Career Road, then retire into the Hall of Fame."],
    ],
    loopTitle: "From first touch to the Hall of Fame.",
    loop: ["Create your player", "Train and earn upgrades", "Play the match", "Sign contracts and sponsors", "Earn call-ups and awards", "Retire into the Hall of Fame"],
    worldTitle: "An original football world.",
    worldBody: "Every club, player and competition in Elevenward is fictional, and the game is not affiliated with any real league, club or player. Run your own club in Club Boss: set your lineup, formation and mentality, sign players, arrange loans, design your kit and crest, bring through youth academy talent and balance the books.",
    promiseTitle: "Every mode is free to play.",
    promiseBody: "Your career, Club Boss, Quick Match, Training Ground and the Daily Moment are all free to play. There are no ads and no subscriptions. Four optional one-time passes add permanent development and income boosts, extra career slots and cosmetics; none of them is needed to play.",
    supportTitle: "Elevenward support",
    supportBody: "For installation, careers, purchases, cloud saves, accessibility, or account help, email howethstudio@gmail.com with your app version, device, and the shortest steps that reproduce the issue.",
    privacyTitle: "Privacy by design",
    privacyBody: "Guest career saves stay on your device. Optional accounts add cloud backups, friends, and weekly challenges. Everything Elevenward collects is described below. Elevenward does not read your address book or request your precise location, camera, microphone, advertising identifier, or cross-app tracking data. There are no ads.",
    deletionTitle: "Delete your Elevenward account",
    deletionBody: "Use Settings → Account → Delete account in the app. This removes your server account, cloud backups, Hall of Fame backups, public rankings, and friends. Careers on your device stay playable, and purchases stay with your Apple ID. Local careers can be deleted separately from their career slot.",
    pressTitle: "Elevenward press kit",
    pressBody: "Elevenward is an original football career game from Beopity for iPhone and iPad. Elevenward 2.0 is rebuilt from the ground up, with real-time 3D matches played in landscape, a player career that ends in the Hall of Fame, and Club Boss. Every mode is free to play, with optional permanent passes.",
  },
  es: {
    language: "Español",
    title: "Salta al campo. Decide los grandes momentos.",
    subtitle: "Jugador 3D y mánager de club",
    intro: "Crea tu futbolista y salta al campo en partidos de fútbol en 3D en tiempo real. Elige el pase, apunta el disparo y decide los grandes momentos. Después, construye una carrera que termine en el Salón de la Fama.",
    primaryAction: "Ver la carrera",
    secondaryAction: "Contactar con soporte",
    appStoreAction: "Descargar en el App Store",
    updateNotice: "Elevenward 2.0: partidos en 3D en tiempo real, en horizontal, en iPhone y iPad. Todos los modos son gratis.",
    purchaseTitle: "Pases permanentes opcionales.",
    purchases: [
      ["Pack Inicial VIP", "1,5× desarrollo e ingresos, cinco espacios de carrera en lugar de dos y cosméticos prémium."],
      ["2× Desarrollo", "Duplica el desarrollo de atributos. Se combina con VIP hasta el máximo de 3×."],
      ["2× Dinero", "Duplica los ingresos positivos, incluidos los pagos de patrocinadores. Se combina con VIP hasta el máximo de 3×."],
      ["Pase Acceso Total", "3× desarrollo e ingresos, cinco espacios de carrera y cosméticos prémium."],
    ],
    purchaseNote: "Cuatro compras únicas, y ninguna es necesaria para jugar. Los pases no son suscripciones. Las mejoras se combinan hasta un máximo de 3×. La Tienda muestra el precio actual de tu tienda. Restaura las compras en Tienda → Restaurar compras con la misma cuenta de Apple. Las compras y las funciones de cuenta requieren conexión a internet.",
    pillars: [
      ["Juega el partido", "Muévete, regatea, pasa y dispara con controles táctiles pensados para iPhone y iPad. Elige quién recibe tu pase y apunta con una mira que muestra tu precisión real."],
      ["Grandes momentos", "Lanza penaltis y faltas directas con el mismo control de dirección, potencia y efecto. Juega los 90 minutos, solo los grandes momentos o ve directo al resultado."],
      ["Tu carrera", "Elige posición, estilo de juego y aspecto. Entrena, consigue mejoras, firma contratos, elige agente, consigue patrocinadores y estudia las ofertas de otros clubes."],
      ["Tu legado", "Gánate la convocatoria de la selección, colecciona premios y llena tu vitrina de trofeos. Sigue cada hito en el Camino de carrera y, al retirarte, entra en el Salón de la Fama."],
    ],
    loopTitle: "Del primer toque al Salón de la Fama.",
    loop: ["Crea tu jugador", "Entrena y consigue mejoras", "Juega el partido", "Firma contratos y patrocinios", "Gana convocatorias y premios", "Entra en el Salón de la Fama"],
    worldTitle: "Un mundo de fútbol original.",
    worldBody: "Todos los clubes, jugadores y competiciones de Elevenward son ficticios. El juego no está afiliado a ninguna liga, club ni jugador real. Dirige tu propio equipo en Jefe del club: define alineación, formación y mentalidad, ficha jugadores, cierra cesiones, diseña tu equipación y tu escudo, haz crecer la cantera y cuadra las cuentas.",
    promiseTitle: "Todos los modos son gratis.",
    promiseBody: "Tu carrera, Jefe del club, Partido rápido, Campo de entrenamiento y el Momento diario son gratis. No hay anuncios ni suscripciones. Cuatro pases opcionales de compra única añaden mejoras permanentes del desarrollo y los ingresos, espacios de carrera y cosméticos; ninguno es necesario para jugar.",
    supportTitle: "Soporte de Elevenward",
    supportBody: "Para ayuda con instalación, carreras, compras, nube, accesibilidad o cuenta, escribe a howethstudio@gmail.com con la versión, el dispositivo y los pasos del problema.",
    privacyTitle: "Privacidad desde el diseño",
    privacyBody: "Las partidas de invitado permanecen en el dispositivo. Las cuentas opcionales añaden copias de seguridad en la nube, amigos y desafíos semanales. Abajo se describe todo lo que recopila Elevenward. Elevenward no lee tu agenda ni solicita tu ubicación precisa, cámara, micrófono, identificador publicitario ni datos de rastreo entre aplicaciones. No hay anuncios.",
    deletionTitle: "Eliminar tu cuenta de Elevenward",
    deletionBody: "Usa Ajustes → Cuenta → Eliminar cuenta en la app. Se borrarán tu cuenta del servidor, las copias en la nube, las copias del Salón de la Fama, las clasificaciones públicas y los amigos. Las carreras del dispositivo siguen siendo jugables y las compras siguen vinculadas a tu Apple ID. Puedes borrar las carreras locales por separado desde su espacio de carrera.",
    pressTitle: "Kit de prensa de Elevenward",
    pressBody: "Elevenward es un juego original de carrera futbolística de Beopity para iPhone y iPad. Elevenward 2.0 se ha rehecho desde cero, con partidos en 3D en tiempo real en horizontal, una carrera que termina en el Salón de la Fama y el modo Jefe del club. Todos los modos son gratis, con pases permanentes opcionales.",
  },
  "pt-br": {
    language: "Português do Brasil",
    title: "Entre em campo. Decida os grandes momentos.",
    subtitle: "Futebol 3D: carreira de jogador e técnico",
    intro: "Crie seu jogador e entre em campo em partidas de futebol 3D em tempo real. Escolha o passe, mire o chute e decida os grandes momentos. Depois, construa uma carreira rumo ao Hall da Fama.",
    primaryAction: "Ver a carreira",
    secondaryAction: "Falar com o suporte",
    appStoreAction: "Baixar na App Store",
    updateNotice: "Elevenward 2.0: partidas em 3D em tempo real, na horizontal, no iPhone e no iPad. Todos os modos são gratuitos.",
    purchaseTitle: "Passes permanentes opcionais.",
    purchases: [
      ["Pacote Inicial VIP", "1,5× desenvolvimento e renda, cinco espaços de carreira em vez de dois e cosméticos premium."],
      ["2× Desenvolvimento", "Dobra o desenvolvimento de atributos. Combina com VIP até o máximo de 3×."],
      ["2× Dinheiro", "Dobra a renda positiva, incluindo pagamentos de patrocinadores. Combina com VIP até o máximo de 3×."],
      ["Passe Acesso Total", "3× desenvolvimento e renda, cinco espaços de carreira e cosméticos premium."],
    ],
    purchaseNote: "Quatro compras únicas, e nenhuma é necessária para jogar. Os passes não são assinaturas. Os bônus se combinam até o máximo de 3×. A Loja mostra o preço atual da sua loja. Restaure compras em Loja → Restaurar compras com a mesma Conta Apple. Compras e recursos de conta precisam de internet.",
    pillars: [
      ["Jogue a partida", "Mova-se, drible, passe e chute com controles de toque feitos para iPhone e iPad. Escolha quem recebe o passe e mire com um alvo que mostra sua precisão real."],
      ["Grandes momentos", "Cobre pênaltis e faltas diretas com o mesmo controle de direção, força e curva. Jogue os 90 minutos, só os grandes momentos ou pule direto para o resultado."],
      ["Sua carreira", "Escolha posição, estilo de jogo e visual. Treine, ganhe melhorias, assine contratos, escolha um agente, feche com patrocinadores e avalie propostas de outros clubes."],
      ["Seu legado", "Seja convocado para a seleção, ganhe prêmios e encha sua estante de troféus. Acompanhe cada marco no Caminho da carreira e pendure as chuteiras no Hall da Fama."],
    ],
    loopTitle: "Do primeiro toque ao Hall da Fama.",
    loop: ["Crie seu jogador", "Treine e ganhe melhorias", "Jogue a partida", "Assine contratos e patrocínios", "Ganhe convocações e prêmios", "Entre no Hall da Fama"],
    worldTitle: "Um universo de futebol original.",
    worldBody: "Todos os clubes, jogadores e competições do Elevenward são fictícios. O jogo não tem vínculo com nenhuma liga, clube ou jogador real. Comande seu próprio time no Chefe do clube: defina a escalação, a formação e a mentalidade, contrate jogadores, negocie empréstimos, crie o uniforme e o escudo, revele talentos da base e equilibre as finanças.",
    promiseTitle: "Todos os modos são gratuitos.",
    promiseBody: "Sua carreira, Chefe do clube, Partida rápida, Centro de treinamento e Momento do dia são gratuitos. Não há anúncios nem assinaturas. Quatro passes opcionais de compra única trazem bônus permanentes de desenvolvimento e renda, espaços de carreira e cosméticos; nenhum é necessário para jogar.",
    supportTitle: "Suporte do Elevenward",
    supportBody: "Para ajuda com instalação, carreiras, compras, nuvem, acessibilidade ou conta, envie um e-mail para howethstudio@gmail.com com versão, aparelho e passos do problema.",
    privacyTitle: "Privacidade desde o início",
    privacyBody: "Os saves de convidado ficam no aparelho. Contas opcionais acrescentam backups na nuvem, amigos e desafios semanais. Tudo o que o Elevenward coleta está descrito abaixo. O Elevenward não lê seus contatos nem solicita sua localização precisa, câmera, microfone, identificador de publicidade ou dados de rastreamento entre apps. Não há anúncios.",
    deletionTitle: "Excluir sua conta Elevenward",
    deletionBody: "Use Configurações → Conta → Excluir conta no app. Sua conta no servidor, os backups na nuvem, os backups do Hall da Fama, as classificações públicas e os amigos são removidos. As carreiras no aparelho continuam jogáveis, e as compras continuam vinculadas ao seu ID Apple. Você pode apagar as carreiras locais separadamente no espaço de carreira de cada uma.",
    pressTitle: "Kit de imprensa do Elevenward",
    pressBody: "Elevenward é um jogo original de carreira no futebol da Beopity para iPhone e iPad. O Elevenward 2.0 foi refeito do zero, com partidas 3D em tempo real na horizontal, uma carreira rumo ao Hall da Fama e o modo Chefe do clube. Todos os modos são gratuitos, com passes permanentes opcionais.",
  },
  fr: {
    language: "Français",
    title: "Entrez sur le terrain. Faites la différence.",
    subtitle: "Football 3D, joueur et manager",
    intro: "Créez votre joueur et entrez sur le terrain dans des matchs de foot en 3D en temps réel. Choisissez votre passe, visez juste et faites la différence dans les grands moments. Puis bâtissez une carrière qui mène au Panthéon.",
    primaryAction: "Voir la carrière",
    secondaryAction: "Contacter l’assistance",
    appStoreAction: "Télécharger dans l’App Store",
    updateNotice: "Elevenward 2.0 : des matchs en 3D en temps réel, en mode paysage, sur iPhone et iPad. Tous les modes sont gratuits.",
    purchaseTitle: "Pass permanents facultatifs.",
    purchases: [
      ["Pack Départ VIP", "1,5× progression et revenus, cinq emplacements de carrière au lieu de deux et des cosmétiques premium."],
      ["2× Progression", "Double la progression des attributs. Se combine avec VIP dans la limite de 3×."],
      ["2× Revenus", "Double les revenus positifs, y compris les versements des sponsors. Se combine avec VIP dans la limite de 3×."],
      ["Pass Accès Total", "3× progression et revenus, cinq emplacements de carrière et des cosmétiques premium."],
    ],
    purchaseNote: "Quatre achats uniques, dont aucun n’est nécessaire pour jouer. Les pass ne sont pas des abonnements. Les bonus se cumulent dans la limite de 3×. La Boutique affiche le prix actuel de votre boutique. Restaurez vos achats dans Boutique → Restaurer les achats avec le même compte Apple. Les achats et fonctions de compte nécessitent internet.",
    pillars: [
      ["Jouez le match", "Déplacez-vous, dribblez, passez et tirez avec des commandes tactiles pensées pour iPhone et iPad. Choisissez le destinataire de votre passe et visez avec une cible qui affiche votre précision réelle."],
      ["Grands moments", "Tirez les penaltys et les coups francs directs avec la même visée, la même puissance et le même effet qu’en jeu. Jouez les 90 minutes ou seulement les grands moments, ou passez directement au résultat."],
      ["Votre carrière", "Choisissez votre poste, votre style de jeu et votre look. Entraînez-vous, débloquez des améliorations, signez des contrats, choisissez un agent, décrochez des sponsors et étudiez les offres des autres clubs."],
      ["Votre héritage", "Gagnez votre place en sélection, remportez des trophées individuels et remplissez votre vitrine. Suivez chaque étape sur la Route de carrière, puis entrez au Panthéon à la fin de votre carrière."],
    ],
    loopTitle: "Du premier contrôle au Panthéon.",
    loop: ["Créer votre joueur", "S’entraîner et progresser", "Jouer le match", "Signer contrats et sponsors", "Gagner sélections et trophées", "Entrer au Panthéon"],
    worldTitle: "Un univers foot original.",
    worldBody: "Tous les clubs, joueurs et compétitions d’Elevenward sont fictifs. Le jeu n’est affilié à aucune ligue, aucun club ni aucun joueur réel. Devenez Patron du club : choisissez votre composition, votre schéma et votre mentalité, recrutez des joueurs, négociez des prêts, créez votre tenue et votre écusson, faites éclore les talents de l’académie et équilibrez les finances.",
    promiseTitle: "Tous les modes sont gratuits.",
    promiseBody: "Votre carrière, Patron du club, Match rapide, Centre d’entraînement et Moment du jour sont gratuits. Aucune publicité, aucun abonnement. Quatre pass facultatifs à achat unique ajoutent des bonus permanents de progression et de revenus, des emplacements de carrière et des cosmétiques ; aucun n’est nécessaire pour jouer.",
    supportTitle: "Assistance Elevenward",
    supportBody: "Pour toute aide concernant l’installation, les carrières, achats, sauvegardes, l’accessibilité ou le compte, écrivez à howethstudio@gmail.com avec la version, l’appareil et les étapes du problème.",
    privacyTitle: "La confidentialité dès la conception",
    privacyBody: "Les sauvegardes invitées restent sur l’appareil. Les comptes facultatifs ajoutent sauvegardes cloud, amis et défis hebdomadaires. Tout ce que collecte Elevenward est décrit ci-dessous. Elevenward ne lit pas votre carnet d’adresses et ne demande ni votre localisation précise, ni la caméra, ni le micro, ni l’identifiant publicitaire, ni de données de suivi entre applications. Aucune publicité.",
    deletionTitle: "Supprimer votre compte Elevenward",
    deletionBody: "Utilisez Réglages → Compte → Supprimer le compte dans l’app. Votre compte serveur, vos sauvegardes cloud, vos sauvegardes du Panthéon, vos classements publics et vos amis sont supprimés. Les carrières sur l’appareil restent jouables et les achats restent liés à votre compte Apple. Supprimez les carrières locales séparément depuis leur emplacement de carrière.",
    pressTitle: "Kit presse Elevenward",
    pressBody: "Elevenward est un jeu original de carrière dans le football signé Beopity, pour iPhone et iPad. Elevenward 2.0 a été entièrement reconstruit : matchs en 3D en temps réel en mode paysage, une carrière qui mène au Panthéon et le mode Patron du club. Tous les modes sont gratuits, avec des pass permanents facultatifs.",
  },
};

export type ElevenwardUiCopy = {
  skip: string;
  backToStudio: string;
  overview: string;
  career: string;
  world: string;
  fairPlay: string;
  support: string;
  privacy: string;
  press: string;
  deleteAccount: string;
  developmentStatus: string;
  platforms: string;
  scrollPrompt: string;
  careerEyebrow: string;
  careerTitle: string;
  loopEyebrow: string;
  worldEyebrow: string;
  promiseEyebrow: string;
  privacyAction: string;
  studioLine: string;
  stats: Array<[string, string]>;
  fairPoints: string[];
  preview: {
    week: string;
    minute: string;
    prompt: string;
    safe: string;
    safeChoice: string;
    balanced: string;
    balancedChoice: string;
    bold: string;
    boldChoice: string;
    factors: string[];
    commit: string;
  };
};

export const elevenwardUiCopy: Record<ElevenwardLocale, ElevenwardUiCopy> = {
  en: {
    skip: "Skip to main content",
    backToStudio: "Beopity home",
    overview: "Overview",
    career: "Career",
    world: "World",
    fairPlay: "Fair play",
    support: "Support",
    privacy: "Privacy",
    press: "Press",
    deleteAccount: "Delete account",
    developmentStatus: "Available on the App Store",
    platforms: "iPhone and iPad",
    scrollPrompt: "Explore the career",
    careerEyebrow: "Real-time 3D football",
    careerTitle: "Every big moment is yours to decide.",
    loopEyebrow: "The career road",
    worldEyebrow: "A living football world",
    promiseEyebrow: "Fair by design",
    privacyAction: "Read the privacy promise",
    studioLine: "An original game by Beopity",
    stats: [["3D", "real-time matches"], ["90′", "or just the big moments"], ["Free", "every mode"], ["0", "ads"]],
    fairPoints: ["No ads", "No subscriptions", "Every mode free to play", "Optional permanent boosts"],
    preview: {
      week: "Week 7 of 18",
      minute: "67′ · Level at 1–1",
      prompt: "The ball drops at the edge of the box.",
      safe: "Lower risk",
      safeChoice: "Lay it off",
      balanced: "Balanced",
      balancedChoice: "Shift and shoot",
      bold: "Higher risk",
      boldChoice: "Hit it first time",
      factors: ["Technique 68", "Fitness 81", "Opponent −4"],
      commit: "Commit decision",
    },
  },
  es: {
    skip: "Saltar al contenido principal",
    backToStudio: "Inicio de Beopity",
    overview: "Resumen",
    career: "Carrera",
    world: "Mundo",
    fairPlay: "Juego limpio",
    support: "Soporte",
    privacy: "Privacidad",
    press: "Prensa",
    deleteAccount: "Eliminar cuenta",
    developmentStatus: "Disponible en el App Store",
    platforms: "iPhone y iPad",
    scrollPrompt: "Explorar la carrera",
    careerEyebrow: "Fútbol 3D en tiempo real",
    careerTitle: "Cada gran momento lo decides tú.",
    loopEyebrow: "El camino de carrera",
    worldEyebrow: "Un mundo futbolístico vivo",
    promiseEyebrow: "Justo por diseño",
    privacyAction: "Leer la promesa de privacidad",
    studioLine: "Un juego original de Beopity",
    stats: [["3D", "partidos en tiempo real"], ["90′", "o solo los grandes momentos"], ["Gratis", "todos los modos"], ["0", "anuncios"]],
    fairPoints: ["Sin anuncios", "Sin suscripciones", "Todos los modos gratis", "Mejoras permanentes opcionales"],
    preview: {
      week: "Jornada 7 de 18",
      minute: "67′ · Empate 1–1",
      prompt: "El balón cae al borde del área.",
      safe: "Menor riesgo",
      safeChoice: "Tocar de cara",
      balanced: "Equilibrado",
      balancedChoice: "Hacerse hueco y tirar",
      bold: "Mayor riesgo",
      boldChoice: "Rematar de primera",
      factors: ["Técnica 68", "Forma 81", "Rival −4"],
      commit: "Confirmar decisión",
    },
  },
  "pt-br": {
    skip: "Ir para o conteúdo principal",
    backToStudio: "Início da Beopity",
    overview: "Visão geral",
    career: "Carreira",
    world: "Mundo",
    fairPlay: "Jogo justo",
    support: "Suporte",
    privacy: "Privacidade",
    press: "Imprensa",
    deleteAccount: "Excluir conta",
    developmentStatus: "Disponível na App Store",
    platforms: "iPhone e iPad",
    scrollPrompt: "Explorar a carreira",
    careerEyebrow: "Futebol 3D em tempo real",
    careerTitle: "Cada grande momento é decisão sua.",
    loopEyebrow: "O caminho da carreira",
    worldEyebrow: "Um mundo vivo do futebol",
    promiseEyebrow: "Justo desde o início",
    privacyAction: "Ler o compromisso de privacidade",
    studioLine: "Um jogo original da Beopity",
    stats: [["3D", "partidas em tempo real"], ["90′", "ou só os grandes momentos"], ["Grátis", "todos os modos"], ["0", "anúncios"]],
    fairPoints: ["Sem anúncios", "Sem assinaturas", "Todos os modos gratuitos", "Bônus permanentes opcionais"],
    preview: {
      week: "Rodada 7 de 18",
      minute: "67′ · Empate em 1–1",
      prompt: "A bola sobra na entrada da área.",
      safe: "Menor risco",
      safeChoice: "Tocar de lado",
      balanced: "Equilibrado",
      balancedChoice: "Abrir espaço e chutar",
      bold: "Maior risco",
      boldChoice: "Finalizar de primeira",
      factors: ["Técnica 68", "Preparo 81", "Adversário −4"],
      commit: "Confirmar decisão",
    },
  },
  fr: {
    skip: "Aller au contenu principal",
    backToStudio: "Accueil Beopity",
    overview: "Aperçu",
    career: "Carrière",
    world: "Monde",
    fairPlay: "Jeu équitable",
    support: "Assistance",
    privacy: "Confidentialité",
    press: "Presse",
    deleteAccount: "Supprimer le compte",
    developmentStatus: "Disponible dans l’App Store",
    platforms: "iPhone et iPad",
    scrollPrompt: "Explorer la carrière",
    careerEyebrow: "Football 3D en temps réel",
    careerTitle: "Chaque grand moment se joue entre vos mains.",
    loopEyebrow: "La route de carrière",
    worldEyebrow: "Un monde du football vivant",
    promiseEyebrow: "Équitable par conception",
    privacyAction: "Lire la promesse de confidentialité",
    studioLine: "Un jeu original de Beopity",
    stats: [["3D", "matchs en temps réel"], ["90′", "ou seulement les grands moments"], ["Gratuit", "tous les modes"], ["0", "publicité"]],
    fairPoints: ["Sans publicité", "Sans abonnement", "Tous les modes gratuits", "Bonus permanents facultatifs"],
    preview: {
      week: "Journée 7 sur 18",
      minute: "67′ · Égalité 1–1",
      prompt: "Le ballon retombe à l’entrée de la surface.",
      safe: "Risque réduit",
      safeChoice: "Remettre le ballon",
      balanced: "Équilibré",
      balancedChoice: "Se décaler et frapper",
      bold: "Risque élevé",
      boldChoice: "Frapper en première intention",
      factors: ["Technique 68", "Forme 81", "Adversaire −4"],
      commit: "Valider la décision",
    },
  },
};

export type ElevenwardDetails = {
  privacy: Array<[string, string]>;
  support: Array<[string, string]>;
  deletion: Array<[string, string]>;
  press: Array<[string, string]>;
  deletionForm: {
    title: string;
    body: string;
    accountId: string;
    code: string;
    submit: string;
    success: string;
    error: string;
  };
};

export const elevenwardDetails: Record<ElevenwardLocale, ElevenwardDetails> = {
  en: {
    privacy: [
      ["Friends and weekly challenges", "Optional online features store your friends list, the invite codes you create, friend requests, removals and blocks, and your weekly challenge entries and scores. Friends are added only with an invite code; Elevenward never reads your device contacts. Friend comparisons require both players to enable the separate comparison-sharing setting, which starts off."],
      ["Help and feedback", "Guests and signed-in players can send feedback from Settings → Account → Help and feedback. A submission contains the category and message you write, the app version and platform, and an optional contact email or support code. Diagnostics such as area, language, save format, rules and content versions, error code, and backup status are shown on the form and attached only if you leave them included. Nothing is sent until you tap Send. Submissions are used to investigate and respond to support requests. You can also choose to share a copy of a damaged save with support through the system share sheet."],
      ["Sharing and reviews", "Sharing a career card is voluntary. Your selected player name, fictional club, position, character artwork and career statistics can appear in the shared card. The sharing app handles it under its own policy. Studio links open a browser only when selected. Previous Apple review-prompt date and version are stored locally; Elevenward does not know whether you post a review."],
      ["Content updates", "When online, Elevenward can check a public manifest and download verified football-world content without an account. This content check does not upload a career save. Active careers keep their existing world definition."],
      ["Guest careers", "Career snapshots and the recovery journal stay on your device. A guest sends no career save to Beopity."],
      ["Optional accounts", "Optional Apple or Google sign-in uses the provider’s account identifier. Sign in with Apple does not request your name or email address. Google sign-in provides your Google account email address, which is stored with your account. Elevenward does not store your name from either provider. Accounts can synchronize versioned career snapshots, private Hall of Fame archives, purchase entitlements, and sharing and analytics preferences."],
      ["Install identifier", "The app creates a random identifier for each installation and sends it with requests to Elevenward’s online services to keep sessions tied to that installation. When you sign in, it is linked to your account. It is not Apple’s advertising identifier (IDFA) or identifier for vendors (IDFV), and it is not used for advertising or tracking."],
      ["Public leaderboards", "New signed-in accounts publish a career score and position after cloud sync unless sharing is turned off. Existing accounts start private until you enable sharing. This account setting carries across devices; turning it off removes your entries. Your career name stays private. You may claim one moderated public username or use a generated alias; other players can report a username and hide it on their device."],
      ["Purchases", "Apple or Google and RevenueCat process purchases and verification. RevenueCat uses an app purchase identifier for guests and the Elevenward account identifier when signed in. Purchase history and entitlement information support functionality and purchase analytics. RevenueCat’s automatic device-identifier collection is turned off. Elevenward does not store payment-card details."],
      ["Analytics", "First-party usage analytics stay off until you choose Allow usage analytics. They are sent only for signed-in players who meet the age requirement, never for players under 13, and cover limited play activity such as opening the game and completing a career week. These events are linked to your account identifier; they are not anonymous. Unity Analytics and Unity crash and performance reporting are turned off. No advertising, third-party analytics, or cross-app tracking is used."],
      ["Retention and deletion", "Deleting your account removes sign-in identities, sessions, cloud backups, Hall of Fame backups, leaderboard entries, friends, entitlement cache, and consent records. Careers on your device stay playable, and purchases stay with your Apple ID and can be restored. Store transaction records remain with the storefront where required."],
      ["Contact", "Privacy questions: howethstudio@gmail.com."],
    ],
    support: [
      ["Career will not load", "Do not reinstall first. Restart the device, reopen your career slots, and include the support code or recovery message shown by the app when contacting support."],
      ["Restore a purchase", "Open Store → Restore purchases. Use the same storefront account that made the purchase. Each optional pass is a permanent purchase; current prices and availability are shown in the Store."],
      ["Cloud conflict", "Elevenward preserves both versions. Compare their club, season, week, and revision, then explicitly choose which version continues."],
      ["Contact", "Email howethstudio@gmail.com or use Settings → Account → Help and feedback in the app. Include the app version and shortest reproduction steps. Never send a password, identity token, or purchase credential."],
    ],
    deletion: [
      ["Delete in the app", "Open Settings → Account and tap Delete account at the bottom. Review what will be deleted, then confirm with Delete my account. The action cannot be undone."],
      ["Delete with a code", "Earlier app versions can request a six-digit deletion code while you are signed in. Enter the account ID and code below before the code expires. If you cannot use the app, email howethstudio@gmail.com for help."],
      ["Local careers", "Guest careers are not on our server. Delete them from their career slot in the app or erase the app’s local data in device settings."],
    ],
    press: [
      ["Fact sheet", "Genre: football career game with real-time 3D matches, played in landscape. Available on iPhone and iPad. Elevenward 2.0 is rebuilt from the ground up. Every mode is free to play; optional Sign in with Apple or Google adds the Weekly challenge table, friends with invite codes, rankings and cloud backup."],
      ["Launch languages", "English, Spanish, Brazilian Portuguese, and French."],
      ["Business model", "Every mode is free to play. Four optional one-time purchases add permanent boosts: VIP Starter Pack (1.5× development and income, five career slots instead of two, premium cosmetics), 2× Development, 2× Money (including sponsor payouts) and All-Access Pass (3× development and income, five career slots, premium cosmetics). Boosts combine up to a maximum of 3×. Passes are not subscriptions."],
      ["Press contact", "howethstudio@gmail.com"],
    ],
    deletionForm: { title: "Confirm account deletion", body: "This permanently erases the matching Elevenward cloud account.", accountId: "Account ID", code: "Six-digit code", submit: "Delete account permanently", success: "The account was deleted.", error: "The code is invalid or expired. Request a new code in the app." },
  },
  es: {
    privacy: [
      ["Amigos y desafíos semanales", "Las funciones en línea opcionales guardan tu lista de amigos, los códigos de invitación que creas, las solicitudes de amistad, las eliminaciones y los bloqueos, además de tus participaciones y puntuaciones en los desafíos semanales. Solo se añaden amigos con un código de invitación; Elevenward nunca lee los contactos del dispositivo. Las comparaciones requieren que ambos jugadores activen la opción independiente de compartir comparaciones, desactivada al principio."],
      ["Ayuda y comentarios", "Los invitados y los jugadores con cuenta pueden enviar comentarios desde Ajustes → Cuenta → Ayuda y comentarios. Cada envío incluye la categoría y el mensaje que escribes, la versión de la app y la plataforma, y un correo de contacto o código de soporte opcionales. El diagnóstico (área, idioma, formato de partida, versiones de reglas y contenido, código de error y estado de la copia de seguridad) se muestra en el formulario y solo se adjunta si lo mantienes incluido. No se envía nada hasta que tocas Enviar. Los envíos se usan para investigar y responder a solicitudes de soporte. También puedes compartir con soporte una copia de una partida dañada mediante el menú Compartir del sistema."],
      ["Compartir y reseñas", "Compartir una tarjeta de carrera es opcional. Puede mostrar el nombre elegido del jugador, club ficticio, posición, ilustración y estadísticas. La app elegida gestiona la tarjeta según su política. Los enlaces al estudio abren el navegador solo al seleccionarlos. La fecha y versión del aviso de reseña de Apple se guardan localmente; Elevenward no sabe si publicas una reseña."],
      ["Actualizaciones de contenido", "Con conexión, Elevenward puede consultar un manifiesto público y descargar contenido futbolístico verificado sin cuenta. Esta consulta no sube partidas. Las carreras activas conservan su mundo existente."],
      ["Carreras de invitado", "Las partidas y el diario de recuperación permanecen en tu dispositivo. Un invitado no envía carreras a Beopity."],
      ["Cuentas opcionales", "El acceso opcional con Apple o Google usa el identificador de cuenta del proveedor. Iniciar sesión con Apple no solicita tu nombre ni tu correo. El acceso con Google proporciona el correo de tu cuenta de Google, que se guarda con tu cuenta. Elevenward no guarda tu nombre de ningún proveedor. La cuenta puede sincronizar partidas versionadas, archivos privados del Salón de la Fama, derechos de compra y preferencias de compartir y analítica."],
      ["Identificador de instalación", "La app crea un identificador aleatorio para cada instalación y lo envía con las solicitudes a los servicios en línea de Elevenward para mantener las sesiones vinculadas a esa instalación. Al iniciar sesión, se vincula a tu cuenta. No es el identificador publicitario de Apple (IDFA) ni el identificador de proveedor (IDFV), y no se usa para publicidad ni rastreo."],
      ["Clasificaciones públicas", "Las cuentas nuevas con sesión iniciada publican la puntuación y posición de una carrera tras sincronizarse, salvo si desactivas el uso compartido. Las cuentas existentes permanecen privadas hasta que lo actives. Esta opción de la cuenta se aplica en todos tus dispositivos; al desactivarla se retiran tus entradas. El nombre de tu carrera sigue siendo privado. Puedes elegir un nombre público moderado o usar un alias generado; otros jugadores pueden denunciar y ocultar un nombre en su dispositivo."],
      ["Compras", "Apple o Google y RevenueCat procesan compras y verificación. RevenueCat usa un identificador de compras para invitados y el identificador de cuenta de Elevenward al iniciar sesión. El historial y los derechos de compra sirven para el funcionamiento y la analítica de compras. La recopilación automática de identificadores del dispositivo de RevenueCat está desactivada. Elevenward no guarda datos de tarjetas."],
      ["Analítica", "Los datos de uso propios permanecen desactivados hasta que eliges Permitir datos de uso. Solo se envían para jugadores con sesión iniciada que cumplen el requisito de edad, nunca para menores de 13 años, y abarcan actividad de juego limitada, como abrir el juego o completar una semana de carrera. Estos eventos se vinculan al identificador de tu cuenta; no son anónimos. Unity Analytics y los informes de fallos y rendimiento de Unity están desactivados. No usamos publicidad, analítica de terceros ni rastreo entre aplicaciones."],
      ["Conservación y eliminación", "Eliminar la cuenta borra identidades de acceso, sesiones, copias en la nube, copias del Salón de la Fama, entradas de clasificación, amigos, derechos almacenados y consentimientos. Las carreras del dispositivo siguen siendo jugables y las compras siguen vinculadas a tu Apple ID, desde donde puedes restaurarlas. La tienda conserva los registros de transacciones exigidos."],
      ["Contacto", "Consultas de privacidad: howethstudio@gmail.com."],
    ],
    support: [
      ["La carrera no carga", "No reinstales primero. Reinicia el dispositivo, vuelve a abrir tus espacios de carrera e incluye el código de soporte o el mensaje de recuperación que muestra la app al contactar con soporte."],
      ["Restaurar una compra", "Abre Tienda → Restaurar compras con la misma cuenta de la tienda. Cada pase opcional es una compra permanente; la Tienda muestra el precio y la disponibilidad actuales."],
      ["Conflicto en la nube", "Elevenward conserva ambas versiones. Compara club, temporada, jornada y revisión y elige cuál continúa."],
      ["Contacto", "Escribe a howethstudio@gmail.com o usa Ajustes → Cuenta → Ayuda y comentarios en la app. Incluye la versión y los pasos mínimos. Nunca envíes contraseñas, tokens ni credenciales de compra."],
    ],
    deletion: [
      ["Eliminar en la app", "Abre Ajustes → Cuenta y toca Eliminar cuenta, al final de la pantalla. Revisa lo que se eliminará y confirma con Eliminar mi cuenta. No se puede deshacer."],
      ["Eliminar con un código", "Las versiones anteriores de la app permiten solicitar un código de eliminación de seis dígitos con la sesión iniciada. Introduce aquí el ID de cuenta y el código antes de que caduque. Si no puedes usar la app, escribe a howethstudio@gmail.com para pedir ayuda."],
      ["Carreras locales", "Las carreras de invitado no están en el servidor. Elimínalas desde su espacio de carrera en la app o borra los datos locales de la app en los ajustes del dispositivo."],
    ],
    press: [
      ["Ficha", "Juego de carrera futbolística con partidos en 3D en tiempo real, en horizontal. Disponible en iPhone y iPad. Elevenward 2.0 se ha rehecho desde cero. Todos los modos son gratis; el inicio de sesión opcional con Apple o Google añade la tabla del Desafío semanal, amigos con código de invitación, clasificaciones y copia de seguridad en la nube."],
      ["Idiomas de lanzamiento", "Inglés, español, portugués de Brasil y francés."],
      ["Modelo de negocio", "Todos los modos son gratis. Cuatro compras únicas opcionales añaden mejoras permanentes: Pack Inicial VIP (1,5× desarrollo e ingresos, cinco espacios de carrera en lugar de dos, cosméticos prémium), 2× Desarrollo, 2× Dinero (incluidos los pagos de patrocinadores) y Pase Acceso Total (3× desarrollo e ingresos, cinco espacios de carrera, cosméticos prémium). Las mejoras se combinan hasta un máximo de 3×. Los pases no son suscripciones."],
      ["Prensa", "howethstudio@gmail.com"],
    ],
    deletionForm: { title: "Confirmar la eliminación", body: "Esto borra para siempre la cuenta de Elevenward correspondiente.", accountId: "ID de cuenta", code: "Código de seis dígitos", submit: "Eliminar la cuenta para siempre", success: "La cuenta se ha eliminado.", error: "El código no es válido o ha caducado. Solicita uno nuevo en la app." },
  },
  "pt-br": {
    privacy: [
      ["Amigos e desafios semanais", "Recursos online opcionais guardam sua lista de amigos, os códigos de convite que você cria, pedidos de amizade, remoções e bloqueios, além das suas participações e pontuações nos desafios semanais. Amigos só são adicionados com um código de convite; o Elevenward nunca lê os contatos do aparelho. Comparações exigem que os dois jogadores ativem a opção independente de compartilhar comparações, desativada inicialmente."],
      ["Ajuda e feedback", "Convidados e jogadores com conta podem enviar feedback em Configurações → Conta → Ajuda e feedback. Cada envio inclui a categoria e a mensagem que você escreve, a versão do app e a plataforma, além de e-mail de contato ou código de suporte opcionais. O diagnóstico (área, idioma, formato do save, versões de regras e conteúdo, código de erro e status do backup) aparece no formulário e só é anexado se você o mantiver incluído. Nada é enviado até você tocar em Enviar. Os envios são usados para investigar e responder a pedidos de suporte. Você também pode compartilhar com o suporte uma cópia de um save danificado pela planilha de compartilhamento do sistema."],
      ["Compartilhamento e avaliações", "Compartilhar um cartão de carreira é opcional. Ele pode mostrar nome escolhido do jogador, clube fictício, posição, arte e estatísticas. O app escolhido trata o cartão segundo sua política. Links do estúdio abrem o navegador apenas quando selecionados. Data e versão do aviso de avaliação da Apple ficam salvas localmente; Elevenward não sabe se você publica uma avaliação."],
      ["Atualizações de conteúdo", "Online, Elevenward pode consultar um manifesto público e baixar conteúdo de futebol verificado sem conta. Essa consulta não envia saves. Carreiras ativas preservam o mundo existente."],
      ["Carreiras de convidado", "Os saves e o diário de recuperação ficam no aparelho. Um convidado não envia a carreira à Beopity."],
      ["Contas opcionais", "O acesso opcional com Apple ou Google usa o identificador da conta do provedor. Iniciar sessão com a Apple não solicita seu nome nem seu e-mail. O acesso com Google fornece o e-mail da sua conta Google, que é guardado com a sua conta. O Elevenward não guarda seu nome de nenhum dos provedores. A conta pode sincronizar saves versionados, arquivos privados do Hall da Fama, direitos de compra e preferências de compartilhamento e análise."],
      ["Identificador de instalação", "O app cria um identificador aleatório para cada instalação e o envia com as solicitações aos serviços online do Elevenward para manter as sessões vinculadas a essa instalação. Quando você entra na conta, ele fica vinculado a ela. Não é o identificador de publicidade da Apple (IDFA) nem o identificador de fornecedor (IDFV), e não é usado para publicidade nem rastreamento."],
      ["Rankings públicos", "Novas contas conectadas publicam a pontuação e a posição da carreira após a sincronização, a menos que o compartilhamento seja desativado. Contas existentes permanecem privadas até que você o ative. Essa opção da conta vale em todos os seus aparelhos; ao desativá-la, suas entradas são removidas. O nome da carreira permanece privado. Você pode escolher um nome público moderado ou usar um apelido gerado; outros jogadores podem denunciar e ocultar um nome no aparelho."],
      ["Compras", "Apple ou Google e RevenueCat processam compras e verificação. RevenueCat usa um identificador de compras para convidados e o identificador da conta Elevenward após o acesso. Histórico e direitos de compra servem ao funcionamento e à análise de compras. A coleta automática de identificadores do aparelho pelo RevenueCat está desativada. Elevenward não guarda dados de cartão."],
      ["Análises", "Os dados de uso próprios ficam desativados até você escolher Permitir dados de uso. Eles só são enviados por jogadores conectados que atendem ao requisito de idade, nunca por menores de 13 anos, e abrangem atividade de jogo limitada, como abrir o jogo ou concluir uma semana de carreira. Esses eventos ficam vinculados ao identificador da sua conta; não são anônimos. O Unity Analytics e os relatórios de falhas e desempenho da Unity estão desativados. Não há publicidade, análises de terceiros nem rastreamento entre apps."],
      ["Retenção e exclusão", "Excluir a conta remove identidades de acesso, sessões, backups na nuvem, backups do Hall da Fama, entradas nos rankings, amigos, direitos em cache e consentimentos. As carreiras no aparelho continuam jogáveis, e as compras continuam vinculadas ao seu ID Apple, onde podem ser restauradas. A loja mantém os registros de transações quando exigido."],
      ["Contato", "Dúvidas sobre privacidade: howethstudio@gmail.com."],
    ],
    support: [
      ["A carreira não abre", "Não reinstale primeiro. Reinicie o aparelho, abra novamente seus espaços de carreira e informe ao suporte o código de suporte ou a mensagem de recuperação mostrada pelo app."],
      ["Restaurar uma compra", "Abra Loja → Restaurar compras com a mesma conta da loja. Cada passe opcional é uma compra permanente; a Loja mostra o preço e a disponibilidade atuais."],
      ["Conflito na nuvem", "Elevenward preserva as duas versões. Compare clube, temporada, rodada e revisão e escolha qual deve continuar."],
      ["Contato", "Envie e-mail para howethstudio@gmail.com ou use Configurações → Conta → Ajuda e feedback no app. Informe a versão e os passos mínimos. Nunca envie senha, token ou credencial de compra."],
    ],
    deletion: [
      ["Excluir no app", "Abra Configurações → Conta e toque em Excluir conta, no fim da tela. Confira o que será excluído e confirme em Excluir minha conta. A ação não pode ser desfeita."],
      ["Excluir com um código", "Versões anteriores do app permitem solicitar um código de exclusão de seis dígitos com a conta conectada. Informe abaixo o ID da conta e o código antes do vencimento. Se não conseguir usar o app, envie um e-mail para howethstudio@gmail.com para pedir ajuda."],
      ["Carreiras locais", "Carreiras de convidado não ficam no servidor. Apague-as no espaço de carreira de cada uma no app ou remova os dados locais do app nas configurações do aparelho."],
    ],
    press: [
      ["Ficha técnica", "Jogo de carreira no futebol com partidas 3D em tempo real, na horizontal. Disponível no iPhone e iPad. O Elevenward 2.0 foi refeito do zero. Todos os modos são gratuitos; o login opcional pela Apple ou pelo Google traz a tabela do Desafio semanal, amigos com código de convite, rankings e backup na nuvem."],
      ["Idiomas de lançamento", "Inglês, espanhol, português do Brasil e francês."],
      ["Modelo de negócio", "Todos os modos são gratuitos. Quatro compras únicas opcionais trazem bônus permanentes: Pacote Inicial VIP (1,5× desenvolvimento e renda, cinco espaços de carreira em vez de dois, cosméticos premium), 2× Desenvolvimento, 2× Dinheiro (incluindo pagamentos de patrocinadores) e Passe Acesso Total (3× desenvolvimento e renda, cinco espaços de carreira, cosméticos premium). Os bônus se combinam até o máximo de 3×. Os passes não são assinaturas."],
      ["Imprensa", "howethstudio@gmail.com"],
    ],
    deletionForm: { title: "Confirmar exclusão da conta", body: "Isso apaga permanentemente a conta Elevenward correspondente.", accountId: "ID da conta", code: "Código de seis dígitos", submit: "Excluir a conta permanentemente", success: "A conta foi excluída.", error: "O código é inválido ou expirou. Solicite um novo código no app." },
  },
  fr: {
    privacy: [
      ["Amis et défis hebdomadaires", "Les fonctions en ligne facultatives conservent votre liste d’amis, les codes d’invitation que vous créez, les demandes d’ami, les retraits et les blocages, ainsi que vos participations et scores aux défis hebdomadaires. Les amis s’ajoutent uniquement avec un code d’invitation ; Elevenward ne lit jamais les contacts de l’appareil. Les comparaisons exigent que les deux joueurs activent le réglage indépendant de partage des comparaisons, désactivé au départ."],
      ["Aide et commentaires", "Invités et joueurs connectés peuvent envoyer un commentaire depuis Réglages → Compte → Aide et commentaires. Chaque envoi contient la catégorie et le message que vous rédigez, la version de l’app et la plateforme, ainsi qu’un e-mail de contact ou un code d’assistance facultatifs. Les diagnostics (zone, langue, format de sauvegarde, versions des règles et du contenu, code d’erreur et état de la sauvegarde cloud) sont affichés dans le formulaire et joints uniquement si vous les laissez inclus. Rien n’est envoyé avant que vous touchiez Envoyer. Les envois servent à examiner les demandes d’assistance et à y répondre. Vous pouvez aussi partager avec l’assistance une copie d’une sauvegarde endommagée via la feuille de partage du système."],
      ["Partage et avis", "Partager une carte de carrière est facultatif. Elle peut afficher nom choisi du joueur, club fictif, poste, visuel et statistiques. L’application choisie traite la carte selon sa politique. Les liens du studio ouvrent un navigateur uniquement après sélection. Date et version de l’invite d’avis Apple sont conservées localement ; Elevenward ne sait pas si vous publiez un avis."],
      ["Mises à jour du contenu", "En ligne, Elevenward peut consulter un manifeste public et télécharger du contenu de football vérifié sans compte. Cette consultation n’envoie pas de sauvegarde. Les carrières actives conservent leur monde existant."],
      ["Carrières invitées", "Les sauvegardes et le journal de récupération restent sur l’appareil. Un invité n’envoie aucune carrière à Beopity."],
      ["Comptes facultatifs", "La connexion facultative Apple ou Google utilise l’identifiant de compte du prestataire. Se connecter avec Apple ne demande ni votre nom ni votre e-mail. La connexion Google fournit l’adresse e-mail de votre compte Google, qui est enregistrée avec votre compte. Elevenward n’enregistre votre nom auprès d’aucun prestataire. Le compte peut synchroniser sauvegardes versionnées, archives privées du Panthéon, droits d’achat et préférences de partage et d’analyse."],
      ["Identifiant d’installation", "L’app crée un identifiant aléatoire pour chaque installation et l’envoie avec les requêtes aux services en ligne d’Elevenward afin de rattacher les sessions à cette installation. Une fois connecté, il est lié à votre compte. Ce n’est ni l’identifiant publicitaire d’Apple (IDFA) ni l’identifiant pour les fournisseurs (IDFV), et il ne sert ni à la publicité ni au suivi."],
      ["Classements publics", "Les nouveaux comptes connectés publient le score et le poste d’une carrière après synchronisation, sauf si le partage est désactivé. Les comptes existants restent privés jusqu’à ce que vous l’activiez. Ce réglage du compte s’applique sur tous vos appareils ; le désactiver retire vos entrées. Le nom de votre carrière reste privé. Vous pouvez choisir un pseudonyme public modéré ou utiliser un alias généré ; les autres joueurs peuvent signaler et masquer un nom sur leur appareil."],
      ["Achats", "Apple ou Google et RevenueCat traitent achats et vérification. RevenueCat utilise un identifiant d’achat pour les invités et l’identifiant du compte Elevenward après connexion. Historique et droits d’achat servent au fonctionnement et à l’analyse des achats. La collecte automatique d’identifiants d’appareil par RevenueCat est désactivée. Elevenward ne conserve pas les données de carte."],
      ["Analyse", "La mesure d’usage interne reste désactivée tant que vous n’avez pas choisi Autoriser la mesure d’usage. Elle n’est envoyée que pour les joueurs connectés qui remplissent la condition d’âge, jamais pour les moins de 13 ans, et couvre une activité de jeu limitée, comme l’ouverture du jeu ou la fin d’une semaine de carrière. Ces événements sont liés à l’identifiant de votre compte ; ils ne sont pas anonymes. Unity Analytics et les rapports de plantage et de performances de Unity sont désactivés. Aucune publicité, aucune analyse tierce ni aucun suivi entre applications."],
      ["Conservation et suppression", "La suppression du compte efface identités de connexion, sessions, sauvegardes cloud, sauvegardes du Panthéon, entrées de classement, amis, droits en cache et consentements. Les carrières sur l’appareil restent jouables et les achats restent liés à votre compte Apple, qui permet de les restaurer. La boutique conserve les traces de transaction exigées."],
      ["Contact", "Questions de confidentialité : howethstudio@gmail.com."],
    ],
    support: [
      ["La carrière ne s’ouvre pas", "Ne réinstallez pas d’abord. Redémarrez l’appareil, rouvrez vos emplacements de carrière et joignez à votre demande le code d’assistance ou le message de récupération affiché par l’app."],
      ["Restaurer un achat", "Ouvrez Boutique → Restaurer les achats avec le même compte de boutique. Chaque pass facultatif est un achat permanent ; la Boutique affiche prix et disponibilité actuels."],
      ["Conflit cloud", "Elevenward conserve les deux versions. Comparez club, saison, semaine et révision, puis choisissez celle qui continue."],
      ["Contact", "Écrivez à howethstudio@gmail.com ou utilisez Réglages → Compte → Aide et commentaires dans l’app. Indiquez la version et les étapes minimales. N’envoyez jamais de mot de passe, jeton ou identifiant d’achat."],
    ],
    deletion: [
      ["Supprimer dans l’app", "Ouvrez Réglages → Compte et touchez Supprimer le compte, en bas de l’écran. Vérifiez ce qui sera supprimé, puis confirmez avec Supprimer mon compte. Cette action est irréversible."],
      ["Supprimer avec un code", "Les versions précédentes de l’app permettent de demander un code de suppression à six chiffres une fois connecté. Saisissez ci-dessous l’identifiant du compte et le code avant son expiration. Si vous ne pouvez pas utiliser l’app, écrivez à howethstudio@gmail.com pour obtenir de l’aide."],
      ["Carrières locales", "Les carrières invitées ne sont pas sur le serveur. Supprimez-les depuis leur emplacement de carrière dans l’app ou effacez les données locales de l’app dans les réglages de l’appareil."],
    ],
    press: [
      ["Fiche", "Jeu de carrière de football avec des matchs en 3D en temps réel, en mode paysage. Disponible sur iPhone et iPad. Elevenward 2.0 a été entièrement reconstruit. Tous les modes sont gratuits ; la connexion facultative via Apple ou Google ajoute le tableau du Défi de la semaine, l’ajout d’amis par code d’invitation, les classements et la sauvegarde dans le cloud."],
      ["Langues de lancement", "Anglais, espagnol, portugais du Brésil et français."],
      ["Modèle économique", "Tous les modes sont gratuits. Quatre achats uniques facultatifs ajoutent des bonus permanents : Pack Départ VIP (1,5× progression et revenus, cinq emplacements de carrière au lieu de deux, cosmétiques premium), 2× Progression, 2× Revenus (y compris les versements des sponsors) et Pass Accès Total (3× progression et revenus, cinq emplacements de carrière, cosmétiques premium). Les bonus se cumulent dans la limite de 3×. Les pass ne sont pas des abonnements."],
      ["Presse", "howethstudio@gmail.com"],
    ],
    deletionForm: { title: "Confirmer la suppression", body: "Cette action efface définitivement le compte Elevenward correspondant.", accountId: "Identifiant du compte", code: "Code à six chiffres", submit: "Supprimer définitivement", success: "Le compte a été supprimé.", error: "Le code est incorrect ou expiré. Demandez-en un nouveau dans l’app." },
  },
};

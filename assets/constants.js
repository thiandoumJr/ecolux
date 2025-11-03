import { Platform } from 'react-native'

export const API_SERVER = "http://192.168.1.9:8000" //"https://ecolux.app"
//WARNING DO NOT TOUCH! CRITICAL DATA!
export const APP_VERSION_IN_STORE = {
  'APPLE_STORE': '19-01-2025', 
  'GOOGLE_PLAY_STORE': '19-01-2025'
}

export const blue = (Platform.OS == "ios") ? 'rgba(60, 200, 255, 1)' : 'rgba(77, 212, 255, 1)' //"#4DD4FF"
export const gray = 'rgba(232, 232, 232, 1)' //"#E8E8E8"
export const lightBlue = (Platform.OS == "ios") ? 'rgba(176,224,230, 1)' : 'rgba(176,224,230, 1)' //"#C2E7FF"
export const green = (Platform.OS == "ios") ? 'rgba(50, 200, 40, 1)' : 'rgba(64, 214, 40, 1)' //"#40D628"


export const rankStudent = 1
export const rankGradedStudent = 2
export const rankProf = 3
export const scrCamera = "camera"
export const successStatus = "Success"
export const treatedDossier = 1
export const submittedDossier = 0
export const expoCamera = 1
export const personalCamera = 2
export const cartonVert = 1
export const cartonRouge = -1
export const cartonBlancheL = 0.1
export const cartonBlancheR = 0.2
export const storageExpirationBail = 7 //jours
export const visitedExosExpirationBail = 1 //jours
export const propositionMaxBail = 1 //jours
export const maxPropositionParDay = 10 //propositions
export const seuilGiveHimAChance = -1000 //points
export const delayBetweenTwoPrincipalesInfosUpdates = 15 //jours
export const bonusTimeInHoursForChancetoUpdatePrincipalesInfos = 24 //heures
export const moyenneRequiseToVote = 13 
export const solutionVerte = 1
export const maxNumberOfExerciseInHierarchieComposition = 300
export const delayForChecking = 2 //heures
export const compressImageQuality = 0.7 //[0-1]
export const pays = [{indicatif: '+221', nom: 'Sénégal', sigle: 'sn', tel: 9, image: require('./flags/221.png')}, 
                     {indicatif: '+223', nom: 'Mali', sigle: 'ml', tel: 8, image: require('./flags/223.png')},
                     {indicatif: '+225', nom: "Côte d'ivoire", sigle: 'ci', tel: 10, image: require('./flags/225.png')},
                    {indicatif: '+226', nom: 'Burkina faso', sigle: 'bf', tel: 8, image: require('./flags/226.png')},
                    {indicatif: '+228', nom: 'Togo', sigle: 'Tg', tel: 8, image: require('./flags/228.png')},
                    {indicatif: '+229', nom: 'Bénin', sigle: 'bn', tel: 8, image: require('./flags/229.png')}];
export const preRegisterTag = "<pre-register/>"
export const paymentType = {pass: "pass", order: "order"}
export const reputationSolutionAdd = 1
export const reputationSolutionDelete = -1

/*export const inspiringCelebrities = [ 
  {id: 1, name: 'Nelson Mandela', lifetime: '1918-2013', achievement:  "Premier président d'Afrique du Sud, Principale figure de la lutte contre l'apartheid.", uri: 'nelson-mandela.jpg'},
  {id: 2, name: 'Nikola Tesla', lifetime: '1856-1943', achievement:'Inventeur du systéme de distribution électrique à courant alternatif, fondant les bases de la distribution électrique moderne', uri: 'nikola-tesla.jpg'},
  {id: 3, name: 'Marie Curie', lifetime: '1867-1934', achievement: 'Co-autrice de découvertes majeures en Radioactivité, avec son mari Pierre Curie, fondant les bases de la science nucléaire moderne. Auteur des découvertes des éléments polonium et radium.', uri: 'marie-curie.jpg'},
  {id: 4, name: 'Isaac Newton', lifetime: '1643-1727', achievement: 'Auteur de la formulation des lois du mouvement et de la gravitation universelle. Auteur de la démonstration de la composition multicolores de la couleur blanche grâce au prisme optique', uri: 'isaac-newton.jpg'},
  {id: 5, name: 'Cheikh Anta Diop', lifetime: '1923-1986', achievement: 'Historien, anthropologue, philosophe, auteur des théories sur l\'origine africaine des civilisations égyptiennes', uri: 'cheikh-anta-diop.jpg'},
  {id: 6, name: 'Albert Einstein', lifetime: '1879-1955', achievement: 'Développeur des théories de la relativité restreinte et générale', uri: 'albert-einstein.jpg'}, 
  {id: 7, name: 'Rosalind Franklin', lifetime: '1920-1958', achievement: 'Actrice majeure dans les recherches menant à la compréhension de la structure moléculaire de l\'ADN', uri: 'rosalind-franklin.jpg'}
];*/



export const LABELS_PARTIES = {
  AUTRE: {key: -1, name: "Autre"},
  UNKNOWN: {key: 0, name: "---"},
  SOUS_PARTIE: {key: 1, name: "Sous-partie"},
  CHAPITRE: {key: 2, name: "Chapitre"},
  EXO: {key: 3, name: "Exo"}
};


export const bookStates = {
  A_TRAITER: 0,
  ACCEPTE: 1,
  SUCCESS_EXECUTION: 2,
  REJETE: -1,
  PROBLEM_EXECUTION: -2
};

  
export const statusRank = {
  ELEVE: 1,
  ETUDIANT: 2,
  PROFESSEUR: 3
};


export const globalImages = [{id: "solve", image: require('./solve.png')}, {id: "papier", image: require('./learningTips/papier.png')}
  , {id: "pratiquer", image: require('./learningTips/pratiquer.png')}
  , {id: "community", image: require('../assets/community.jpg')}
  , {id: "desk", image: require('../assets/desk.jpg')}
]


export const learningTips = {
  titre: "Tu veux connaître la meilleure méthode d'apprentissage des disciplines?", 
  resume_titre: "meilleure méthode", 
  sousParties: [
    { 
      titre: "Meilleure méthode d'apprentissage des disciplines scientifiques", 
      resume_titre: "meilleure méthode scientifique", 
      image: require('./learningTips/science.png'), 
      texte: "scientifiques", 
      sousParties: [
        { titre: "Comprendre les fondamentaux", 
          resume_titre: "fondamentaux", 
          image: require('./learningTips/fondamentaux.png'), 
          texte: "Comprendre les bases, les fondamentaux", 
          sousParties: [
            {titre: "Lecture de livres pour comprendre les bases", resume_titre: "lecture de livres", image: require('./learningTips/lire.png')
              , texte: "Lire des manuels, des livres. Procures-toi des livres de qualité."
            },
            {titre: "Assurer la compréhension des concepts de base", resume_titre: "assurer les bases", image: require('./learningTips/fondamentaux.png')
              , texte: "S'assurer de comprendre les concepts de base avant de passer à des choses plus complexes. Si nécessaire, repartez en arrière pour corriger des lacunes bien déterminées avant de revenir."
            }
          ]
        },
        { titre: "Apprentissage actif", 
          resume_titre: "apprentissage actif", 
          image: require('./learningTips/actif.png'), 
          texte: "Apprentissage actif", 
          sousParties: [ 
            { titre: "Pratiquer, s'exercer, expérimenter", 
              resume_titre: "pratiquer", 
              image: require('./learningTips/pratiquer.png'), 
              texte: "Pratiquer régulièrement: résoudre des problèmes, expérimenter vous-même, etc."
            },
            { titre: "Expliquer à quelqu'un d'autre",  
              resume_titre: "méthode Feynman", 
              image: require('./learningTips/echanger.png'), 
              texte: "Expliquer à quelqu'un d'autre ce qu'on a appris (méthode Feynman)"
            },
            { titre: "La rétro-ingénierie",  
              resume_titre: "rétro-ingénierie", 
              image: require('./learningTips/analyser.png'), 
              texte: "Utiliser la rétro-ingénierie: analyser et démonter les solutions ou théories existantes"
            }
          ]
        },
        { titre: "Structurer l'apprentissage étape par étape", 
          resume_titre: "apprentissage structuré", 
          image: require('./learningTips/etape.png'), 
          texte: "Structurer l'apprentissage étape par étape", 
          sousParties: [ 
            { titre: "Étape par étape", 
              resume_titre: "étape par étape", 
              image: require('./learningTips/etape.png'), 
              texte: "Suivre un plan d'étude progressif (par chapitre / modules ou compétences)"
            }
          ]
        },
        { titre: "la méthode d'apprentissage par projet", 
          resume_titre: "apprentissage par projet", 
          image: require('./learningTips/projet.png'), 
          texte: "Utiliser la méthode d'apprentissage par projet", 
          sousParties: [ 
            { titre: "Faire un projet", 
              resume_titre: "faire un projet", 
              image: require('./learningTips/projet.png'), 
              texte: "Faire un projet qui t'oblige à appliquer les concepts"
            }
          ]
        },
        { titre: "la prise de note", 
          resume_titre: "prise de note", 
          image: require('./learningTips/note.png'), 
          texte: "La prise de note", 
          sousParties: [ 
            { titre: "Cartes ou Fiches", 
              resume_titre: "carte ou fiche", 
              image: require('./learningTips/note.png'), 
              texte: "Prendre des notes avec la méthode de la carte conceptuelle ou les fiches de révision parce que naturellement d'ici 2 à 3 mois, tu oublies des choses que tu maîtrises actuellement."
            }
          ]
        },
        { titre: "Le stylo et le papier", 
          resume_titre:"le stylo et le papier", 
          image: require('./learningTips/papier.png'), 
          texte: "Le stylo et le papier", 
          sousParties: [ 
            { titre: "La préférence au papier", 
              resume_titre: "support papier", 
              image: require('./learningTips/papier.png'), 
              texte: "Des études scientifiques ont prouvé que l'écriture et la lecture sur support papier est plus favorable à votre potentiel intellectuel que sur un support numérique."
            }
          ]
        },
        { titre: "La réalité", 
          resume_titre: "la réalité", 
          image: require('./learningTips/reel.png'), 
          texte: "Challenger des problèmes réels", 
          sousParties: [ 
            { titre: "Cas réels", 
              resume_titre: "cas réels", 
              image: require('./learningTips/reel.png'), 
              texte: "Se confronter à des cas réels est une mine d'expérience solide."
            }
          ]
        },
        { titre: "L'interaction", 
          resume_titre: "interaction", 
          image: require('./learningTips/interagir.png'), 
          texte: "Interagir avec d'autres", 
          sousParties: [ 
            { titre: "interagir avec d'autres", 
              resume_titre: "interagir avec d'autres", 
              image: require('./learningTips/interagir.png'), 
              texte: "Par moment, Travailler avec d'autres, poser des questions, participer à des forums ou groupes d'études, participer à des compétitions."
            }
          ]
        },
        { titre: "La remise en question", 
          resume_titre:"remise en question", 
          image: require('./learningTips/questionnement.png'), 
          texte: "Se remettre en question", 
          sousParties: [ 
            { titre: "La progression", 
              resume_titre: "progression", 
              image: require('./learningTips/questionnement.png'), 
              texte: "En cas de problème évident, tenter de comprendre et identifier le problème. Puis chercher les moyens les plus adaptés pour s'améliorer avec patience, aisance et assurance."
            }
          ]
        },
        {
          titre: "Si tu ne sais pas, demandes", 
          resume_titre: "demander", 
          image: require('./learningTips/demander.png'), 
          texte: "Si tu ne sais pas, demandes à celui qui sait", 
        }
      ]
    },
    { 
      titre: "Meilleure méthode d’apprentissage des disciplines littéraires", 
      resume_titre: "meilleure méthode littéraire", 
      image: require('./learningTips/langue.png'), 
      texte: "littéraires",
      sousParties: [
        { titre: "Lecture approfondie et active", 
          resume_titre: "lecture approfondie et active", 
          image: require('./learningTips/lire.png'), 
          texte: "Lecture approfondie et active", 
          sousParties: [
            {titre: "Lire attentivement", resume_titre: "Lire attentivement", image: require('./learningTips/lire.png')
              , texte: "Lire attentivement les œuvres, plusieurs fois si nécessaire."
            },
            {titre: "Annoter les textes", resume_titre: "Annoter les textes", image: require('./learningTips/analyse.png')
              , texte: "Annoter les textes : relever les figures de style, les idées principales, les tonalités, les références culturelles ou historiques."
            },
            {titre: "Prendre des notes structurées", resume_titre: "Prendre des notes", image: require('./learningTips/note.png')
              , texte: "Prendre des notes structurées pendant ou après la lecture (thèmes, personnages, enjeux, contexte)."
            }
          ]
        },
        { titre: "Compréhension du contexte", 
          resume_titre: "compréhension du contexte", 
          image: require('./learningTips/contexte.png'), 
          texte: "Compréhension du contexte", 
          sousParties: [ 
            { titre: "Étudier le contexte", 
              resume_titre: "Étude contexte", 
              image: require('./learningTips/contexte.png'), 
              texte: "Étudier le contexte historique, culturel, philosophique de l’œuvre (époque, auteur, mouvement littéraire)."
            },
            { titre: "Comprendre la biographie de l’auteur",  
              resume_titre: "biographie de l’auteur", 
              image: require('./learningTips/biographie.png'), 
              texte: "Comprendre la biographie de l’auteur peut éclairer certaines œuvres (sans tomber dans la biographie explicative à outrance)."
            }
          ]
        },
        { titre: "Analyse et interprétation", 
          resume_titre: "Analyse et interprétation", 
          image: require('./learningTips/actif.png'), 
          texte: "Analyse et interprétation", 
          sousParties: [ 
            { titre: "S’exercer", 
              resume_titre: "S’exercer", 
              image: require('./learningTips/actif.png'), 
              texte: "S’exercer à faire des commentaires de texte ou des dissertations littéraires."
            },
            { titre: "différentes interprétations possibles", 
              resume_titre: "différentes interprétations possibles", 
              image: null, 
              texte: "Réfléchir aux différentes interprétations possibles d’un même passage."
            },
            { titre: "concepts critiques", 
              resume_titre: "concepts critiques", 
              image: null, 
              texte: "Mobiliser des concepts critiques (narratologie, psychanalyse, féminisme, etc.) si applicable."
            }
          ]
        },
        { titre: "Mémorisation intelligente", 
          resume_titre: "Mémorisation intelligente", 
          image: require('./learningTips/note.png'), 
          texte: "Mémorisation intelligente", 
          sousParties: [ 
            { titre: "Fiches de notes", 
              resume_titre: "Fiches de notes", 
              image: require('./learningTips/note.png'), 
              texte: "Fiches sur les auteurs, mouvements littéraires, grands textes, citations clés."
            }
          ]
        },
        { titre: "Pratique de l’écriture", 
          resume_titre: "Pratique de l’écriture", 
          image: require('./learningTips/ecriture.png'), 
          texte: "Pratique de l’écriture", 
          sousParties: [ 
            { titre: "Écrire régulièrement", 
              resume_titre: "Écrire régulièrement", 
              image: require('./learningTips/ecriture.png'), 
              texte: "Écrire régulièrement : résumés, essais, analyses, réponses à des sujets types."
            },
            { titre: "Travailler la clarté et la structure", 
              resume_titre: "Travailler la clarté et la structure", 
              image: require('./learningTips/clarte.png'), 
              texte: "Travailler la clarté et la structure : introduction, problématique, développement, conclusion."
            }
          ]
        },
        { titre: "Discussion et échange", 
          resume_titre:"Discussion et échange", 
          image: require('./learningTips/echanger.png'), 
          texte: "Discussion et échange", 
        },
        { titre: "Culture générale et intertextualité", 
          resume_titre: "Culture générale et intertextualité", 
          image: require('./learningTips/culture.png'), 
          texte: "Culture générale et intertextualité", 
        }
      ]
    }
  ]
};


export const studentSpeeches = {
  welcome: ["Bienvenue dans Ecoluxe",
    , "Avec Ecoluxe, tu peux corriger tes lacunes en revisitant les livres et documents des classes antérieures mis à ta disposition.    C'est formidable."
    , "Avec Ecoluxe, tu peux anticiper n'importe quel programme grâce aux livres et documents mis à ta disposition.    C'est génial."
    , "Avec Ecoluxe, tu peux commander et te faire livrer des livres à la maison.     C'est très pratique."
    , "Avec quel livre travailles-tu aujourd'hui?"
    , "Tu peux partager une solution d'exo avec Ecoluxe", "Avec Ecoluxe, tu fais partie d'une grande communauté de solutionneurs d'exos"    , "Avec Ecoluxe, tu peux commander et te faire livrer des livres à la maison"
    , "Avec Ecoluxe, tu peux travailler avec tout le monde sur des exos en toute organisation.    C'est super."
    , "Travailler en solo et en communauté est facile avec Ecoluxe"
    , "Avec Ecoluxe, tu peux commander et te faire livrer des livres à la maison.     C'est super."
  ],
  appel_a_resolution_exo_livre: ["Procures-toi le livre à la maison pour lire l'énoncé de l'exo et procéder à sa résolution"
    , "Ecoluxe te permet de publier une solution d'exo"
    , "Quand tu auras acheté le livre auprès d'un vendeur, tu pourras lire l'énoncé de cet exo et partager ta solution.    Livre disponible dans la boutique de Ecoluxe."
    , "Ouvres ton livre à la maison et trouves une solution à cet exo"
    , "Ne travailles-tu pas avec ce livre à la maison?    La communauté cherche des solutionneurs"
    , "N'es-tu pas entrain de t'exercer avec le livre?    Se challengé est la clé pour devenir plus fort"
    , "Résous cet exo ou un autre sur lequel tu travailles actuellement"
    , "N'as-tu pas ce livre à la maison?    Considères chaque exo comme un jeu auquel tu joues"],
  documents: ["Avec Ecoluxe, Des documents de tout horizon en accès libre pour toi"
    , "Challenges un document de devoir, de composition, d'examen ou de concours"
    , "Avec Ecoluxe, pas de prise de tête avec les tonnes de documents, on les prends en défi un à la fois"
    , "Avec Ecoluxe, apprends des documents de n'importe où"
    , "Envoies tes docs à toi par whatsapp à partir de la page des supporters pour qu'on les publie"
    , "Tu peux aussi ajouter de nouveaux documents", "Aller,  un document à la fois"],
  challenge_document_en_cours: ["Alors?  ça avance ton challenge?", "Où en es-tu avec ce défi? Est-ce que ça progresse?"
    , "Se challengé est la clé pour devenir plus fort"],
  appel_a_resolution_exo_document: ["Ne veux-tu pas poster une solution à cet exo?  Lis l'énoncé dans le document"
    , "La communauté cherche une solution à cet exo.  Lis l'énoncé dans le document", "Ne travailles-tu pas avec ce document?   Publies une solution d'exo"
    , "N'es-tu pas entrain de t'exercer avec le document?    Se challengé est la clé pour devenir plus fort"
    , "Résous cet exo ou un autre sur lequel tu travailles actuellement"
    , "N'as-tu pas lu le document?    Considères chaque exo comme un jeu auquel tu joues"],
  poster_solution: ["Prépares-toi à prendre de jolies photos de ta résolution", "Tiens-toi debout pour prendre des photos bien cadrées de ta solution"],
  bravo_solution: ["C'est Super", "Bravo", "On garde le rythme", "N'importe quel visiteur pourra voir ta solution"],
  presence_propre_solution : ["Ta solution est toujours là", "Tout visiteur peut voir ta solution"],
  presence_autres_solutions : ["Comment juges-tu une de ces solutions?", "Trouves-tu correcte ces solutions?", "As-tu une meilleure solution à proposer?"],
  decouverte_solution_camarade : ["Comment juges-tu la solution de", "Que penses-tu de la solution de", "Trouves-tu correcte la solution de"],
  page_supporters : [ "Découvres les grands acteurs de la communauté", "Regardes le classement actuel des grands acteurs"
    , "Ne fais-tu pas partie des acteurs de la communauté"
    , "Partages l'application avec tes connaissances ", "Invites des gens à rejoindre la communauté de Ecoluxe "
    , "Partages l'application avec tes Profs "
    , "N'as-tu pas besoin de cours particuliers "
    , "As-tu visité la boutique remontada ? ", "Tu peux commander et te faire livrer à partir de la boutique remontada "
    , " Beaucoup d'articles se vendent dans la boutique "
    , " Enrichis la bibliothèque avec tes documents ", " N'as-tu pas des documents à publier dans Ecoluxe ? "
    , " La seule façon de progresser est de réfléchir par toi-même d'abord ", " Ne demande de l'aide que lorsque tu es vraiment à bout "
    , " C'est en attaquant les exos comme un jeu que tu progresses "
    , "Dieu t'a offert un cerveau plus puissant que tu ne l'imagines. Mais, c'est en l'entraînant avec patience qu'il s'aiguise. Attaques les exos toi-même"
    , " Fais-tu partie des supporters de Ecoluxe ? "], 
  supporters_grands_acteurs : [ "Voici, nos champions ", " Ils font la fierté de la communauté "
    , " C'est aussi grâce à eux, que les problèmes sont résolus ", "Prends exemple sur eux et la communauté ira loin "
    , "Eux aussi, ils comptent sur toi ", " Franchement,    quel groupe formidable ", " C'est ça l'esprit d'équipe "
    , " Cheminons ensemble vers la victoire de tout un chacun " ], 
  supporters_invitation_eleves : [ "Plus il y'a de gens compétents mieux c'est pour la communauté "
    , "Invites tes amis à nous rejoindre ", "Partages l'application avec tes connaissances "
    , "Invites des gens à rejoindre la communauté de Ecoluxe " ],
  supporters_invitation_profs : [ "Plus il y'a de profs compétents mieux c'est pour la communauté ", "Partages l'application avec tes Profs " ],
  supporters_cours_particuliers : [ "Nous pouvons te mettre en contact avec des profs indépendants qui vendent leurs services sur une discipline bien déterminée ", "N'as-tu pas besoin de cours particuliers ?" ],
  supporters_boutique : [ "As-tu visité la boutique remontada ? ", "Tu peux commander et te faire livrer à partir de la boutique remontada "
    , " Beaucoup d'articles se vendent dans la boutique " ],
  supporters_bibliotheque : [ " Enrichis la bibliothèque avec tes documents ", " N'as-tu pas des documents à publier dans Ecoluxe ? "],
  supporters_IA : [ " La seule façon de progresser est de réfléchir par toi-même d'abord ", " Ne demande de l'aide que lorsque tu es vraiment à bout "
    , " C'est en attaquant les exos comme un jeu que tu progresses "
    , "Dieu t'a offert un cerveau plus puissant que tu ne l'imagines. C'est en l'entraînant avec patience qu'il s'aiguise. Attaques les exos toi-même"], 
  supporters_pass : [ " Fais-tu partie des supporters de Ecoluxe ? " ],
  profile_score_zero : [ " Qu'attends-tu pour marquer des points ?", " Postes des solutions pour marquer des points, tu vas voir c'est très cool ", " la communauté veut te voir marquer des points ", " Tu partages des solutions, tu marques des points et tout le monde en profite. C'est super ! " ],
  profile_score_plus : [ "Profites de chaque solution partagée pour montrer la voie aux autres et scorer davantage ", " Plus tu publies, plus tu gagnes en points. C'est génial ", " Publies sans compter tes points, fais le par plaisir de relever des défis d'exos et de montrer la voie à ceux en difficulté ", " Le fait de marquer des points n'est qu'une marque de reconnaissance. Le plus important est l'expérience vécue dans la résolution d'exo ", " marquer des points c'est cool. Mais le plus important c'est la connaissance acquise dans le processus "
    , " Ton pays a besoin de millions d'ingénieurs compétents pour servir la nation. Aides les élèves à progresser en partageant des solutions "
    , " La compétition est plus fun quand tout le monde progresse. Fais partie de ceux qui avancent et font avancer "
  , "Le plus important dans une compétition, ce n'est pas ton rang.    Mais ton niveau.    Augmentes le tien en résolvant des exercices et aides les autres en difficulté en partageant des solutions. " ]
  };

export const profSpeeches = {
  welcome: ["Bienvenue dans Ecoluxe, cher Professeur"
    , "Avec Ecoluxe vous pouvez vendre vos services de cours particuliers aux élèves sans commission sur vos gains.    C'est génial.    Assurez-vous de déposer votre candidature"
    , "Devenez Prof de cours particuliers indépendant avec Ecoluxe"
    , "L'arène des élèves est un espace de travail de groupe destiné à vos élèves.    Invitez-les à rejoindre la communauté"
    , "Plus il y a d'élèves qui rejoignent la communauté, plus il y a de demandes de cours particuliers. Ainsi, vous aurez plus de chances de décrocher des offres.    Invitez vos élèves à rejoindre la communauté"]
};
  

/* export const stars = [{
  <MaterialIcons 
            name={starRating <= 3 ? "star" : "star-border"}
            size={15}
            style={
              starRating <= 3 ? styles.starSelected : styles.starUnselected
            }
          />
}] */
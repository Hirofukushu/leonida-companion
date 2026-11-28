/* Objectifs de travail, à valider avec les sources avant d'affirmer leur caractère manquable. */
window.LEONIDA_DATA = [
  {
    "id": "0",
    "title": "Prologue",
    "subtitle": "Les premiers pas",
    "groups": [
      {
        "title": "Découvrir le système de jeu",
        "items": [
          {
            "id": "prologue-sauvegarde",
            "title": "Repérer les sauvegardes manuelles",
            "detail": "Créer un emplacement de sauvegarde distinct dès que le jeu le permet.",
            "kind": "save",
            "confidence": "general"
          }
        ]
      }
    ]
  },
  {
    "id": "1",
    "title": "Chapitre 1",
    "subtitle": "Just Like Paradise",
    "groups": [
      {
        "title": "Les premières décisions",
        "items": [
          {
            "id": "brian-spare",
            "title": "Choix concernant l'ancien compagnon de Brian",
            "detail": "Tu as indiqué l'avoir épargné. La portée de ce choix sur le dénouement reste à vérifier.",
            "kind": "story",
            "confidence": "check"
          },
          {
            "id": "gone-fishing",
            "title": "Gone Fishing — mission principale",
            "detail": "Avant de quitter la zone de départ, inspecter les objets et interactions facultatives.",
            "kind": "general",
            "confidence": "check"
          }
        ]
      },
      {
        "title": "Maison de Jason — lectures",
        "items": [
          {
            "id": "ashes",
            "title": "Ashes of Glory",
            "detail": "Chercher dans la chambre, près du lit.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "lethal",
            "title": "Lethal By Design",
            "detail": "Chercher sur la table de la pièce principale.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "orca",
            "title": "Orca",
            "detail": "Chercher dans le salon, près de la radio.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "offhook",
            "title": "Off the Hook",
            "detail": "Inspecter le local à outils sous la maison.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "bodycopy",
            "title": "Body Copy",
            "detail": "Inspecter la terrasse arrière.",
            "kind": "collect",
            "confidence": "check"
          }
        ]
      },
      {
        "title": "Missions et interactions",
        "items": [
          {
            "id": "shirley-rum",
            "title": "Get Shirley’s Rum — activité",
            "detail": "Vérifier si Shirley demande du rhum et terminer sa demande si elle est disponible.",
            "kind": "urgent",
            "confidence": "check"
          },
          {
            "id": "shirley-scoot",
            "title": "Steal the Scooter — activité",
            "detail": "Si Shirley propose une deuxième mission, l'effectuer avant le changement de chapitre.",
            "kind": "urgent",
            "confidence": "check"
          },
          {
            "id": "down-meditate",
            "title": "Down to Earth — interaction",
            "detail": "Observer si une séance de méditation avec Lucia est proposée après la mission.",
            "kind": "relation",
            "confidence": "check"
          },
          {
            "id": "cal-bar",
            "title": "Ring the Bell! — activité",
            "detail": "Si Cal propose un rendez-vous au bar, vérifier s'il est temporaire.",
            "kind": "urgent",
            "confidence": "check"
          }
        ]
      },
      {
        "title": "Objets spéciaux",
        "items": [
          {
            "id": "lucia-glasses",
            "title": "Day Release — lunettes de Lucia",
            "detail": "Inspecter le yacht et parler aux personnages accessibles avant de partir.",
            "kind": "unique",
            "confidence": "check"
          },
          {
            "id": "donnie-glasses",
            "title": "Don Gone — lunettes de Donnie",
            "detail": "Pendant la mission principale Don Gone, fouiller sa caravane avant de partir.",
            "kind": "unique",
            "confidence": "check"
          },
          {
            "id": "donnie-revolver",
            "title": "Don Gone — revolver de Donnie",
            "detail": "Inspecter le coffre du véhicule rouge avant de le quitter.",
            "kind": "unique",
            "confidence": "check"
          }
        ]
      },
      {
        "title": "Avant la transition",
        "items": [
          {
            "id": "ch1-profile",
            "title": "Suivre le profil Professionnel",
            "detail": "Réduire les dommages inutiles et contrôler les décisions plutôt que multiplier les violences.",
            "kind": "story",
            "confidence": "general"
          },
          {
            "id": "ch1-save",
            "title": "Créer une sauvegarde indépendante",
            "detail": "Ne pas écraser la sauvegarde du début du chapitre.",
            "kind": "save",
            "confidence": "general"
          }
        ]
      }
    ]
  },
  {
    "id": "2",
    "title": "Chapitre 2",
    "subtitle": "Nouvelles possibilités",
    "groups": [
      {
        "title": "Motel et activités",
        "items": [
          {
            "id": "motel-mags",
            "title": "Inspecter les lectures du motel",
            "detail": "Les guides communautaires mentionnent Help Me Help You Help Me et Wizard Wang. Leur emplacement et caractère unique restent à vérifier.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "motel-cards",
            "title": "Inspecter les cartes à collectionner",
            "detail": "Rechercher les cartes disponibles au motel pendant le séjour.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "ch2-side",
            "title": "Terminer les activités signalées comme temporaires",
            "detail": "Surveiller les icônes ou invitations à durée limitée avant de changer de chapitre.",
            "kind": "urgent",
            "confidence": "general"
          },
          {
            "id": "ch2-save",
            "title": "Sauvegarde avant la transition",
            "detail": "Créer une sauvegarde avant Checking Out si cette mission est disponible.",
            "kind": "save",
            "confidence": "check"
          }
        ]
      }
    ]
  },
  {
    "id": "3",
    "title": "Chapitre 3",
    "subtitle": "Exploration et missions",
    "groups": [
      {
        "title": "Activités à surveiller",
        "items": [
          {
            "id": "yago-race",
            "title": "Race Against Yago — activité",
            "detail": "Si un défi de course temporaire apparaît, le terminer avant d'avancer.",
            "kind": "urgent",
            "confidence": "check"
          },
          {
            "id": "apartment-books",
            "title": "Livres de Bayside Apartments",
            "detail": "Rechercher Passion B.C. et Two Pricks in the Bush si l'appartement devient accessible.",
            "kind": "collect",
            "confidence": "check"
          },
          {
            "id": "vanessa-car",
            "title": "Garage de La Perle — voiture",
            "detail": "Un véhicule spécial est rapporté par certains guides ; confirmer la procédure avant de tenter l'opération.",
            "kind": "unique",
            "confidence": "check"
          },
          {
            "id": "ch3-save",
            "title": "Sauvegarde de fin de chapitre",
            "detail": "Conserver un emplacement séparé.",
            "kind": "save",
            "confidence": "general"
          }
        ]
      }
    ]
  },
  {
    "id": "4",
    "title": "Chapitre 4",
    "subtitle": "Avant les dernières étapes",
    "groups": [
      {
        "title": "Ne pas précipiter l'histoire",
        "items": [
          {
            "id": "felipe",
            "title": "Bad Driver! — activité",
            "detail": "Si une invitation liée à Felipe apparaît, vérifier sa disponibilité avant Power Play.",
            "kind": "urgent",
            "confidence": "check"
          },
          {
            "id": "pete-gun",
            "title": "Passing the Torch — objet potentiel",
            "detail": "Fouiller les zones accessibles à Pilot Pete ; présence de l'arme KZ-59 à confirmer.",
            "kind": "unique",
            "confidence": "check"
          },
          {
            "id": "ch4-save",
            "title": "Sauvegarde avant Sunset",
            "detail": "Sauvegarder avant le changement de chapitre, si la mission s'appelle Sunset.",
            "kind": "save",
            "confidence": "check"
          }
        ]
      }
    ]
  },
  {
    "id": "5",
    "title": "Chapitre 5",
    "subtitle": "Préparer le dénouement",
    "groups": [
      {
        "title": "Checklist de précaution",
        "items": [
          {
            "id": "final-prof-jason",
            "title": "Jason — profil Professionnel",
            "detail": "Vérifier le profil dans les menus du jeu. L'exigence pour une fin précise n'est pas confirmée.",
            "kind": "story",
            "confidence": "check"
          },
          {
            "id": "final-prof-lucia",
            "title": "Lucia — profil Professionnel",
            "detail": "Vérifier le profil dans les menus du jeu. L'exigence pour une fin précise n'est pas confirmée.",
            "kind": "story",
            "confidence": "check"
          },
          {
            "id": "final-relationship",
            "title": "Relation entre Jason et Lucia",
            "detail": "Effectuer les activités de couple disponibles. Le seuil exact de relation requis reste non confirmé.",
            "kind": "relation",
            "confidence": "check"
          },
          {
            "id": "final-savings",
            "title": "Épargne familiale",
            "detail": "Si le compte Family Savings est accessible, examiner son rôle ; le montant de deux millions n'est pas confirmé comme condition.",
            "kind": "story",
            "confidence": "check"
          },
          {
            "id": "final-save",
            "title": "Sauvegarde avant le final",
            "detail": "Conserver une sauvegarde distincte avant tout choix irréversible.",
            "kind": "save",
            "confidence": "general"
          }
        ]
      }
    ]
  },
  {
    "id": "6",
    "title": "Épilogue",
    "subtitle": "Après les crédits",
    "groups": [
      {
        "title": "Exploration et complétion",
        "items": [
          {
            "id": "epilogue-check",
            "title": "Vérifier les activités accessibles",
            "detail": "Consulter la progression et les contenus encore ouverts après l'histoire.",
            "kind": "general",
            "confidence": "general"
          },
          {
            "id": "epilogue-collections",
            "title": "Compléter les collections",
            "detail": "Rechercher les objets restants sans modifier les sauvegardes antérieures.",
            "kind": "collect",
            "confidence": "general"
          },
          {
            "id": "epilogue-trophies",
            "title": "Suivre les trophées PS5",
            "detail": "Comparer les objectifs restants avec l'interface officielle de la console.",
            "kind": "general",
            "confidence": "general"
          }
        ]
      }
    ]
  }
];
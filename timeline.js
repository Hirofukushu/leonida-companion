/* v0.17 — chapitre 5, audit groupé */
window.LEONIDA_TIMELINE = {
  "chapter": "1",
  "missions": [
    "gone-fishing",
    "route-gear-up",
    "route-lab-fees",
    "route-just-scratch",
    "route-unwanted",
    "route-pipework",
    "route-arnold",
    "route-island",
    "route-feng",
    "route-coming",
    "route-clean",
    "route-buck",
    "route-earth",
    "route-release",
    "route-clear",
    "route-building",
    "route-swamped",
    "route-dongone",
    "route-recalibration",
    "route-tourist",
    "route-home",
    "route-discharge"
  ],
  "links": {
    "brian-spare": {
      "mission": "route-arnold",
      "timing": "during",
      "category": "choice"
    },
    "ashes": {
      "mission": "route-feng",
      "timing": "before",
      "category": "collect",
      "reminderUntil": "route-tourist"
    },
    "lethal": {
      "mission": "route-feng",
      "timing": "before",
      "category": "collect",
      "reminderUntil": "route-tourist"
    },
    "orca": {
      "mission": "route-feng",
      "timing": "before",
      "category": "collect",
      "reminderUntil": "route-tourist"
    },
    "offhook": {
      "mission": "route-feng",
      "timing": "before",
      "category": "collect",
      "reminderUntil": "route-tourist"
    },
    "bodycopy": {
      "mission": "route-feng",
      "timing": "before",
      "category": "collect",
      "reminderUntil": "route-tourist"
    },
    "shirley-rum": {
      "mission": "route-pipework",
      "timing": "before",
      "category": "side",
      "reminderUntil": "route-tourist"
    },
    "shirley-scoot": {
      "mission": "route-pipework",
      "timing": "after",
      "category": "side",
      "reminderUntil": "route-tourist",
      "requires": "shirley-rum"
    },
    "down-meditate": {
      "mission": "route-earth",
      "timing": "after",
      "category": "interaction",
      "reminderUntil": "route-tourist"
    },
    "cal-bar": {
      "mission": "route-swamped",
      "timing": "before",
      "category": "side",
      "reminderUntil": "route-tourist"
    },
    "lucia-glasses": {
      "mission": "route-release",
      "timing": "during",
      "category": "collect"
    },
    "donnie-glasses": {
      "mission": "route-dongone",
      "timing": "during",
      "category": "collect"
    },
    "donnie-revolver": {
      "mission": "route-dongone",
      "timing": "during",
      "category": "collect"
    },
    "ch1-profile": {
      "mission": "route-arnold",
      "timing": "during",
      "category": "choice"
    },
    "ch1-save": {
      "mission": "route-recalibration",
      "timing": "before",
      "category": "precaution"
    },
    "ch1-shirley-check": {
      "mission": "route-tourist",
      "timing": "before",
      "category": "precaution"
    },
    "ch1-donnie-bag": {
      "mission": "route-dongone",
      "timing": "during",
      "category": "interaction"
    },
    "ch1-donnie-choice": {
      "mission": "route-dongone",
      "timing": "during",
      "category": "choice"
    },
    "ch1-lostdrugs": {
      "mission": "route-swamped",
      "timing": "after",
      "category": "side"
    },
    "ch1-kenton": {
      "mission": "route-island",
      "timing": "after",
      "category": "later"
    },
    "ch1-cal-fishing": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side"
    },
    "new-scan": {
      "mission": "gone-fishing",
      "timing": "after",
      "category": "later"
    },
    "new-animals": {
      "mission": "gone-fishing",
      "timing": "after",
      "category": "later"
    },
    "ch1-groceries": {
      "mission": "route-feng",
      "timing": "after",
      "category": "relation",
      "reminderUntil": "route-coming"
    },
    "ch1-flowers": {
      "mission": "route-feng",
      "timing": "after",
      "category": "relation",
      "reminderUntil": "route-coming"
    },
    "ch1-necklace": {
      "mission": "route-feng",
      "timing": "after",
      "category": "relation",
      "reminderUntil": "route-coming"
    },
    "ch1-haircut": {
      "mission": "route-feng",
      "timing": "after",
      "category": "general",
      "reminderUntil": "route-coming"
    },
    "ch1-clothes": {
      "mission": "route-feng",
      "timing": "after",
      "category": "relation",
      "reminderUntil": "route-coming"
    },
    "ch1-clockout": {
      "mission": "route-release",
      "timing": "after",
      "category": "relation"
    },
    "ch1-deposit": {
      "mission": "route-buck",
      "timing": "after",
      "category": "general"
    },
    "ch1-savefuture": {
      "mission": "route-buck",
      "timing": "after",
      "category": "general"
    },
    "ch1-fishing-cash": {
      "mission": "gone-fishing",
      "timing": "during",
      "category": "collect"
    },
    "ch1-mandy-cigar": {
      "mission": "route-pipework",
      "timing": "during",
      "category": "collect"
    },
    "ch1-transition-finances": {
      "mission": "route-recalibration",
      "timing": "before",
      "category": "precaution",
      "reminderUntil": "route-tourist"
    },
    "ch1-find-lost-drugs": {
      "mission": "route-earth",
      "timing": "after",
      "category": "side",
      "reminderUntil": "route-tourist"
    },
    "ch1-kirk-start": {
      "mission": "route-island",
      "timing": "later",
      "category": "later",
      "placement": "indicative"
    },
    "ch1-kirk-effigies": {
      "mission": "route-island",
      "timing": "later",
      "category": "later",
      "placement": "indicative",
      "requires": "ch1-kirk-start"
    },
    "explore-freddie": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side"
    },
    "explore-scarlet": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side"
    },
    "explore-dodos": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side"
    },
    "explore-merle-start": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "explore-freddie-return": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": "explore-freddie"
    },
    "explore-scarlet-return": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": "explore-scarlet"
    },
    "explore-dodos-chimp": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": "explore-dodos"
    },
    "explore-dodos-orca": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": "explore-dodos"
    },
    "explore-dodos-twin": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": [
        "explore-dodos-chimp",
        "explore-dodos-orca"
      ]
    },
    "explore-dodos-finale": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": "explore-dodos-twin"
    },
    "kenton-check": {
      "mission": "route-tourist",
      "timing": "after",
      "category": "side",
      "placement": "indicative",
      "requires": "ch1-kenton"
    },
    "enc-alan": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-whale": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-scooter": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-tiger": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-merman": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-dog": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-jimmy": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-parrot": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-plane": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-boar": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "enc-rusty-drunk": {
      "mission": "route-feng",
      "timing": "after",
      "category": "side",
      "placement": "indicative"
    },
    "ch1-floor-stash": {
      "mission": "route-recalibration",
      "timing": "after",
      "category": "urgent",
      "reminderUntil": "route-tourist"
    }
  },
  "notes": "Les liens définissent le moment pratique d'affichage, pas une preuve de fenêtre d'apparition ou de caractère manquable. Les échéances incertaines sont indiquées dans chaque fiche. Les identifiants des objectifs restent stables. v0.8 : ordre indicatif d'après PowerPyx ; plusieurs missions peuvent être réalisées dans un ordre différent. Seules les fenêtres explicitement étayées produisent un rappel persistant. v0.11 : rappels des cinq préparatifs avant Coming Home ; fenêtre établie par des extraits de guides, non testée en jeu. v0.12 : la sauvegarde préventive est avancée avant Recalibration par prudence ; l'échéance exacte est contradictoire entre deux guides. v0.13 : 22 fiches de missions principales et tâches bancaires intégrées en sous-objectifs. Le décompte varie selon les guides. Les deux activités de récupération sont distinctes. Les enquêtes de Kirk sont rattachées à un repère pratique, sans preuve de déblocage par cette mission.",
  "chapters": {
    "2": {
      "chapter": "2",
      "missions": [
        "c2-bag",
        "c2-care",
        "c2-moved",
        "c2-girls",
        "c2-moses",
        "c2-supplier",
        "c2-ambulance",
        "c2-slam",
        "c2-driver",
        "c2-breakfast",
        "c2-coffee",
        "c2-afternoon",
        "c2-checkout"
      ],
      "links": {
        "c2-rent-intro": {
          "mission": "c2-care",
          "timing": "during",
          "category": "general"
        },
        "c2-rent": {
          "mission": "c2-care",
          "timing": "after",
          "category": "relation",
          "reminderUntil": "c2-checkout"
        },
        "motel-mags": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c2-checkout"
        },
        "c2-wizard": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c2-checkout"
        },
        "motel-cards": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c2-checkout"
        },
        "c2-vicki": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c2-checkout"
        },
        "c2-bryson": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c2-checkout"
        },
        "c2-wyman": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "relation",
          "reminderUntil": "c2-checkout"
        },
        "c2-defuse": {
          "mission": "c2-girls",
          "timing": "during",
          "category": "story"
        },
        "c2-gun": {
          "mission": "c2-girls",
          "timing": "after",
          "category": "general"
        },
        "c2-look": {
          "mission": "c2-moses",
          "timing": "after",
          "category": "general"
        },
        "c2-howlook": {
          "mission": "c2-moses",
          "timing": "after",
          "category": "relation"
        },
        "c2-moses-sales": {
          "mission": "c2-moses",
          "timing": "after",
          "category": "general"
        },
        "c2-photos": {
          "mission": "c2-moses",
          "timing": "after",
          "category": "general",
          "reminderUntil": "c2-checkout"
        },
        "c2-kyle1": {
          "mission": "c2-ambulance",
          "timing": "after",
          "category": "general"
        },
        "c2-kyle2": {
          "mission": "c2-slam",
          "timing": "after",
          "category": "general",
          "requires": "c2-kyle1"
        },
        "c2-dunk": {
          "mission": "c2-slam",
          "timing": "after",
          "category": "general"
        },
        "c2-garage": {
          "mission": "c2-driver",
          "timing": "after",
          "category": "general"
        },
        "c2-moses-jobs": {
          "mission": "c2-driver",
          "timing": "later",
          "category": "general"
        },
        "c2-moses-gift": {
          "mission": "c2-driver",
          "timing": "later",
          "category": "unique",
          "requires": "c2-moses-jobs"
        },
        "c2-billy1": {
          "mission": "c2-coffee",
          "timing": "after",
          "category": "general"
        },
        "c2-billy2": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "general",
          "requires": "c2-billy1"
        },
        "c2-avery": {
          "mission": "c2-coffee",
          "timing": "after",
          "category": "general"
        },
        "c2-bowling": {
          "mission": "c2-coffee",
          "timing": "after",
          "category": "general"
        },
        "c2-impound": {
          "mission": "c2-coffee",
          "timing": "after",
          "category": "general"
        },
        "c2-budget": {
          "mission": "c2-coffee",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c2-checkout"
        },
        "c2-bret": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "general"
        },
        "c2-hunt": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "collect",
          "requires": "c2-bret"
        },
        "c2-kirk": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "general",
          "requires": "ch1-kirk-effigies"
        },
        "c2-choice": {
          "mission": "c2-afternoon",
          "timing": "during",
          "category": "story"
        },
        "ch2-side": {
          "mission": "c2-checkout",
          "timing": "before",
          "category": "urgent"
        },
        "ch2-save": {
          "mission": "c2-checkout",
          "timing": "before",
          "category": "save"
        },
        "c2-wyman-classics": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "general",
          "requires": "c2-billy1"
        },
        "c2-kelly-map": {
          "mission": "c2-bag",
          "timing": "after",
          "category": "general",
          "reminderUntil": "c2-checkout"
        },
        "c2-pool": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "general"
        },
        "c2-bowling-extra": {
          "mission": "c2-coffee",
          "timing": "after",
          "category": "unique"
        },
        "c2-checkout-equipment": {
          "mission": "c2-checkout",
          "timing": "during",
          "category": "unique"
        },
        "c2-outfitters": {
          "mission": "c2-coffee",
          "timing": "later",
          "category": "unique"
        },
        "enc-kolt-ambush": {
          "mission": "c2-slam",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-atv-rally": {
          "mission": "c2-moved",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-caleb-tractor": {
          "mission": "c2-moved",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-harper-dog": {
          "mission": "c2-moved",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-farm-wife": {
          "mission": "c2-moved",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "c2-free-registration": {
          "mission": "c2-moses",
          "timing": "after",
          "category": "urgent"
        }
      },
      "notes": "Ordre indicatif, tâches intermédiaires regroupées ; certaines étapes se chevauchent. Sources indexées et guides complets, disponibilité incertaine signalée."
    },
    "3": {
      "chapter": "3",
      "missions": [
        "c3-welcome",
        "c3-dealer",
        "c3-antique",
        "c3-mia",
        "c3-tyrone",
        "c3-boobie",
        "c3-heders",
        "c3-jewelry",
        "c3-car",
        "c3-billing",
        "c3-impressions",
        "c3-traffic",
        "c3-credit",
        "c3-keys",
        "c3-ride",
        "c3-bank",
        "c3-security",
        "c3-slipping",
        "c3-property",
        "c3-safe",
        "c3-missing",
        "c3-cooties",
        "c3-charges",
        "c3-bricked",
        "c3-estate",
        "c3-heist"
      ],
      "links": {
        "apartment-books": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c3-heist"
        },
        "c3-book2": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "collect",
          "reminderUntil": "c3-heist"
        },
        "vanessa-car": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "unique",
          "reminderUntil": "c3-heist"
        },
        "c3-dealer-choice": {
          "mission": "c3-dealer",
          "timing": "during",
          "category": "story"
        },
        "c3-halifax-choice": {
          "mission": "c3-antique",
          "timing": "during",
          "category": "story"
        },
        "c3-halifax-follow": {
          "mission": "c3-antique",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c3-heist"
        },
        "c3-wheels": {
          "mission": "c3-mia",
          "timing": "after",
          "category": "general"
        },
        "c3-yago-start": {
          "mission": "c3-mia",
          "timing": "after",
          "category": "general"
        },
        "c3-lorena1": {
          "mission": "c3-tyrone",
          "timing": "after",
          "category": "relation"
        },
        "c3-drive": {
          "mission": "c3-tyrone",
          "timing": "after",
          "category": "general"
        },
        "c3-kyle": {
          "mission": "c3-boobie",
          "timing": "after",
          "category": "story",
          "requires": "c2-kyle2"
        },
        "c3-tool": {
          "mission": "c3-heders",
          "timing": "during",
          "category": "general"
        },
        "c3-richardson": {
          "mission": "c3-jewelry",
          "timing": "during",
          "category": "general"
        },
        "c3-donovan": {
          "mission": "c3-jewelry",
          "timing": "during",
          "category": "general"
        },
        "c3-casa": {
          "mission": "c3-jewelry",
          "timing": "during",
          "category": "general"
        },
        "c3-sell": {
          "mission": "c3-jewelry",
          "timing": "during",
          "category": "general"
        },
        "c3-yago2": {
          "mission": "c3-jewelry",
          "timing": "after",
          "category": "general",
          "requires": "c3-yago-start"
        },
        "c3-lorena2": {
          "mission": "c3-car",
          "timing": "after",
          "category": "relation"
        },
        "c3-karim": {
          "mission": "c3-traffic",
          "timing": "during",
          "category": "general"
        },
        "c3-randy": {
          "mission": "c3-keys",
          "timing": "after",
          "category": "general"
        },
        "c3-nextjob": {
          "mission": "c3-ride",
          "timing": "after",
          "category": "general"
        },
        "yago-race": {
          "mission": "c3-ride",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c3-heist",
          "requires": "c3-yago2"
        },
        "c3-planning": {
          "mission": "c3-slipping",
          "timing": "after",
          "category": "general"
        },
        "c3-cargo": {
          "mission": "c3-property",
          "timing": "during",
          "category": "story"
        },
        "c3-safe-practice": {
          "mission": "c3-safe",
          "timing": "during",
          "category": "general"
        },
        "c3-safe-choice": {
          "mission": "c3-safe",
          "timing": "during",
          "category": "story"
        },
        "c3-gil": {
          "mission": "c3-safe",
          "timing": "during",
          "category": "unique"
        },
        "c3-monty": {
          "mission": "c3-missing",
          "timing": "during",
          "category": "unique"
        },
        "c3-billy": {
          "mission": "c3-missing",
          "timing": "after",
          "category": "general",
          "requires": "c2-billy2"
        },
        "c3-yago-end": {
          "mission": "c3-missing",
          "timing": "after",
          "category": "general"
        },
        "c3-charges-choice": {
          "mission": "c3-charges",
          "timing": "during",
          "category": "relation"
        },
        "c3-redbag": {
          "mission": "c3-bricked",
          "timing": "during",
          "category": "unique"
        },
        "ch3-save": {
          "mission": "c3-heist",
          "timing": "before",
          "category": "save"
        },
        "c3-andy1": {
          "mission": "c3-mia",
          "timing": "later",
          "category": "general"
        },
        "c3-andy2": {
          "mission": "c3-mia",
          "timing": "later",
          "category": "general",
          "requires": "c3-andy1"
        },
        "c3-andy3": {
          "mission": "c3-mia",
          "timing": "later",
          "category": "general",
          "requires": "c3-andy2"
        },
        "c3-andy4": {
          "mission": "c3-mia",
          "timing": "later",
          "category": "general",
          "requires": "c3-andy3"
        },
        "c3-andy5": {
          "mission": "c3-mia",
          "timing": "later",
          "category": "general",
          "requires": "c3-andy4"
        },
        "c3-atm": {
          "mission": "c3-credit",
          "timing": "after",
          "category": "urgent",
          "requires": "c3-sell",
          "reminderUntil": "c3-heist"
        },
        "c3-payday": {
          "mission": "c3-jewelry",
          "timing": "later",
          "category": "general"
        },
        "c3-van": {
          "mission": "c3-jewelry",
          "timing": "later",
          "category": "general"
        },
        "c3-tyrone1": {
          "mission": "c3-tyrone",
          "timing": "later",
          "category": "general"
        },
        "c3-tyrone2": {
          "mission": "c3-tyrone",
          "timing": "later",
          "category": "unique",
          "requires": "c3-tyrone1"
        },
        "c3-dunk": {
          "mission": "c3-tyrone",
          "timing": "later",
          "category": "general"
        },
        "kenton-finale": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "kenton-check"
        },
        "papa-start": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "papa-trial": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "papa-start"
        },
        "papa-duo": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "papa-trial"
        },
        "papa-stunts": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "papa-duo"
        },
        "papa-flight": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "papa-stunts"
        },
        "papa-finale": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "papa-flight"
        },
        "randy-mamba": {
          "mission": "c3-keys",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "c3-randy"
        },
        "randy-thrax": {
          "mission": "c3-keys",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "c3-randy"
        },
        "yasmani-gold": {
          "mission": "c3-jewelry",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "yasmani-bank": {
          "mission": "c3-jewelry",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "randy-delivery": {
          "mission": "c3-keys",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": [
            "randy-mamba",
            "randy-thrax"
          ]
        },
        "randy-gift": {
          "mission": "c3-keys",
          "timing": "after",
          "category": "side",
          "placement": "indicative",
          "requires": "randy-delivery"
        },
        "enc-hunters": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-dumpster": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-fox": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-neighbors": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-gene": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-passenger": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-burned": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-couch": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-tempesta": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-bridge": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-motel": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-ghostship": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-sahara-delivery": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "general",
          "placement": "indicative"
        },
        "enc-beach-grappler": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-bikini-robbery": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-sewer-voice": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-ai-ceo": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-jackson": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-kitty-tail": {
          "mission": "c3-tyrone",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        },
        "enc-cigarette-trick": {
          "mission": "c3-welcome",
          "timing": "after",
          "category": "side",
          "placement": "indicative"
        }
      },
      "notes": "Ordre indicatif selon PowerPyx ; certaines missions simultanées. Les 38 entrées du sommaire sont représentées par des missions ou des sous-objectifs. Les activités ouvertes sans déclencheur précis sont rattachées à titre de repère."
    },
    "4": {
      "chapter": "4",
      "missions": [
        "c4-ocean",
        "c4-life",
        "c4-pool",
        "c4-cars",
        "c4-lawyer",
        "c4-heavy",
        "c4-party",
        "c4-photo",
        "c4-gainz",
        "c4-blood",
        "c4-baggage",
        "c4-watch",
        "c4-amateur",
        "c4-cash",
        "c4-dirty",
        "c4-babysitting",
        "c4-evidence",
        "c4-child",
        "c4-power",
        "c4-surveillance",
        "c4-delivery",
        "c4-team",
        "c4-catered",
        "c4-headliners",
        "c4-heist",
        "c4-loose",
        "c4-sunset",
        "c4-zero"
      ],
      "links": {
        "c4-old-home": {
          "mission": "c4-ocean",
          "timing": "before",
          "category": "urgent"
        },
        "c4-freecar": {
          "mission": "c4-cars",
          "timing": "during",
          "category": "relation"
        },
        "c4-date": {
          "mission": "c4-heavy",
          "timing": "after",
          "category": "relation"
        },
        "c4-fee": {
          "mission": "c4-party",
          "timing": "after",
          "category": "general",
          "reminderUntil": "c4-sunset"
        },
        "felipe": {
          "mission": "c4-party",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c4-power"
        },
        "c4-felipe-choice": {
          "mission": "c4-party",
          "timing": "after",
          "category": "story",
          "reminderUntil": "c4-power"
        },
        "c4-felipe-gift": {
          "mission": "c4-party",
          "timing": "later",
          "category": "unique"
        },
        "c4-eddie": {
          "mission": "c4-photo",
          "timing": "after",
          "category": "relation"
        },
        "c4-nate-choice": {
          "mission": "c4-gainz",
          "timing": "during",
          "category": "story"
        },
        "c4-remote": {
          "mission": "c4-blood",
          "timing": "after",
          "category": "collect"
        },
        "c4-call-nate": {
          "mission": "c4-amateur",
          "timing": "after",
          "category": "general"
        },
        "c4-nate-wait": {
          "mission": "c4-dirty",
          "timing": "after",
          "category": "general"
        },
        "c4-rafa": {
          "mission": "c4-babysitting",
          "timing": "after",
          "category": "general"
        },
        "c4-shayna": {
          "mission": "c4-lawyer",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c4-heist"
        },
        "c4-shayna-choice": {
          "mission": "c4-child",
          "timing": "after",
          "category": "story",
          "requires": "c4-shayna"
        },
        "c4-plans": {
          "mission": "c4-catered",
          "timing": "after",
          "category": "general"
        },
        "c4-heist-item": {
          "mission": "c4-heist",
          "timing": "during",
          "category": "unique"
        },
        "c4-money": {
          "mission": "c4-loose",
          "timing": "after",
          "category": "general"
        },
        "c4-valentina": {
          "mission": "c4-loose",
          "timing": "after",
          "category": "general"
        },
        "ch4-save": {
          "mission": "c4-sunset",
          "timing": "before",
          "category": "save"
        },
        "c4-relation": {
          "mission": "c4-sunset",
          "timing": "before",
          "category": "relation"
        },
        "c4-pete1": {
          "mission": "c4-pool",
          "timing": "after",
          "category": "general"
        },
        "pete-gun": {
          "mission": "c4-pool",
          "timing": "after",
          "category": "unique"
        },
        "c4-pete2": {
          "mission": "c4-pool",
          "timing": "later",
          "category": "general",
          "requires": "c4-pete1"
        },
        "c4-pete3": {
          "mission": "c4-pool",
          "timing": "later",
          "category": "general",
          "requires": "c4-pete2"
        },
        "c4-pete4": {
          "mission": "c4-pool",
          "timing": "later",
          "category": "general",
          "requires": "c4-pete3"
        },
        "c4-pete5": {
          "mission": "c4-pool",
          "timing": "later",
          "category": "general",
          "requires": "c4-pete4"
        },
        "c4-billy4": {
          "mission": "c4-pool",
          "timing": "later",
          "category": "general",
          "requires": "c3-billy"
        },
        "c4-billy5": {
          "mission": "c4-pool",
          "timing": "later",
          "category": "general",
          "requires": "c4-billy4"
        }
      },
      "notes": "39 étapes de référence couvertes, tâches courtes et options regroupées ; ordre indicatif. Plusieurs sources ne sont accessibles que par extraits. Les titres anglais ne sont pas présentés comme des traductions officielles."
    },
    "5": {
      "chapter": "5",
      "missions": [
        "c5-bird",
        "c5-liberties",
        "c5-doggie",
        "c5-baby",
        "c5-savage",
        "c5-abe",
        "c5-custody",
        "c5-road"
      ],
      "links": {
        "c5-stealth": {
          "mission": "c5-bird",
          "timing": "during",
          "category": "story"
        },
        "c5-baby-choice": {
          "mission": "c5-baby",
          "timing": "during",
          "category": "story"
        },
        "c5-unfinished": {
          "mission": "c5-abe",
          "timing": "after",
          "category": "general"
        },
        "c5-fee": {
          "mission": "c5-abe",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c5-custody"
        },
        "final-prof-jason": {
          "mission": "c5-abe",
          "timing": "after",
          "category": "story",
          "reminderUntil": "c5-custody"
        },
        "final-prof-lucia": {
          "mission": "c5-abe",
          "timing": "after",
          "category": "story",
          "reminderUntil": "c5-custody"
        },
        "final-relationship": {
          "mission": "c5-abe",
          "timing": "after",
          "category": "relation",
          "reminderUntil": "c5-custody"
        },
        "final-savings": {
          "mission": "c5-abe",
          "timing": "after",
          "category": "urgent",
          "reminderUntil": "c5-custody"
        },
        "c5-balance": {
          "mission": "c5-custody",
          "timing": "before",
          "category": "urgent"
        },
        "c5-income": {
          "mission": "c5-abe",
          "timing": "later",
          "category": "general"
        },
        "final-save": {
          "mission": "c5-custody",
          "timing": "before",
          "category": "save"
        },
        "c5-choice1": {
          "mission": "c5-custody",
          "timing": "during",
          "category": "story"
        },
        "c5-choice2": {
          "mission": "c5-road",
          "timing": "during",
          "category": "story"
        },
        "c5-free-roam": {
          "mission": "c5-road",
          "timing": "after",
          "category": "general"
        }
      },
      "notes": "Dix entrées PowerPyx, huit fiches principales dont Honest Abe et deux tâches intermédiaires intégrées. Les choix finaux ne sont révélés qu'au niveau 3. Aucun objet définitivement manquable spécifique identifié par les sources consultées. Critères de fin issus de guides, non garantis officiellement."
    }
  }
};

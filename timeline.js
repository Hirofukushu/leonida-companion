/* v0.14 — chapitre 2, audit groupé */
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
      "category": "side"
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
      "mission": "route-swamped",
      "timing": "after",
      "category": "later"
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
      "category": "side"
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
        }
      },
      "notes": "Ordre indicatif, tâches intermédiaires regroupées ; certaines étapes se chevauchent. Sources indexées et guides complets, disponibilité incertaine signalée."
    }
  }
};

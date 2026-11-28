/* v0.13 — contrôle de couverture, audit non exhaustif */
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
  "notes": "Les liens définissent le moment pratique d'affichage, pas une preuve de fenêtre d'apparition ou de caractère manquable. Les échéances incertaines sont indiquées dans chaque fiche. Les identifiants des objectifs restent stables. v0.8 : ordre indicatif d'après PowerPyx ; plusieurs missions peuvent être réalisées dans un ordre différent. Seules les fenêtres explicitement étayées produisent un rappel persistant. v0.11 : rappels des cinq préparatifs avant Coming Home ; fenêtre établie par des extraits de guides, non testée en jeu. v0.12 : la sauvegarde préventive est avancée avant Recalibration par prudence ; l'échéance exacte est contradictoire entre deux guides. v0.13 : 22 fiches de missions principales et tâches bancaires intégrées en sous-objectifs. Le décompte varie selon les guides. Les deux activités de récupération sont distinctes. Les enquêtes de Kirk sont rattachées à un repère pratique, sans preuve de déblocage par cette mission."
};

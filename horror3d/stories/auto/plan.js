// a sample plan for local checks; the real one is written by autotube/auto3d.py for every Short
export const PLAN = {
 "title": "What If Grandpa Left Everything To The Cat?",
 "description": "Grandpa's will had one surprise. Who in your family would get the cat's money?",
 "cta": "Tag a friend who is waiting for an inheritance",
 "hashtags": [
  "#darkhumor",
  "#comedy",
  "#whatif"
 ],
 "cover": [
  "GRANDPA'S",
  "!WILL"
 ],
 "cast": [
  {
   "name": "Gary",
   "look": {
    "kind": "man",
    "hair": "short",
    "hair_color": "brown",
    "skin": "light",
    "outfit": "green",
    "extras": [
     "tie"
    ]
   }
  },
  {
   "name": "Linda",
   "look": {
    "kind": "woman",
    "hair": "bun",
    "hair_color": "blonde",
    "skin": "tan",
    "outfit": "purple",
    "extras": [
     "glasses"
    ]
   }
  },
  {
   "name": "Mr Pike",
   "look": {
    "kind": "oldman",
    "hair": "bald",
    "hair_color": "grey",
    "skin": "pale",
    "outfit": "black",
    "extras": [
     "moustache",
     "bowtie"
    ]
   }
  }
 ],
 "lines": [
  {
   "text": "One day, rich Grandpa Joe died, and his greedy kids Gary and Linda raced to the funeral.",
   "place": "graveyard",
   "light": "day",
   "chars": [
    {
     "name": "Gary",
     "slot": "left",
     "expr": "grin",
     "pose": "hang"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "grin",
     "pose": "hang"
    }
   ],
   "speaker": "narrator",
   "cam": "wide",
   "focus": null,
   "pop": {
    "word": "raced",
    "text": "VROOM!",
    "color": "yellow"
   },
   "icon": null,
   "sfx": "whoosh",
   "twist": false
  },
  {
   "text": "They cried the loudest tears in town. Linda even used a tissue.",
   "place": "graveyard",
   "light": "day",
   "chars": [
    {
     "name": "Gary",
     "slot": "left",
     "expr": "pained",
     "pose": "cheek"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "pained",
     "pose": "cheek"
    }
   ],
   "speaker": "narrator",
   "cam": "close",
   "focus": "Linda",
   "pop": null,
   "icon": null,
   "sfx": "none",
   "twist": false
  },
  {
   "text": "Then the lawyer, Mr Pike, opened the will.",
   "place": "office",
   "light": "day",
   "chars": [
    {
     "name": "Mr Pike",
     "slot": "center",
     "expr": "stern",
     "pose": "hang"
    },
    {
     "name": "Gary",
     "slot": "left",
     "expr": "nervous",
     "pose": "hang"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "nervous",
     "pose": "hang"
    }
   ],
   "speaker": "narrator",
   "cam": "medium",
   "focus": null,
   "pop": null,
   "icon": {
    "kind": "letter",
    "near": "Mr Pike"
   },
   "sfx": "pop",
   "twist": false
  },
  {
   "text": "\"Grandpa leaves his house, his car and ten million dollars...\"",
   "place": "office",
   "light": "day",
   "chars": [
    {
     "name": "Mr Pike",
     "slot": "center",
     "expr": "neutral",
     "pose": "point"
    },
    {
     "name": "Gary",
     "slot": "left",
     "expr": "grin",
     "pose": "up"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "grin",
     "pose": "up"
    }
   ],
   "speaker": "Mr Pike",
   "cam": "push",
   "focus": null,
   "pop": {
    "word": "million",
    "text": "$10,000,000",
    "color": "green"
   },
   "icon": {
    "kind": "money",
    "near": "Gary"
   },
   "sfx": "cash",
   "twist": false
  },
  {
   "text": "\"...to his cat, Mister Whiskers.\"",
   "place": "office",
   "light": "day",
   "chars": [
    {
     "name": "Mr Pike",
     "slot": "center",
     "expr": "grin",
     "pose": "hang"
    },
    {
     "name": "Gary",
     "slot": "left",
     "expr": "shock",
     "pose": "hang"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "shock",
     "pose": "cheek"
    }
   ],
   "speaker": "Mr Pike",
   "cam": "close",
   "focus": "Gary",
   "pop": {
    "word": "cat",
    "text": "THE CAT?!",
    "color": "red"
   },
   "icon": null,
   "sfx": "sting",
   "twist": false
  },
  {
   "text": "Gary and Linda had one idea: become the cat's best friends.",
   "place": "living",
   "light": "day",
   "chars": [
    {
     "name": "Gary",
     "slot": "left",
     "expr": "grin",
     "pose": "reach"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "grin",
     "pose": "reach"
    }
   ],
   "speaker": "narrator",
   "cam": "medium",
   "focus": null,
   "pop": null,
   "icon": {
    "kind": "heart",
    "near": "Linda"
   },
   "sfx": "none",
   "twist": false
  },
  {
   "text": "They bought it fish, a gold bed and a tiny crown.",
   "place": "shop",
   "light": "day",
   "chars": [
    {
     "name": "Gary",
     "slot": "left",
     "expr": "smile",
     "pose": "up"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "smile",
     "pose": "up"
    }
   ],
   "speaker": "narrator",
   "cam": "push",
   "focus": null,
   "pop": null,
   "icon": {
    "kind": "crown",
    "near": "Gary"
   },
   "sfx": "cash",
   "twist": false
  },
  {
   "text": "For a whole year, they slept on the floor, so the cat had the sofa.",
   "place": "living",
   "light": "night",
   "chars": [
    {
     "name": "Gary",
     "slot": "left",
     "expr": "dazed",
     "pose": "hang"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "pained",
     "pose": "hang"
    }
   ],
   "speaker": "narrator",
   "cam": "wide",
   "focus": null,
   "pop": null,
   "icon": null,
   "sfx": "none",
   "twist": false
  },
  {
   "text": "Then Mr Pike knocked with the cat's new will.",
   "place": "living",
   "light": "day",
   "chars": [
    {
     "name": "Mr Pike",
     "slot": "center",
     "expr": "stern",
     "pose": "hang"
    },
    {
     "name": "Gary",
     "slot": "left",
     "expr": "grin",
     "pose": "up"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "grin",
     "pose": "up"
    }
   ],
   "speaker": "narrator",
   "cam": "medium",
   "focus": null,
   "pop": null,
   "icon": {
    "kind": "letter",
    "near": "Mr Pike"
   },
   "sfx": "knock",
   "twist": false
  },
  {
   "text": "\"Mister Whiskers leaves everything... to the lawyer who feeds him on weekends. Me.\"",
   "place": "living",
   "light": "day",
   "chars": [
    {
     "name": "Mr Pike",
     "slot": "center",
     "expr": "laugh",
     "pose": "up"
    },
    {
     "name": "Gary",
     "slot": "left",
     "expr": "shock",
     "pose": "hang"
    },
    {
     "name": "Linda",
     "slot": "right",
     "expr": "shock",
     "pose": "cheek"
    }
   ],
   "speaker": "Mr Pike",
   "cam": "close",
   "focus": "Mr Pike",
   "pop": {
    "word": "me",
    "text": "ME!",
    "color": "yellow"
   },
   "icon": null,
   "sfx": "sting",
   "twist": true
  }
 ]
};

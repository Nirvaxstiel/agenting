/* Track configuration and navigation rail data. Slide numbers are absolute across all tracks. */
window.DECK_TRACKS = {
  "atlas": {
    "label": "Understand",
    "caseTitle": "The running example",
    "caseNote": "Organize 12 example files in Downloads · keep this task in view as concepts appear",
    "phases": [
      {
        "label": "REQUEST",
        "go": 1
      },
      {
        "label": "INSPECT",
        "go": 5
      },
      {
        "label": "CLASSIFY",
        "go": 6
      },
      {
        "label": "PLAN",
        "go": 7
      },
      {
        "label": "REVIEW",
        "go": 8
      },
      {
        "label": "ACT",
        "go": 9
      },
      {
        "label": "VERIFY",
        "go": 9
      }
    ],
    "phaseForSlide": {
      "0": 0,
      "1": 0,
      "2": 0,
      "3": 0,
      "4": 0,
      "5": 1,
      "6": 2,
      "7": 3,
      "8": 4,
      "9": 6
    }
  },
  "build": {
    "label": "Build",
    "caseTitle": "Build",
    "caseNote": "Sixteen slides, from print to a loop that calls a model, a tool, and itself",
    "phases": [
      {
        "label": "OVERVIEW",
        "go": 15
      },
      {
        "label": "PROGRAM",
        "go": 16
      },
      {
        "label": "LOOP",
        "go": 17
      },
      {
        "label": "CALL",
        "go": 18
      },
      {
        "label": "PARSE",
        "go": 20
      },
      {
        "label": "TOOL",
        "go": 22
      },
      {
        "label": "RESULT",
        "go": 23
      },
      {
        "label": "CLOSE",
        "go": 24
      },
      {
        "label": "BEYOND",
        "go": 26
      }
    ],
    "phaseForSlide": {
      "16": 1,
      "17": 2,
      "18": 3,
      "19": 3,
      "20": 4,
      "21": 4,
      "22": 5,
      "23": 6,
      "24": 7,
      "25": 7,
      "26": 8,
      "27": 8,
      "28": 8,
      "29": 8,
      "30": 8,
      "15": 0
    },
    "status": {}
  },
  "local": {
    "label": "Run locally",
    "caseTitle": "Run locally",
    "caseNote": "What the weights are, what quantization costs, and what running it yourself means",
    "phases": [
      {
        "label": "WEIGHTS",
        "go": 31
      },
      {
        "label": "MATH",
        "go": 33
      },
      {
        "label": "SIZE",
        "go": 34
      },
      {
        "label": "MODALITY",
        "go": 36
      },
      {
        "label": "LOCAL",
        "go": 39
      }
    ],
    "phaseForSlide": {
      "31": 0,
      "32": 0,
      "33": 1,
      "34": 2,
      "35": 2,
      "36": 3,
      "37": 3,
      "38": 3,
      "39": 4
    },
    "status": {}
  },
  "map": {
    "label": "The whole map",
    "caseTitle": "Finished",
    "caseNote": "Every track and every slide in one view, with links back to each one",
    "phases": [
      {
        "label": "MAP",
        "go": 40
      }
    ],
    "phaseForSlide": {
      "40": 0
    }
  }
};

window.DECK_NAV = [
  {
    "track": "atlas",
    "label": "Understand",
    "note": "One folder, twelve files, followed from request to verified result.",
    "groups": [
      {
        "name": "Start here",
        "items": [
          [
            0,
            "Your AI subscription can do more",
            "The problem we're solving"
          ],
          [
            1,
            "A familiar task",
            "Organize a messy folder"
          ]
        ]
      },
      {
        "name": "Understand the moving parts",
        "items": [
          [
            2,
            "What a model does",
            "And what it cannot do alone"
          ],
          [
            3,
            "The harness",
            "The application around the model"
          ],
          [
            4,
            "Tools and access",
            "How software reaches your files"
          ],
          [
            5,
            "Inspect and understand",
            "Context and file contents"
          ],
          [
            6,
            "Classify and decide",
            "Rules, models, and uncertainty"
          ],
          [
            7,
            "Make a plan",
            "DAGs and task dependencies"
          ],
          [
            8,
            "Review before action",
            "Permissions and guardrails"
          ],
          [
            9,
            "Execute and verify",
            "The loop in real life"
          ]
        ]
      },
      {
        "name": "Go further",
        "items": [
          [
            10,
            "When things go wrong",
            "Common roadblocks"
          ],
          [
            11,
            "Context and memory",
            "What to keep and retrieve"
          ],
          [
            12,
            "Models, providers, money",
            "Subscriptions and API access"
          ],
          [
            13,
            "Delegation and swarms",
            "When multiple workers help"
          ],
          [
            14,
            "Choose a starting point",
            "What to try next"
          ]
        ]
      }
    ]
  },
  {
    "track": "build",
    "label": "Build",
    "note": "From a print statement to a working loop, across sixteen slides.",
    "groups": [
      {
        "name": "From zero to a loop",
        "items": [
          [
            15,
            "The whole program",
            "Read the script before the pieces"
          ],
          [
            16,
            "Hello world",
            "What a program is"
          ],
          [
            17,
            "A for loop",
            "Repeating a block"
          ],
          [
            18,
            "Call a model",
            "The request and the reply"
          ],
          [
            19,
            "Text is not an action",
            "What the reply can and cannot do"
          ],
          [
            20,
            "Structured output",
            "Text into fields"
          ],
          [
            21,
            "A tool request",
            "Allow-listing what the model can ask for"
          ],
          [
            22,
            "Mock the tool",
            "Pretend first, then make it real"
          ],
          [
            23,
            "Return the result",
            "The model sees what happened"
          ],
          [
            24,
            "Complete the loop",
            "The harness in forty-one lines"
          ]
        ]
      },
      {
        "name": "Beyond the loop",
        "items": [
          [
            25,
            "Back to the folder",
            "The case study mapped to functions"
          ],
          [
            26,
            "What a tool is",
            "Command line and mouse"
          ],
          [
            27,
            "External capabilities",
            "Connectors and credentials"
          ],
          [
            28,
            "What leaves your machine",
            "The double edge"
          ],
          [
            29,
            "Safeguards",
            "Six layers a beginner can set"
          ],
          [
            30,
            "Why a protocol exists",
            "A published tool for a system you do not reach"
          ]
        ]
      }
    ]
  },
  {
    "track": "local",
    "label": "Run locally",
    "note": "What a model is made of, and what changes when it runs on your machine.",
    "groups": [
      {
        "name": "What a model is made of",
        "items": [
          [
            31,
            "What a model is",
            "Patterns, not facts"
          ],
          [
            32,
            "Weights",
            "A file full of numbers"
          ],
          [
            33,
            "Matrix multiplication",
            "The one operation, repeated"
          ],
          [
            34,
            "Quantization",
            "Fewer bits per weight"
          ],
          [
            35,
            "Size and hardware",
            "What your machine can run"
          ]
        ]
      },
      {
        "name": "Modalities and trade-offs",
        "items": [
          [
            36,
            "Language vs image models",
            "Different builds, different failures"
          ],
          [
            37,
            "Tokens vs diffusion",
            "Two ways to generate"
          ],
          [
            38,
            "Speech and voice",
            "Audio models"
          ],
          [
            39,
            "Local vs rented",
            "What you gain and what you take on"
          ]
        ]
      }
    ]
  },
  {
    "track": "map",
    "label": "The whole map",
    "note": "The end of the journey, and every slide in one place.",
    "groups": [
      {
        "name": "Closing",
        "items": [
          [
            40,
            "You have reached the end",
            "The whole guide in one view"
          ]
        ]
      }
    ]
  }
];

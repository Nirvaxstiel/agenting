/* Track configuration and navigation rail data. Slide numbers are absolute across all tracks. */
window.DECK_TRACKS = {
  "atlas": {
    "label": "Understand",
    "caseTitle": "The running example",
    "caseNote": "Organize {{word:files}} example files in Downloads · follow this folder from request to verified result",
    "phases": [
      {
        "label": "REQUEST",
        "go": "{{num:request}}"
      },
      {
        "label": "INSPECT",
        "go": "{{num:inspect}}"
      },
      {
        "label": "CLASSIFY",
        "go": "{{num:classify}}"
      },
      {
        "label": "PLAN",
        "go": "{{num:plan}}"
      },
      {
        "label": "REVIEW",
        "go": "{{num:review}}"
      },
      {
        "label": "ACT",
        "go": "{{num:execute}}"
      },
      {
        "label": "VERIFY",
        "go": "{{num:execute}}"
      }
    ],
    "phaseForSlide": {
      "{{num:first-run-install}}": 0,
      "{{num:first-run-access}}": 0,
      "{{num:first-run-verify}}": 0,
      "{{num:first-run-settings}}": 0,
      "{{num:intro}}": 0,
      "{{num:request}}": 0,
      "{{num:model}}": 0,
      "{{num:harness}}": 0,
      "{{num:tools}}": 0,
      "{{num:inspect}}": 1,
      "{{num:classify}}": 2,
      "{{num:plan}}": 3,
      "{{num:review}}": 4,
      "{{num:execute}}": 6,
      "{{num:capabilities}}": 6,
      "{{num:model-capability}}": 6,
      "{{num:model-routing}}": 6,
      "{{num:reasoning-effort}}": 6,
      "{{num:subscription-economics}}": 6,
      "{{num:convenience-cost}}": 6
    }
  },
  "build": {
    "label": "Build",
    "caseTitle": "Build",
    "caseNote": "{{Word:track:build}} slides, from print to a loop that calls a model, a tool, and itself",
    "phases": [
      {
        "label": "OVERVIEW",
        "go": "{{num:whole-program}}"
      },
      {
        "label": "PROGRAM",
        "go": "{{num:hello}}"
      },
      {
        "label": "LOOP",
        "go": "{{num:for-loop}}"
      },
      {
        "label": "CALL",
        "go": "{{num:call}}"
      },
      {
        "label": "PARSE",
        "go": "{{num:parsing}}"
      },
      {
        "label": "TOOL",
        "go": "{{num:mock-tool}}"
      },
      {
        "label": "RESULT",
        "go": "{{num:tool-result}}"
      },
      {
        "label": "CLOSE",
        "go": "{{num:loop}}"
      },
      {
        "label": "BEYOND",
        "go": "{{num:tool-basics}}"
      }
    ],
    "phaseForSlide": {
      "{{num:hello}}": 1,
      "{{num:for-loop}}": 2,
      "{{num:call}}": 3,
      "{{num:text}}": 3,
      "{{num:parsing}}": 4,
      "{{num:tool-request}}": 4,
      "{{num:mock-tool}}": 5,
      "{{num:tool-result}}": 6,
      "{{num:loop}}": 7,
      "{{num:folder-loop}}": 7,
      "{{num:tool-basics}}": 8,
      "{{num:services}}": 8,
      "{{num:data-edges}}": 8,
      "{{num:safeguards}}": 8,
      "{{num:protocol}}": 8,
      "{{num:where-text-goes}}": 8,
      "{{num:instructions-to-software}}": 8,
      "{{num:context-grows}}": 8,
      "{{num:version-control}}": 8,
      "{{num:version-control-storage}}": 8,
      "{{num:worktrees}}": 8,
      "{{num:whole-program}}": 0
    }
  },
  "local": {
    "label": "Run locally",
    "caseTitle": "Run locally",
    "caseNote": "What a model is made of, and what changes when it runs on your machine",
    "phases": [
      {
        "label": "WEIGHTS",
        "go": "{{num:what-model-is}}"
      },
      {
        "label": "MATH",
        "go": "{{num:matmul}}"
      },
      {
        "label": "SIZE",
        "go": "{{num:quantization}}"
      },
      {
        "label": "MODALITY",
        "go": "{{num:modalities}}"
      },
      {
        "label": "LOCAL",
        "go": "{{num:run-local}}"
      }
    ],
    "phaseForSlide": {
      "{{num:what-model-is}}": 0,
      "{{num:weights}}": 0,
      "{{num:matmul}}": 1,
      "{{num:quantization}}": 2,
      "{{num:size}}": 2,
      "{{num:modalities}}": 3,
      "{{num:generation}}": 3,
      "{{num:audio}}": 3,
      "{{num:run-local}}": 4
    }
  },
  "map": {
    "label": "The whole map",
    "caseTitle": "Finished",
    "caseNote": "Every track and every slide in one view, with links back to each one",
    "phases": [
      {
        "label": "CAPSTONE",
        "go": "{{num:combined-demo}}"
      },
      {
        "label": "MAP",
        "go": "{{num:whole-map}}"
      }
    ],
    "phaseForSlide": {
      "{{num:combined-demo}}": 0,
      "{{num:whole-map}}": 1
    }
  }
};

window.DECK_NAV = [
  {
    "track": "atlas",
    "label": "Understand",
    "note": "One folder, {{word:files}} files, followed from request to verified result.",
    "groups": [
      {
        "name": "Start here",
        "items": [
          [
            "{{num:intro}}",
            "Your AI subscription can do more",
            "The problem we're solving"
          ],
          [
            "{{num:request}}",
            "A familiar task",
            "Organize a messy folder"
          ],
          [
            "{{num:first-run-install}}",
            "First run: install",
            "Open a copy of the example folder"
          ],
          [
            "{{num:first-run-access}}",
            "First run: connect a model",
            "A free catalog, an existing account, or a gateway key"
          ],
          [
            "{{num:first-run-verify}}",
            "First run: prove it works",
            "One small change, read and undone"
          ],
          [
            "{{num:first-run-settings}}",
            "First run: set the switches",
            "Approvals, lists, model picker, visible steps"
          ]
        ]
      },
      {
        "name": "Understand the moving parts",
        "items": [
          [
            "{{num:model}}",
            "What a model does",
            "And what it cannot do alone"
          ],
          [
            "{{num:harness}}",
            "The harness",
            "The application around the model"
          ],
          [
            "{{num:tools}}",
            "Tools and access",
            "How software reaches your files"
          ],
          [
            "{{num:inspect}}",
            "Inspect and understand",
            "Context and file contents"
          ],
          [
            "{{num:classify}}",
            "Classify and decide",
            "Rules, models, and uncertainty"
          ],
          [
            "{{num:plan}}",
            "Make a plan",
            "DAGs and task dependencies"
          ],
          [
            "{{num:review}}",
            "Review before action",
            "Permissions and guardrails"
          ],
          [
            "{{num:execute}}",
            "Execute and verify",
            "The loop in real life"
          ]
        ]
      },
      {
        "name": "Go further",
        "items": [
          [
            "{{num:obstacles}}",
            "When things go wrong",
            "Common roadblocks"
          ],
          [
            "{{num:context}}",
            "Context and memory",
            "What to keep and retrieve"
          ],
          [
            "{{num:capabilities}}",
            "Every capability has a cost",
            "What gets added, and what it costs"
          ],
          [
            "{{num:providers}}",
            "Models, providers, money",
            "Subscriptions and API access"
          ],
          [
            "{{num:delegation}}",
            "Delegation and swarms",
            "When multiple workers help"
          ]
        ]
      },
      {
        "name": "Routing and economics",
        "items": [
          [
            "{{num:model-capability}}",
            "Judging what a model can do",
            "Context, benchmarks, cost per task"
          ],
          [
            "{{num:model-routing}}",
            "Choosing a model per task",
            "Routing, fallback, trade-offs"
          ],
          [
            "{{num:reasoning-effort}}",
            "The reasoning effort dial",
            "What more thinking costs, and when it hurts"
          ],
          [
            "{{num:subscription-economics}}",
            "Paying for agents",
            "Five arrangements and their real costs"
          ]
        ]
      },
      {
        "name": "Choose a starting point",
        "items": [
          [
            "{{num:convenience-cost}}",
            "Convenience and understanding",
            "Delegate, understand, automate"
          ],
          [
            "{{num:starting-point}}",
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
    "note": "From a print statement to a working loop, across {{word:track:build}} slides.",
    "groups": [
      {
        "name": "From zero to a loop",
        "items": [
          [
            "{{num:whole-program}}",
            "The whole program",
            "Read the script before the pieces"
          ],
          [
            "{{num:hello}}",
            "Hello world",
            "What a program is"
          ],
          [
            "{{num:for-loop}}",
            "A for loop",
            "Repeating a block"
          ],
          [
            "{{num:call}}",
            "Call a model",
            "The request and the reply"
          ],
          [
            "{{num:text}}",
            "Text is not an action",
            "What the reply can and cannot do"
          ],
          [
            "{{num:parsing}}",
            "Structured output",
            "Text into fields"
          ],
          [
            "{{num:tool-request}}",
            "A tool request",
            "Allow-listing what the model can ask for"
          ],
          [
            "{{num:mock-tool}}",
            "Mock the tool",
            "Pretend first, then make it real"
          ],
          [
            "{{num:tool-result}}",
            "Return the result",
            "The model sees what happened"
          ],
          [
            "{{num:loop}}",
            "Complete the loop",
            "The harness in {{word:script-lines}} lines"
          ]
        ]
      },
      {
        "name": "Beyond the loop",
        "items": [
          [
            "{{num:folder-loop}}",
            "Back to the folder",
            "The running example mapped to functions"
          ],
          [
            "{{num:tool-basics}}",
            "What a tool is",
            "Command line and mouse"
          ],
          [
            "{{num:services}}",
            "External capabilities",
            "Connectors and credentials"
          ],
          [
            "{{num:data-edges}}",
            "What leaves your machine",
            "The double edge"
          ],
          [
            "{{num:safeguards}}",
            "Safeguards",
            "{{Word:safeguard-layers}} layers a beginner can set"
          ],
          [
            "{{num:protocol}}",
            "Why a protocol exists",
            "A published tool for a system you do not reach"
          ],
          [
            "{{num:where-text-goes}}",
            "Where the text goes",
            "Instructions, project files, skills and memory in one list"
          ],
          [
            "{{num:instructions-to-software}}",
            "From instruction to script",
            "When a procedure becomes a program"
          ],
          [
            "{{num:context-grows}}",
            "The context keeps growing",
            "Every turn sends the whole list again"
          ]
        ]
      },
      {
        "name": "Git and parallel work",
        "items": [
          [
            "{{num:version-control}}",
            "Version control",
            "Commits, branches and diffs"
          ],
          [
            "{{num:version-control-storage}}",
            "Large files and LFS",
            "Pointers instead of copies"
          ],
          [
            "{{num:worktrees}}",
            "Worktrees",
            "One repository, parallel work"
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
            "{{num:what-model-is}}",
            "What a model is",
            "Patterns, not facts"
          ],
          [
            "{{num:weights}}",
            "Weights",
            "A file full of numbers"
          ],
          [
            "{{num:matmul}}",
            "Matrix multiplication",
            "The one operation, repeated"
          ],
          [
            "{{num:quantization}}",
            "Quantization",
            "Fewer bits per weight"
          ],
          [
            "{{num:size}}",
            "Size and hardware",
            "What your machine can run"
          ]
        ]
      },
      {
        "name": "Modalities and trade-offs",
        "items": [
          [
            "{{num:modalities}}",
            "Language vs image models",
            "Different builds, different failures"
          ],
          [
            "{{num:generation}}",
            "Tokens vs diffusion",
            "Two ways to generate"
          ],
          [
            "{{num:audio}}",
            "Speech and voice",
            "Audio models"
          ],
          [
            "{{num:run-local}}",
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
    "note": "Every slide in one place, and the route that leads through them.",
    "groups": [
      {
        "name": "Capstone",
        "items": [
          [
            "{{num:combined-demo}}",
            "One task, eight moves",
            "From an instruction to a system that keeps its history"
          ]
        ]
      },
      {
        "name": "Closing",
        "items": [
          [
            "{{num:whole-map}}",
            "You have reached the end",
            "The whole guide in one view"
          ]
        ]
      }
    ]
  }
];

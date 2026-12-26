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
        "go": "{{num:first-run-verify}}"
      }
    ],
    "phaseForSlide": {
      "{{num:first-run-install}}": 0,
      "{{num:first-run-access}}": 0,
      "{{num:first-run-verify}}": 6,
      "{{num:first-run-settings}}": 0,
      "{{num:xqc}}": 0,
      "{{num:frontier}}": 0,
      "{{num:proof}}": 0,
      "{{num:intro}}": 0,
      "{{num:places}}": 0,
      "{{num:start}}": 0,
      "{{num:request}}": 0,
      "{{num:model}}": 0,
      "{{num:harness}}": 0,
      "{{num:tools}}": 0,
      "{{num:inspect}}": 1,
      "{{num:classify}}": 2,
      "{{num:plan}}": 3,
      "{{num:review}}": 4,
      "{{num:execute}}": 5
    }
  },
  "build": {
    "label": "Build",
    "caseTitle": "Build",
    "caseNote": "{{Word:track:build}} slides, from print to a loop that calls a model, a tool, and itself",
    "phases": [
      {
        "label": "OVERVIEW",
        "go": "{{num:bare-bones}}"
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
      "{{num:version-control}}": 4,
      "{{num:worktrees}}": 8,
      "{{num:combined-demo}}": 8,
      "{{num:whole-program}}": 0,
      "{{num:bare-bones}}": 0
    }
  },
  "security": {
    "label": "Security",
    "caseTitle": "Security",
    "caseNote": "How a sentence in a file can move an agent, and the layers that hold",
    "phases": [
      {
        "label": "WHAT",
        "go": "{{num:injection}}"
      },
      {
        "label": "EXAMPLES",
        "go": "{{num:naming}}"
      },
      {
        "label": "LAYERS",
        "go": "{{num:filters}}"
      },
      {
        "label": "SKILLS",
        "go": "{{num:skill-risk}}"
      },
      {
        "label": "CHECK",
        "go": "{{num:watch}}"
      }
    ],
    "phaseForSlide": {
      "{{num:rules}}": 0,
      "{{num:injection}}": 0,
      "{{num:naming}}": 1,
      "{{num:filters}}": 2,
      "{{num:gate}}": 2,
      "{{num:marking}}": 2,
      "{{num:boundary}}": 2,
      "{{num:skill-risk}}": 3,
      "{{num:skill-scan}}": 3,
      "{{num:skill-review}}": 3,
      "{{num:ease}}": 3,
      "{{num:watch}}": 4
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
        "label": "MAP",
        "go": "{{num:whole-map}}"
      }
    ],
    "phaseForSlide": {
      "{{num:whole-map}}": 0
    }
  }
};

/* Profile quiz registry: ten reader profiles, each keyed by the path id it
   stands for, and five single-choice situation questions whose answers carry
   weights per profile. Rendered by js/17-quiz.js into the [data-quiz-mount]
   slot in the intro start block. Strict JSON on purpose so tools/build.py can
   load it and reject a profile that names no path, a weight that names no
   profile, or a quiz that leaves a profile unreachable. */
window.DECK_PROFILES = {
  "profiles": [
    {
      "id": "words",
      "name": "The Curious Bystander",
      "sentence": "I want to understand it first.",
      "description": "Plain names for the pieces first, then the words the rest of the guide uses."
    },
    {
      "id": "cost",
      "name": "The Meter Watcher",
      "sentence": "I am paying for this and not sure what for.",
      "description": "What you actually choose, who gets the money, and what a subscription covers."
    },
    {
      "id": "safe",
      "name": "The Basement Vault",
      "sentence": "I do not want my data in the cloud.",
      "description": "What leaves your machine, what an agent may run, and how to check its work."
    },
    {
      "id": "setup",
      "name": "The Late Arrival",
      "sentence": "I want to set one up.",
      "description": "One app, one model connection, and a check that it works."
    },
    {
      "id": "one-job",
      "name": "One Real Job",
      "sentence": "I have one job I need done.",
      "description": "One folder task, followed step by step from request to checked result."
    },
    {
      "id": "demo-gap",
      "name": "The Demo Believer",
      "sentence": "The demo worked; mine did not.",
      "description": "Why a demo that worked does not survive on your own machine, and what to check next."
    },
    {
      "id": "better",
      "name": "The Benchmarker",
      "sentence": "My colleague gets better results than I do.",
      "description": "Why the same tool gives different results, and what to change in instructions, context, and review."
    },
    {
      "id": "local",
      "name": "The Shed Tinkerer",
      "sentence": "I want it running on my own machine.",
      "description": "What runs on your own machine, what a local model can handle, and where it stops."
    },
    {
      "id": "door",
      "name": "The Foot in the Door",
      "sentence": "I want something to show to get a foot in the door.",
      "description": "One checked task, one working loop, one cost note: evidence you can show."
    },
    {
      "id": "weeds",
      "name": "The Receipts Auditor",
      "sentence": "Show me how it actually works.",
      "description": "Weights, matrices, quantization, and why a model takes the space it does."
    }
  ],
  "questions": [
    {
      "id": "q1",
      "text": "Why are you here?",
      "answers": [
        { "text": "I want to understand what an agent is.", "weights": { "words": 3 } },
        { "text": "I am paying for AI tools and not sure what I am getting.", "weights": { "cost": 3 } },
        { "text": "I have a task I want done.", "weights": { "one-job": 3 } },
        { "text": "I tried something and it did not work.", "weights": { "demo-gap": 3 } },
        { "text": "My colleague gets better results than me.", "weights": { "better": 3 } },
        { "text": "I want to understand how the models actually work.", "weights": { "weeds": 3 } },
        { "text": "I want something to show to get a foot in the door.", "weights": { "door": 3 } }
      ]
    },
    {
      "id": "q2",
      "text": "How do you feel about your data?",
      "answers": [
        { "text": "I do not want it leaving my machine.", "weights": { "local": 3, "safe": 1 } },
        { "text": "I want to know what leaves, but the cloud is fine.", "weights": { "safe": 3 } },
        { "text": "Not worried, as long as I know the cost.", "weights": { "cost": 2 } },
        { "text": "I have not thought about it.", "weights": { "words": 1, "setup": 1 } }
      ]
    },
    {
      "id": "q3",
      "text": "What have you tried so far?",
      "answers": [
        { "text": "Nothing yet.", "weights": { "words": 2, "setup": 2 } },
        { "text": "I installed an app but have not done much.", "weights": { "setup": 3 } },
        { "text": "I have used chat AI, not agents.", "weights": { "one-job": 2, "words": 1 } },
        { "text": "I followed a tutorial or a demo.", "weights": { "demo-gap": 2, "one-job": 1 } },
        { "text": "I already run things locally.", "weights": { "local": 3, "weeds": 1 } }
      ]
    },
    {
      "id": "q4",
      "text": "How deep do you want to go?",
      "answers": [
        { "text": "A few minutes to get oriented.", "weights": { "words": 2, "cost": 1 } },
        { "text": "An afternoon to set something up.", "weights": { "setup": 3 } },
        { "text": "A weekend to get my hands dirty.", "weights": { "one-job": 2, "local": 1, "weeds": 1 } },
        { "text": "As long as it takes; I want the details.", "weights": { "weeds": 3 } }
      ]
    },
    {
      "id": "q5",
      "text": "What would make this worth it?",
      "answers": [
        { "text": "A working setup on my machine.", "weights": { "setup": 3, "one-job": 1 } },
        { "text": "A straight answer on cost.", "weights": { "cost": 3 } },
        { "text": "A straight answer on safety.", "weights": { "safe": 3, "local": 1 } },
        { "text": "Understanding the words.", "weights": { "words": 3 } },
        { "text": "Knowing whether it is actually real.", "weights": { "demo-gap": 3, "weeds": 1 } },
        { "text": "Results as good as my colleague's.", "weights": { "better": 3 } },
        { "text": "Something I can show an employer or client.", "weights": { "door": 3, "one-job": 1 } }
      ]
    }
  ]
};

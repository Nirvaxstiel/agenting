/* Profile quiz registry: eleven reader profiles, each keyed by the path id it
   stands for, and ten checkbox questions whose answers carry weights per
   profile (pick up to three per question; "Not sure yet." carries no
   weight). Rendered by js/17-quiz.js into the [data-quiz-mount] slot in the
   intro start block. Strict JSON on purpose so tools/build.py can load it
   and reject a profile that names no path, a weight that names no profile,
   or a quiz that leaves a profile unreachable. */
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
      "id": "security",
      "name": "The Gatekeeper",
      "sentence": "I want to know what can go wrong, and what holds.",
      "description": "Prompt injection, the layers that hold, and how to vet a skill before you install it."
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
      "id": "build",
      "name": "The Builder",
      "sentence": "I want to write the loop myself.",
      "description": "From the first print to a tool call and a stop condition: the loop in your own script."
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
      "id": "door",
      "name": "The Foot in the Door",
      "sentence": "I want something to show to get a foot in the door.",
      "description": "One checked task, one working loop, one cost note: evidence you can show."
    },
    {
      "id": "local",
      "name": "The Shed Tinkerer",
      "sentence": "I want it running on my own machine.",
      "description": "What runs on your own machine, what a local model can handle, and where it stops."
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
      "text": "Where are you starting from?",
      "answers": [
        { "text": "I only use a chat app so far.", "weights": { "words": 2, "one-job": 1, "cost": 1, "safe": 1 } },
        { "text": "I have an AI app installed but have not given it a real task.", "weights": { "setup": 3, "one-job": 1 } },
        { "text": "I followed a tutorial or a demo.", "weights": { "demo-gap": 2, "setup": 1, "better": 1, "door": 1 } },
        { "text": "I write my own code.", "weights": { "build": 3, "weeds": 1, "local": 1 } },
        { "text": "I run models on my own machine.", "weights": { "local": 3, "weeds": 2 } },
        { "text": "Nothing yet. I am just reading.", "weights": { "words": 3, "setup": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q2",
      "text": "What would you like to understand better?",
      "answers": [
        { "text": "The words: model, harness, tools.", "weights": { "words": 3, "setup": 1, "door": 1 } },
        { "text": "What actually costs money, and why.", "weights": { "cost": 3, "safe": 1, "one-job": 1 } },
        { "text": "What is safe to send, and what is not.", "weights": { "safe": 3, "local": 1, "cost": 1 } },
        { "text": "How the loop fits together.", "weights": { "build": 2, "words": 1, "one-job": 2, "setup": 1 } },
        { "text": "How the model itself works, down to the numbers.", "weights": { "weeds": 3, "local": 2 } },
        { "text": "Why someone else's result is better than mine.", "weights": { "better": 2, "demo-gap": 2, "build": 1 } },
        { "text": "What can go wrong, and what holds it back.", "weights": { "security": 3, "safe": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q3",
      "text": "What would you like working by the end?",
      "answers": [
        { "text": "An app on my computer that answers.", "weights": { "setup": 3, "words": 1 } },
        { "text": "One real task finished, checked, and paid for.", "weights": { "one-job": 3, "cost": 1, "door": 1 } },
        { "text": "The loop running in my own script.", "weights": { "build": 3, "one-job": 1 } },
        { "text": "A model on my own hardware.", "weights": { "local": 3, "setup": 1, "weeds": 1 } },
        { "text": "Something I can show an employer or client.", "weights": { "door": 3, "one-job": 1 } },
        { "text": "Nothing yet; I want to know what is real first.", "weights": { "demo-gap": 2, "words": 1, "safe": 1, "better": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q4",
      "text": "What has gone wrong so far?",
      "answers": [
        { "text": "A demo worked; mine did not.", "weights": { "demo-gap": 3, "better": 1, "setup": 1 } },
        { "text": "My colleague gets better results with the same tool.", "weights": { "better": 3, "demo-gap": 1, "one-job": 1 } },
        { "text": "The bill was bigger than I expected.", "weights": { "cost": 3, "safe": 1 } },
        { "text": "I am not sure what leaves my machine.", "weights": { "safe": 3, "local": 2, "weeds": 1 } },
        { "text": "Nothing. I am starting clean.", "weights": { "words": 1, "setup": 1, "build": 1, "door": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q5",
      "text": "What do you want to do about your files and data?",
      "answers": [
        { "text": "Keep it on my own machine as much as possible.", "weights": { "local": 3, "safe": 1 } },
        { "text": "Know exactly what leaves the machine, and when.", "weights": { "safe": 3, "cost": 1 } },
        { "text": "I do not mind the cloud; I want to know the cost.", "weights": { "cost": 3, "setup": 1 } },
        { "text": "I want to see what it may do before it does it.", "weights": { "safe": 2, "security": 2, "one-job": 1, "build": 1, "door": 1 } },
        { "text": "I have not thought about it yet.", "weights": { "words": 1, "setup": 1, "better": 1, "weeds": 1, "local": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q6",
      "text": "How far into how it works do you want to go?",
      "answers": [
        { "text": "Plain words are enough for now.", "weights": { "words": 3, "setup": 1 } },
        { "text": "The practical part: instructions, context, tools.", "weights": { "better": 2, "one-job": 2, "safe": 1 } },
        { "text": "The code: the loop and what it calls.", "weights": { "build": 3, "weeds": 1 } },
        { "text": "The math: weights, matrices, quantization.", "weights": { "weeds": 3, "local": 1 } },
        { "text": "The whole system, with its limits.", "weights": { "safe": 2, "security": 2, "demo-gap": 1, "cost": 1, "door": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q7",
      "text": "Is there someone you want to show this to?",
      "answers": [
        { "text": "Yes: an employer or a client.", "weights": { "door": 3, "one-job": 1 } },
        { "text": "Yes: my team at work.", "weights": { "better": 2, "cost": 1, "safe": 1 } },
        { "text": "No, this is for me.", "weights": { "words": 1, "one-job": 1, "local": 1 } },
        { "text": "Not sure who yet, but I want the words and a setup.", "weights": { "words": 1, "setup": 1 } },
        { "text": "I want something to show what is possible.", "weights": { "demo-gap": 1, "build": 1, "door": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q8",
      "text": "What do you want to spend?",
      "answers": [
        { "text": "A subscription I understand.", "weights": { "cost": 3, "setup": 1 } },
        { "text": "Pay per task.", "weights": { "cost": 3, "build": 1 } },
        { "text": "Nothing: free or on my own hardware.", "weights": { "local": 3, "cost": 1, "safe": 1 } },
        { "text": "I am not deciding yet.", "weights": { "words": 1, "setup": 1, "door": 1, "better": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q9",
      "text": "When a task goes wrong, what do you want to check first?",
      "answers": [
        { "text": "Where in the steps it broke.", "weights": { "demo-gap": 3, "one-job": 1 } },
        { "text": "What the model was shown.", "weights": { "better": 2, "build": 1, "words": 1, "weeds": 1 } },
        { "text": "What it was allowed to do without asking.", "weights": { "safe": 3, "security": 3, "cost": 1 } },
        { "text": "What the failed run cost.", "weights": { "cost": 2, "one-job": 1 } },
        { "text": "I have not hit this yet.", "weights": { "words": 1, "setup": 1, "local": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    },
    {
      "id": "q10",
      "text": "What would you like to build first?",
      "answers": [
        { "text": "A working app setup.", "weights": { "setup": 3, "words": 1 } },
        { "text": "One task on a folder.", "weights": { "one-job": 3, "cost": 1 } },
        { "text": "The loop in code.", "weights": { "build": 3, "one-job": 1 } },
        { "text": "A local model.", "weights": { "local": 3, "weeds": 1 } },
        { "text": "A portfolio piece.", "weights": { "door": 3, "one-job": 1 } },
        { "text": "Nothing yet; I want the whole map.", "weights": { "words": 1, "demo-gap": 1, "better": 1, "safe": 1 } },
        { "text": "Not sure yet.", "weights": {} }
      ]
    }
  ]
};

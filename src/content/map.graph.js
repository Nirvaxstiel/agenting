/* Concept graph for the closing map: one node per idea, one edge per real relationship. */
window.DECK_GRAPH = {
 "nodes": [
  {
   "id": "model",
   "label": "Model",
   "sub": "produces text",
   "slide": "{{num:model}}",
   "x": 232,
   "y": 50,
   "note": "The part that produces text. On its own it cannot act."
  },
  {
   "id": "loop",
   "label": "The loop",
   "sub": "ask, act, check",
   "slide": "{{num:loop}}",
   "x": 85,
   "y": 66,
   "note": "Ask the model, read the reply, decide, act, report, and repeat until done: the same loop as ask, act and check, at five steps."
  },
  {
   "id": "context",
   "label": "Context",
   "sub": "what the model sees",
   "slide": "{{num:context}}",
   "x": 422,
   "y": 78,
   "note": "Everything placed in the message list for one call. The model has nothing else."
  },
  {
   "id": "memory",
   "label": "Memory",
   "sub": "what survives",
   "slide": "{{num:context}}",
   "x": 565,
   "y": 114,
   "note": "What is kept outside the model between sessions, and retrieved when it matters."
  },
  {
   "id": "tools",
   "label": "Tools",
   "sub": "things it can call",
   "slide": "{{num:tools}}",
   "x": 75,
   "y": 198,
   "note": "A name, an input and a result. A mock, a command, or a connector all look the same to the loop."
  },
  {
   "id": "harness",
   "label": "Harness",
   "sub": "runs the loop",
   "slide": "{{num:harness}}",
   "x": 253,
   "y": 186,
   "note": "The program around the model: the loop, the tools, the permissions, the state."
  },
  {
   "id": "provider",
   "label": "Provider",
   "sub": "who runs the model",
   "slide": "{{num:providers}}",
   "x": 418,
   "y": 250,
   "note": "Whoever answers the request. Rented inference, billed per token or by subscription."
  },
  {
   "id": "cost",
   "label": "Cost",
   "sub": "what it charges",
   "slide": "{{num:providers}}",
   "x": 565,
   "y": 250,
   "note": "Metered or subscribed. Compare the cost of a finished task, not the price of a token."
  },
  {
   "id": "permissions",
   "label": "Permissions",
   "sub": "what is allowed",
   "slide": "{{num:review}}",
   "x": 135,
   "y": 320,
   "note": "Checked before an action runs. A decision in code, not a request to the model."
  },
  {
   "id": "delegation",
   "label": "Delegation",
   "sub": "workers",
   "slide": "{{num:delegation}}",
   "x": 275,
   "y": 350,
   "note": "Bounded tasks handed to workers with their own context and tools."
  },
  {
   "id": "local",
   "label": "Local model",
   "sub": "on your machine",
   "slide": "{{num:run-local}}",
   "x": 559,
   "y": 370,
   "note": "The model on your own hardware. No per-token bill, and you take on the setup and the limits."
  },
  {
   "id": "data",
   "label": "Your data",
   "sub": "what leaves",
   "slide": "{{num:data-edges}}",
   "x": 418,
   "y": 372,
   "note": "What leaves your machine when a request or a tool call goes out, and who keeps it."
  }
 ],
 "edges": [
  [
   "model",
   "harness"
  ],
  [
   "tools",
   "harness"
  ],
  [
   "permissions",
   "harness"
  ],
  [
   "loop",
   "harness"
  ],
  [
   "delegation",
   "harness"
  ],
  [
   "harness",
   "context"
  ],
  [
   "harness",
   "provider"
  ],
  [
   "context",
   "memory"
  ],
  [
   "provider",
   "cost"
  ],
  [
   "provider",
   "local"
  ],
  [
   "provider",
   "data"
  ],
  [
   "tools",
   "permissions"
  ]
 ]
};

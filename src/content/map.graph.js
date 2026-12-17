/* Concept graph for the closing map: one node per idea, one edge per real relationship. */
window.DECK_GRAPH = {
 "nodes": [
  {
   "id": "model",
   "label": "Model",
   "sub": "produces text",
   "slide": 2,
   "x": 110,
   "y": 100,
   "note": "The part that produces text. On its own it cannot act."
  },
  {
   "id": "loop",
   "label": "The loop",
   "sub": "ask, decide, act",
   "slide": 24,
   "x": 380,
   "y": 100,
   "note": "Ask the model, read the reply, decide, act, report. Repeat until done."
  },
  {
   "id": "context",
   "label": "Context",
   "sub": "what the model sees",
   "slide": 11,
   "x": 650,
   "y": 100,
   "note": "Everything placed in the message list for one call. The model has nothing else."
  },
  {
   "id": "memory",
   "label": "Memory",
   "sub": "what survives",
   "slide": 11,
   "x": 920,
   "y": 100,
   "note": "What is kept outside the model between sessions, and retrieved when it matters."
  },
  {
   "id": "tools",
   "label": "Tools",
   "sub": "things it can call",
   "slide": 4,
   "x": 110,
   "y": 280,
   "note": "A name, an input and a result. A mock, a command, or a connector all look the same to the loop."
  },
  {
   "id": "harness",
   "label": "Harness",
   "sub": "runs the loop",
   "slide": 3,
   "x": 380,
   "y": 280,
   "note": "The program around the model: the loop, the tools, the permissions, the state."
  },
  {
   "id": "provider",
   "label": "Provider",
   "sub": "who runs the model",
   "slide": 12,
   "x": 650,
   "y": 280,
   "note": "Whoever answers the request. Rented inference, billed per token or by subscription."
  },
  {
   "id": "cost",
   "label": "Cost",
   "sub": "what it charges",
   "slide": 12,
   "x": 920,
   "y": 280,
   "note": "Metered or subscribed. Compare the cost of a finished task, not the price of a token."
  },
  {
   "id": "permissions",
   "label": "Permissions",
   "sub": "what is allowed",
   "slide": 8,
   "x": 110,
   "y": 460,
   "note": "Checked before an action runs. A decision in code, not a request to the model."
  },
  {
   "id": "delegation",
   "label": "Delegation",
   "sub": "workers",
   "slide": 13,
   "x": 380,
   "y": 460,
   "note": "Bounded tasks handed to workers with their own context and tools."
  },
  {
   "id": "local",
   "label": "Local model",
   "sub": "on your machine",
   "slide": 39,
   "x": 650,
   "y": 460,
   "note": "The model on your own hardware. No per-token bill, and you take on the setup and the limits."
  },
  {
   "id": "data",
   "label": "Your data",
   "sub": "what leaves",
   "slide": 28,
   "x": 920,
   "y": 460,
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

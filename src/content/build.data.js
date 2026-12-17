window.DECK_SLIDES = window.DECK_SLIDES || {};
Object.assign(window.DECK_SLIDES, {
 "16": {
  "state": [
   [
    "Current step",
    "HELLO WORLD"
   ],
   [
    "What exists",
    "One file, three lines"
   ],
   [
    "What it prints",
    "Two lines of text"
   ],
   [
    "What it cannot do",
    "Anything else"
   ]
  ],
  "related": [
   [
    "Tools and access",
    4
   ],
   [
    "The harness",
    3
   ],
   [
    "Why this guide exists",
    0
   ]
  ],
  "roadblocks": [
   [
    "The program does nothing when I double-click it",
    "A .py file may open in an editor, or Python may not be on the PATH.",
    "Run it from a terminal with python, or check that Python is installed and reachable."
   ],
   [
    "IndentationError on the first run",
    "Mixed tabs and spaces, or a line indented by the wrong amount.",
    "Pick one style (four spaces) and line the block up exactly."
   ]
  ]
 },
 "17": {
  "state": [
   [
    "Current step",
    "LOOPS"
   ],
   [
    "What exists",
    "A list and an indented block"
   ],
   [
    "What it prints",
    "One line per item, then one line after"
   ],
   [
    "What it teaches",
    "Indentation is the block"
   ]
  ],
  "related": [
   [
    "The harness",
    3
   ],
   [
    "Complete the loop",
    24
   ],
   [
    "Model versus harness",
    2
   ]
  ],
  "roadblocks": [
   [
    "The last line printed three times",
    "It is indented, so it is inside the loop.",
    "Dedent the line you want to run once, after the loop."
   ],
   [
    "Nothing printed at all",
    "The list is empty, or the body is not indented under the for.",
    "Print the list first; check the colon and the indentation."
   ]
  ]
 },
 "18": {
  "state": [
   [
    "Current step",
    "THE CALL"
   ],
   [
    "What exists",
    "A request with a body and a key"
   ],
   [
    "What comes back",
    "JSON with a choices list"
   ],
   [
    "What it costs",
    "A metered call to someone else's machine"
   ]
  ],
  "related": [
   [
    "Providers and economics",
    12
   ],
   [
    "Running it locally",
    39
   ],
   [
    "Context is what the model sees",
    11
   ]
  ],
  "roadblocks": [
   [
    "401 or 403 from the endpoint",
    "The key is missing, wrong, or not allowed for this endpoint.",
    "Check the header format and that the key is loaded from the environment, not a placeholder."
   ],
   [
    "It works in a browser but not in the script",
    "Different endpoint, different auth, or a proxy in between.",
    "Compare the URL and headers with the provider's documented example."
   ]
  ]
 },
 "19": {
  "state": [
   [
    "Current step",
    "TEXT IS THE OUTPUT"
   ],
   [
    "What exists",
    "A string in a variable"
   ],
   [
    "What changed on disk",
    "Nothing"
   ],
   [
    "What is still needed",
    "Code that acts"
   ]
  ],
  "related": [
   [
    "Model versus harness",
    2
   ],
   [
    "Tools and access",
    4
   ],
   [
    "What the model does",
    2
   ]
  ],
  "roadblocks": [
   [
    "The model says it moved the file",
    "The reply is a sentence; no tool ran.",
    "Check whether the program called a tool, then verify the folder."
   ]
  ]
 },
 "20": {
  "state": [
   [
    "Current step",
    "PARSING"
   ],
   [
    "What exists",
    "A dictionary, or None"
   ],
   [
    "What can fail",
    "Prose instead of JSON"
   ],
   [
    "What is still needed",
    "Field validation"
   ]
  ],
  "related": [
   [
    "Permissions and review",
    8
   ],
   [
    "Decision models",
    6
   ],
   [
    "Tools and access",
    4
   ]
  ],
  "roadblocks": [
   [
    "json.loads fails on the reply",
    "The reply has prose around the JSON, markdown fences, or is not JSON.",
    "Catch the error, keep the raw text for logging, and ask again with a stricter instruction."
   ],
   [
    "Valid JSON, wrong shape",
    "The model invented a field or a value.",
    "Validate the fields you need; treat anything outside the allowed set as a refusal."
   ]
  ]
 },
 "21": {
  "state": [
   [
    "Current step",
    "TOOL REQUESTS"
   ],
   [
    "What exists",
    "An allow-list of tool names"
   ],
   [
    "What it stops",
    "Actions you never wrote"
   ],
   [
    "What is still needed",
    "Argument checking"
   ]
  ],
  "related": [
   [
    "Permissions and review",
    8
   ],
   [
    "Tools and access",
    4
   ],
   [
    "The tool",
    22
   ]
  ],
  "roadblocks": [
   [
    "The model asks for a tool that does not exist",
    "It is filling a gap in its description of what it can do.",
    "Refuse, log it, and say which tools are available in the next message."
   ]
  ]
 },
 "22": {
  "state": [
   [
    "Current step",
    "THE TOOL"
   ],
   [
    "What exists",
    "A function with two inputs and a result"
   ],
   [
    "What it does now",
    "Pretends to move a file"
   ],
   [
    "What it will do",
    "The same, but real"
   ]
  ],
  "related": [
   [
    "Tools and access",
    4
   ],
   [
    "Permissions and review",
    8
   ],
   [
    "Complete the loop",
    24
   ]
  ],
  "roadblocks": [
   [
    "The real tool overwrote a file",
    "A version of the tool without the existence check.",
    "Keep the target.exists() check from the real move_file before shutil.move, and return an error result instead of overwriting."
   ],
   [
    "The tool moved a file outside the folder",
    "The destination was not checked against the base folder.",
    "Resolve the path and confirm it stays inside the base folder, as the real move_file on slide 22 does with BASE and target.parents."
   ]
  ]
 },
 "23": {
  "state": [
   [
    "Current step",
    "THE RESULT"
   ],
   [
    "What exists",
    "A message list with roles and tool results"
   ],
   [
    "What the model sees",
    "The whole conversation history for this run"
   ],
   [
    "What it can do now",
    "Correct itself on the next turn"
   ],
   [
    "What it is not",
    "Persistent memory between runs"
   ]
  ],
  "related": [
   [
    "Context is what the model sees",
    11
   ],
   [
    "Failure recovery",
    10
   ],
   [
    "Complete the loop",
    24
   ]
  ],
  "roadblocks": [
   [
    "The list grows until the request is rejected",
    "Every turn adds messages; nothing is trimmed.",
    "Keep only what the task needs, or summarise older turns."
   ],
   [
    "The model ignores the tool result",
    "It may treat the result as unrelated text.",
    "Label results clearly and keep the field names identical to what it asked for."
   ]
  ]
 },
 "24": {
  "state": [
   [
    "Current step",
    "THE LOOP"
   ],
   [
    "What exists",
    "A working harness in forty-one lines"
   ],
   [
    "What is missing",
    "Validation, argument and path checks, logging, context limits, a human gate"
   ],
   [
    "What it is not",
    "A product"
   ]
  ],
  "related": [
   [
    "The harness",
    3
   ],
   [
    "Execution and verification",
    9
   ],
   [
    "Guardrails",
    29
   ]
  ],
  "roadblocks": [
   [
    "The loop never ends",
    "The model never says done, or the stop condition is never reached.",
    "The cap of ten already stops it; check why the model is not replying done, and raise the cap only after that."
   ],
   [
    "The same action repeats forever",
    "The result is not being fed back, or the model is ignoring it.",
    "Check the message list after the tool call; confirm the result is in it."
   ]
  ]
 },
 "25": {
  "state": [
   [
    "Current step",
    "BACK TO THE FOLDER"
   ],
   [
    "What exists",
    "The case study mapped to functions"
   ],
   [
    "What is still manual",
    "The review gate"
   ],
   [
    "What is missing",
    "Skills, memory retrieval, logging, cost control"
   ]
  ],
  "related": [
   [
    "A familiar task",
    1
   ],
   [
    "Execution and verification",
    9
   ],
   [
    "Permissions and review",
    8
   ],
   [
    "Skills and protocols",
    30
   ]
  ],
  "roadblocks": [
   [
    "The plan was executed before review",
    "The preview loop and the action loop are the same loop.",
    "Print and confirm the whole plan before calling any tool that changes data."
   ]
  ]
 },
 "26": {
  "state": [
   [
    "Current step",
    "TOOLS AND THE COMMAND LINE"
   ],
   [
    "What exists",
    "Four commands that mirror a file manager"
   ],
   [
    "What it teaches",
    "Text is the one thing a model can work with directly"
   ],
   [
    "What it warns about",
    "Destructive commands"
   ]
  ],
  "related": [
   [
    "Tools and access",
    4
   ],
   [
    "Permissions and review",
    8
   ],
   [
    "Why MCP exists",
    30
   ]
  ],
  "roadblocks": [
   [
    "The command is not found",
    "Different name on Windows, or not on the PATH.",
    "Use dir, copy, move on the classic Windows shell, or the PowerShell equivalents."
   ]
  ]
 },
 "27": {
  "state": [
   [
    "Current step",
    "CONNECTING TO SERVICES"
   ],
   [
    "What exists",
    "A tool whose body is a network call"
   ],
   [
    "What it holds",
    "A credential, not a prompt"
   ],
   [
    "What it sends",
    "Arguments, and returns a result"
   ]
  ],
  "related": [
   [
    "Providers and economics",
    12
   ],
   [
    "What leaves your machine",
    28
   ],
   [
    "Why MCP exists",
    30
   ]
  ],
  "roadblocks": [
   [
    "The token works in one tool and not another",
    "Different scope, audience, or client registration.",
    "Check what the token was issued for and request a narrower one for the agent."
   ]
  ]
 },
 "28": {
  "state": [
   [
    "Current step",
    "WHAT LEAVES YOUR MACHINE"
   ],
   [
    "What is sent",
    "Prompts, arguments, tool results"
   ],
   [
    "What you control",
    "What you send and to whom"
   ],
   [
    "What you do not",
    "Retention and logs"
   ]
  ],
  "related": [
   [
    "Privacy and providers",
    12
   ],
   [
    "Running it locally",
    39
   ],
   [
    "Guardrails",
    29
   ]
  ],
  "roadblocks": [
   [
    "A connector asks for access to everything",
    "The publisher requested a broad scope.",
    "Prefer read-only or a specific folder; if the tool cannot be scoped, treat it as a different decision."
   ]
  ]
 },
 "29": {
  "state": [
   [
    "Current step",
    "SAFEGUARDS"
   ],
   [
    "What exists",
    "Six layers, each a few lines"
   ],
   [
    "What they stop",
    "Runaway cost, bad writes, obvious PII"
   ],
   [
    "What they do not",
    "Every mistake"
   ]
  ],
  "related": [
   [
    "Permissions and review",
    8
   ],
   [
    "Roadblocks",
    10
   ],
   [
    "Why MCP exists",
    30
   ]
  ],
  "roadblocks": [
   [
    "Redaction removed too much and the task failed",
    "The pattern matched ordinary content.",
    "Log what was redacted (not the value), and narrow the pattern."
   ],
   [
    "A layer passed but the action was still wrong",
    "A check can have a bug, a policy can have a gap, and a pattern can miss.",
    "Treat each layer as risk reduction, not proof of correctness. Use independent checks and read the results."
   ]
  ]
 },
 "30": {
  "state": [
   [
    "Current step",
    "WHY MCP EXISTS"
   ],
   [
    "What exists",
    "A standard way to describe a tool"
   ],
   [
    "What it buys",
    "One harness, many tool servers"
   ],
   [
    "What it does not buy",
    "Trust in the publisher"
   ],
   [
    "What a skill is",
    "Instructions and files, not a new agent"
   ]
  ],
  "related": [
   [
    "Tools and access",
    4
   ],
   [
    "Choosing a starting point",
    14
   ],
   [
    "Connecting to services",
    27
   ],
   [
    "Context and memory",
    11
   ]
  ],
  "roadblocks": [
   [
    "The tool server works but the harness ignores it",
    "The tool list was not passed, or names collide.",
    "Check the tools the harness advertises before the call; rename on collision."
   ],
   [
    "The agent ignores the skill",
    "Only the name and description were loaded, or the folder is outside the paths the harness scans.",
    "Check where the harness looks and whether the description matches the task."
   ]
  ]
 },
 "15": {
  "state": [
   [
    "Current step",
    "THE WHOLE PROGRAM"
   ],
   [
    "What you are looking at",
    "The finished script, forty-one lines"
   ],
   [
    "What it contains",
    "Three functions, one allow-list, one loop"
   ],
   [
    "What happens next",
    "Each part is built on its own"
   ]
  ],
  "related": [
   [
    "The harness",
    3
   ],
   [
    "The loop, assembled",
    24
   ],
   [
    "What a program is",
    16
   ]
  ],
  "roadblocks": [
   [
    "It is too much to read at once",
    "The script contains every idea in the track before any of them has been explained.",
    "Read the shape only: three functions, a dictionary of tools, a loop. Come back at slide 24."
   ],
   [
    "The code looks like it already works",
    "Reading is not running, and the tools here are mocks that touch nothing.",
    "Nothing on this page runs. Slide 22 explains why the tools pretend first."
   ]
  ]
 }
});

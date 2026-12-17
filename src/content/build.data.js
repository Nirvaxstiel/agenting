window.DECK_SLIDES = window.DECK_SLIDES || {};
Object.assign(window.DECK_SLIDES, {
 "{{num:hello}}": {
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
    "{{num:tools}}"
   ],
   [
    "The harness",
    "{{num:harness}}"
   ],
   [
    "The problem we're solving",
    "{{num:intro}}"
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
 "{{num:for-loop}}": {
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
    "{{num:harness}}"
   ],
   [
    "Complete the loop",
    "{{num:loop}}"
   ],
   [
    "Model versus harness",
    "{{num:model}}"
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
 "{{num:call}}": {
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
    "{{num:providers}}"
   ],
   [
    "Running it locally",
    "{{num:run-local}}"
   ],
   [
    "Context is what the model sees",
    "{{num:context}}"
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
 "{{num:text}}": {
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
    "The harness",
    "{{num:harness}}"
   ],
   [
    "Tools and access",
    "{{num:tools}}"
   ],
   [
    "What the model does",
    "{{num:model}}"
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
 "{{num:parsing}}": {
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
    "{{num:review}}"
   ],
   [
    "Decision models",
    "{{num:classify}}"
   ],
   [
    "Tools and access",
    "{{num:tools}}"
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
 "{{num:tool-request}}": {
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
    "{{num:review}}"
   ],
   [
    "Tools and access",
    "{{num:tools}}"
   ],
   [
    "The tool",
    "{{num:mock-tool}}"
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
 "{{num:mock-tool}}": {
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
    "{{num:tools}}"
   ],
   [
    "Permissions and review",
    "{{num:review}}"
   ],
   [
    "Complete the loop",
    "{{num:loop}}"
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
    "Resolve the path and confirm it stays inside the base folder, as the real move_file above does with BASE and target.parents."
   ]
  ]
 },
 "{{num:tool-result}}": {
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
    "{{num:context}}"
   ],
   [
    "Failure recovery",
    "{{num:obstacles}}"
   ],
   [
    "Complete the loop",
    "{{num:loop}}"
   ]
  ],
  "roadblocks": [
   [
    "The list grows until the request is rejected",
    "Every turn adds messages; nothing is trimmed.",
    "Keep only what the task needs, or summarize older turns."
   ],
   [
    "The model ignores the tool result",
    "It may treat the result as unrelated text.",
    "Label results clearly and keep the field names identical to what it asked for."
   ]
  ]
 },
 "{{num:loop}}": {
  "state": [
   [
    "Current step",
    "THE LOOP"
   ],
   [
    "What exists",
    "A working harness in {{word:script-lines}} lines"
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
    "{{num:harness}}"
   ],
   [
    "Execution and verification",
    "{{num:execute}}"
   ],
   [
    "Guardrails",
    "{{num:safeguards}}"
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
 "{{num:folder-loop}}": {
  "state": [
   [
    "Current step",
    "BACK TO THE FOLDER"
   ],
   [
    "What exists",
    "The running example mapped to functions"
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
    "{{num:request}}"
   ],
   [
    "Execution and verification",
    "{{num:execute}}"
   ],
   [
    "Permissions and review",
    "{{num:review}}"
   ],
   [
    "Skills and protocols",
    "{{num:protocol}}"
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
 "{{num:tool-basics}}": {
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
    "{{num:tools}}"
   ],
   [
    "Permissions and review",
    "{{num:review}}"
   ],
   [
    "Why MCP exists",
    "{{num:protocol}}"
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
 "{{num:services}}": {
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
    "{{num:providers}}"
   ],
   [
    "What leaves your machine",
    "{{num:data-edges}}"
   ],
   [
    "Why MCP exists",
    "{{num:protocol}}"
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
 "{{num:data-edges}}": {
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
    "{{num:providers}}"
   ],
   [
    "Running it locally",
    "{{num:run-local}}"
   ],
   [
    "Guardrails",
    "{{num:safeguards}}"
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
 "{{num:safeguards}}": {
  "state": [
   [
    "Current step",
    "SAFEGUARDS"
   ],
   [
    "What exists",
    "{{Word:safeguard-layers}} layers, each a few lines"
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
    "{{num:review}}"
   ],
   [
    "Roadblocks",
    "{{num:obstacles}}"
   ],
   [
    "Why MCP exists",
    "{{num:protocol}}"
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
 "{{num:protocol}}": {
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
    "{{num:tools}}"
   ],
   [
    "Choosing a starting point",
    "{{num:starting-point}}"
   ],
   [
    "Connecting to services",
    "{{num:services}}"
   ],
   [
    "Context and memory",
    "{{num:context}}"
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
 "{{num:whole-program}}": {
  "state": [
   [
    "Current step",
    "THE WHOLE PROGRAM"
   ],
   [
    "What you are looking at",
    "The finished script, {{word:script-lines}} lines"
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
    "{{num:harness}}"
   ],
   [
    "The loop, assembled",
    "{{num:loop}}"
   ],
   [
    "What a program is",
    "{{num:hello}}"
   ]
  ],
  "roadblocks": [
   [
    "It is too much to read at once",
    "The script contains every idea in the track before any of them has been explained.",
    "Read the shape only: three functions, a dictionary of tools, a loop. Come back at {{slide:loop}}."
   ],
   [
    "The code looks like it already works",
    "Reading is not running, and the tools here are mocks that touch nothing.",
    "Nothing on this page runs. {{Slide:mock-tool}} explains why the tools pretend first."
   ]
  ]
 },
 "{{num:where-text-goes}}": {
  "state": [
   [
    "Current step",
    "WHERE THE TEXT GOES"
   ],
   [
    "What the model receives",
    "One list of text"
   ],
   [
    "What lands in it",
    "Instructions, project files, skills, memory notes, retrieved documents"
   ],
   [
    "What a skill adds",
    "Instructions only: no model, no agent, no tool"
   ],
   [
    "What happens next",
    "The list grows with every turn"
   ]
  ],
  "related": [
   [
    "The loop, assembled",
    "{{num:loop}}"
   ],
   [
    "Why a protocol exists",
    "{{num:protocol}}"
   ],
   [
    "Context and memory",
    "{{num:context}}"
   ],
   [
    "Return the tool result",
    "{{num:tool-result}}"
   ]
  ],
  "roadblocks": [
   [
    "The agent ignores a rule I put in the project file",
    "Products do not read the same filenames, or read them from the same place.",
    "Check the product's documentation for which file it loads and from which folder, and put the rule where it says."
   ],
   [
    "A skill looks like a new capability",
    "A skill is text. It has no model, no agent and no tool of its own.",
    "Look for the tool the skill tells the agent to call. The tool is what does the work."
   ]
  ]
 },
 "{{num:context-grows}}": {
  "state": [
   [
    "Current step",
    "THE GROWING LIST"
   ],
   [
    "Turn 0",
    "One message sent"
   ],
   [
    "Turn 4",
    "{{Word:messages}} messages sent"
   ],
   [
    "What grows",
    "Every reply and every tool result"
   ],
   [
    "What real harnesses add",
    "A choice about what goes in"
   ]
  ],
  "related": [
   [
    "The loop, assembled",
    "{{num:loop}}"
   ],
   [
    "Where the text goes",
    "{{num:where-text-goes}}"
   ],
   [
    "Context and memory",
    "{{num:context}}"
   ],
   [
    "What leaves your machine",
    "{{num:data-edges}}"
   ]
  ],
  "roadblocks": [
   [
    "The request gets too large or too expensive",
    "The whole list is sent again on every turn, and a long tool result stays in it for the rest of the run.",
    "Cap the loop, keep tool results short, and in a product that supports it, compact or summarize old turns."
   ],
   [
    "The agent forgets a rule from the start of a long run",
    "Many models answer less reliably from the middle of a long list, and eventually the list no longer fits the context window.",
    "Keep the rules you rely on near the top, keep the list short where you can, and start a fresh run for a fresh task."
   ]
  ]
 },
 "{{num:instructions-to-software}}": {
  "state": [
   [
    "Current step",
    "INSTRUCTIONS TO SOFTWARE"
   ],
   [
    "What you ask",
    "A procedure repeated in prose"
   ],
   [
    "What you could write",
    "A script with a fixed rule"
   ],
   [
    "Where the model still fits",
    "Interpretation and ambiguity"
   ],
   [
    "What a script still needs",
    "Validation, error handling, permissions, tests"
   ]
  ],
  "related": [
   [
    "Where the text goes",
    "{{num:where-text-goes}}"
   ],
   [
    "The harness",
    "{{num:harness}}"
   ],
   [
    "Guardrails",
    "{{num:safeguards}}"
   ],
   [
    "Why MCP exists",
    "{{num:protocol}}"
   ]
  ],
  "roadblocks": [
   [
    "The agent ignores the script and repeats the steps by hand",
    "The skill description did not make clear when the script applies.",
    "Say when to use it, name the script, and list its inputs and the command that runs it."
   ],
   [
    "The script breaks on a filename or folder it did not expect",
    "A deterministic rule met an input outside the cases it was written for.",
    "Validate the inputs, return an error result, and add the new case to the tests."
   ]
  ]
 },
 "{{num:version-control}}": {
  "state": [
   [
    "Current step",
    "VERSION CONTROL"
   ],
   [
    "What it stores",
    "Files and their history"
   ],
   [
    "What a commit is",
    "A named snapshot"
   ],
   [
    "Why agents need it",
    "Many changes, made quickly"
   ],
   [
    "What it makes true",
    "Observable, attributable, reversible"
   ]
  ],
  "related": [
   [
    "Worktrees",
    "{{num:worktrees}}"
   ],
   [
    "Large files and LFS",
    "{{num:version-control-storage}}"
   ],
   [
    "Complete the loop",
    "{{num:loop}}"
   ]
  ],
  "roadblocks": [
   [
    "The agent changed files and I cannot tell what it did",
    "Changes were made without a checkpoint, so there is no earlier version to compare.",
    "Commit before the agent starts; then review the diff and revert to the checkpoint if the result is wrong."
   ],
   [
    "A merge wants me to choose between two versions of the same lines",
    "Two branches changed the same text.",
    "Resolve the conflicting lines, keep both intents where possible, then run the checks on the merged result."
   ]
  ]
 },
 "{{num:version-control-storage}}": {
  "state": [
   [
    "Current step",
    "LARGE FILES AND LFS"
   ],
   [
    "What Git stores well",
    "Text, line by line"
   ],
   [
    "What LFS stores in the repository",
    "Pointer files"
   ],
   [
    "Where the content goes",
    "Separate storage"
   ],
   [
    "What LFS does not fix",
    "Diff and merge of binaries"
   ]
  ],
  "related": [
   [
    "Version control",
    "{{num:version-control}}"
   ],
   [
    "Worktrees",
    "{{num:worktrees}}"
   ],
   [
    "Guardrails",
    "{{num:safeguards}}"
   ]
  ],
  "roadblocks": [
   [
    "A checkout leaves a small text file where the image should be",
    "The pointer file was committed but its content was never fetched from external storage.",
    "Check that LFS is installed and the file pattern is tracked, then fetch the content."
   ],
   [
    "The repository still grows with every version of a large file",
    "The file was committed before LFS tracking was set up.",
    "Set up tracking before large files enter history; converting existing history rewrites it."
   ]
  ]
 },
 "{{num:worktrees}}": {
  "state": [
   [
    "Current step",
    "WORKTREES"
   ],
   [
    "What a worktree is",
    "A second folder on one repository"
   ],
   [
    "What it separates",
    "Working files per branch"
   ],
   [
    "What a subagent is",
    "An independent agent instance"
   ],
   [
    "When it is overhead",
    "One agent, one small task"
   ]
  ],
  "related": [
   [
    "Delegation and swarms",
    "{{num:delegation}}"
   ],
   [
    "Version control",
    "{{num:version-control}}"
   ],
   [
    "Large files and LFS",
    "{{num:version-control-storage}}"
   ]
  ],
  "roadblocks": [
   [
    "Two agents overwrote each other's edits",
    "Both worked in the same folder on the same files.",
    "Give each worker its own worktree and branch, and integrate through review."
   ],
   [
    "A finished worktree still sits on disk and edits land in the wrong folder",
    "It was never removed after the branch was merged.",
    "Remove the worktree and delete the merged branch, so only one copy stays current."
   ]
  ]
 }
});

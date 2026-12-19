window.DECK_SLIDES = window.DECK_SLIDES || {};
Object.assign(window.DECK_SLIDES, {
 "{{num:intro}}": {
  "state": [
   [
    "Current phase",
    "NOT STARTED"
   ],
   [
    "Inventory",
    "No folder selected"
   ],
   [
    "Classification",
    "No files inspected"
   ],
   [
    "Plan",
    "No proposed changes"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "I do not know where to begin",
    "The ecosystem presents products and acronyms before the basic problem is clear.",
    "Start with one ordinary task and use the model/agent-harness distinction to understand what each product supplies."
   ],
   [
    "I do not want to use a terminal",
    "You do not need a terminal for every first experiment. Many AI apps provide a desktop interface.",
    "Start with a desktop workflow. Learn command-line basics separately when a tool or task genuinely needs them."
   ]
  ]
 },
 "{{num:request}}": {
  "state": [
   [
    "Current phase",
    "REQUEST DEFINED"
   ],
   [
    "Inventory",
    "{{word:files}} example files in scope"
   ],
   [
    "Classification",
    "No files inspected"
   ],
   [
    "Plan",
    "No proposed changes"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "The request is too broad",
    "“Organize everything” leaves important decisions unstated.",
    "Set a folder boundary, describe the desired result, and say what must never happen. In this example: no deletion and no silent overwrites."
   ]
  ]
 },
 "{{num:first-run-install}}": {
  "state": [
   [
    "Current phase",
    "APP INSTALLED"
   ],
   [
    "Application",
    "One agent-harness installed"
   ],
   [
    "Folder",
    "A copy of the example folder"
   ],
   [
    "Model access",
    "Not connected"
   ],
   [
    "First change",
    "None yet"
   ]
  ],
  "roadblocks": [
   [
    "The installer does not run or the app opens with no folder",
    "The operating system may have blocked the installer, or the copy was never selected.",
    "Approve the installer from its official source, launch the app again, and open the copied folder explicitly. Check the app's stated system requirements against your version."
   ],
   [
    "The app opens my whole home folder by mistake",
    "A default directory was accepted without reading the prompt.",
    "Close the folder and open the copy instead. Do not run the first task in a folder that holds real files."
   ]
  ]
 },
 "{{num:first-run-access}}": {
  "state": [
   [
    "Current phase",
    "MODEL CONNECTED"
   ],
   [
    "Application",
    "OpenCode Desktop, date noted"
   ],
   [
    "Folder",
    "Copy open"
   ],
   [
    "Model access",
    "Connected through one route"
   ],
   [
    "Data policy",
    "Read before private files"
   ]
  ],
  "roadblocks": [
   [
    "The first message fails with an error",
    "A free model may be rate limited, unavailable in your region, or tied to one app; a key may be missing or out of credit.",
    "Try another model in the picker, check the provider sign-in inside the app, or use a gateway key. Read the code in the error before changing settings."
   ],
   [
    "I have a key and cannot find where to paste it",
    "A key is a string the app sends to the provider's API (the set of calls the provider offers) on your behalf. Keys are made in the provider's dashboard, and there is no field for one in the chat box.",
    "Create a key in the provider's dashboard, open the app's provider settings (in OpenCode, Settings then Providers, or /connect in a terminal), paste it there, then pick a model the key covers."
   ],
   [
    "The error shows 401, 403 or 429",
    "These are numbers the provider returns with its refusal. 401 means the key is missing, wrong or expired. 403 means the key is valid but not allowed to use that model or action. 429 means too many requests, or no credit left for now.",
    "401: paste the key again or make a new one. 403: pick a model the account or key covers, or check the provider's billing. 429: wait, or switch model or provider. The number narrows it down before you change any other setting."
   ],
   [
    "The model list is empty",
    "No provider is connected, the key was not accepted, or the connected provider offers no models to that account or in that region.",
    "Connect a provider or paste a key, then reload the list. If it stays empty, check the provider's status and pricing pages before changing anything in the app."
   ],
   [
    "The same free model is refused in another agent-harness",
    "A free allowance can be tied to one AI app. Another client receives an access error even with a key.",
    "Treat entitlements as per app and per model. Use a supported sign-in or a key issued for programmatic use."
   ],
   [
    "I am not sure what happens to the files I send",
    "Each provider has its own data policy, and a gateway in the middle has one too.",
    "Read the policy before sending anything private, and keep confidential material out of the folder while it is unclear."
   ]
  ]
 },
 "{{num:first-run-verify}}": {
  "state": [
   [
    "Current phase",
    "FIRST RUN VERIFIED"
   ],
   [
    "Application",
    "Installed"
   ],
   [
    "Folder",
    "Copy open"
   ],
   [
    "Model access",
    "Connected"
   ],
   [
    "First change",
    "Made, read, undone"
   ]
  ],
  "roadblocks": [
   [
    "The app cannot see the folder",
    "The folder was not selected, or the operating system did not grant access to it.",
    "Select the copied folder again and accept the permission prompt for that folder only. Do not widen access to the whole computer."
   ],
   [
    "The reply describes a change that did not happen",
    "The model can describe an action without a tool that performs it.",
    "Check the folder and the diff yourself. The file manager, not the reply, is the evidence."
   ],
   [
    "Undo is not obvious",
    "The change was accepted through an action with no visible reverse.",
    "Delete the new file or restore the line from the diff, then confirm the folder matches its earlier state."
   ]
  ]
 },
 "{{num:first-run-settings}}": {
  "state": [
   [
    "Current phase",
    "READY TO FOLLOW ALONG"
   ],
   [
    "Approvals",
    "Writes wait for approval"
   ],
   [
    "Allow and deny",
    "Optional: edit when ready"
   ],
   [
    "Visibility",
    "Optional: turn on when ready"
   ],
   [
    "Folder",
    "Copy stays open"
   ]
  ],
  "roadblocks": [
   [
    "The app writes without asking",
    "Some agent-harnesses start in a mode that allows writes without a prompt, or the folder was trusted earlier.",
    "Make the one approval change on the slide, or move the work into the copy before continuing."
   ],
   [
    "Every step asks for permission and the session stalls",
    "Each tool call waits for a prompt, which is what the approval change asks for.",
    "Approve the specific action after reading it. Do not switch to automatic approval for a folder that holds real files."
   ],
   [
    "I cannot tell what the agent did",
    "Reasoning and tool-call display are off, so only the final reply is visible.",
    "Turn on reasoning blocks and visible tool steps. Treat the reasoning text as a partial view, not a full record."
   ],
   [
    "I do not know which setting to change first",
    "Built-in defaults differ by agent-harness, and most start in a mode that lets writes through without asking.",
    "Accept the defaults and make the single approval change on the slide first. Add a deny list or change visibility later, when a task needs it."
   ]
  ]
 },
 "{{num:model}}": {
  "state": [
   [
    "Current phase",
    "REQUEST DEFINED"
   ],
   [
    "Inventory",
    "{{word:files}} example files in scope"
   ],
   [
    "Classification",
    "Model role established"
   ],
   [
    "Plan",
    "No proposed changes"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "The model says it did something, but nothing changed",
    "A response can describe an action without the model having access to a tool that performs it.",
    "Check whether the AI app has a connected tool and whether the tool was actually invoked. Verify the resulting state."
   ]
  ]
 },
 "{{num:harness}}": {
  "state": [
   [
    "Current phase",
    "HARNESS INTRODUCED"
   ],
   [
    "Inventory",
    "{{word:files}} example files in scope"
   ],
   [
    "Classification",
    "No files inspected"
   ],
   [
    "Plan",
    "Tools not yet called"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "Different apps behave differently with the same model",
    "Harnesses assemble context, expose tools, enforce permissions, and manage the loop differently.",
    "Compare those responsibilities rather than assuming the model name tells you everything."
   ],
   [
    "The agent-harness let a bad action through",
    "The agent-harness is code and settings written by people. A check can have a bug, a policy can have a gap, and a path can be read differently than expected.",
    "Treat the agent-harness as a control boundary that reduces risk, not proof of correctness. Keep independent checks and read the results."
   ]
  ]
 },
 "{{num:tools}}": {
  "state": [
   [
    "Current phase",
    "ACCESS DISCUSSED"
   ],
   [
    "Inventory",
    "{{word:files}} example files in scope"
   ],
   [
    "Classification",
    "Folder access is scoped"
   ],
   [
    "Plan",
    "No proposed changes"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "The app cannot access the folder",
    "The selected path may be wrong, access may not have been granted, or the operating system may deny the operation.",
    "Check the selected folder and the permission prompt. Grant only the required folder access; do not bypass security controls."
   ],
   [
    "The file is open or locked",
    "Another application or sync process may be using the file.",
    "Skip it, close the application using it, then retry after checking the current state."
   ]
  ]
 },
 "{{num:inspect}}": {
  "state": [
   [
    "Current phase",
    "INVENTORY READY"
   ],
   [
    "Inventory",
    "{{word:files}} files inventoried"
   ],
   [
    "Classification",
    "Metadata gathered first"
   ],
   [
    "Plan",
    "No files changed"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "The document contains private information",
    "Reading files may send some content to a remote model provider.",
    "Limit what is read and sent. Check provider data handling, use redaction where appropriate, or choose an approved local/private processing route."
   ]
  ]
 },
 "{{num:classify}}": {
  "state": [
   [
    "Current phase",
    "CLASSIFIED"
   ],
   [
    "Inventory",
    "{{word:likely-moves}} likely destinations"
   ],
   [
    "Classification",
    "{{word:left-for-review}} files held for review"
   ],
   [
    "Plan",
    "No files changed"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "A scan cannot be classified",
    "An image-only PDF may not contain machine-readable text; filenames can also be misleading.",
    "Leave it in the review queue. Use document extraction or OCR only when appropriate, then verify the result."
   ],
   [
    "The model is confident but wrong",
    "A classifier can choose an allowed label and still make a bad choice.",
    "Treat confidence as a prioritization hint, not proof. Use independent checks and human review for ambiguous files."
   ]
  ]
 },
 "{{num:plan}}": {
  "state": [
   [
    "Current phase",
    "PLAN DRAFTED"
   ],
   [
    "Inventory",
    "{{word:files}} files accounted for"
   ],
   [
    "Classification",
    "{{word:likely-moves}} proposed moves"
   ],
   [
    "Plan",
    "{{word:left-for-review}} held for review"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "roadblocks": [
   [
    "The plan has a missing dependency or a cycle",
    "A generated task graph can be incomplete or internally inconsistent.",
    "Validate graph structure with ordinary code before execution. Reject cycles and check that every required input is produced."
   ]
  ]
 },
 "{{num:review}}": {
  "state": [
   [
    "Current phase",
    "PLAN REVIEWED"
   ],
   [
    "Inventory",
    "{{word:likely-moves}} moves pass initial checks"
   ],
   [
    "Classification",
    "{{word:left-for-review}} files remain untouched"
   ],
   [
    "Plan",
    "No deletion permitted"
   ],
   [
    "Execution",
    "Awaiting approval"
   ]
  ],
  "roadblocks": [
   [
    "A destination file already exists",
    "Two files may map to the same proposed name, or a destination may already contain a file.",
    "Do not overwrite silently. Keep the original name, add a safe distinguishing suffix, or ask the user."
   ],
   [
    "A document contains instructions that conflict with the request",
    "Untrusted file content may contain text that looks like instructions to the AI.",
    "Treat file contents as data, not authority. Keep task policy and tool permissions outside the document content."
   ]
  ]
 },
 "{{num:execute}}": {
  "state": [
   [
    "Current phase",
    "EXAMPLE COMPLETE"
   ],
   [
    "Inventory",
    "{{word:likely-moves}} files moved in illustration"
   ],
   [
    "Classification",
    "{{word:left-for-review}} files left for review"
   ],
   [
    "Plan",
    "0 files deleted"
   ],
   [
    "Execution",
    "Result verified in illustration"
   ]
  ],
  "roadblocks": [
   [
    "The process stops halfway",
    "Some operations may succeed before a later operation fails.",
    "Record each result. Inspect the current folder before retrying and resume only the operations that remain."
   ],
   [
    "The model reports success without evidence",
    "The model's narration is not the same as a verified filesystem result.",
    "Re-list the destination or inspect tool return values. Report only what was confirmed."
   ]
  ]
 },
 "{{num:obstacles}}": {
  "state": [
   [
    "Current phase",
    "RECOVERY EXPLAINED"
   ],
   [
    "Inventory",
    "Partial failures are recorded"
   ],
   [
    "Classification",
    "Completed work is preserved"
   ],
   [
    "Plan",
    "Retries inspect current state"
   ],
   [
    "Execution",
    "No blind restart"
   ]
  ],
  "roadblocks": [
   [
    "A retry might repeat a completed operation",
    "Restarting blindly can cause duplicate folders, conflicts, or repeated side effects.",
    "Keep execution state and operation results. Make operations idempotent where possible and verify before retrying."
   ],
   [
    "The error message is unfamiliar",
    "It may come from the operating system, the tool, the provider, or the agent-harness.",
    "Identify which boundary returned the error before choosing a fix. Do not paste unknown commands or disable protections just to make it disappear."
   ]
  ]
 },
 "{{num:context}}": {
  "state": [
   [
    "Current phase",
    "CONTEXT EXPLAINED"
   ],
   [
    "Inventory",
    "Only relevant information is supplied"
   ],
   [
    "Classification",
    "Memory is a set of mechanisms"
   ],
   [
    "Plan",
    "No assumption of unlimited context"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "The prompt is getting too large",
    "The agent-harness may be including irrelevant history or too much source material.",
    "Retrieve only relevant information, summarize stable facts, and keep task state separate from bulky raw content."
   ],
   [
    "Search does not find the right thing",
    "Exact text search cannot always find information expressed in different words.",
    "Use the simplest retrieval method that matches the problem: filename search, full-text search, AST search, structured indexes, or semantic retrieval."
   ],
   [
    "A remembered fact is out of date",
    "Persistence is not truth: a stored note, summary or retrieved item can be stale, incomplete or wrong.",
    "Record when the note was written, check it against a primary source, and let the person correct or remove it."
   ]
  ]
 },
 "{{num:capabilities}}": {
  "state": [
   [
    "Current phase",
    "CAPABILITY COST EXPLAINED"
   ],
   [
    "Inventory",
    "Only what a step needs is loaded"
   ],
   [
    "Classification",
    "Available is not the same as loaded"
   ],
   [
    "Plan",
    "Each addition must earn its place"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "Two instruction sources disagree",
    "A project file, a skill and a standing rule can each say something different about the same step.",
    "Decide which source has authority, remove the duplicate, and keep the surviving rule short enough to read."
   ],
   [
    "The agent ignores a rule that used to work",
    "A newly added capability changed the context or the order of instructions, so the old rule lost its place.",
    "Remove the newest addition and test again. Then add it back in the smallest form that loads only when needed."
   ]
  ]
 },
 "{{num:providers}}": {
  "state": [
   [
    "Current phase",
    "PROVIDERS EXPLAINED"
   ],
   [
    "Inventory",
    "Inference endpoint is separate"
   ],
   [
    "Classification",
    "Credentials depend on provider support"
   ],
   [
    "Plan",
    "Usage depends on billing model"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "My subscription login does not work in another agent-harness",
    "The provider may restrict which clients, scopes, or runtime integrations can use that identity.",
    "Check documented third-party authentication or runtime support. Otherwise use a separately supported API or another provider."
   ],
   [
    "A gateway sees sensitive requests",
    "A gateway is another service in the data path.",
    "Check its retention, logging, redaction, provider routing, and contractual terms. Intermediation is not automatic privacy."
   ]
  ]
 },
 "{{num:delegation}}": {
  "state": [
   [
    "Current phase",
    "DELEGATION EXPLAINED"
   ],
   [
    "Inventory",
    "Workers receive bounded tasks"
   ],
   [
    "Classification",
    "Dependencies stay visible"
   ],
   [
    "Plan",
    "Resources remain controlled"
   ],
   [
    "Execution",
    "No swarm needed for {{word:files}} files"
   ]
  ],
  "roadblocks": [
   [
    "Workers duplicate effort or disagree",
    "Tasks may overlap, context may be inconsistent, or integration ownership may be unclear.",
    "Give each worker a bounded task, explicit inputs and outputs, dependency links, and one integration owner."
   ],
   [
    "The swarm burns more than expected",
    "More workers can mean more inference calls, repeated context, and coordination overhead.",
    "Set task budgets and concurrency limits. Add workers only when parallelism improves total completion cost or time."
   ]
  ]
 },
 "{{num:model-capability}}": {
  "state": [
   [
    "Current phase",
    "CAPABILITY COMPARED"
   ],
   [
    "Inventory",
    "Advertised window is a ceiling"
   ],
   [
    "Classification",
    "Benchmarks are rough guides"
   ],
   [
    "Plan",
    "Cost per completed task decided"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "The benchmark score did not hold on your task",
    "Published tests differ from your work, and the effort setting used for the score may not match yours.",
    "Run a few of your own examples at the setting you intend to use. Let the benchmark rule models out, not in."
   ],
   [
    "A long input is ignored in the middle",
    "The advertised context window is a maximum. Accuracy falls as the input grows, especially with irrelevant material.",
    "Treat the usable window as smaller. Split long work and send only what the task needs."
   ]
  ]
 },
 "{{num:reasoning-effort}}": {
  "state": [
   [
    "Current phase",
    "EFFORT EXPLAINED"
   ],
   [
    "Inventory",
    "One dial per call, named per provider"
   ],
   [
    "Classification",
    "Raise for planning, drop for routine work"
   ],
   [
    "Plan",
    "Lowest level that passes the bar"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "The answer got worse at the highest setting",
    "A model that overthinks can second-guess a correct answer or reinforce a wrong assumption, and the extra reasoning is billed.",
    "Step the effort down and rerun the same task. Keep the lowest level that passes."
   ],
   [
    "The bill or the wait grew without a better result",
    "Reasoning tokens are billed as output tokens and add latency even when the reasoning text is hidden.",
    "Lower effort before raising the output limit for routine tasks. Raise it only where a mistake is expensive."
   ]
  ]
 },
 "{{num:model-routing}}": {
  "state": [
   [
    "Current phase",
    "ROUTING EXPLAINED"
   ],
   [
    "Inventory",
    "Each step can use a different model"
   ],
   [
    "Classification",
    "The task role chooses the tier"
   ],
   [
    "Plan",
    "A fallback route is defined"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "The fallback model behaves differently",
    "A second model or provider can read the same instructions differently and return another shape of answer.",
    "Test the fallback on the same tasks as the primary, and keep output formats strict enough for both."
   ],
   [
    "The cheap route costs more in retries",
    "A weaker model may fail a step several times, and each retry sends the context again.",
    "Compare the cost of a completed task, not the price of one call. Move the step up a tier when retries exceed the saving."
   ]
  ]
 },
 "{{num:subscription-economics}}": {
  "state": [
   [
    "Current phase",
    "ECONOMICS EXPLAINED"
   ],
   [
    "Inventory",
    "Count products separately from workers"
   ],
   [
    "Classification",
    "Five arrangements compared"
   ],
   [
    "Plan",
    "Costs include coordination"
   ],
   [
    "Execution",
    "No new file operations"
   ]
  ],
  "roadblocks": [
   [
    "Another subscription did not add capacity for this task",
    "A second product brings its own agent-harness, its own context and its own login. It does not add workers to the system you already run.",
    "Ask whether the new product coordinates with the first or only sits beside it. Add a worker inside one architecture before adding a bill."
   ],
   [
    "The bill grew faster than the work",
    "Parallel workers repeat context, retries repeat calls, and switching models repeats setup.",
    "Track cost per completed task. Limit concurrency and worker count, and reserve the strongest model for planning and review."
   ]
  ]
 },
 "{{num:convenience-cost}}": {
  "state": [
   [
    "Current phase",
    "POSTURES EXPLAINED"
   ],
   [
    "Inventory",
    "The agent-harness can run the whole task"
   ],
   [
    "Classification",
    "Delegate, understand or automate"
   ],
   [
    "Plan",
    "Pay for intelligence only where it is needed"
   ],
   [
    "Execution",
    "A passing command is not a configured system"
   ]
  ],
  "roadblocks": [
   [
    "It worked on the first machine and fails on the second",
    "Operating system, version and dependency differences change what a command does.",
    "Record the required version and dependencies, and run the step again on the second machine before relying on it."
   ],
   [
    "A command from a web page looks useful",
    "Copied commands and scripts can delete data, request credentials, or install something you did not choose.",
    "Read what the command does before running it. Prefer commands you can explain, and try them on a copy first."
   ]
  ]
 },
 "{{num:starting-point}}": {
  "state": [
   [
    "Current phase",
    "READY TO EXPLORE"
   ],
   [
    "Inventory",
    "Start with a harmless task"
   ],
   [
    "Classification",
    "Check access and data handling"
   ],
   [
    "Plan",
    "Verify results yourself"
   ],
   [
    "Execution",
    "Add complexity only when needed"
   ]
  ],
  "roadblocks": [
   [
    "I already pay for an app",
    "You may already have enough capability to begin, or the subscription may be limited to its own app/runtime.",
    "Try the existing product on one small task. Explore supported integrations before paying for another layer."
   ]
  ]
 }
});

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
  "related": [
   [
    "Model",
    "{{num:model}}"
   ],
   [
    "Harness",
    "{{num:harness}}"
   ],
   [
    "Tools",
    "{{num:tools}}"
   ],
   [
    "Choose a starting point",
    "{{num:starting-point}}"
   ]
  ],
  "roadblocks": [
   [
    "I do not know where to begin",
    "The ecosystem presents products and acronyms before the basic problem is clear.",
    "Start with one ordinary task and use the model/harness distinction to understand what each product supplies."
   ],
   [
    "I do not want to use a terminal",
    "You do not need a terminal for every first experiment. Many applications provide a desktop interface.",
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
  "related": [
   [
    "Model",
    "{{num:model}}"
   ],
   [
    "Harness",
    "{{num:harness}}"
   ],
   [
    "Tools and access",
    "{{num:tools}}"
   ],
   [
    "Inspection in the running example",
    "{{num:inspect}}"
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
  "related": [
   [
    "Harness",
    "{{num:harness}}"
   ],
   [
    "Inference providers",
    "{{num:providers}}"
   ],
   [
    "Decision models",
    "{{num:classify}}"
   ]
  ],
  "roadblocks": [
   [
    "The model says it did something, but nothing changed",
    "A response can describe an action without the model having access to a tool that performs it.",
    "Check whether the application has a connected tool and whether the tool was actually invoked. Verify the resulting state."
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
  "related": [
   [
    "Control loop",
    "{{num:execute}}"
   ],
   [
    "Tools",
    "{{num:tools}}"
   ],
   [
    "Context and memory",
    "{{num:context}}"
   ],
   [
    "Orchestration",
    "{{num:delegation}}"
   ]
  ],
  "roadblocks": [
   [
    "Different apps behave differently with the same model",
    "Harnesses assemble context, expose tools, enforce permissions, and manage the loop differently.",
    "Compare those responsibilities rather than assuming the model name tells you everything."
   ],
   [
    "The harness let a bad action through",
    "The harness is code and settings written by people. A check can have a bug, a policy can have a gap, and a path can be read differently than expected.",
    "Treat the harness as a control boundary that reduces risk, not proof of correctness. Keep independent checks and read the results."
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
  "related": [
   [
    "Permissions and review",
    "{{num:review}}"
   ],
   [
    "Execution loop",
    "{{num:execute}}"
   ],
   [
    "Roadblocks",
    "{{num:obstacles}}"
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
  "related": [
   [
    "Context",
    "{{num:context}}"
   ],
   [
    "Classification",
    "{{num:classify}}"
   ],
   [
    "Privacy and providers",
    "{{num:providers}}"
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
  "related": [
   [
    "Decision models",
    "{{num:classify}}"
   ],
   [
    "DAG planning",
    "{{num:plan}}"
   ],
   [
    "Validation",
    "{{num:review}}"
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
  "related": [
   [
    "Decision models",
    "{{num:classify}}"
   ],
   [
    "Subagents",
    "{{num:delegation}}"
   ],
   [
    "Execution loop",
    "{{num:execute}}"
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
  "related": [
   [
    "Permissions",
    "{{num:tools}}"
   ],
   [
    "Prompt injection",
    "{{num:obstacles}}"
   ],
   [
    "Verification",
    "{{num:execute}}"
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
  "related": [
   [
    "Harness",
    "{{num:harness}}"
   ],
   [
    "Tools",
    "{{num:tools}}"
   ],
   [
    "Failure recovery",
    "{{num:obstacles}}"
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
  "related": [
   [
    "Permissions",
    "{{num:review}}"
   ],
   [
    "Context boundaries",
    "{{num:context}}"
   ],
   [
    "Execution state",
    "{{num:execute}}"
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
    "It may come from the operating system, the tool, the provider, or the harness.",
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
  "related": [
   [
    "Context window",
    "{{num:context-grows}}"
   ],
   [
    "Decision models",
    "{{num:classify}}"
   ]
  ],
  "roadblocks": [
   [
    "The prompt is getting too large",
    "The harness may be including irrelevant history or too much source material.",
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
  "related": [
   [
    "Context and memory",
    "{{num:context}}"
   ],
   [
    "The growing list",
    "{{num:context-grows}}"
   ],
   [
    "Inference providers",
    "{{num:providers}}"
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
  "related": [
   [
    "Model versus harness",
    "{{num:model}}"
   ],
   [
    "Authentication",
    "{{num:providers}}"
   ],
   [
    "Choosing a harness",
    "{{num:starting-point}}"
   ]
  ],
  "roadblocks": [
   [
    "My subscription login does not work in another harness",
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
  "related": [
   [
    "DAG planning",
    "{{num:plan}}"
   ],
   [
    "Harness",
    "{{num:harness}}"
   ],
   [
    "Permissions",
    "{{num:review}}"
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
  "related": [
   [
    "Inference providers",
    "{{num:providers}}"
   ],
   [
    "Subscription economics",
    "{{num:subscription-economics}}"
   ],
   [
    "Delegation",
    "{{num:delegation}}"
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
  "related": [
   [
    "Inference providers",
    "{{num:providers}}"
   ],
   [
    "Model routing",
    "{{num:model-routing}}"
   ],
   [
    "Delegation",
    "{{num:delegation}}"
   ]
  ],
  "roadblocks": [
   [
    "Another subscription did not add capacity for this task",
    "A second product brings its own agent, its own context and its own login. It does not add workers to the system you already run.",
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
    "The agent can run the whole task"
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
  "related": [
   [
    "Choose a starting point",
    "{{num:starting-point}}"
   ],
   [
    "Tools and access",
    "{{num:tools}}"
   ],
   [
    "The whole program",
    "{{num:whole-program}}"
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
  "related": [
   [
    "Model versus harness",
    "{{num:model}}"
   ],
   [
    "Provider choices",
    "{{num:providers}}"
   ],
   [
    "Python on Windows",
    "{{num:hello}}"
   ]
  ],
  "roadblocks": [
   [
    "I already pay for a tool",
    "You may already have enough capability to begin, or the subscription may be limited to its own app/runtime.",
    "Try the existing product on one small task. Explore supported integrations before paying for another layer."
   ]
  ]
 }
});

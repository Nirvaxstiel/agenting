window.DECK_SLIDES = window.DECK_SLIDES || {};
Object.assign(window.DECK_SLIDES, {
 "0": {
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
    2
   ],
   [
    "Harness",
    3
   ],
   [
    "Tools",
    4
   ],
   [
    "Choose a starting point",
    14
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
 "1": {
  "state": [
   [
    "Current phase",
    "REQUEST DEFINED"
   ],
   [
    "Inventory",
    "12 example files in scope"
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
    2
   ],
   [
    "Harness",
    3
   ],
   [
    "Tools and access",
    4
   ],
   [
    "Case-study inspection",
    5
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
 "2": {
  "state": [
   [
    "Current phase",
    "REQUEST DEFINED"
   ],
   [
    "Inventory",
    "12 example files in scope"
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
    3
   ],
   [
    "Inference providers",
    12
   ],
   [
    "Decision models",
    6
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
 "3": {
  "state": [
   [
    "Current phase",
    "HARNESS INTRODUCED"
   ],
   [
    "Inventory",
    "12 example files in scope"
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
    9
   ],
   [
    "Tools",
    4
   ],
   [
    "Context and memory",
    11
   ],
   [
    "Orchestration",
    13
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
 "4": {
  "state": [
   [
    "Current phase",
    "ACCESS DISCUSSED"
   ],
   [
    "Inventory",
    "12 example files in scope"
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
    8
   ],
   [
    "Execution loop",
    9
   ],
   [
    "Roadblocks",
    10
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
 "5": {
  "state": [
   [
    "Current phase",
    "INVENTORY READY"
   ],
   [
    "Inventory",
    "12 files inventoried"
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
    11
   ],
   [
    "Classification",
    6
   ],
   [
    "Privacy and providers",
    12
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
 "6": {
  "state": [
   [
    "Current phase",
    "CLASSIFIED"
   ],
   [
    "Inventory",
    "9 likely destinations"
   ],
   [
    "Classification",
    "3 files held for review"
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
    6
   ],
   [
    "DAG planning",
    7
   ],
   [
    "Validation",
    8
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
 "7": {
  "state": [
   [
    "Current phase",
    "PLAN DRAFTED"
   ],
   [
    "Inventory",
    "12 files accounted for"
   ],
   [
    "Classification",
    "9 proposed moves"
   ],
   [
    "Plan",
    "3 held for review"
   ],
   [
    "Execution",
    "No actions executed"
   ]
  ],
  "related": [
   [
    "Decision models",
    6
   ],
   [
    "Subagents",
    13
   ],
   [
    "Execution loop",
    9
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
 "8": {
  "state": [
   [
    "Current phase",
    "PLAN REVIEWED"
   ],
   [
    "Inventory",
    "9 moves pass initial checks"
   ],
   [
    "Classification",
    "3 files remain untouched"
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
    4
   ],
   [
    "Prompt injection",
    10
   ],
   [
    "Verification",
    9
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
 "9": {
  "state": [
   [
    "Current phase",
    "EXAMPLE COMPLETE"
   ],
   [
    "Inventory",
    "9 files moved in illustration"
   ],
   [
    "Classification",
    "3 files left for review"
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
    3
   ],
   [
    "Tools",
    4
   ],
   [
    "Failure recovery",
    10
   ],
   [
    "Observability",
    10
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
 "10": {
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
    8
   ],
   [
    "Context boundaries",
    11
   ],
   [
    "Execution state",
    9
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
 "11": {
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
    "Inference caching",
    12
   ],
   [
    "Retrieval and RAG",
    11
   ],
   [
    "Decision models",
    6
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
 "12": {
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
    2
   ],
   [
    "Authentication",
    12
   ],
   [
    "Choosing a harness",
    14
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
 "13": {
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
    "No swarm needed for 12 files"
   ]
  ],
  "related": [
   [
    "DAG planning",
    7
   ],
   [
    "Harness",
    3
   ],
   [
    "Permissions",
    8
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
 "14": {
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
    2
   ],
   [
    "Provider choices",
    12
   ],
   [
    "Python on Windows",
    16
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

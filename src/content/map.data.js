window.DECK_SLIDES = window.DECK_SLIDES || {};
Object.assign(window.DECK_SLIDES, {
 "{{num:combined-demo}}": {
  "state": [
   [
    "Current step",
    "THE WHOLE MAP · CAPSTONE"
   ],
   [
    "What this slide is",
    "One repeated task, moved from prose to a script and then split across workers"
   ],
   [
    "What it links to",
    "Instructions to software, where text goes, routing, delegation, worktrees, version control"
   ],
   [
    "What it asks you",
    "Six questions before adding the next component"
   ]
  ],
  "related": [
   [
    "From instruction to script",
    "{{num:instructions-to-software}}"
   ],
   [
    "Where the text goes",
    "{{num:where-text-goes}}"
   ],
   [
    "Delegation and swarms",
    "{{num:delegation}}"
   ],
   [
    "Worktrees",
    "{{num:worktrees}}"
   ],
   [
    "Version control",
    "{{num:version-control}}"
   ]
  ],
  "roadblocks": [
   [
    "The script runs but the agent never uses it",
    "A script in a folder is available, not loaded. Nothing tells the agent it exists or when it applies.",
    "Write the short skill from step 4: when to use it, its inputs, how to run it and how to check the result. Keep the implementation in code."
   ],
   [
    "The workers changed the same files",
    "Two workers in one working folder see each other's half-finished edits, and a branch switch moves the files under both of them.",
    "Give each worker its own worktree and branch, keep their files disjoint, then review and integrate one diff at a time."
   ]
  ]
 },
 "{{num:whole-map}}": {
  "state": [
   [
    "Current step",
    "THE WHOLE MAP"
   ],
   [
    "What this slide is",
    "An index, not new material"
   ],
   [
    "What it links to",
    "Every slide in the three reading tracks"
   ],
   [
    "What happens next",
    "Your call"
   ]
  ],
  "related": [
   [
    "The problem we're solving",
    "{{num:intro}}"
   ],
   [
    "Choosing a starting point",
    "{{num:starting-point}}"
   ],
   [
    "The whole program",
    "{{num:whole-program}}"
   ]
  ],
  "roadblocks": [
   [
    "I finished and still feel unsure",
    "Understanding the parts does not by itself tell you which setup suits you.",
    "That is expected. Start with one small task on one tool, and let a real limitation tell you what to add next."
   ],
   [
    "I skipped most of it",
    "A map is only useful once some of the territory is familiar.",
    "Pick one track and read it end to end. The running example is the shortest route to the vocabulary."
   ]
  ]
 }
});

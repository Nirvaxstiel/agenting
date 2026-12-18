/* Delegation schools as data: one entry per school, rendered by js/14-schools.js
   into the [data-schools-mount] chooser on the delegation slide.
   The object is strict JSON on purpose so tools/build.py can load it and require
   every field, a dated example and an https source on every entry. Facts come
   from the delegation research report (sources seen 2026-12-17). Key order is
   the order of the tabs and the All view. Every school carries the same fields
   in the same order; recommended marks the author's preferred school once and
   does not weight the comparison. */
window.DECK_SCHOOLS = {
  "subagents": {
    "name": "Subagents",
    "recommended": true,
    "fullName": "Subagents inside one harness",
    "oneLine": "The main agent starts bounded workers in the same harness; they work in their own context and return a summary.",
    "split": "One main agent keeps the plan and starts a worker for each bounded task. The worker receives a goal, relevant context, a tool set and its own context window. Only the final summary returns. The main agent owns the final state.",
    "suits": "Everyday coding, research and triage where a side task would flood the main chat, or a few independent tasks can run at once.",
    "why": "The main context stays clean: noisy logs, search results and file dumps never enter it. Workers can run on cheaper models while the expensive model keeps the judgement. A harness can start workers without a second product, and native subagents share the coordinator's tool conventions.",
    "cost": "OpenAI's Codex docs state that subagent workflows consume more tokens than comparable single-agent runs. A child starts with no history, so the parent must hand over context. Parallel write-heavy work conflicts. Claude Code warns when custom subagent descriptions pass 15,000 tokens, since they sit in the main context.",
    "example": "As of December 2026, Claude Code subagents run in their own context window with a custom prompt, tool access and permission rules; the built-in Explore and Plan agents exclude the edit tools. Others ship comparable primitives under different constraints: OpenAI's docs say Codex subagents are separate agent threads that inherit the parent's permissions and MCP servers; OpenCode subagents are child sessions with their own prompt and permissions; Gemini CLI subagents run in a separate context loop with their own tools; Hermes' delegate_task gives a child a fresh conversation and inherited toolsets. Antigravity's /swarm is a shared-board team, not a subagent call. Vendor documentation is a first-party claim, not independent evidence.",
    "source": "https://code.claude.com/docs/en/sub-agents",
    "sourceLabel": "Claude Code subagent documentation"
  },
  "orchestrator": {
    "name": "Orchestrator",
    "fullName": "Orchestrator and verifier",
    "oneLine": "A coordinator decomposes the work, workers take bounded tasks, and a lead or separate verifier checks and integrates the results.",
    "split": "A lead agent breaks the task into subtasks it could not list in advance, gives each worker a bounded brief, and synthesizes the returns. A verifier, separate from the writer or at the end of the chain, checks each result against explicit criteria. The lead owns the final state.",
    "suits": "Research and multi-file work where subtasks are not known in advance, but can be split and checked separately.",
    "why": "The coordinator holds the plan while workers supply breadth that would not fit one context window. A verifier with explicit criteria catches errors the writer misses; Anthropic's Claude Code best-practices guide says a fresh reviewer helps because it has not seen the writer's reasoning. Anthropic's 2025 report on its Research system, with a lead, subagents and a CitationAgent, says the system beat single-agent Claude Opus 4 by 90.2% on its internal research eval; its analysis found token use alone explained 80% of BrowseComp variance.",
    "cost": "Anthropic's 2025 report says that research system used about 15x chat tokens, and a later Anthropic article says multi-agent systems typically use 3-10x single-agent tokens for equivalent tasks. The coordinator becomes an information bottleneck and can lose details across handoffs. A verifier told only to check whether output is good will rubber-stamp. Sequential subagents incur multi-agent token costs without the speed gain.",
    "example": "As of December 2026, Anthropic's Research feature plans with a lead agent, spawns subagents and adds citations through a CitationAgent. Framework versions include LangChain's subagents pattern, OpenAI Agents SDK handoffs and CrewAI's hierarchical process. Google ADK's template workflow agents are now marked deprecated in favor of graph workflows.",
    "source": "https://www.anthropic.com/research/multi-agent-research-system",
    "sourceLabel": "Anthropic: How we built our multi-agent research system (2025-06-13)"
  },
  "agent-teams": {
    "name": "Agent teams",
    "fullName": "Agent teams with a shared board",
    "oneLine": "Peer agents with their own contexts share a task list or message board and message each other directly under a lead.",
    "split": "One session is the team lead; teammates work independently in their own context windows, claim tasks from a shared list and communicate directly with each other. The lead keeps the final state and integrates.",
    "suits": "Parallel exploration, competing hypotheses, or a cross-layer change where each teammate owns a different set of files.",
    "why": "Teammates share findings and challenge each other without routing every message through the lead, which shortens the loop on open-ended questions. The shared board makes ownership visible. Idle workers in a swarm can sleep at no token cost: Antigravity documents a @monitor that stays asleep while the swarm makes progress and posts only if every member goes quiet before the work is done.",
    "cost": "Claude Code calls agent teams experimental and disabled by default, says they add coordination overhead and use significantly more tokens than a single session, and states that teammates are not isolated in worktrees. Antigravity warns that every worker is its own agent, so a swarm uses quota much faster than a single conversation.",
    "example": "As of December 2026, Claude Code agent teams are off by default; one session is lead and teammates message each other directly. Antigravity's /swarm preview uses a shared message board, usually adds a @verifier for every two to four workers and adds a sleeping @monitor. Cognition's Devin docs describe managed Devins: a coordinator session spawns child Devins, each in its own isolated VM.",
    "source": "https://code.claude.com/docs/en/agent-teams",
    "sourceLabel": "Claude Code agent teams documentation"
  },
  "worktrees": {
    "name": "Worktrees",
    "fullName": "Worktree fan-out",
    "oneLine": "Give every agent you spawn its own working directory and branch: one worker, one checkout, one diff.",
    "split": "Every agent gets its own git worktree: a separate checkout on its own branch, so edits cannot collide. It is a way of allocating a working directory, so it applies to any kind of worker, a native subagent, an external harness or a second tool, as long as the workstreams share one repository. Each returns a branch, a commit or a pull request. A human or lead reviews the diffs and merges; the integration owner holds the final state.",
    "suits": "Several workstreams in one repository, whatever kind of agent runs each of them, when each can work on its own copy and merge later.",
    "why": "Each agent works in its own directory, so agents cannot overwrite each other's files. Work can run in the background, and review happens on a diff rather than on a transcript. You rarely type the commands yourself: asking the agent to work in a worktree is usually enough, and some harnesses take a worktree as an option on the call that delegates the task. Claude Code's /batch splits one large change into 5 to 30 worktree-isolated subagents, and OpenAI's Codex docs say worktrees let independent chats run in the same project without interfering.",
    "cost": "Every worktree needs a checkout and an environment, including ignored files such as .env. Merge conflicts still occur if scopes overlap, review of N diffs is still your work, and stale worktrees drift or go unremoved. Claude Code prompts to keep or remove on exit, and non-interactive runs do not clean up.",
    "example": "As of December 2026, Claude Code's claude --worktree <name> creates a branch and directory under .claude/worktrees, and /batch fans out 5 to 30 isolated subagents. Codex-managed worktrees live under $CODEX_HOME/worktrees and start detached. Community write-ups describe fan out, merge, review as an unaudited practice.",
    "source": "https://code.claude.com/docs/en/worktrees",
    "sourceLabel": "Claude Code worktree documentation"
  },
  "frameworks": {
    "name": "Frameworks",
    "fullName": "Frameworks and crews",
    "oneLine": "Named roles such as researcher, writer, reviewer, or CEO, CTO, programmer and tester, exchange messages in a process or chat chain.",
    "split": "A runner holds a set of role prompts, each with a goal, tools and sometimes a backstory. The framework moves a task through a sequential chain or a hierarchical manager that delegates and validates; a chat variant lets a manager pick the next speaker. The process or final role owns the output.",
    "suits": "Fixed, repeatable pipelines such as report drafting, or research that needs a structured process on a benchmark.",
    "why": "Written roles and SOPs force decomposition: each step gets a focused prompt, and checklists or reviews sit between phases. This is the discipline the org-chart school borrows. MetaGPT encoded SOPs into prompt sequences and reported 85.9% Pass@1 on HumanEval against 2023 models; ChatDev ran a chat chain of CEO, CTO, programmer, reviewer and tester roles.",
    "cost": "Every turn is a model call, and role adherence is itself a failure mode. MAST studied 1,600+ annotated traces across seven open-source frameworks and reported 41% to 86.7% failure rates on benchmarks, naming specification adherence, verification and task derailment among 14 failure modes. The benchmark results come from 2023-2024 models.",
    "example": "As of December 2026, CrewAI runs sequential or hierarchical processes, AutoGen / AG2 GroupChat lets a manager pick the next speaker, and the MetaGPT (ICLR 2024) and ChatDev (ACL 2024) pipelines remain the reference designs. ChatDev reported an average of 17.04 files and $0.2967 per generated system.",
    "source": "https://arxiv.org/abs/2308.00352",
    "sourceLabel": "MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework (arXiv)"
  },
  "org-charts": {
    "name": "Org charts",
    "fullName": "Org charts and SOPs",
    "oneLine": "Agents given titles, departments and reporting lines, presented as an AI company.",
    "split": "Work is assigned by role and reporting line: a chief of staff, a head of engineering, a tester. Each role maps to a prompt, a tool allowlist and a permission set; a lead assembles the result. A person approves anything risky.",
    "suits": "Teams that want an auditable, human-legible assignment of responsibility.",
    "why": "Titles specify a prompt, a tool allowlist and an owner in a form a non-engineer can read; the permission rules are real even when the title is cosmetic. Writing down who does what, in what order, with what hand-off is SOP discipline. The documented value is SOPs, explicit done criteria, approval gates and an audit trail. Critics use the word \"cosplay\" for the titles.",
    "cost": "The role-play adds little over a plain subagent: a CEO agent that can only talk to a CTO agent is a chain of model calls with extra latency. In a 2025 randomized survey of 1,261 managers, presenting drafts as AI employee work rather than AI tool work cut the share of errors detected by 17% and raised requests for extra review by 22 percentage points, among managers whose organizations already listed AI agents on org charts. No controlled benchmark of org charts against flat delegation exists.",
    "example": "As of December 2026, CellCog's AI Organization page is vendor marketing: 10 AI employees in real teams, with real hire dates and self-reported task counts; anything risky waits for a person's yes. Its academic root is MetaGPT and ChatDev.",
    "source": "https://www.emmawiles.com/publication/ai-org-chart",
    "sourceLabel": "Wiles: Putting AI on the Org Chart (survey of 1,261 managers)"
  }
};

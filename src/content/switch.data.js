/* Per-harness switch table: the settings the settings slide names, each
   with the app route and the command line route, rendered by js/13-switches.js
   into the [data-switches-mount] slot. Strict JSON on purpose so tools/build.py
   can load it and reject a shell command that leaks into prose, and require a
   source URL on every switch. Facts seen 19 Dec 2026; wording is the vendor's
   own where the docs give one. A side that the docs do not cover says so.
   startHere is an optional list of starter sources per harness, each with its
   own kind (official or community), source URL and date. snippet is an optional
   config file block rendered as a window. where is an optional collapsible
   giving the app route and the settings file per OS. */
window.DECK_SWITCHES = {
  "opencode": {
    "id": "opencode",
    "name": "OpenCode",
    "recommended": true,
    "scope": "Terminal interface, desktop app, web interface and the Console account service. OpenCode 2 is the current version, and all clients share one server and config. The docs cover the terminal, the config files and Console Rules. The desktop app's own settings labels are mostly not documented.",
    "date": "as of Dec 2026",
    "docs": "https://opencode.ai/docs/permissions",
    "setup": "https://opencode.ai/desktop",
    "setupLabel": "Download page",
    "snippet": {
      "title": "opencode.jsonc",
      "sub": "save to ~/.config/opencode/opencode.jsonc",
      "lines": [
        "{",
        "  \"permissions\": [",
        "    { \"action\": \"external_directory\", \"resource\": \"*\", \"effect\": \"ask\" },",
        "    { \"action\": \"edit\", \"resource\": \"*\", \"effect\": \"ask\" },",
        "    { \"action\": \"shell\", \"resource\": \"*\", \"effect\": \"ask\" }",
        "  ]",
        "}"
      ]
    },
    "startHere": {
      "items": [
        {
          "kind": "official",
          "text": "The permissions page gives a common setup in `opencode.jsonc`: ask before shell commands, allow routine Git inspection and deny pushes. Add `edit` set to `ask` if you want file edits to prompt too. Both keys live under `permissions`, and the last matching rule wins.",
          "source": "https://opencode.ai/docs/permissions",
          "sourceLabel": "OpenCode permissions",
          "date": "as of Dec 2026"
        }
      ]
    },
    "switches": [
      {
        "name": "Permissions",
        "question": "Does it ask before it edits a file or runs a command?",
        "ui": "The desktop app shows an approval prompt with Allow once, Always allow and Deny, plus an Auto-accept permissions option (global or per project). The docs describe only those three replies, not the app's labels or where its settings live.",
        "cli": "The base policy allows every action, asks on `.env` and `.env.*` reads, and allows `.env.example`. Explicit rules are needed to be asked for anything else. `session.permissions` in `cli.json` sets `prompt` or `autoaccept` for the terminal client.",
        "source": "https://opencode.ai/docs/permissions"
      },
      {
        "name": "Allow and deny lists",
        "question": "Where do the tools and commands it may run, or must refuse, live?",
        "ui": "Rules are edited in `opencode.jsonc`, not in an app panel, and the desktop and terminal clients read the same file. The Console workspace has Rules for provider and built-in-tool policies.",
        "cli": "A `permissions` array in `opencode.jsonc`, global or per project, with `action`, `resource` and `effect` set to `ask`, `allow` or `deny` (V1 used `permission` and `bash`). The last matching rule wins, so specific exceptions follow the broad rule. The separate `policies` array is binary and never prompts.",
        "source": "https://opencode.ai/docs/permissions"
      },
      {
        "name": "Model picker",
        "question": "How do you see which model answers and change it?",
        "ui": "The desktop model picker opens Favorites, Recent and the model catalog together. Rows show effort beside the model and mark free models.",
        "cli": "`/models` changes the session model; the `model` key and `agents.<id>.model` set defaults.",
        "commands": {"cli": [["In a session", "/models"]]},
        "source": "https://opencode.ai/docs/tui"
      },
      {
        "name": "Reasoning and tool visibility",
        "question": "How is reasoning effort set, and can you see reasoning and tool steps?",
        "ui": "The desktop app's reasoning-visibility controls are not documented. Its timeline and diff review are described in the changelog.",
        "cli": "Pick a variant with the model flag (`opencode run --model provider/model#high`); `session.thinking`, `session.grouping` and `mini.tools` live in `cli.json` (`mini.tools` applies to `opencode mini`).",
        "commands": {"cli": [["One run, high effort", "opencode run --model provider/model#high"]]},
        "source": "https://opencode.ai/docs/models"
      }
    ],
    "where": {
      "app": "In the terminal, press Ctrl+P and choose Open settings for the CLI settings, and type /models for the model. The desktop app's settings controls are mostly not documented.",
      "files": [
        {"name": "opencode.jsonc", "macos": "~/.config/opencode/", "linux": "~/.config/opencode/", "windows": "not stated by the docs (machine-wide file: %ProgramData%\\opencode\\opencode.json)"},
        {"name": "cli.json", "macos": "~/.config/opencode/", "linux": "~/.config/opencode/", "windows": "not stated by the docs"}
      ],
      "note": "Settings usually live in the home folder, so if the app has no control for something, open the file and check the official docs for the current path."
    }
  },
  "claude-code": {
    "id": "claude-code",
    "name": "Claude Code",
    "scope": "Command line tool and Claude desktop app; the two share settings files.",
    "date": "as of Dec 2026",
    "docs": "https://code.claude.com/docs/en/permissions",
    "setup": "https://code.claude.com/docs/en/setup",
    "startHere": {
      "items": [
        {
          "kind": "official",
          "text": "Pin Manual as the starting mode with `{\"permissions\": {\"defaultMode\": \"default\"}}` in settings. The example settings files page says none of its three files is a recommended baseline; copy only the permission keys.",
          "source": "https://code.claude.com/docs/en/permission-modes",
          "sourceLabel": "Claude Code permission modes",
          "date": "as of Dec 2026"
        }
      ]
    },
    "switches": [
      {
        "name": "Permission mode",
        "question": "Does it ask before it edits a file or runs a command?",
        "ui": "A permission mode selector sits under the prompt box, and Settings then Code has Allow bypass permissions mode. The modes are Manual, Accept edits, Plan, Auto and Bypass permissions.",
        "cli": "`Shift+Tab` cycles modes; `--permission-mode` starts in `default`, `acceptEdits`, `plan`, `auto`, `dontAsk` or `bypassPermissions`; `permissions.defaultMode` stores it.",
        "commands": {"cli": [["In a session", "/permissions"], ["Start in a mode", "claude --permission-mode acceptEdits"]]},
        "source": "https://code.claude.com/docs/en/desktop"
      },
      {
        "name": "Allow, ask and deny rules",
        "question": "Where do the tools and commands it may run, or must refuse, live?",
        "ui": "`/permissions` opens the dialog that lists every rule and the settings file each one comes from.",
        "cli": "`permissions.allow`, `permissions.ask` and `permissions.deny` in `~/.claude/settings.json`, `.claude/settings.json` or `.claude/settings.local.json`. Rules read `Tool(specifier)`, for example `Bash(rm *)`, and are evaluated deny, then ask, then allow.",
        "source": "https://code.claude.com/docs/en/settings-reference"
      },
      {
        "name": "Model picker",
        "question": "How do you see which model answers and change it?",
        "ui": "The model picker sits at the right end of the row under the prompt box; `Cmd+Shift+I` opens the model menu.",
        "cli": "`/model` switches for the session or saves a default; `--model` sets one run; `ANTHROPIC_MODEL` overrides the default.",
        "commands": {"cli": [["In a session", "/model"], ["One run", "claude --model <alias>"]]},
        "source": "https://code.claude.com/docs/en/model-config"
      },
      {
        "name": "Effort and transcript view",
        "question": "How is reasoning effort set, and can you see reasoning and tool steps?",
        "ui": "`Cmd+Shift+E` opens the effort menu. The transcript view is chosen under the `⋯` menu then Transcript view; `Ctrl+O` toggles verbose thinking.",
        "cli": "`--effort` takes `low`, `medium`, `high`, `xhigh`, `max` or `ultracode`; `alwaysThinkingEnabled`, `showThinkingSummaries`, `verbose` and `viewMode` live in settings.",
        "commands": {"cli": [["One run", "claude --effort high"]]},
        "source": "https://code.claude.com/docs/en/cli-reference"
      }
    ],
    "where": {
      "app": "In the Claude desktop app, a mode selector and a model picker sit in the row under the prompt box. In the terminal, `/permissions` lists the rules, and `/config` opens settings.",
      "files": [
        {"name": "settings.json", "macos": "~/.claude/", "linux": "~/.claude/", "windows": "%USERPROFILE%\\.claude\\"},
        {"name": "settings.local.json (project)", "macos": ".claude/", "linux": ".claude/", "windows": ".claude\\"}
      ],
      "note": "Settings usually live in the home folder, so if the app has no control for something, open the file and check the official docs for the current path."
    }
  },
  "copilot": {
    "id": "copilot",
    "name": "GitHub Copilot",
    "scope": "The Copilot app and the Copilot CLI. Agent mode inside an editor keeps its own approval setting.",
    "date": "as of Dec 2026",
    "docs": "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/configure-copilot-cli",
    "setup": "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli",
    "startHere": {
      "items": [
        {
          "kind": "official",
          "text": "Manual mode for one session with `/permissions manual`, or set `defaultPermissionMode` to `manual` in `~/.copilot/settings.json`.",
          "source": "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/configure-copilot-cli",
          "sourceLabel": "Configure Copilot CLI",
          "date": "as of Dec 2026"
        },
        {
          "kind": "community",
          "text": "github/awesome-copilot is a community-created collection of agents, instructions, skills and hooks. Inspect any agent and its documentation before installing; it is not a first-run step.",
          "source": "https://github.com/github/awesome-copilot",
          "sourceLabel": "github/awesome-copilot",
          "date": "as of Dec 2026"
        }
      ]
    },
    "switches": [
      {
        "name": "Tool permissions",
        "question": "Does it ask before it edits a file or runs a command?",
        "ui": "In the Copilot app, the mode below the prompt field has a Tool permissions menu: Ask every time, Assisted or Approve all.",
        "cli": "`/permissions manual`, `/permissions assisted` or `/permissions allow-all`; the flags `--allow-all-tools` and `--yolo` do the same for one run. A deny rule takes precedence over both.",
        "commands": {"cli": [["In a session", "/permissions manual"], ["One run", "copilot --allow-all-tools"]]},
        "source": "https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions"
      },
      {
        "name": "Allow and deny lists",
        "question": "Where do the tools and commands it may run, or must refuse, live?",
        "ui": "Approvals you grant can be saved and reset with `/allow-all-tools` and `/reset-allowed-tools`; the saved lists live in the permissions config file.",
        "cli": "`--allow-tool='shell(git log)'` and `--deny-tool='shell(rm)'`, with `--allow-all-paths`, `--allow-url` and `--deny-url` for the rest. Saved approvals are in `~/.copilot/permissions-config.json`; the `/settings` dashboard, `/settings KEY VALUE` or `copilot config KEY VALUE` writes user settings.",
        "commands": {"cli": [["Allow one command", "copilot --allow-tool='shell(git log)'"], ["Deny one command", "copilot --deny-tool='shell(rm)'"]]},
        "source": "https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference"
      },
      {
        "name": "Model picker",
        "question": "How do you see which model answers and change it?",
        "ui": "The Copilot app has a model dropdown and a separate reasoning effort dropdown below the prompt field. Fusion is an option in the model picker, chosen together with an effort level.",
        "cli": "`/model` opens the picker; the `/settings` dashboard or `/config model` saves a default; `--model` sets one run, and `COPILOT_MODEL` overrides. Settings keys include `model`, `effortLevel` and `contextTier`.",
        "commands": {"cli": [["In a session", "/model"], ["Save the default", "/config model"]]},
        "source": "https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/choose-a-model"
      },
      {
        "name": "Reasoning and step display",
        "question": "How is reasoning effort set, and can you see reasoning and tool steps?",
        "ui": "The app has a reasoning effort dropdown beside the model choice.",
        "cli": "`Ctrl+T` expands or collapses reasoning in the response and `Ctrl+O` expands recent items in the timeline; the level is stored as `effortLevel`.",
        "source": "https://docs.github.com/en/copilot/reference/cli-command-reference"
      }
    ],
    "where": {
      "app": "In the Copilot app, the mode below the prompt field opens Tool permissions, and the model and reasoning effort dropdowns sit below the prompt field. In the terminal, `/settings` opens the settings dashboard.",
      "files": [
        {"name": "settings.json", "macos": "~/.copilot/", "linux": "~/.copilot/", "windows": "$HOME\\.copilot\\"},
        {"name": "permissions-config.json", "macos": "~/.copilot/", "linux": "~/.copilot/", "windows": "$HOME\\.copilot\\"}
      ],
      "note": "Settings usually live in the home folder, so if the app has no control for something, open the file and check the official docs for the current path."
    }
  },
  "codex": {
    "id": "codex",
    "name": "OpenAI Codex",
    "scope": "The Codex CLI and the Codex view in the ChatGPT desktop app.",
    "date": "as of Dec 2026",
    "docs": "https://learn.chatgpt.com/docs/agent-approvals-security",
    "setup": "https://developers.openai.com/codex/quickstart",
    "setupLabel": "Quickstart",
    "startHere": {
      "items": [
        {
          "kind": "official",
          "text": "The sample configuration page has a complete `config.toml` and profile examples, including `approval_policy = \"on-request\"` and `sandbox_mode = \"workspace-write\"`. To accept the defaults, run `codex`.",
          "source": "https://learn.chatgpt.com/docs/config-file/config-sample",
          "sourceLabel": "Codex sample configuration",
          "date": "as of Dec 2026"
        }
      ]
    },
    "switches": [
      {
        "name": "Approvals and sandbox",
        "question": "Does it ask before it edits a file or runs a command?",
        "ui": "The permissions control below the composer offers Ask for approval, Approve for me, Full access or Custom; Approve for me is the default.",
        "cli": "`--ask-for-approval on-request|never` and `--sandbox read-only|workspace-write|danger-full-access`; config keys `approval_policy` and `sandbox_mode`.",
        "commands": {"cli": [["In a session", "/permissions"], ["One run", "codex -a on-request -s workspace-write"]]},
        "source": "https://learn.chatgpt.com/docs/permission-modes"
      },
      {
        "name": "Rules files",
        "question": "Where do the tools and commands it may run, or must refuse, live?",
        "ui": "Approving a command in the terminal writes it to the user rules file; the docs describe no list editor in the app.",
        "cli": "Rules files under `rules/` next to a config layer, such as `~/.codex/rules/default.rules`, hold `prefix_rule(pattern = [\"gh\", \"pr\", \"view\"], decision = \"allow\")`. Order of strength is `forbidden`, then `prompt`, then `allow`. Network `domains` allow or deny by name.",
        "commands": {"cli": [["Check a command", "codex execpolicy check --rules ~/.codex/rules/default.rules gh pr view"]]},
        "source": "https://learn.chatgpt.com/docs/agent-configuration/rules"
      },
      {
        "name": "Model picker",
        "question": "How do you see which model answers and change it?",
        "ui": "The model and reasoning control sits beneath the composer in the app.",
        "cli": "`/model` in a session switches model and adjusts reasoning effort; `--model` sets one run; `model` and `models.new_thread.model` store defaults.",
        "commands": {"cli": [["In a session", "/model"], ["One run", "codex -m <model>"]]},
        "source": "https://learn.chatgpt.com/docs/models.md"
      },
      {
        "name": "Reasoning and step display",
        "question": "How is reasoning effort set, and can you see reasoning and tool steps?",
        "ui": "A reasoning slider beneath the composer sets how much time the model spends reasoning.",
        "cli": "`model_reasoning_effort` takes `low`, `medium`, `high`, `xhigh`, `max` or `ultra`. `hide_agent_reasoning`, `show_raw_agent_reasoning` and `model_reasoning_summary` decide what shows, and `tui.collapse_turn_details` folds steps.",
        "source": "https://learn.chatgpt.com/docs/config-file/config-reference.md"
      }
    ],
    "where": {
      "app": "In the ChatGPT desktop app, the permissions control and the model and reasoning control sit below the composer. In the terminal, `/permissions` and `/model` set the same values.",
      "files": [
        {"name": "config.toml", "macos": "~/.codex/", "linux": "~/.codex/", "windows": "%USERPROFILE%\\.codex\\"},
        {"name": "rules/default.rules", "macos": "~/.codex/", "linux": "~/.codex/", "windows": "%USERPROFILE%\\.codex\\"}
      ],
      "note": "Settings usually live in the home folder, so if the app has no control for something, open the file and check the official docs for the current path."
    }
  },
  "hermes": {
    "id": "hermes",
    "name": "Hermes Agent",
    "scope": "Command line, terminal interface and Hermes Desktop; the three share one config, keys and sessions.",
    "date": "as of Dec 2026",
    "docs": "https://hermesagent.com/docs/user-guide/security",
    "setup": "https://hermesagent.com/docs/getting-started/installation",
    "startHere": {
      "items": [
        {
          "kind": "official",
          "text": "Quickstart advice is to choose a provider and accept the recommended defaults. For an approval prompt on every write, set `/approvals manual` or `approvals.mode: manual` in `~/.hermes/config.yaml` (`%LOCALAPPDATA%\\hermes\\config.yaml` on Windows).",
          "source": "https://hermesagent.com/docs/user-guide/security",
          "sourceLabel": "Hermes security settings",
          "date": "as of Dec 2026"
        }
      ]
    },
    "switches": [
      {
        "name": "Approval mode",
        "question": "Does it ask before it edits a file or runs a command?",
        "ui": "Desktop shows the approvals state in its status bar with a per-session YOLO toggle; prompts appear in the chat.",
        "cli": "`/approvals manual`, `/approvals smart` or `/approvals off` sets the persistent mode; `--yolo` covers one run; `approvals.mode` in `~/.hermes/config.yaml` (`%LOCALAPPDATA%\\hermes\\config.yaml` on Windows) stores it.",
        "commands": {"cli": [["In a session", "/approvals manual"], ["In a session", "/yolo"]]},
        "source": "https://hermesagent.com/docs/user-guide/security"
      },
      {
        "name": "Allow and deny lists",
        "question": "Where do the tools and commands it may run, or must refuse, live?",
        "ui": "No list editor is documented in the desktop app; the status bar shows the approvals state.",
        "cli": "`approvals.deny` is a list of glob patterns that blocks matching terminal commands even under `--yolo`; `command_allowlist` holds saved approvals; `/tools` lists, disables or enables tools; `--toolsets` narrows one run.",
        "commands": {"cli": [["In a session", "/tools list"], ["One run, two toolsets", "hermes chat --toolsets \"web,terminal\""]]},
        "source": "https://hermesagent.com/docs/user-guide/configuration"
      },
      {
        "name": "Model picker",
        "question": "How do you see which model answers and change it?",
        "ui": "The model picker sits in the composer just left of the microphone, with a reasoning pill beside it; Settings then Model sets the main model.",
        "cli": "`/model` changes the session model, with `--global` to keep it; `hermes model` walks provider and model; `model.provider` and `model.default` store the choice.",
        "commands": {"cli": [["In a session", "/model"], ["Set it up", "hermes model"]]},
        "source": "https://hermesagent.com/docs/user-guide/configuring-models"
      },
      {
        "name": "Reasoning and work log",
        "question": "How is reasoning effort set, and can you see reasoning and tool steps?",
        "ui": "A reasoning pill sits beside the model picker, and the Work log folds each thought and tool call into one row.",
        "cli": "`/reasoning` sets the level or the display; `/verbose` picks how much of the log shows; `agent.reasoning_effort` and `display.sections.thinking` store the choices.",
        "commands": {"cli": [["In a session", "/reasoning high"], ["In a session", "/verbose all"]]},
        "source": "https://hermesagent.com/docs/reference/slash-commands"
      }
    ],
    "where": {
      "app": "Hermes Desktop shows the approvals state in its status bar, with the model picker and reasoning pill in the composer, and Settings then Model sets the default. In the terminal, `/approvals`, `/model` and `/reasoning` set the same values.",
      "files": [
        {"name": "config.yaml", "macos": "~/.hermes/", "linux": "~/.hermes/", "windows": "%LOCALAPPDATA%\\hermes\\"}
      ],
      "note": "Settings usually live in the home folder, so if the app has no control for something, open the file and check the official docs for the current path."
    }
  }
};

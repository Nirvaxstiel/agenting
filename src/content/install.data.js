/* Install guides as data: one entry per harness, rendered by js/11-guides.js
   into the guide chooser on the first-run-install slide.
   The object is strict JSON on purpose so tools/build.py can load it and
   reject a shell command that leaks into prose: every command line lives in a
   step's commands list as [when, command], and the step text never carries
   one. Facts are dated 2026-12-17; steps are capabilities, not rankings.
   Key order is the order the tabs and the All view use. */
window.DECK_GUIDES = {
  "opencode": {
    "id": "opencode",
    "name": "OpenCode",
    "recommended": true,
    "platform": "Desktop app for macOS, Windows and Linux, plus a terminal interface on the same machines. The desktop app needs macOS 13.0 or newer, Windows 10 1803 or newer, or glibc 2.31 or newer on Linux.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the desktop app",
        "text": "Download it from opencode.ai/desktop, or let a package manager do it.",
        "commands": [["macOS, Homebrew", "brew install --cask opencode-desktop"]]
      },
      {
        "label": "Launch it and open the copy",
        "text": "Start the app and open the copied folder. From the home screen choose Open project and pick the copy, not your home folder or Downloads."
      },
      {
        "label": "Pick a model",
        "text": "Open the model picker. Free models work without a provider; `/connect` in the terminal, or Settings then Providers in the app, adds another."
      },
      {
        "label": "Add the terminal interface if you want one",
        "text": "The desktop app and the terminal interface are two front ends on one tool: the terminal version opens the same folder and reads the same configuration, so installing it does not replace the app. As of December 2026 no command opens the desktop app from a terminal; launch it from your system.",
        "commands": [
          ["macOS, Linux", "curl -fsSL https://opencode.ai/v2/install | bash"],
          ["macOS, Homebrew", "brew install anomalyco/tap/opencode-v2"],
          ["Any, Node.js", "npm install -g @opencode/cli"]
        ]
      }
    ],
    "lookFor": "An `Open project` option, a `Local Server` indicator, and a `Getting started` card that offers `Connect provider`. These labels come from a third-party walkthrough, not official docs.",
    "caveat": "The free Console models are marked Free for a limited time and require the OpenCode app; usage beyond them is billed as credits, and the desktop app changed its runtime in December 2026 (v2.6.0), so older walkthroughs may differ.",
    "website": "https://opencode.ai/desktop",
    "stepsPage": "https://opencode.ai/docs/"
  },
  "claude-code": {
    "id": "claude-code",
    "name": "Claude Code",
    "platform": "Terminal on macOS, Linux and WSL, with a native Windows PowerShell installer. A desktop app covers macOS and Windows, with Linux in beta. Windows without WSL has no sandboxing, while WSL 2 supports it.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the command line tool",
        "text": "Use the installer for your system or a package manager. Linux packages also exist for the distribution package managers.",
        "commands": [
          ["macOS, Linux, WSL", "curl -fsSL https://claude.ai/install.sh | bash"],
          ["Windows PowerShell", "irm https://claude.ai/install.ps1 | iex"],
          ["macOS, Homebrew", "brew install --cask claude-code"],
          ["Windows, winget", "winget install Anthropic.ClaudeCode"]
        ]
      },
      {
        "label": "Check it, then start it in the copy",
        "text": "Open a new terminal, check the version, then run it inside the copied folder.",
        "commands": [["Any", "claude --version"], ["The copy", "claude"]]
      },
      {
        "label": "Log in",
        "text": "Approve the browser sign-in prompt when it appears. An existing `ANTHROPIC_API_KEY` can be approved instead."
      },
      {
        "label": "Open the same folder in the desktop app",
        "text": "The command line and the desktop app are not either/or: they share configuration and can run at once on the same project. From the copy, this opens the app on it (Claude Code v2.1.285 or newer, subscription account).",
        "commands": [["The copy", "claude --desktop"]]
      }
    ],
    "lookFor": "A terminal prompt after running `claude`, the browser sign-in page, and `/help` for the list of commands.",
    "caveat": "There is no free path. Claude Code requires a Pro, Max, Ultra, Team, Enterprise or Console account; the free claude.ai plan does not include Claude Code.",
    "website": "https://code.claude.com/docs/en/setup",
    "stepsPage": "https://code.claude.com/docs/en/quickstart"
  },
  "copilot": {
    "id": "copilot",
    "name": "GitHub Copilot CLI",
    "platform": "Command line only, with Node.js 22 or newer for the package manager install. Agent mode also lives in VS Code, Visual Studio, JetBrains, Eclipse and Xcode.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the CLI",
        "text": "Pick the package manager that matches your system.",
        "commands": [
          ["Any, Node.js 22 or newer", "npm install -g @github/copilot"],
          ["Windows, winget", "winget install GitHub.Copilot"],
          ["macOS, Homebrew", "brew install --cask copilot-cli"],
          ["macOS, Linux", "curl -fsSL https://gh.io/copilot-install | bash"]
        ]
      },
      {
        "label": "Start it in the copy and sign in",
        "text": "Run it inside the copied folder, confirm that you trust the folder, then run `/login` if prompted.",
        "commands": [["The copy", "copilot"]]
      },
      {
        "label": "Ask a question and choose a model",
        "text": "Ask something about the folder. `/model` switches models, and `Shift+Tab` cycles ask and execute, plan and Autopilot modes."
      }
    ],
    "lookFor": "A trust-folder prompt on first run, a `/login` prompt if you are not signed in, then an interactive prompt.",
    "caveat": "Copilot Free includes the CLI and agent mode with limits: 2,000 completions and limited chat and agent usage. Interactions consume GitHub AI Credits, and an organization policy can disable the CLI.",
    "website": "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli",
    "stepsPage": "https://docs.github.com/en/copilot/get-started/cli-quickstart"
  },
  "codex": {
    "id": "codex",
    "name": "OpenAI Codex",
    "platform": "Command line for macOS, Linux and Windows, a desktop app for macOS and Windows, and a Codex mode inside the ChatGPT desktop app.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the CLI",
        "text": "Use the installer for your system or a package manager.",
        "commands": [
          ["macOS, Linux", "curl -fsSL https://chatgpt.com/codex/install.sh | sh"],
          ["Windows PowerShell", "powershell -ExecutionPolicy ByPass -c \"irm https://chatgpt.com/codex/install.ps1 | iex\""],
          ["Any, Node.js", "npm install -g @openai/codex"],
          ["macOS, Homebrew", "brew install --cask codex"]
        ]
      },
      {
        "label": "Run it in the copy and sign in",
        "text": "Start it inside the copied folder. The first run offers `Sign in with ChatGPT` or another sign-in method; an API key needs extra setup.",
        "commands": [["The copy", "codex"]]
      },
      {
        "label": "Open the desktop app from the terminal",
        "text": "The command line and the app are the same agent behind two windows, and both can be open at once. From the copy, this launches the Codex app; a free account gets Codex in the desktop app only.",
        "commands": [["The copy, macOS and Windows", "codex app"]]
      }
    ],
    "lookFor": "A first-run sign-in choice, then a prompt inside the current folder.",
    "caveat": "The free route is the desktop app only: a free account includes Codex in the desktop app with a limited model set, subject to rollout. The command line and the IDE extension are listed from paid plans, and the cloud variant is not included with free accounts.",
    "website": "https://developers.openai.com/codex",
    "stepsPage": "https://developers.openai.com/codex/quickstart"
  },
  "hermes": {
    "id": "hermes",
    "name": "Hermes Agent",
    "platform": "Desktop app for Windows 11 22H2 or newer and macOS 13 or newer on Apple Silicon; command line on Linux, macOS and WSL2, and on Android or Termux.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the desktop bundle or the CLI",
        "text": "Windows uses the Microsoft Store or the .appinstaller package. macOS uses the DMG, Apple Silicon only. On a command line:",
        "commands": [
          ["Linux, macOS, WSL2", "curl -fsSL https://hermesagent.com/install.sh | bash"],
          ["Windows PowerShell", "iex (irm https://hermesagent.com/install.ps1)"]
        ]
      },
      {
        "label": "Reload the shell and run it",
        "text": "Reload the terminal and start the agent. An interactive install shows a setup prompt.",
        "commands": [["Any", "hermes"]]
      },
      {
        "label": "Choose a provider",
        "text": "Pick a provider, start with the portal, or ask for diagnostics.",
        "commands": [["Any", "hermes model"], ["Any", "hermes setup --portal"], ["Any", "hermes doctor"]]
      },
      {
        "label": "Open the app or the browser workspace from the terminal",
        "text": "The CLI, the desktop app and the browser workspace are the same agent: same configuration, same keys, same sessions. Installing one does not exclude the others, and either command opens the workspace the desktop app shows.",
        "commands": [["Any, desktop app", "hermes desktop"], ["Any, browser tab", "hermes webapp"]]
      }
    ],
    "lookFor": "A setup prompt during an interactive install, then the terminal chat prompt.",
    "caveat": "The desktop bundle needs Windows 11 22H2 or newer, or macOS 13 or newer on Apple Silicon; older systems use the source installer or WSL2. The free portal tier covers free models only; paid tiers add the rest.",
    "website": "https://hermesagent.com/docs/getting-started/installation",
    "stepsPage": "https://hermesagent.com/docs/quickstart"
  }
};

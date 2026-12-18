/* Install guides as data: one entry per harness, rendered by js/12-guides.js
   into the guide chooser on the first-run-install slide.
   The object is strict JSON on purpose so tools/build.py can load it and
   reject a shell command that leaks into prose: every command line lives in a
   step's commands list as [when, command], and the step text never carries
   one. Facts are dated 2026-12-17; steps are capabilities, not rankings.
   Each entry leads with the window the vendor ships (desktop app, editor
   agent mode or web) and keeps the command line as a labelled alternative.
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
        "text": "Download it from opencode.ai/desktop, or via a package manager.",
        "commands": [["macOS, Homebrew", "brew install --cask opencode-desktop"]]
      },
      {
        "label": "Launch it and open the copy",
        "text": "Start the app, choose `Open project`, and pick the copy, not Downloads."
      },
      {
        "label": "Pick a model",
        "text": "Open the model picker: free models need no provider, and Settings then Providers or `/connect` adds another."
      },
      {
        "label": "Or use the command line",
        "text": "The terminal interface is a second front end: same folder, same configuration, so it does not replace the app. As of December 2026 no command opens the desktop app from a terminal.",
        "commands": [
          ["macOS, Linux", "curl -fsSL https://opencode.ai/v2/install | bash"],
          ["macOS, Homebrew", "brew install anomalyco/tap/opencode-v2"],
          ["Any, Node.js", "npm install -g @opencode/cli"]
        ]
      }
    ],
    "lookFor": "`Open project`, a `Local Server` indicator, and a `Getting started` card offering `Connect provider`; third-party labels, not official docs.",
    "caveat": "Some Console models are marked Free for a limited time and require the OpenCode app; Console bills pay-as-you-go credits, and Go is $10 a month. Desktop v2.6.0 (December 2026) replaced Electron with a Rune runtime and breaking changes.",
    "website": "https://opencode.ai/desktop",
    "stepsPage": "https://opencode.ai/docs/"
  },
  "claude-code": {
    "id": "claude-code",
    "name": "Claude Code",
    "platform": "Desktop app for macOS and Windows, with Linux in beta, plus a command line tool for macOS, Linux, WSL and native Windows PowerShell. The desktop app needs no Node.js and no command line tool. Windows without WSL has no sandboxing, while WSL 2 supports it.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the Claude desktop app",
        "text": "Claude Code lives inside the Claude desktop app, under the Code tab in the sidebar. Download the macOS or Windows installer from the desktop quickstart; Linux is in beta through the distribution packages listed there. No Node.js and no command line tool are needed."
      },
      {
        "label": "Open the Code tab and sign in",
        "text": "Start the app and choose the Code tab in the sidebar. Sign in when the app prompts you. The account needs Claude Code included; the caveat below lists which plans carry it."
      },
      {
        "label": "Or use the command line",
        "text": "The terminal tool is the second front end. Use the installer for your system or a package manager. Linux packages also exist for the distribution package managers.",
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
    "lookFor": "The `Code` tab in the desktop app sidebar. On the command line: a terminal prompt after running `claude`, the browser sign-in page, and `/help` for the list of commands.",
    "caveat": "There is no free path. Claude Code requires a Pro, Max, Ultra, Team, Enterprise or Console account; the free claude.ai plan does not include Claude Code.",
    "website": "https://code.claude.com/docs/en/desktop-quickstart",
    "stepsPage": "https://code.claude.com/docs/en/quickstart"
  },
  "copilot": {
    "id": "copilot",
    "name": "GitHub Copilot CLI",
    "platform": "Agent mode inside VS Code, Visual Studio, JetBrains, Eclipse and Xcode, with no separate desktop app, plus a command line tool that needs Node.js 22 or newer for the package manager install.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Use agent mode in your editor if you prefer a window",
        "text": "There is no standalone desktop app. Agent mode lives inside VS Code, Visual Studio, JetBrains, Eclipse and Xcode, and the Free plan includes it. Add the extension from your editor's own marketplace."
      },
      {
        "label": "Or use the command line",
        "text": "This product is a command line tool first. Pick the package manager that matches your system.",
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
    "lookFor": "On the command line: a trust-folder prompt on first run, a `/login` prompt if you are not signed in, then an interactive prompt.",
    "caveat": "Copilot Free includes the CLI and agent mode with limits: 2,000 completions and limited chat and agent usage. Interactions consume GitHub AI Credits, and an organization policy can disable the CLI.",
    "website": "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli",
    "stepsPage": "https://docs.github.com/en/copilot/get-started/cli-quickstart"
  },
  "codex": {
    "id": "codex",
    "name": "OpenAI Codex",
    "platform": "Desktop app for macOS and Windows, and a Codex mode inside the ChatGPT desktop app, plus a command line tool for macOS, Linux and Windows.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the Codex desktop app",
        "text": "The Codex app launched on macOS in February 2026 and on Windows in March 2026. Codex is also a mode inside the ChatGPT desktop app, so a ChatGPT app already installed may carry it."
      },
      {
        "label": "Open the copy and sign in",
        "text": "Open the copied folder in the app. The first run offers `Sign in with ChatGPT` or another sign-in method; an API key needs extra setup."
      },
      {
        "label": "Or use the command line",
        "text": "The command line is the second front end. Use the installer for your system or a package manager.",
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
    "lookFor": "A first-run sign-in choice. On the command line: a prompt inside the current folder.",
    "caveat": "The free route is the desktop app only: a free account includes Codex in the desktop app with a limited model set, subject to rollout. The command line and the IDE extension are listed from paid plans, and the cloud variant is not included with free accounts.",
    "website": "https://developers.openai.com/codex",
    "stepsPage": "https://developers.openai.com/codex/quickstart"
  },
  "hermes": {
    "id": "hermes",
    "name": "Hermes Agent",
    "platform": "Desktop bundle for Windows 11 22H2 or newer and macOS 13 or newer on Apple Silicon, plus a browser workspace; a command line on Linux, macOS and WSL2, and on Android or Termux.",
    "date": "as of December 2026",
    "steps": [
      {
        "label": "Install the desktop bundle",
        "text": "On Windows, use the Microsoft Store or the `.appinstaller` package (Windows 11 22H2 or newer). On macOS, use the DMG (Apple Silicon, macOS 13 or newer)."
      },
      {
        "label": "Choose a provider",
        "text": "Pick Nous Portal, which has a free tier for free models, or add a key from another provider when the app asks."
      },
      {
        "label": "Open the app",
        "text": "Open the desktop app and pick the copied folder. A browser workspace shows the same agent and is opened from the command line below."
      },
      {
        "label": "Or use the command line",
        "text": "The command line runs on Linux, macOS and WSL2; on Windows use PowerShell.",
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
        "label": "Choose a provider on the command line",
        "text": "Pick a provider, start with the portal, or ask for diagnostics.",
        "commands": [["Any", "hermes model"], ["Any", "hermes setup --portal"], ["Any", "hermes doctor"]]
      },
      {
        "label": "Open the app or the browser workspace from the terminal",
        "text": "The CLI, the desktop app and the browser workspace are the same agent: same configuration, same keys, same sessions. Installing one does not exclude the others, and either command opens the workspace the desktop app shows.",
        "commands": [["Any, desktop app", "hermes desktop"], ["Any, browser tab", "hermes webapp"]]
      }
    ],
    "lookFor": "The desktop bundle opens the app window; on the command line, a setup prompt during an interactive install, then the terminal chat prompt.",
    "caveat": "The desktop bundle needs Windows 11 22H2 or newer, or macOS 13 or newer on Apple Silicon; older systems use the source installer or WSL2. Nous Portal has a free tier for free models only, and Plus is $20 a month.",
    "website": "https://hermesagent.com/docs/getting-started/installation",
    "stepsPage": "https://hermesagent.com/docs/quickstart"
  }
};

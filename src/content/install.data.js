/* Install guides as data: one entry per harness, rendered by js/11-guides.js
   into the guide chooser on the first-run-install slide. Facts come from the
   research report dated 2026-12-17; steps are capabilities, not rankings.
   Key order is the order the tabs and the All view use. */
window.DECK_GUIDES = {
  "opencode": {
    id: "opencode",
    name: "OpenCode",
    recommended: true,
    platform: "Desktop installer for Windows, macOS and Linux; a terminal version also exists. The desktop app needs macOS 13.0 or newer, Windows 10 1803 or newer, or glibc 2.31 or newer on Linux.",
    date: "as of December 2026",
    steps: [
      ["Download the desktop installer", "Get OpenCode Desktop from opencode.ai/desktop for macOS, Windows, or Linux. On macOS, brew install --cask opencode-desktop also works."],
      ["Launch and open the copy", "Start the app and open the copied folder. From a home screen, choose Open project and pick the copy, not your home folder or Downloads."],
      ["Pick a model", "Open the model picker (/models in the terminal). Free models work without a provider; /connect or Settings > Providers adds another."],
      ["Optional: the terminal version", "curl -fsSL https://opencode.ai/v2/install | bash, brew install anomalyco/tap/opencode-v2, or npm install -g @opencode/cli."]
    ],
    lookFor: "An Open project option, a Local Server indicator, and a Getting started card that offers Connect provider. These labels come from a third-party walkthrough, not official docs.",
    caveat: "The free Console models are marked Free for a limited time and require the OpenCode app; usage beyond them is billed as credits, and the desktop app changed its runtime in December 2026 (v2.6.0), so older walkthroughs may differ.",
    source: "https://opencode.ai/desktop"
  },
  "claude-code": {
    id: "claude-code",
    name: "Claude Code",
    platform: "Terminal on macOS, Linux and WSL; there is a native Windows PowerShell installer and a desktop app. Native Windows has no sandboxing, while WSL 2 supports it.",
    date: "as of December 2026",
    steps: [
      ["Install the command line tool", "macOS, Linux and WSL: curl -fsSL https://claude.ai/install.sh | bash. Windows PowerShell: irm https://claude.ai/install.ps1 | iex. Packages exist too: brew install --cask claude-code, winget install Anthropic.ClaudeCode, or apt, dnf or apk."],
      ["Check it and start it in the copy", "Open a new terminal, run claude --version (or claude doctor), then run claude inside the copied folder."],
      ["Log in", "Approve the browser sign-in prompt when it appears. An existing ANTHROPIC_API_KEY can be approved instead."],
      ["Or use the desktop app", "Install the Claude desktop app and select the Code tab in the sidebar. It needs no Node.js and no command line."]
    ],
    lookFor: "A terminal prompt after running claude, the browser sign-in page, and /help for the list of commands.",
    caveat: "There is no free path. Claude Code requires a Pro, Max, Ultra, Team, Enterprise or Console account; the free claude.ai plan does not include Claude Code.",
    source: "https://code.claude.com/docs/en/setup"
  },
  "copilot": {
    id: "copilot",
    name: "GitHub Copilot CLI",
    platform: "Command line, with Node.js 22 or newer for the npm install; agent mode also lives in VS Code, Visual Studio, JetBrains, Eclipse and Xcode.",
    date: "as of December 2026",
    steps: [
      ["Install the CLI", "npm install -g @github/copilot (needs Node.js 22 or newer), winget install GitHub.Copilot, brew install --cask copilot-cli, or curl -fsSL https://gh.io/copilot-install | bash on macOS and Linux."],
      ["Start it in the copy and sign in", "Run copilot inside the copied folder, confirm that you trust the folder, then run /login if prompted."],
      ["Ask a question and choose a model", "Ask something about the folder. Use /model to switch models, and Shift+Tab to cycle ask/execute, plan and Autopilot modes."]
    ],
    lookFor: "A trust-folder prompt on first run, a /login prompt if you are not signed in, then an interactive prompt.",
    caveat: "Copilot Free includes the CLI and agent mode with limits: 2,000 completions and limited chat and agent usage. Each interaction consumes GitHub AI Credits, and an organization policy can disable the CLI.",
    source: "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli"
  },
  "codex": {
    id: "codex",
    name: "OpenAI Codex",
    platform: "Command line for macOS, Linux and Windows; a desktop app for macOS and Windows, and a Codex mode inside the ChatGPT desktop app.",
    date: "as of December 2026",
    steps: [
      ["Install the CLI", "macOS and Linux: curl -fsSL https://chatgpt.com/codex/install.sh | sh. Windows PowerShell: powershell -ExecutionPolicy ByPass -c \"irm https://chatgpt.com/codex/install.ps1 | iex\". Or npm install -g @openai/codex, or brew install --cask codex."],
      ["Run it in the copy and sign in", "Run codex inside the copied folder. The first run offers Sign in with ChatGPT or another sign-in method; an API key needs extra setup."],
      ["Or use the desktop app", "Install the Codex app for macOS or Windows, run codex app, or open Codex mode in the ChatGPT desktop app."]
    ],
    lookFor: "A first-run sign-in choice, then a prompt inside the current folder.",
    caveat: "The free route is the desktop app only: a free account includes Codex in the desktop app with a limited model set, subject to rollout. The command line and the IDE extension are listed from paid plans, and the cloud variant is not included with free accounts.",
    source: "https://developers.openai.com/codex"
  },
  "hermes": {
    id: "hermes",
    name: "Hermes Agent",
    platform: "Desktop app for Windows 11 22H2 or newer and macOS 13 or newer on Apple Silicon; CLI on Linux, macOS and WSL2, and Android or Termux.",
    date: "as of December 2026",
    steps: [
      ["Install the desktop package or the CLI", "Windows: Microsoft Store or the .appinstaller MSIX. macOS: the DMG, Apple Silicon only. Command line on Linux, macOS and WSL2: curl -fsSL https://hermesagent.com/install.sh | bash. Windows PowerShell: iex (irm https://hermesagent.com/install.ps1)."],
      ["Reload the shell and run it", "Reload the terminal and run hermes. An interactive install shows a setup prompt."],
      ["Choose a provider", "Run hermes model to pick a provider, or hermes setup --portal for Nous Portal. hermes doctor gives install diagnostics."]
    ],
    lookFor: "A setup prompt during an interactive install, then the terminal chat prompt.",
    caveat: "The desktop bundle needs Windows 11 22H2 or newer, or macOS 13 or newer on Apple Silicon; older systems use the source installer or WSL2. The free portal tier covers free models only; paid tiers add the rest.",
    source: "https://hermesagent.com/docs/getting-started/installation"
  }
};

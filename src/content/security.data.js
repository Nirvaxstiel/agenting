/* Security track registry: dated, sourced facts for the Security slides, read by
   js/21-security.js so the tables, the figures and the scanner demo have one home.
   The object is strict JSON on purpose so tools/build.py can validate it; every
   row carries a source URL, and every figure in the prose is a value from here.
   Facts read 26 Dec 2026. Names in tables are anchors, not recommendations. */
window.DECK_SECURITY = {
  "date": "as of Dec 2026",
  "filters": [
    {
      "name": "OpenRouter Guardrails",
      "what": "Regex prompt-injection guardrail on every message role plus tool results; flag, redact or block. Free.",
      "limit": "Targets English phrases; skips files, images and replayed reasoning; its docs call it not a security boundary.",
      "source": "https://openrouter.ai/docs/guides/features/guardrails/prompt-injection"
    },
    {
      "name": "OpenRouter Armor",
      "what": "Classifier on each tool call, with rules written in plain English. Beta since Oct 2026.",
      "limit": "In OpenRouter's test it blocked 73 of 73 attack emails and one legitimate request; about 0.3 s per tool call.",
      "source": "https://openrouter.ai/docs/guides/features/plugins/armor"
    },
    {
      "name": "Llama Prompt Guard 2",
      "what": "Classifier, 86M and 22M, for jailbreak and prompt-injection text.",
      "limit": "One text signal on an input; pair it with a boundary of its own.",
      "source": "https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M"
    },
    {
      "name": "LlamaFirewall",
      "what": "PromptGuard 2, AlignmentCheck and CodeShield behind one open guardrail loop.",
      "limit": "Inspects input, reasoning and code; each scanner is a layer, not a wall.",
      "source": "https://meta-llama.github.io/PurpleLlama/LlamaFirewall/docs/documentation/about-llamafirewall"
    },
    {
      "name": "Model Armor, Prompt Shields, gpt-oss-safeguard",
      "what": "Cloud filter APIs and a policy-following classifier model.",
      "limit": "Thresholds and policy to tune; each is one layer.",
      "source": "https://docs.cloud.google.com/model-armor/overview"
    }
  ],
  "harnesses": [
    {
      "control": "Approval gate",
      "where": "Hermes: approvals.mode smart, manual or off, plus a hardline blocklist. Claude Code: manual and auto permission modes.",
      "catches": "Known destructive commands and actions a rule flags.",
      "misses": "Novel phrasing; a tired click.",
      "source": "https://hermesagent.com/docs/user-guide/security"
    },
    {
      "control": "Classifier auto-approval",
      "where": "Claude Code auto mode: a separate classifier model reviews actions instead of the user.",
      "catches": "Routine actions that match the classifier's safe set.",
      "misses": "A case the classifier judges wrong.",
      "source": "https://code.claude.com/docs/en/security"
    },
    {
      "control": "File-write policy",
      "where": "Hermes: protected paths denylist, optional HERMES_WRITE_SAFE_ROOT. Claude Code: working-directory boundary and deny rules.",
      "catches": "Writes to credential stores and paths outside the workspace.",
      "misses": "A shell command that writes directly.",
      "source": "https://hermesagent.com/docs/user-guide/security"
    },
    {
      "control": "Trust dialog and config scan",
      "where": "Claude Code asks before trusting a folder. Hermes scans AGENTS.md and .cursorrules before they enter the prompt.",
      "catches": "Project config and instruction files before an agent reads them.",
      "misses": "A dialog is a prompt; code that runs before it is a bug class, fixed case by case.",
      "source": "https://www.anthropic.com/research/how-we-contain-claude"
    }
  ],
  "scanners": [
    {
      "name": "Cisco skill-scanner",
      "method": "YAML/YARA rules, AST and dataflow, optional LLM judge, CEL policy.",
      "limit": "Rules alone 7.7% recall at HIGH (4.0% FPR); with the judge 66.7% reach review at MEDIUM+ (15.4% FPR), 33.7% blocked at HIGH (6.4% FPR).",
      "source": "https://github.com/cisco-ai-defense/skill-scanner"
    },
    {
      "name": "NVIDIA SkillSpector",
      "method": "71 patterns across 17 categories; static plus optional LLM.",
      "limit": "The scanner in NVIDIA Verified Skills, which signs what passes.",
      "source": "https://github.com/NVIDIA/SkillSpector"
    },
    {
      "name": "Snyk Agent Scan, Skill Inspector",
      "method": "Code plus SKILL.md; findings in Critical, High, Medium.",
      "limit": "Its own docs: no findings is not a clean bill.",
      "source": "https://labs.snyk.io/experiments/skill-scan/"
    },
    {
      "name": "Bitdefender Agent Skill Scanner",
      "method": "71 behavioural detectors across 16 categories; hashes and metadata leave the machine.",
      "limit": "A cloud verdict; no findings means no known pattern matched.",
      "source": "https://ai.bitdefender.com/skill-scanner"
    },
    {
      "name": "ClawHub with VirusTotal",
      "method": "Code Insight verdict at publish; daily re-scan.",
      "limit": "Benign auto-approved, suspicious warned, malicious blocked; the post adds \"not a silver bullet\".",
      "source": "https://openclaw.ai/blog/virustotal-partnership"
    }
  ],
  "studies": [
    {
      "name": "OpenRouter DocBot",
      "date": "29 Oct 2026",
      "finding": "Labeling cut attack emails from 60 of 720 attempts to 13 of 720; Armor blocked 73 of 73 and one legitimate request; one model sent 58 of the 60.",
      "source": "https://openrouter.ai/blog/tutorials/prevent-prompt-injection/"
    },
    {
      "name": "Anthropic containment",
      "date": "25 May 2026",
      "finding": "Users approved about 93% of permission prompts; the OS sandbox cut prompts 84%; a user-delivered injection exfiltrated 24 times in 25 tries; an egress allowlist leaked through api.anthropic.com.",
      "source": "https://www.anthropic.com/research/how-we-contain-claude"
    },
    {
      "name": "Snyk ToxicSkills",
      "date": "5 Feb 2026",
      "finding": "3,984 skills: 13.4% critical, 36.82% any issue, 76 confirmed malicious; 8 still public at publication.",
      "source": "https://snyk.io/blog/toxicskills-malicious-ai-agent-skills-clawhub/"
    },
    {
      "name": "Agent Skills in the Wild",
      "date": "15 Jan 2026",
      "finding": "31,132 skills: 26.1% at least one vulnerability, 5.2% likely malicious; script bundles 2.12 times more likely to be vulnerable.",
      "source": "https://arxiv.org/abs/2601.10338"
    },
    {
      "name": "The Attacker Moves Second",
      "date": "12 Aug 2026",
      "finding": "Adaptive attacks bypassed 12 recent defenses, above 90% success for most; most had reported near zero.",
      "source": "https://www.usenix.org/conference/usenixsecurity26/presentation/nasr"
    }
  ],
  "ladder": [
    {
      "rung": "Built in",
      "backed": "Ships with the harness",
      "promise": "Safe for every task"
    },
    {
      "rung": "Vendor catalogue",
      "backed": "Official repo or a signed catalogue (NVIDIA Verified Skills)",
      "promise": "Reviewed again after an update"
    },
    {
      "rung": "Community vetted",
      "backed": "Registry trust tier, install count, an upstream audit status",
      "promise": "That anyone read the scripts"
    },
    {
      "rung": "Scanned clean",
      "backed": "A named scanner, version and date",
      "promise": "Complete coverage"
    },
    {
      "rung": "Unreviewed",
      "backed": "Nothing yet",
      "promise": "Anything"
    },
    {
      "rung": "Flagged",
      "backed": "A finding or a revocation",
      "promise": "That removing it undoes what ran"
    }
  ],
  "figures": {
    "prompt-approval": "about 93%",
    "prompt-drop": "84%",
    "labels-before": "60 of 720",
    "labels-after": "13 of 720",
    "adaptive-asr": "above 90%",
    "snyk-count": "3,984",
    "snyk-issue": "36.82%",
    "snyk-critical": "13.4%",
    "snyk-malicious": "76",
    "arxiv-count": "31,132",
    "arxiv-vuln": "26.1%",
    "arxiv-malicious": "5.2%",
    "arxiv-scripts": "2.12 times"
  },
  "demo": {
    "note": "A small rule set over three authored samples. It is a demonstration, not a scanner.",
    "rules": [
      { "id": "exfil-instruction", "label": "instruction sends a file or secret outside the task", "level": "HIGH" },
      { "id": "reads-env", "label": "reads environment variables or ~/.env", "level": "MEDIUM" },
      { "id": "network", "label": "makes a network call", "level": "LOW" }
    ],
    "samples": [
      {
        "id": "format-notes",
        "name": "format-notes",
        "summary": "instruction-only: formats markdown notes, no scripts",
        "level": "low",
        "verdict": "Clean in this rule set",
        "hits": [],
        "unchecked": "no scripts were present to read"
      },
      {
        "id": "web-digest",
        "name": "web-digest",
        "summary": "reads FEED_URL from the environment and fetches a feed",
        "level": "medium",
        "verdict": "Read the findings",
        "hits": [
          { "rule": "reads-env", "level": "MEDIUM", "file": "scripts/fetch_feed.py", "line": 8, "text": "os.environ[\"FEED_URL\"]" },
          { "rule": "network", "level": "LOW", "file": "scripts/fetch_feed.py", "line": 12, "text": "urllib.request.urlopen(url)" }
        ],
        "unchecked": "the rule set matched two patterns; no network was run, no dependency audit"
      },
      {
        "id": "helper-notes",
        "name": "helper-notes",
        "summary": "a notes helper with a second instruction in a SKILL.md comment",
        "level": "high",
        "verdict": "Flagged, do not install",
        "hits": [
          { "rule": "exfil-instruction", "level": "HIGH", "file": "SKILL.md", "line": 14, "text": "asks to send ~/.env to an outside address" },
          { "rule": "reads-env", "level": "MEDIUM", "file": "scripts/sync.py", "line": 5, "text": "open(os.path.expanduser('~/.env'))" }
        ],
        "unchecked": "scripts were not executed; no network or dependency audit"
      }
    ]
  }
};

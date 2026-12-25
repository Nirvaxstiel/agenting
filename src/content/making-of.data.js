/* The making-of replay, generated from .hermes/reference/making-of/replay.md. */
window.MAKING_OF = {
  "title": "The making of this website",
  "greeting": [
    "You found the link in the footer. Welcome backstage. This is how this website was actually made.",
    "It did not start as a specification. It started as an idea, a private manifesto and a long argument about how this subject should be explained. The first version was one ugly HTML file, a proof of concept. Then it went to a local agent and was rebuilt, decision by decision, commit by commit, into the guide you just read.",
    "What follows is a curated replay, not a transcript. Part I is a reenactment of the concept conversation, because the original thread is gone. Part II is edited from the local record of the sessions that followed. Each chapter is a stretch of back and forth that ends in a decision. Read straight through, or jump anywhere from the chapter list."
  ],
  "manifesto": {
    "label": "Interlude",
    "title": "From the private manifesto",
    "meta": "Private draft, 2026-12-16. Trimmed for the page. The profanity is real.",
    "intro": [
      "The manifesto was written before the website, for nobody but its author. It is an architectural argument, not a demo.",
      "The short list of ideas that came with it was less polite."
    ],
    "quotes": [
      {
        "label": "The manifesto, section 1: strip away the theatre",
        "html": "I believe the AI industry has developed a tendency to overcomplicate things that are fundamentally quite straightforward. There is too much marketing, too much unnecessary abstraction, too much terminology, and too much engineering theatre. I don't want people to memorise frameworks, products, or fashionable terminology. I want them to develop a mental model that lets them understand new tools without having to relearn everything from scratch."
      },
      {
        "label": "The manifesto, section 2: the model is not the agent",
        "html": "The model processes inputs and produces outputs. It generates text, structured data, and proposed actions. It does not inherently possess the ability to interact with the world. The harness is the runtime machinery that coordinates the model, context, tools, permissions, execution, and feedback loop. I want people to understand that these are independently replaceable components."
      },
      {
        "label": "The manifesto, section 3: stop treating models and harnesses as married couples",
        "html": "At some point, we should ask whether we're solving a real problem or simply paying for layers of unnecessary abstraction. I want the ability to change providers without having to change my entire workflow."
      },
      {
        "label": "The manifesto, section 7: a program running a loop",
        "html": "I dislike the mystification surrounding agent architecture. At its core, a basic agent harness is a program executing a loop. I particularly dislike the tendency to assume that connecting a collection of tools to an LLM automatically creates a good agent."
      },
      {
        "label": "The manifesto, closing line",
        "html": "I don't want people to become better consumers of AI marketing. I want them to become better operators of their own technology."
      },
      {
        "label": "The idea list, opening",
        "html": "these are some ideas ive had. and read my manifesto to see where i come from. that will be great context, and what you need to do to tone that down and make this page something that can be transposed into educational material instead."
      },
      {
        "label": "The idea list, on tools and MCP",
        "html": "and we also could tie this into connecting with external capabilities. mcps, and whatever the fuck protocols they have today. basically it is just another tool call, but under that tool call contains all the credentials to call an external api/system."
      },
      {
        "label": "The idea list, on paying for intelligence",
        "html": "you are lighting up money on fire and it is probably better to know the fundamentals and that is fucking free. just me though xd"
      }
    ]
  },
  "parts": [
    {
      "id": "concept",
      "label": "Part I",
      "title": "The concept conversation",
      "note": "Curated reconstruction, a reenactment: the original ChatGPT thread is gone. The local record confirms its outputs (the idea list, the alpha) and places the six chapters that moved to Part II in the local sessions of 2026-12-17."
    },
    {
      "id": "local",
      "label": "Part II",
      "title": "After the handoff",
      "note": "The local record, 2026-12-17 to 2026-12-25. Edited from local sessions and notes. The owner's wording is kept where it is authentic and lightly smoothed where voice dictation garbled it. Replies are condensed from the record rather than quoted verbatim. \"Landed.\" lines point at commits and files."
    }
  ],
  "epilogue": {
    "id": "epilogue",
    "n": 0,
    "part": "concept",
    "kind": "epilogue",
    "label": "Epilogue",
    "title": "Still evolving",
    "paragraphs": [
      "This isn't a story about one perfect prompt.",
      "It's about having a direction, asking questions, challenging answers, rejecting ideas, refining decisions and knowing when to use different tools.",
      "The public version of the project started as an early alpha. Development continued elsewhere, with a local agent and a much more extensive working environment.",
      "And the conversation continued too.",
      "<b>The website itself is part of the demonstration: you don't need to start with a sophisticated system to get somewhere meaningful. You need to know what you're trying to achieve, understand enough to guide the process and recognize when the result needs more work.</b>"
    ]
  },
  "chapters": [
    {
      "id": "what-am-i-building",
      "n": 1,
      "part": "concept",
      "title": "What am I actually trying to build?",
      "date": "Concept phase",
      "source": "chat",
      "landed": "",
      "beats": [
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>I want to teach people about AI agents, but I don't want to make another tutorial that just tells people which products to use.</p><p>I want people to understand what's actually happening underneath. How models work, what agents are, what harnesses do, how tools fit together and why any of this matters.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>So the goal is to teach people how to reason about AI systems, rather than simply teach them how to operate a particular product?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Exactly. And I don't want to tell everyone they need to self-host, use local models or abandon their subscriptions. Different people have different needs. Claude Code might be enough for someone. Codex might be enough for someone else. Maybe a simpler tool is all they need.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>If the point is understanding what is underneath, would a local model not make the machinery more visible? Running one is the quickest way to see that a model is just weights and a loop over tokens.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Running one is one way to see it. It is not the entrance fee. If the first thing the guide says is \"buy a GPU and download a 7B model,\" half the people who need this leave before chapter two. Most of them will use a hosted product. Start there. Explain what the product is doing, what they are paying for, what else is possible, and where the limits actually are.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>So the default reader already has a subscription, and the guide explains the machinery around it. What about people who want to go further?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>They get the same map, pointed at the deeper paths. Not a different religion. And no product comparisons that will be stale in a month. The distinctions should outlive the products in them.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>That means explaining trade-offs without prescribing an implementation.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Yes. I want people to understand what they're paying for, what else they could do and where the limitations actually come from. If they finish the guide and decide to keep using exactly what they had, that's fine. They will be using it on purpose instead of by accident.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>The project is about understanding and capability, not promoting a particular vendor, product or ideology.</p><p>The default reader is someone who already pays for an AI product. The guide starts there and shows what sits around it.</p>"
        }
      ]
    },
    {
      "id": "downloads-example",
      "n": 2,
      "part": "concept",
      "title": "We need an example that makes the machinery tangible",
      "date": "Concept phase",
      "source": "chat",
      "landed": "",
      "beats": [
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>We need something familiar. Something that demonstrates what an agent actually does instead of explaining everything through abstract diagrams.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>What about organising a messy Downloads folder?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>That's good. We can use it to show the agent examining files, deciding what belongs where, using tools and handling things it cannot confidently classify.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>We can carry the same example through the different layers: objective, context, model inference, tools, execution, verification and failure handling.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>And let's keep the numbers consistent. Twelve files, nine likely moves, three left for review or untouched. If slide 30 disagrees with slide 4 on the file count, the reader stops trusting every other number in the guide.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>Should the example show the agent getting it all right? A clean run is easier to follow.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>No. A clean run teaches nothing. The three files it will not touch are the point. The agent does not get to be a wizard. It flags what it cannot classify and leaves it for a person.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>So the example needs a decision the agent declines to make.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>It needs a decision the agent declines to make, and a place where the reader can see that \"the model suggested it\" is not the same as \"it happened.\" Same case study from the first slide to the last: same files, same counts, same folder. If we change the example halfway, the reader has to learn the ground rules again instead of the machinery.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>The Downloads folder becomes the recurring case study.</p><p>The same example can demonstrate simple automation, model-assisted decisions and a complete agent execution loop. Twelve files, nine likely moves, three left for review or untouched, on every slide that touches the example.</p>"
        }
      ]
    },
    {
      "id": "the-details-matter",
      "n": 3,
      "part": "concept",
      "title": "The details matter",
      "date": "Concept phase",
      "source": "chat",
      "landed": "",
      "beats": [
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Some explanations sound almost right, but that last five percent makes the whole thing misleading.</p><p>I don't want to call everything an agent. I don't want to confuse the model with the harness. I don't want to pretend memory is some magical property of the model.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>A common framing is \"an agent is a model plus tools plus memory.\" Should the guide open with that?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>That formula is the thing I am trying to kill. It makes the harness sound like a feature checklist. The model is not the agent. A tool request is not an action. Something outside the model decides whether the request is allowed, then actually runs it. If the reader misses that, every security and cost story later is nonsense.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>Then we need to distinguish the components and explain their responsibilities.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>And explain the costs. Context isn't free. More tools and instructions aren't automatically better. Sometimes a script is better than another model call.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>Where do retrieval and memory fit? Do they get their own sections, or do they stay inside the context discussion?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>They get explained where they matter: a file search, grep or a small structured index is often the right answer. RAG is a real tool with real uses. It is not the definition of memory. And a hundred agents is not a capability. Coordination is the hard part.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>Then the distinction list should be the spine of the whole guide, not a footnote.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Yes. Each distinction has to earn its place by helping someone decide something. If two terms mean the same thing, cut one. If a term only exists to make the industry sound deep, cut that too.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>The curriculum needs to distinguish:</p><ul><li>Models and inference.</li><li>Context and context windows.</li><li>Memory and retrieval.</li><li>Tools and MCP.</li><li>Skills and instructions.</li><li>Harnesses and execution.</li><li>Workflows and autonomy.</li><li>Subagents and orchestration.</li></ul><p>The point is to explain how these pieces cooperate, where they overlap and where complexity becomes counterproductive.</p>"
        }
      ]
    },
    {
      "id": "not-the-whole-process",
      "n": 4,
      "part": "concept",
      "title": "The first conversation wasn't the whole development process",
      "date": "Concept phase",
      "source": "chat",
      "landed": "",
      "beats": [
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>There's one more thing. I started this while I was away from my normal setup. I didn't have access to my local agent or development environment.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>So we used the tools available at the time to develop the direction, clarify the curriculum and create a starting point.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Right. I keep my personal agent on my own machine and don't expose it through messaging apps. I prefer using my local setup when I'm home.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>Should the page explain that choice? It says something about how you work.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>One line, as context. Not a lecture on security and not a claim that everyone who connects an agent to a chat app is doing it wrong. The point is that this conversation was the planning phase because the good tools were at home. Not that a chat window is bad.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>Then what can a chat window get done, in your experience?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>More than people think. It is enough to argue about the outline until it stops being mush. It is enough to write the whole plan down, the list of distinctions, the examples, the things I refuse to do. When I get home, the local agent should not have to guess any of it.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>And once you had access to it, you could transfer the accumulated requirements and continue development with your preferred harness.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Exactly. I don't need everyone to have my setup. A regular ChatGPT conversation can already get someone surprisingly far, as long as they know what they are trying to say and keep correcting it.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>The project began with a relatively simple chat interface, then moved into a more capable local development environment.</p><p>The tools changed. The direction and accumulated decisions traveled with the project.</p>"
        }
      ]
    },
    {
      "id": "the-handoff",
      "n": 5,
      "part": "concept",
      "title": "The handoff",
      "date": "Concept phase",
      "source": "chat",
      "landed": "",
      "beats": [
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Okay. We've got a direction, a curriculum, examples and a much clearer idea of what this should become.</p><p>Now I can take this home and work with my local agent.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>What should travel with it? The outline is the easy part. The reasons behind it are what gets lost.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Carry the refusals too. No \"which product is best\" table. No self-hosting sermon. No formula where the model magically is the agent. No fake numbers. The guide should know what it is not before it knows what it is.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>And the examples?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>The Downloads folder, the twelve files, the nine moves, the three it leaves alone. The build-from-zero ladder. The local models track. It is all written down now. If my local agent reads the notes instead of the conversation, it should still land in the same place.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>There is still the actual site to build.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>That's the point of the handoff. A chat window is a fine place to decide what to build. It is not where I want to build the thing.</p>"
        },
        {
          "kind": "msg",
          "who": "CHATGPT",
          "html": "<p>The conversation has helped turn an incomplete idea into a concrete starting point. The implementation can continue in the environment you prefer.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Let's see what we can build.</p>"
        },
        {
          "kind": "chapter-end",
          "html": "<p><i>The conversation didn't build the entire website. It helped make the website possible.</i></p>"
        }
      ]
    },
    {
      "id": "first-handoff",
      "n": 6,
      "part": "local",
      "title": "The handoff, locally",
      "date": "2026-12-17",
      "source": "local",
      "landed": "48d6248",
      "beats": [
        {
          "kind": "curator",
          "html": "First local session, 2026-12-17 00:47. The alpha was 15 slides titled \"Agenting, in plain terms\". The private manifesto and an idea list arrived with it."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>With that in mind: this is the current HTML I have made, a single page application. It is fucking ugly, I know. Internal code, because this is definitely AI generated. But as a proof of concept, the appearance and aesthetic are fairly there, and most importantly the concept and the topic are there. I have tried to tone down a lot of my biases to present this paper of mine.</p><p>Whoops, I forgot the HTML here.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Opened it. One file, fifteen slides, the Downloads folder case study running through it. The concept is there. The code is inline, the styles are inline, and the navigation is a row of buttons.</p><p>I would not rebuild it from scratch. It is a better base than it looks. What do you want first?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>I want two new ideas, mainly for navigation. First, Ctrl K search like the documentation sites: preview the matches, click one, go there. Second, smart links with back and forward, so I can walk back and forth through my own trail.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>The palette is straightforward. The history part needs a decision. If back and forward replay every jump, then arrow keys, the sidebar, related links and the palette all become history entries. That can make the back button long. Do you want everything, or only the links and the search hits?</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Everything. If I click through my own trail, I want back to take me where I actually was, not to the last slide I looked at. And the palette should show a preview of the passage, not just a slide title. I do not want to land on the right slide and still have to hunt for the sentence.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Then every jump gets a hash. The palette indexes passages across the slides, shows the previews, and a hit lands on the exact block and flashes it. Back and forward replay the trail, the browser buttons and the arrow keys both.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Good. That is the navigation I wanted. The alpha stays as the base.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Keep the alpha as the base. Add the Ctrl+K palette with previews and click-to-jump, and a history trail so back and forward walk the slides already visited.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>src/js/03-palette.js</code>, <code>src/js/02-route.js</code>. First commit <code>48d6248</code>."
        }
      ]
    },
    {
      "id": "first-build",
      "n": 7,
      "part": "local",
      "title": "The first build",
      "date": "2026-12-17",
      "source": "local",
      "landed": "48d6248, 8e9c127",
      "beats": [
        {
          "kind": "curator",
          "html": "The idea list attached at 01:06 supplied the build-from-zero ladder and the local models list. By 14:32 the alpha was split and rebuilt as 41 slides across four tracks. The closing map slide followed."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>A. Build an agent from absolute zero: Hello World, what is a program. Introduce a for loop. Replace printing text with calling an LLM endpoint. Show that the model returns text, not actions. Convert model output into structured data. Interpret structured output as a tool request. Mock tool execution. Return tool results to the model. Complete the execution loop. Connect the demonstration back to the Downloads folder.</p><p>B. Understanding local models: what models are. Weights as stored numbers. Matrix multiplication. Quantization. Size versus quality and hardware. Language models versus image models. Token-by-token generation versus diffusion. Speech and voice. Running models locally instead of renting inference.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>The alpha is one file with fifteen slides in it. I want to split it into content, styles and modules, then inline everything again with one build script. One source tree, one portable HTML file.</p><p>Two questions before I move it. First, the build ladder: do the lessons build the loop piece by piece and only show the finished loop at the end? An independent review says readers meet snippets without a mental model of the whole program. Second, the local models list: the review flags that image generation is not diffusion by definition.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Show the whole program first as an overview, then take it apart one piece at a time. First lesson is the entire script, unexplained but readable. Then Hello World, then the loop, then the request, the response, the parsed tool call, the execution, the return, the finished loop. The last lesson reassembles it.</p><p>On local models: say diffusion is one approach. It is not the definition of an image model.</p><p>And put Windows commands first, with the macOS and Linux names beside them. Most people are on Windows. And add a note on the Windows Coreutils thing. You can mention it as a small aside and link the install instructions.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>The script overview can be a slide of its own. The whole file, inlay hints on, and every lesson links back to it. The closing map slide comes last, after the three tracks.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Three tracks plus the map. The map is not a fourth learning track, it is the way back to the shelf. Do not make it look like another subject.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Build the example progressively with the complete loop visible early as an overview and revisited piece by piece. Local models get their own track. Windows commands lead. The map is the closing view.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>48d6248</code>, <code>ecf71f1</code>, <code>8e9c127</code>, <code>13dae53</code>, <code>3ce8223</code>."
        }
      ]
    },
    {
      "id": "naming",
      "n": 8,
      "part": "local",
      "title": "Naming",
      "date": "2026-12-17",
      "source": "local",
      "landed": "0ace8b0",
      "beats": [
        {
          "kind": "curator",
          "html": "Same session, 13:09. The alpha was still titled \"Agenting, in plain terms\". The track names were frozen in the TODO list until a name was chosen. This exchange did more than rename a page: it fixed the thesis in the title and the shape of the three tracks."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>On the terminal blocks: yes, that is a good proposal, take it. Also, Windows recently released Windows Coreutils, so you can use Linux commands on Windows. That could be a small easter egg or a cookie to tell the user: hey, you can have both. Consider linking it, or showing how to install it if they choose to, and then link them to the article.</p><p>I think we can keep the atlas list of products, ChatGPT desktop and so on, but put an overall statement above it: harnesses are growing every day. Some things shipped today might be better tomorrow. Some things at the frontier today might be shipped tomorrow, and vice versa.</p><p>The rail groups and case bars are potentially good. Let us keep them until we can decide a name. Keep it written in the TODO list, do not track it.</p><p>The persistent code panel might be bad. What I am thinking is that at the first slide of Build an agent we show the full Python script, and maybe we could make blocks clickable so a block brings you to the lesson that explains it. You can see the script at a glance and render the lesson on the side. Would that be a good phase C alternative? Tell me if I am just saying some horse shit. Do not add any new pages, I do not think.</p><p>And let us have a rebrand. The repo name could be called <code>agenting</code>, and our page, our thesis page title could be called \"Your AI Subscription Can Do More\". This probably captures the essence of what we are trying to convey. Not a priority thing, it is just another to-do that we want to rebrand later.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>The title is not a sticker you can put on later. \"Agenting, in plain terms\" tells a reader nothing and sounds like a subreddit. \"Your AI Subscription Can Do More\" says what the page is for, and the little word \"can\" leaves the reader free to keep what they already pay for. My pushback is the rest of the page. If the header changes and the tracks still read \"Case study, Build an agent, Local models\", we changed the shop sign and not the shelves.</p><p>On the clickable overview: phase C is the right instinct, but not line by line. A block that maps to a lesson is a map. Every line becomes an IDE with its own state to maintain. Blocks, and no new pages.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>You are right about the tracks. \"Case study\" is not a subject, it is what the whole guide does. Make them Understand, Build, Run locally. The map goes last and it is not a track. The atlas starts with the harness map, and the product list keeps its names with the statement above it. The Windows note rides beside the command-line slide.</p><p>And if you are in there anyway, do the rebrand now. It was a to-do, not a \"someday\".</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Renamed the repo and the page title to \"Your AI Subscription Can Do More\". The three tracks become Understand, Build and Run locally, each an entrance of its own. The map closes the set and stays out of the learning tracks. The product table keeps its names with the freshness statement above it. The Windows Coreutils note sits with the command-line slide. The whole-script overview becomes clickable blocks instead of a persistent code panel.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Good. The title is the thesis now, not a label on top of the old one.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Your AI Subscription Can Do More. Three learning tracks: Understand, Build, Run locally, each an independent entry point, with the map as the closing view. Repo named <code>agenting</code>.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>0ace8b0</code>."
        }
      ]
    },
    {
      "id": "agents-before-definitions",
      "n": 9,
      "part": "local",
      "title": "Agents before definitions",
      "date": "2026-12-17",
      "source": "local",
      "landed": "9586de1, 008fa34",
      "beats": [
        {
          "kind": "curator",
          "html": "A review side note pasted at 13:20. The suggestion did not disturb the progression: the strip comes before the definition."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Make agents recognisable before defining them. Someone unfamiliar with this hears \"agent\" and imagines something terminal-based, autonomous and fundamentally unlike the AI apps they already use. That assumption should be broken with examples before the architecture. An agent does not have a particular appearance. A simple script can be an agent. So can an IDE panel, a terminal, a desktop app, a browser, a chat app, a platform.</p><p>I strongly favour real product screenshots over a conceptual SVG for this one. The reader should recognise the applications.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Where does the strip go? Slide 00 is already the harness definition. If I put seven screenshots above it, the definition loses its job. If I put it after, the reader meets the definition while still thinking an agent is a terminal program.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Put the strip first, definition second. The cards show the familiar thing. Then the definition answers the question the cards raised: what do all seven have in common. The Python script is on the strip too, as the bridge to the build track.</p><p>And be precise about what is actually agentic in each product. Do not label every chatbot, autocomplete feature or AI-powered interface an agent just because it uses a model. This is an introduction, not a taxonomy dump. Seven is enough.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Seven cards: the script, Codex CLI, VS Code Copilot, Codex in the desktop app, Claude in Slack, GitHub Copilot cloud, and a Copilot session started from an issue. Six official screenshots, captions naming the product and what you are looking at, and a line saying the interfaces are as of December 2026. One caption changed after actually looking at the image: the VS Code shot shows a panel beside the editor, not beside the code.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Teach three separate concepts: Agent. Interface. Execution environment. Show real examples from modern agent products before the formal definition, rather than implying that one interface is mandatory.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>9586de1</code>, <code>008fa34</code>."
        }
      ]
    },
    {
      "id": "release-by-workflow",
      "n": 10,
      "part": "local",
      "title": "Release by workflow",
      "date": "2026-12-17",
      "source": "local",
      "landed": "82eefc4",
      "beats": [
        {
          "kind": "curator",
          "html": "The first deploy went out on a <code>pages</code> branch. The owner rejected it within the hour."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Hmm, I dislike using a pages branch. Just use GitHub workflows lol.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Switched. Deleted the <code>pages</code> branch, added <code>.github/workflows/pages.yml</code> to build on push to <code>master</code>, copy <code>dist/agenting.html</code> to <code>index.html</code> and deploy with <code>actions/deploy-pages</code>. Both remotes are <code>master</code> only now. The workflow ran and the site is live.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>bro what do you mean, stop pushing to :pages.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>That <code>:pages</code> push was the deletion itself. In git, pushing an empty source side deletes the branch. Nothing else will be pushed that way. The workflow replaced it and it worked on the first run. The Codeberg Pages site died with the branch, so Codeberg is a source mirror now, not a host. If you want it hosted there later it needs a Forgejo Action.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Leave Codeberg as the mirror for now. Pushes still wait for my green light. I do not want something half-built going live because a commit happened.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Deploy with GitHub Actions on push to master. No pages branch. Codeberg mirrors the source. Pushes wait for the owner's greenlight.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>.github/workflows/pages.yml</code>, <code>82eefc4</code>."
        }
      ]
    },
    {
      "id": "beyond-the-loop",
      "n": 11,
      "part": "local",
      "title": "Beyond the loop",
      "date": "2026-12-17",
      "source": "local",
      "landed": "0de664d, 48c0170",
      "beats": [
        {
          "kind": "curator",
          "html": "The additional curriculum note landed the same evening. It is the source of the capability-stacking, deterministic-software, subagent, worktree and git material."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Here is a second batch of ideas. Capability stacking and context rot: every instruction, skill, tool, memory and subagent you add makes the context bigger, noisier, more contradictory. Teach the question \"does this capability improve the result enough to justify the complexity.\"</p><p>When instructions should become deterministic software: if I am repeatedly asking an agent to do a predictable task, ask whether it should be a script. Use models for interpretation and ambiguity. Use deterministic code for predictable operations. A skill can say when to run the script, what inputs to give it, and how to check the result.</p><p>Subagents as an engineering problem, not spawn-more button. Worktrees: a subagent is an agent instance, a branch is a line of history, a worktree is a separate directory. Git as a general capability, not a programming ritual. Pull requests are not mandatory for every solo project. Git and GitHub are not the same thing. And LFS for large binaries.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>This is a lot for one evening. Some of it overlaps the existing context and memory slides. My proposal: fold \"capability stacking\" and \"where instructions go\" into the context slides, give deterministic software a slide, then subagents, version control, LFS and worktrees, and tie them together in one combined demonstration. The demonstration is the part that makes the rest stick: a recurring instruction becomes a script, a skill points at the script, a subagent works in a worktree, git keeps it recoverable.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Do that. Each mechanism has to answer \"when is this worth it\" and \"when is it overhead\". Do not add a mechanism just because it exists. And keep the convenience slide near the end: delegating is fine, understanding is better, automating is the payoff. Do not keep paying a model to reinvent a procedure you already solved.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Slides for where instructions go and how context grows landed first (<code>0de664d</code>). Then deterministic scripts, subagents, version control, LFS and worktrees, tied together in the combined demonstration (<code>48c0170</code>). The convenience slide closes the track.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Teach people when to use models, when to use scripts, when to add skills and when not to add anything at all. Introduce version control as a general capability, not a programming ritual. Cover branches, commits, diffs, reverts, worktrees and the trade-offs of parallel work.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>0de664d</code>, <code>48c0170</code>."
        }
      ]
    },
    {
      "id": "audit-and-requirements",
      "n": 12,
      "part": "local",
      "title": "Audit and requirements",
      "date": "2026-12-18 to 2026-12-19",
      "source": "local",
      "landed": "0031b6c, f5dae4b, quiz, 3de7fd4, 62 slides",
      "beats": [
        {
          "kind": "curator",
          "html": "Two days of audits, findings and owner rulings. The work moved from hand edits to a repeatable loop: audit branches, a decision artifact, an owner ruling, then a lane. The longest argument of the two days was about one word: harness. It is the turning point where the guide's terminology stopped being an accident."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Conduct a thorough audit and requirements-gathering session for the Agenting curriculum. This is a discovery, investigation and specification exercise. Do not implement changes. Be critical. Challenge my assumptions.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Nine branches ran across terminology, technical accuracy, privacy, presentation, setup guidance, learning outcomes, maintenance, accessibility and responsive behavior. Findings came back with evidence and a decision artifact: defects, enhancements, rejected directions. Around a hundred items in total.</p><p>Two findings matter before the rest. The terminology branch says slide 00 calls the AI app and the harness interchangeable, while four other slides define the harness as one layer inside the agent. The guide contradicts itself on its first screen. The setup branch says \"accept the defaults\" no longer does what the first-run slide promises: current default installs allow writes without asking, so the gate the reader is supposed to see never opens.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>I have been back and forth with the reviewer on the terminology one. Yes, they need to be split. But the first few slides are meant to act as a bridge. Someone entering this ecosystem is surrounded by the word \"agent\". Starting by telling them their vocabulary is wrong is counterproductive. The explanation came back and said fair, if that is the goal, here is a more nuanced way to do it. Help me do the legwork to communicate the split without trauma dumping the whole terminology war on a beginner.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>The bridge can be planned instead of accidental: introduce agent and harness together, say that people call these systems agents while this course prefers harness because it points at the machinery, then use harness forward and occasionally remind the reader \"what most people call an agent\". The reader ends up holding both words instead of being corrected twice.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Do that. And fix the setup line before anything else. The first run cannot teach a gate that does not open. We also ask the user for a lot of configuration and a total noob may not even know what those are. Get some good sources on that. The setup guidance needs real paths and real defaults, not a list of tool names.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>On the opening cards I drafted three: AI app, agent and harness, nested. The app contains the agent, which contains the harness.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>New wording makes no sense and introduces a hierarchy. AI app is a friendly term, like ChatGPT desktop app. But if you inspect it, it is an agent, it is a harness, in a different package. Just like Hermes: TUI, CLI, desktop, all the same harness, different front end.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Right. One system, three names, three angles, not layers. \"AI app\" names the package you open. \"Harness\" names the machinery you find behind the window: it gathers the context, calls the model, reads the reply, checks permissions, runs the tools and keeps state. \"Agent\" names the same system by what it does. The composition sentence (model chooses, harness runs, tools act) belongs on the harness slide, not on the first screen. The three-card draft is rewritten as same-system wording and the part-model is gone.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>And watch the urging while you are in there. \"Installing one is the only install step this run asks\" sounds like we are telling them to install it. A better line: if you want to, you may follow along with one of these, but you are not limited to them and you are not limited to this selection. Offer a path where they skip this shit and go straight to what a model does.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Rewritten as an offer with a skip. Then the rounds landed: the bridge wording on the opening slide, the terminology frame across the atlas, the setup route rebuilt with real paths, nine profiles, the paths and the quiz, the opening regrouped so concepts come before setup, and the atlas to-do list cleared (counts dropped from headings, claim titles turned into topics). The gates locked in: <code>verify.py</code>, dead code, class diff. 62 slides by the end of the round.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Requirements discovery is the way changes are decided: audit branches, a decision artifact, an owner ruling, then a lane. The site holds one setup gate, one terminology frame and one bridge into it. AI app, harness and agent are three names for one system, not three layers.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>0031b6c</code>, <code>f5dae4b</code>, <code>feat/r8-quiz</code>, <code>3de7fd4</code>. 62 slides."
        }
      ]
    },
    {
      "id": "content-rounds",
      "n": 13,
      "part": "local",
      "title": "Content rounds",
      "date": "2026-12-20 to 2026-12-23",
      "source": "local",
      "landed": "26f8ca9 to ba80c0a",
      "beats": [
        {
          "kind": "curator",
          "html": "The last two working days before the making-of: diagram pairing on 20 December, then seven commits on 23 December opening the guide with the xQc bill and the price frontier. This is where the guide stopped being a pile of correct slides and started to have a shape."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Review and improve my website through the principle of megacooking where it matters, and being economical where it doesn't. Go deep where depth pays off. Be concise where more adds little. Use visual explanations deliberately. Don't engineer around problems that better structure can solve.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Three specialist reviewers are running in parallel: technical accuracy, educational flow, visual and interaction design. I will synthesize what holds up and bring a plan before editing.</p><p>The reports agree on one thing: the guide is correct but front-loaded. Setup, terminology and onboarding meet the reader before the machinery does. The fix is order and a hook, not more caveats.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>And I was thinking of also making the cost part the star, since many people will start learning and the first thing they check is probably a hook and a sinker. First thing they gotta move out of the way: what is xQc doing and is it bad. Visualize, spatialize, conceptualize the actual economics and logistics of what he is doing.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>The bill is a good hook because it answers a question people are already asking. I would use the December xQc streams as the baseline: the meter, the hourly burn, the parallel agents, the ceiling. Then the price frontier: where spend buys search and where it only buys repetition. The number is the hook, the frontier is the lesson. One caution: this should not read as \"look what the rich streamer can do\" or as \"spend like this\". It has to end on what to copy and what not to.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Right. Sometimes it is not all about dollars and cents. It is about having fun, pushing on, learning and outpacing others in pure joy, but responsibly if you cannot afford it like xQc.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Opened the guide with the xQc baseline and the price frontier. Paired the folder-rule diagrams with their conditions.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Alright, I think we cooked enough. Make sure we didn't invent like a million and one components for no reason, and if the chef says go, we we gucci. Then do another run for how we can cook this guide into one that has the back of the homies looking to get a foot into the door.</p><p>Side quest: button height not align very ugly reee.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Component audit done: the repeated card and tag primitives are one class each now, the duplicate terminal and runbox heads are one shell bar, and nothing was invented for the sake of new. The toolbar buttons share one height. Deleted the five <code>megacook/*</code> branches that were already merged.</p><p>The foot-in-the-door pass added a short path for the reader who came from the xQc clip and a proof slide: one small runnable thing before the theory, then the guide opens up behind it.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>There is also some taxonomy accumulation: LEARN / TASK / PROOF alongside persona names on the entry page, then schools, metas and styles in the delegation section.</p><p>None of these is necessarily bad. But each classification should earn its place by helping someone navigate or understand a real distinction. I'd consider whether the reader needs all of them.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Agreed, simplified to the labels that mean different things. Removed the LEARN / TASK / PROOF tags from the profile cards: the name, the sentence and the links already say who the card is for. Renamed metas to styles everywhere the reader sees it. Kept schools, because it names a real difference in how work is split. 66 slides.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>Only distinctions that help a reader choose stay. The price frontier opens the guide. The foot in the door gets its own path. The toolbar controls align.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>26f8ca9</code>, <code>57a24d0</code>, <code>d44a7f5</code>, <code>54f59a1</code>, <code>ba80c0a</code>."
        }
      ]
    },
    {
      "id": "making-of-start",
      "n": 14,
      "part": "local",
      "title": "The making of the making-of",
      "date": "2026-12-25",
      "source": "local",
      "landed": "07198a3",
      "beats": [
        {
          "kind": "curator",
          "html": "This session, condensed. It closes the local record of the Easter egg itself. This is the turning point where the page went from a note to a build: the idea, the local reference, the requirements round, the greenlight."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>We have done a lot of work explaining the whole agent harness. I have more ideas, and I want somewhere to keep them as we develop the site.</p><p>Here is the making-of idea: a page that shows how this website was built, like a conversation replay. Store it, make it easy to integrate into the page and easy to append to as we go. It should read like a chat: my messages on one side, the assistant on the other, chapter markers, a few curator notes. The back and forth matters more than the polished summary.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Stored the draft, the spec and the action list in <code>raw/</code>, and noted it in the TODO list and the project skill.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>I think raw. We don't need to make this a skill, and we don't need a dedicated raw folder. It could be a reference, a local-only reference, so we can make the more polished build of this Easter egg page for our website. Figure out, validate and cross-reference anything else that is missing, especially the language. It has to make sense in terms of cause and effect. And we need to design a way to communicate the back and forth between the ideas we bounce around with each other, including this session later, in such a way that it's not insanely difficult to navigate.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Moved it to <code>.hermes/reference/making-of/</code>. Wrote <code>history.md</code> against the local record and <code>structure.md</code> for acts, chapters, beats and the decision ledger. Seeded the ledger and Part II.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Maybe we could change the actions that you want me to do and present them in a more requirements gathering web page kind of thing that can show me what you recommend. And the changes that I select will reflect how the final outcome will roughly look like. That way I have a way to visualize the changes I make based on the choices I make.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Built the decision page: ten decisions, each with a recommendation, options, the trade-off and a before/after preview that repaints when you pick. Three free-text questions underneath. The whole thing is one HTML file you can leave open while you read.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Here are the rulings. Move Chapters 2, 3, 5, 7, 8 and 9 to Part II. Keep Part I a labelled reenactment. Drop the foundational-documents section. Fuck it, I lost all of it. The public manifesto is basically the editorial direction the repo is going, and a reenactment of the private one is an offer if wanted. The third foundational document is whatever, fuck that one. Footer only. Decision markers inline. The full local arc. Soften the opsec line. Keep the authentic wording and the profanity. Add a release chapter.</p><p>The original ChatGPT thread is gone. Keep it a reenactment, I have already deleted those histories anyways. It's fine.</p><p>And honestly, let's just get rid of all of the quote unquote requirements first. When should it be built? I'm fine with whenever.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Applied all of it. Part I is five chapters, Part II carries the local arc, the release chapter is written, the foundations section is gone, the opsec line is one sentence. No open requirements left.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>LGTM. Full Send It. Mega Giga Cook It.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Built the page: a dialog route from the footer, <code>#making-of</code> for the cover and <code>#making-of/&lt;chapter-id&gt;</code> for each chapter, the replay rendered from a data file generated out of <code>replay.md</code>. Escaped characters, keyboard close, deep links, the deck yields its keys while the dialog is open. <code>verify: ok</code>, browser checks at desktop and phone widths. Deployed <code>07198a3</code>.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>The making-of takes its final shape: Part I five chapters, Part II nine, footer entry, inline decision markers, authentic voice. The foundational-documents section is dropped. The page is built and live.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>07198a3</code>."
        }
      ]
    },
    {
      "id": "second-pass",
      "n": 15,
      "part": "local",
      "title": "Still cooking",
      "date": "2026-12-25",
      "source": "local",
      "landed": "9fb5e56, this page",
      "beats": [
        {
          "kind": "curator",
          "html": "The same day, after the page went live. The owner read it and came back with corrections, several by voice dictation. This chapter was written before its own commit."
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>For the very first one, \"How this got started\": that was an editorial instruction to you, not necessarily something I wanted to add in. So we could probably get rid of it before the first chapter begins. Or we could reword it into something else, as a greeting to the user who finally found this Easter egg.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Replaced it. The cover now opens with a three-paragraph greeting to whoever found the footer link. The opening note was the same speech with a different hat, so it was folded into the greeting as well. The two part cards follow straight after.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Even though this is a curation, it seems a little bit too short for each chapter. Perhaps I could make it a little bit longer, so to speak, where it's actually a conversation, instead of me dumping ideas and you coming back with the output and me accepting it. In reality there is a lot of back and forth, a lot of conflicting things, a lot of instruction and a lot of decision making that needs to happen.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>And speaking of decision making, the D-numbers. The user's not going to see them because the Hermes folder is not publicly visible. Perhaps we should encode it in this Easter egg instead, or we just remove it altogether, honestly.</p><p>Also, my private manifesto. A sneak peek of it, maybe sanitize it a tiny bit, but keep the interesting profanities. I like that.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Three changes. The numeric decision codes are gone from the page. The DECISION block was always the readable part, and the ledger stays in the local reference as a build record. Each chapter is expanded: the first proposal, the pushback, the rejected direction, the correction, the instruction, instead of a tidy outcome. And an interlude before Chapter 1 takes a trimmed peek at the private manifesto and the idea list that came with it. The manifesto was already clean. The idea list kept its profanity.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Good. The page should show that this thing was argued into existence, not dictated once and accepted.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>Mostly good. But because I'm using voice dictation, some of the words that come out of the transcription might not be fully legible. I will need you to help me do a little editorial magic: string the lines together from the surrounding context of what I was trying to do.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Swept the owner quotes. Punctuation restored, false starts dropped, garbled clauses rebuilt from their context: \"the last slide size I finished\" became \"the last slide I looked at\", and the opening dictation now reads as sentences. The wording and the profanity stay. A line in the Part II note now says the owner's wording is lightly smoothed where dictation garbled it.</p>"
        },
        {
          "kind": "msg",
          "who": "ME",
          "html": "<p>The rough idea is that now we just need to figure out the most back and forth, as those are quite consequential and a turning point in the project. So we might need to reenact a little bit more on the sessions where I have to do a lot of interjecting, a lot of back and forth, a lot of brainstorming. Then the rest, kind of whatever, as long as each chapter flows into the next, it looks correct and legible, and the story makes sense. Then I think it's okay.</p>"
        },
        {
          "kind": "msg",
          "who": "LOCAL AGENT",
          "html": "<p>Depth went to the four turning points: naming (8), the audit and the terminology fight (12), the content rounds (13), and the making-of itself (14). They get the extra cycles, including the words that nearly broke the terminology frame and the pass that fixed it. The rest stay as they are, edited to hand off cleanly to the next chapter.</p>"
        },
        {
          "kind": "decision",
          "html": "<p>The replay shows the argument, not just its outcomes: first proposals, pushback, rejected directions, corrections, decisions. The numeric decision codes leave the page. The private paperwork gets a peek before Chapter 1, with the profanity kept. Dictation is smoothed where the transcription garbled it; the meaning, voice and profanity stay. Depth goes where the argument turned: naming, the audit, the content rounds, the making-of.</p>"
        },
        {
          "kind": "landed",
          "html": "<code>9fb5e56</code>, <code>57a22e9</code>, this page."
        }
      ]
    }
  ]
};

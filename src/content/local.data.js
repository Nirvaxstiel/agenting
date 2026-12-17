window.DECK_SLIDES = window.DECK_SLIDES || {};
Object.assign(window.DECK_SLIDES, {
 "31": {
  "state": [
   [
    "Current step",
    "MODEL DEFINED"
   ],
   [
    "What it holds",
    "Learned numbers plus a fixed procedure"
   ],
   [
    "What it stores",
    "Patterns, not records"
   ],
   [
    "Harness role",
    "Supplies context and calls the model"
   ]
  ],
  "related": [
   [
    "The model in the agent loop",
    2
   ],
   [
    "The harness",
    3
   ],
   [
    "Weights",
    32
   ],
   [
    "Context and memory",
    11
   ]
  ],
  "roadblocks": [
   [
    "The model sounds as if it means it",
    "Fluent text comes from patterns in the numbers, not from an intention.",
    "Treat “wants” and “tries” as shorthand. Judge the output, not the tone."
   ],
   [
    "Expected a lookup of facts",
    "There is no table of records to query; facts come from patterns or from text supplied to it.",
    "Put the needed text in the context, or check the claim against another source."
   ]
  ]
 },
 "32": {
  "state": [
   [
    "Current step",
    "WEIGHTS EXPLAINED"
   ],
   [
    "Format",
    "Numbers in one or more files"
   ],
   [
    "7B",
    "About seven billion parameters"
   ],
   [
    "Readable as text",
    "No: bytes, not sentences"
   ]
  ],
  "related": [
   [
    "What a model is",
    31
   ],
   [
    "Matrix multiplication",
    33
   ],
   [
    "Quantization",
    34
   ]
  ],
  "roadblocks": [
   [
    "A model file behaves oddly after a bad download",
    "A corrupted byte changes the numbers that load.",
    "Check the file against its published checksum, or download it again."
   ],
   [
    "Assumed the local copy equals the hosted model",
    "The hosted service may have been updated, quantized differently, or configured differently.",
    "Compare by name, version, and quantization, and note which file you tested."
   ]
  ]
 },
 "33": {
  "state": [
   [
    "Current step",
    "OPERATION EXPLAINED"
   ],
   [
    "Input",
    "Text to identifiers to vectors"
   ],
   [
    "Core step",
    "Multiply by weights, add, repeat"
   ],
   [
    "Output",
    "One score per vocabulary token"
   ]
  ],
  "related": [
   [
    "Weights",
    32
   ],
   [
    "Quantization",
    34
   ],
   [
    "Model size and hardware",
    35
   ]
  ],
  "roadblocks": [
   [
    "The worked example feels too small to matter",
    "A two-by-two matrix looks nothing like billions of weights.",
    "It is the same operation at a smaller scale; size and repetition are what change."
   ],
   [
    "Speed expectations are off",
    "Every generated token rereads the weights from memory.",
    "Measure tokens per second on your own hardware and at your usual context length."
   ]
  ]
 },
 "34": {
  "state": [
   [
    "Current step",
    "PRECISION VS SIZE"
   ],
   [
    "Trained precision",
    "16-bit weights"
   ],
   [
    "4-bit file",
    "Roughly a quarter of the size"
   ],
   [
    "Cost",
    "Rounding error, task-dependent"
   ]
  ],
  "related": [
   [
    "Weights",
    32
   ],
   [
    "Matrix multiplication",
    33
   ],
   [
    "Model size and hardware",
    35
   ]
  ],
  "roadblocks": [
   [
    "A 4-bit model is worse than expected on hard tasks",
    "Rounding error is small per weight and accumulates over layers; some tasks tolerate it less.",
    "Compare the higher-precision file on your own examples before deciding."
   ],
   [
    "A 4-bit file runs slower than the 16-bit one",
    "Not every runtime has fast support for 4-bit formats; conversion can cost more than the memory saves.",
    "Check which formats the runtime supports, and measure rather than assume."
   ]
  ]
 },
 "35": {
  "state": [
   [
    "Current step",
    "HARDWARE BUDGET"
   ],
   [
    "7B weights at 4-bit",
    "About 3.5 GB"
   ],
   [
    "Working memory",
    "Grows with context length"
   ],
   [
    "Decision",
    "Fits without swapping, then fast enough"
   ]
  ],
  "related": [
   [
    "Quantization",
    34
   ],
   [
    "Weights",
    32
   ],
   [
    "Running it locally",
    39
   ]
  ],
  "roadblocks": [
   [
    "The model fits, then slows down mid-session",
    "Context state grows with every token in the prompt and the answer.",
    "Shorten the context, or leave more memory free from the start."
   ],
   [
    "A bigger model is unusable",
    "Parts of it move to disk when memory runs out.",
    "Use a smaller model or a lower-bit file that stays resident, and compare the answers."
   ]
  ]
 },
 "36": {
  "state": [
   [
    "Current step",
    "MODALITIES SEPARATED"
   ],
   [
    "Text model output",
    "Tokens from a vocabulary"
   ],
   [
    "Image model output",
    "Pixels from denoising"
   ],
   [
    "In a combined product",
    "The harness routes to separate models"
   ]
  ],
  "related": [
   [
    "Generation: tokens and steps",
    37
   ],
   [
    "The model",
    2
   ],
   [
    "The harness",
    3
   ]
  ],
  "roadblocks": [
   [
    "The image does not match the request",
    "Another model may have rewritten the prompt, or the image model may have missed details.",
    "Inspect the prompt that reached the image model and which stage produced it."
   ],
   [
    "Expected one model to do both",
    "Language and image models produce different things from different training.",
    "Look for a product that connects separate models, and judge each stage on its own."
   ]
  ]
 },
 "37": {
  "state": [
   [
    "Current step",
    "GENERATION TIMING"
   ],
   [
    "Text unit",
    "One token per pass"
   ],
   [
    "Image unit",
    "One full refinement step"
   ],
   [
    "Cost comparison",
    "Only within one model and one unit"
   ]
  ],
  "related": [
   [
    "Language and image models",
    36
   ],
   [
    "Model size and hardware",
    35
   ],
   [
    "Speech models",
    38
   ]
  ],
  "roadblocks": [
   [
    "Long answers feel much slower than short ones",
    "Each token needs another full pass through the model.",
    "Expect time to grow with length; ask for shorter outputs where that is enough."
   ],
   [
    "Comparing an image to a paragraph by number",
    "Steps and tokens are different units with very different work per unit.",
    "Compare within one modality, and estimate cost in its own unit."
   ]
  ]
 },
 "38": {
  "state": [
   [
    "Current step",
    "SPEECH PIPELINE"
   ],
   [
    "Speech-to-text",
    "Audio to transcript"
   ],
   [
    "Text-to-speech",
    "Text to audio"
   ],
   [
    "Voice data",
    "A recording of a person"
   ]
  ],
  "related": [
   [
    "Providers and economics",
    12
   ],
   [
    "Running it locally",
    39
   ],
   [
    "Generation: tokens and steps",
    37
   ]
  ],
  "roadblocks": [
   [
    "A name or number is wrong in the transcript",
    "Speech-to-text may have misheard it, or a later language model may have tidied it into something plausible.",
    "Check against the audio, and read important values back for confirmation."
   ],
   [
    "A cloud voice service receives more than text",
    "The recording itself, including background sound, is sent to the provider.",
    "Use a local speech pipeline for sensitive speech, or read the provider’s terms first."
   ]
  ]
 },
 "39": {
  "state": [
   [
    "Current step",
    "CHOICE LAID OUT"
   ],
   [
    "Rented",
    "Paid per use; data sent to a provider"
   ],
   [
    "Local",
    "Your hardware, your copy, your upkeep"
   ],
   [
    "First run",
    "One runtime, a small quantized model, tokens per second and memory"
   ],
   [
    "Decision",
    "Open: depends on your tasks and constraints"
   ]
  ],
  "related": [
   [
    "Providers and economics",
    12
   ],
   [
    "Model size and hardware",
    35
   ],
   [
    "Quantization",
    34
   ]
  ],
  "roadblocks": [
   [
    "A local model does not fit the task",
    "Hardware limits the model size, and there is no automatic fallback to a stronger one.",
    "Use a smaller model for routine work, or send that particular task to a rented provider."
   ],
   [
    "I want to try it but do not know what to download",
    "There is no single default runtime, and model files carry their own licences.",
    "Pick one runtime from the examples, download a small quantized model, and measure tokens per second and memory on your own prompt."
   ],
   [
    "The costs are not where they seemed",
    "The subscription or bill is visible; hardware, time, and electricity are spread out.",
    "List the real costs on both sides before choosing."
   ]
  ]
 }
});

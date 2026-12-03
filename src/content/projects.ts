// Projects shown on the site. Keep this file free of imports so the build scripts can read it.
//
// Rules for editing:
//  - `figure` is one measured or structural fact, never an estimate.
//  - `undone` is required. Say plainly what is missing.
//  - `lane`: "ml" (models), "sys" (systems), or "both".

export type Lane = "ml" | "sys" | "both";

export type Project = {
  slug: string;
  name: string;
  lane: Lane;
  /** "building" shows a hollow lamp and lists the project under "On the bench now". */
  state: "shipped" | "building";
  line: string;
  figure: string;
  undone: string;
  period: string;
  stack: string[];
  repo?: string;
  demo?: string;
  /** Flagship projects get their own page at /work/<slug>. */
  page?: {
    summary: string;
    how: string[];
    results: { value: string; label: string }[];
    broke: string[];
    limits: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "knowyourrepo",
    name: "KnowYourRepo",
    lane: "both",
    state: "shipped",
    line: "Paste a GitHub URL. Get a call graph and answers that cite the file and line.",
    figure: "A whole repo embedded in 8 requests",
    undone: "never load-tested; runs on Docker Compose only.",
    period: "May to October 2026",
    stack: ["Go", "Gin", "Python", "FastAPI", "PostgreSQL", "pgvector", "Tree-sitter", "React"],
    repo: "https://github.com/Atharv-3105/KnowYourRepo",
    page: {
      summary:
        "Point it at a public GitHub repository. It clones and parses the code, builds a symbol and call-graph index, embeds it for search, and answers questions with citations back to real files and line numbers.",
      how: [
        "Three services share one Postgres database. Go does the systems work: cloning with go-git, Tree-sitter parsing for six languages, symbol and call-edge extraction, a bounded worker pool that resumes after a restart.",
        "A Python sidecar does the model work: embeddings with batching and a daily budget, a pgvector store, and a router across four free LLM providers. Nothing in Go calls a model directly.",
        "Retrieval is hybrid. Semantic search and identifier search run together, and each hit is expanded with its neighbours in the call graph.",
        "Parsing and embedding are tracked separately, so a day that runs out of quota leaves a repo usable and resumes tomorrow.",
      ],
      results: [
        { value: "128", label: "chunks packed into each embedding request" },
        { value: "8", label: "requests at most to embed a full repo" },
        { value: "6", label: "languages parsed with Tree-sitter" },
        { value: "2,239", label: "call edges indexed from gorilla/mux in the demo run" },
      ],
      broke: [
        "Two rate limiters on one API key, because the provider was created in two modules. Combined traffic went over the limit.",
        "One data:image/gif string in a test file made the provider reject a whole batch of 128 chunks.",
        "Swapped constructor arguments ran 16 workers with a queue of 2 for 24 days. Both were ints, so the compiler said nothing.",
        "Call-graph extraction leaked the caller across functions through a shared variable.",
      ],
      limits: [
        "No load test. I have no numbers for throughput or latency under concurrent ingestion.",
        "No public deployment. It runs on Docker Compose.",
        "No frontend tests.",
      ],
    },
  },
  {
    slug: "indicslm",
    name: "IndicSLM",
    lane: "ml",
    state: "shipped",
    line: "A 22M-parameter Hindi, Marathi and English language model, built end to end from scratch.",
    figure: "4.3x more text per token than GPT-2's tokenizer",
    undone: "it invented 110 of 110 URLs.",
    period: "September to October 2026",
    stack: ["Python", "PyTorch", "Kaggle T4", "Hugging Face"],
    repo: "https://github.com/Atharv-3105/IndicSLM-From-Scratch-",
    demo: "https://huggingface.co/spaces/Atharva31/indicslm-showcase",
    page: {
      summary:
        "A small decoder-only model for one narrow task: answering questions about Indian government schemes and the RTI Act. The tokenizer, the transformer and the DPO loss are written from scratch in PyTorch. The model is small and often wrong, and the README says so first. The point is the pipeline.",
      how: [
        "A byte-level BPE tokenizer with a 16,000-token vocabulary, trained on the project corpus, with pretokenization that keeps Devanagari words whole.",
        "A transformer with RoPE, RMSNorm, SwiGLU, grouped-query attention and a KV cache, written with raw tensor operations.",
        "Pretraining on about 115M tokens, supervised fine-tuning in English, then Hindi and Marathi through machine-translated data, then DPO on the model's own failures.",
        "Trained on free Kaggle T4 GPUs. Released on Hugging Face with a model card and a demo.",
      ],
      results: [
        { value: "3.58", label: "characters per token, against 0.83 for GPT-2 on the same text" },
        { value: "3.01", label: "best pretraining validation loss" },
        { value: "0.48 to 0.51", label: "reference F1 after DPO, greedy decoding" },
        { value: "10.0% to 4.4%", label: "repetition loops after DPO, sampled decoding" },
      ],
      broke: [
        "The first run opened at a loss of 340 where ln(16000) = 9.68 was expected. Tied embeddings with PyTorch's default embedding init.",
        "GPT-2's pretokenizer regex shatters Devanagari at vowel signs, because matras are marks, not letters.",
        "Machine translation corrupted numbers, URLs and scheme names in the training data.",
      ],
      limits: [
        "Across evaluation runs the model produced 110 URLs. None was correct.",
        "It often answers with another scheme's facts under the right name, and it never says it does not know.",
        "Greedy decoding loops in about a third of outputs.",
        "Evaluation is 30 prompts per language on one seed.",
      ],
    },
  },
  {
    slug: "jobbot",
    name: "JobBot",
    lane: "ml",
    state: "shipped",
    line: "A Telegram bot that tailors a résumé to a job, and cannot invent a skill you do not have.",
    figure: "0 of 12, then 12 of 12",
    undone: "summary and experience prose are checked less strictly than skills.",
    period: "July to November 2026",
    stack: ["Python", "LangGraph", "SQLite", "LaTeX", "pytest"],
    repo: "https://github.com/Atharv-3105/JobBot",
    page: {
      summary:
        "I built this while job hunting. It crawls job boards, scores listings against my real profile and rewrites my résumé for the ones worth applying to. The problem I set was not to generate a résumé. It was to generate one that is provably still true.",
      how: [
        "The model is given a list of allowed skills and told it may rephrase but never invent. Then every output is checked in code, because prompts get ignored.",
        "A skill whitelist with a synonym table, a guard against invented numbers, a check that the rewrite kept most of the original, and a scan of the LaTeX for dangerous commands, since the job description is untrusted input.",
        "A failed check reverts that one section, not the whole résumé.",
        "The summary of what changed is a real word-level diff. A second model call may only describe what is in that diff.",
      ],
      results: [
        { value: "0 / 12", label: "first run of my own adversarial test matrix" },
        { value: "12 / 12", label: "second run, after four fixes" },
        { value: "0", label: "fabrication leaks in either run" },
        { value: "8", label: "job sources crawled" },
      ],
      broke: [
        "The number guard flagged numbers that were removed, not only numbers that were invented.",
        "The whitelist checked merged diff chunks instead of single skills.",
        "The job description was saved to the database but never attached to the object the pipeline read, so scoring had been running against an empty description.",
      ],
      limits: [
        "I put it at about 80% of where I want it.",
        "One blended score. It does not separate a hard disqualifier from a gap I could close.",
        "Single instance on SQLite, built for one person.",
        "No tracking yet of whether a high score leads to more callbacks.",
      ],
    },
  },
  {
    slug: "arxivmind",
    name: "ArXivMind",
    lane: "both",
    state: "shipped",
    line: "A research companion over foundational ML papers, with a Socratic tutor and grounded citations.",
    figure: "10 defects found that mocks could not see",
    undone: "not deployed; evaluation sets are small.",
    period: "September to October 2026",
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Qdrant", "React"],
    repo: "https://github.com/Atharv-3105/ArXivRAG",
    page: {
      summary:
        "Ask about a paper and get an answer that cites the passage it came from. It retrieves with dense search, BM25 and the citation graph, routes to one of several specialists, and keeps a model of what the learner has understood.",
      how: [
        "Postgres is the source of truth for papers, chunks, equations and citations. Qdrant is a derived index that can be rebuilt from Postgres.",
        "Papers are parsed from arXiv's HTML, which keeps the LaTeX, with a PDF fallback. No GPU needed.",
        "A guardrail checks the question before any model call and checks the answer's citations after.",
        "Every architectural choice has a written decision record, including the tools I chose not to use: Neo4j, Redis, Celery and Airflow.",
      ],
      results: [
        { value: "99.54%", label: "of formulas kept verbatim by HTML-first parsing" },
        { value: "0.978", label: "routing accuracy on 45 test queries" },
        { value: "0.854", label: "macro-F1 for citation function on 40 sentences" },
        { value: "15", label: "architecture decision records" },
      ],
      broke: [
        "A multi-row INSERT took its columns from the first row and silently dropped the citations on every assistant message.",
        "One model cited sources as 【2】 instead of [2], so no citation was ever detected.",
        "One answer was 16,103 spaces and 29 other characters.",
        "Both default free fallback models had been retired.",
      ],
      limits: [
        "Not deployed. The service-level targets exist; most have no measured value.",
        "Evaluation sets hold 10 to 45 items each, and I wrote them.",
        "21 of the 236 planned papers were ingested when I verified it end to end.",
      ],
    },
  },
  {
    slug: "archigen-ai",
    name: "ArchiGen AI",
    lane: "ml",
    state: "shipped",
    line: "Describe a system in plain English and get an editable Excalidraw architecture diagram.",
    figure: "The model never writes a coordinate",
    undone: "no automated tests, and nothing measured.",
    period: "June to October 2026",
    stack: ["Python", "FastAPI", "LangGraph", "Graphviz", "React", "Excalidraw"],
    repo: "https://github.com/Atharv-3105/ArchiGen-AI",
    page: {
      summary:
        "A learning project. I built it to understand LangGraph, streaming over server-sent events, and how to combine a language model with ordinary code. It is where I arrived at a rule I have used since: the model handles meaning, and code handles anything that must be exact.",
      how: [
        "The model produces only logical structure: components, layers and edges. Graphviz computes every position.",
        "Each stage passes a typed object to the next, so the model stays inside a schema.",
        "A validator checks arrow bindings and overlaps. A failing diagram goes to a repair step, at most three times.",
        "Progress streams to the browser one finished step at a time.",
      ],
      results: [
        { value: "10", label: "pipeline steps, five of them with no model call" },
        { value: "3", label: "repair attempts at most before an explicit error" },
      ],
      broke: [
        "A retry counter that defaulted to a list.",
        "A primary key that broke on the second day.",
        "An f-string that failed only inside Docker, where the Python version differed from my machine.",
      ],
      limits: [
        "No automated tests and no evaluation. I have not measured how often the first pass succeeds, so I make no numeric claims.",
        "Layer ordering is not enforced, because of an inverted condition.",
        "Asking for a change rebuilds the graph from the drawing and loses detail.",
        "The clarification step is a stub.",
      ],
    },
  },
  {
    slug: "smartfile-manager",
    name: "SmartFile Manager",
    lane: "sys",
    state: "shipped",
    line: "Search your local files by meaning. A Go pipeline watches a folder; Python reads and embeds.",
    figure: "My first Go and Python split",
    undone: "brute-force search, and no Go tests.",
    period: "February to March 2026",
    stack: ["Go", "Python", "FastAPI", "EasyOCR", "SQLite", "Docker"],
    repo: "https://github.com/Atharv-3105/SmartFile-Manager",
    page: {
      summary:
        "A local semantic search engine for files. It is small, and it is where I first put Go in charge of the system and Python in charge of the model, which is how I have built things since.",
      how: [
        "A Go watcher notices new and changed files, with a polling fallback because file events are unreliable inside Docker on Windows.",
        "A Go worker pool sends each file to a Python service, which extracts text (with OCR for images) and returns a 384-dimension embedding.",
        "SQLite stores metadata, text and vectors. A Go API embeds the query and ranks by cosine similarity.",
      ],
      results: [
        { value: "384", label: "embedding dimensions, computed on CPU" },
        { value: "5", label: "feature branches merged by pull request" },
      ],
      broke: ["File events are not reliable in every environment (Docker, Windows), so the watcher also polls."],
      limits: [
        "Search compares the query with every stored vector. That is fine for hundreds of files and not for many thousands.",
        "No Go tests.",
        "No benchmark, so I do not quote a speed.",
      ],
    },
  },
  {
    slug: "semantic-duel",
    name: "Semantic-Duel",
    lane: "sys",
    state: "shipped",
    line: "A real-time two-player word game in Go, scored by embeddings computed ahead of time.",
    figure: "No model in the request path",
    undone: "one process holds everything; no reconnect.",
    period: "January to August 2026",
    stack: ["Go", "WebSockets", "React", "TypeScript"],
    repo: "https://github.com/Atharv-3105/Semantic-Duel",
    page: {
      summary:
        "Two players get a target word and sixty seconds to submit related words. The server scores each one by how close its meaning is to the target.",
      how: [
        "A WebSocket hub manages connections with heartbeats. A matchmaker pairs players from a queue.",
        "Each game is a room that owns its state. All scoring happens on the server, so a client cannot cheat.",
        "The first version called a Python service to score each word. I replaced it with embeddings computed once by a script, so the Go binary only does a lookup and a dot product.",
      ],
      results: [
        { value: "0", label: "Python processes at runtime" },
        { value: "1 s", label: "cooldown per player between submissions" },
        { value: "7", label: "Go test files" },
      ],
      broke: ["Goroutine bugs in the hub, the matchmaker and room creation, fixed in the August rewrite along with the tests."],
      limits: [
        "A single process holds all state in memory. It does not scale across machines.",
        "A dropped connection ends the game. There is no way back in.",
        "No load test, so I do not quote a player count.",
      ],
    },
  },

  // On the bench now
  {
    slug: "rl-autoscaler",
    name: "RL Autoscaler",
    lane: "both",
    state: "building",
    line: "Can reinforcement learning beat tuned autoscaling rules on real serverless traces?",
    figure: "Four baselines tuned on Azure Functions traces",
    undone: "the agent is not trained yet; the Kubernetes part is not started.",
    period: "October 2026 to now",
    stack: ["Python", "PyTorch", "NumPy", "Kubernetes"],
    repo: "https://github.com/Atharv-3105/From_Scratch/tree/master/RL_Autoscaler",
  },
  {
    slug: "fly-brain",
    name: "Fly Brain",
    lane: "ml",
    state: "building",
    line: "A spiking simulation of a fruit fly's wiring, playing Flappy Bird. Does the real wiring matter?",
    figure: "Four wiring conditions, one training recipe",
    undone: "two of the four conditions have barely run, so there is no result yet.",
    period: "September 2026 to now",
    stack: ["Python", "PyTorch", "SciPy"],
    repo: "https://github.com/Atharv-3105/From_Scratch/tree/master/Fly_Brain",
  },
  {
    slug: "inference-bricks",
    name: "Inference on a laptop",
    lane: "sys",
    state: "building",
    line: "KV cache, prefix caching, quantization and batching, each built and timed on a CPU.",
    figure: "Continuous batching: 18.8 s against 32.4 s",
    undone: "CPU only, one small model; the code and write-ups are not public yet.",
    period: "October 2026 to now",
    stack: ["Python", "PyTorch", "Go"],
  },

  // More work
  {
    slug: "from-scratch",
    name: "From Scratch",
    lane: "ml",
    state: "shipped",
    line: "Attention in five variants, DQN, A3C, SAC, PPO, DDPM, U-Net and more, written from the papers.",
    figure: "",
    undone: "",
    period: "July 2025 to now",
    stack: ["Python", "NumPy", "PyTorch"],
    repo: "https://github.com/Atharv-3105/From_Scratch",
  },
  {
    slug: "language-models",
    name: "Language model implementations",
    lane: "ml",
    state: "shipped",
    line: "Llama 2, Qwen3 and Gemma 3 in my own modules, with the official weights loaded.",
    figure: "",
    undone: "",
    period: "June 2025 to August 2026",
    stack: ["Python", "PyTorch"],
    repo: "https://github.com/Atharv-3105/Language_Model_Implementations",
  },
  {
    slug: "vq-vae",
    name: "VQ-VAE",
    lane: "ml",
    state: "shipped",
    line: "A vector-quantised autoencoder from scratch, and the shape bug that came with it.",
    figure: "",
    undone: "",
    period: "August 2025",
    stack: ["Python", "PyTorch"],
    repo: "https://github.com/Atharv-3105/VQ-VAE",
  },
  {
    slug: "social-music-graph",
    name: "Social Music Graph",
    lane: "both",
    state: "shipped",
    line: "Music recommendations on Neo4j from a Go API, with a GraphSAGE model trained offline.",
    figure: "",
    undone: "",
    period: "February to March 2026",
    stack: ["Go", "Neo4j", "PyTorch Geometric"],
    repo: "https://github.com/Atharv-3105/Social_Music_Graph",
  },
  {
    slug: "finance-agentic-rag",
    name: "Finance Agentic RAG",
    lane: "ml",
    state: "shipped",
    line: "A multi-agent pipeline for financial questions: retrieval, market data, news, risk and a fact check.",
    figure: "",
    undone: "",
    period: "January 2026",
    stack: ["Python", "FastAPI"],
    repo: "https://github.com/Atharv-3105/Finance_AgenticRAG",
  },
];

export const flagships = projects.filter((p) => p.page);
export const building = projects.filter((p) => p.state === "building");
export const more = projects.filter((p) => !p.page && p.state !== "building");
export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

// Everything about the person and the site that is not a project or a post.
// Edit freely. Keep every claim here checkable against a repo or a post.

export const site = {
  name: "Atharva Dwivedi",
  firstName: "Atharva",
  role: "Backend & AI/ML engineer.",
  /** The line under the name on the home page, and the default link-preview description. */
  tagline:
    "I build systems where Go services meet ML models, then write up what broke, so the next fresher doesn't lose the same week I did.",
  location: "India",
  email: "atharvdwivedi8@gmail.com",
  openTo: {
    roles: "Backend and AI/ML engineer roles",
    locations: ["Bengaluru", "Delhi NCR", "Mumbai", "remote"],
  },
  links: [
    { label: "GitHub", href: "https://github.com/Atharv-3105" },
    { label: "LinkedIn", href: "https://linkedin.com/in/atharv3105" },
    { label: "Hugging Face", href: "https://huggingface.co/Atharva31" },
    { label: "LeetCode", href: "https://leetcode.com/atharvdwivedi8" },
  ],
  /** Shown as chips on the home page. List only what a repo of yours uses. */
  stack: ["Go", "Python", "FastAPI", "PyTorch", "LangGraph", "RAG", "WebSockets", "Docker", "PostgreSQL", "Redis", "ChromaDB"],
  /** Newest first. `dates` and `where` are optional. */
  experience: [
    {
      role: "Associate Software Engineer",
      org: "Helionyex Solutions",
      dates: "June 2026 to now",
      where: "Remote",
      body: "Core modules for a cross-platform climate-data reception and processing system (Electron, React, TypeScript, PostgreSQL): auth and role-based access, a real-time data-quality validation engine with WMO-compliant QC rules, and secure IPC interfaces.",
    },
    {
      role: "Python and AI Trainer",
      org: "NimbleQ",
      dates: "",
      where: "",
      body: "Mentored 150+ educators on Python and generative AI fundamentals.",
    },
  ],
  education: [
    {
      role: "B.Tech, Artificial Intelligence and Machine Learning",
      org: "Dr. A. P. J. Abdul Kalam Technical University (AKTU)",
      dates: "2022 to 2026",
      where: "Lucknow",
      body: "",
    },
  ],
  fromScratch:
    "Transformer, LLaMA 2, ViT, DDPM, U-Net, GANs, VAE, PPO, SAC, TD3, DDPG, MHA, MLA, GQA, LoRA, Qwen, MoEs, DPO.",
  dsa: "600+ DSA problems on LeetCode",
  journal: {
    title: "The learning journal",
    intro:
      "Build logs from my projects: what I tried, what broke, and how I fixed it. Written for the next fresher who hits the same wall.",
    sections: {
      ml: {
        title: "WhatTheML",
        intro: "Models rebuilt from scratch, RAG, fine-tuning and RL: the ML side of the projects, failures included.",
      },
      backend: {
        title: "WhatTheBackend",
        intro: "Go services, concurrency, real-time systems and system design, written up as I hit the walls.",
      },
    },
  },
} as const;

export const about = {
  intro: [
    "I am an engineer based in India. I studied artificial intelligence and machine learning at AKTU and graduated in 2026.",
    "By day I am an Associate Software Engineer at Helionyex Solutions, where I work on software that receives and processes meteorological data. In the evenings I build the things on this site.",
    "I like the backend of AI systems more than the AI itself: the ingestion pipeline, the retrieval layer, the service that has to stay up. But I do not trust a system I cannot open, so I also build the models: a tokenizer, a transformer, a training loop, a KV cache.",
  ],
  phases: [
    {
      when: "Mid 2025",
      title: "Rebuild the foundations",
      body: "Transformer, Vision Transformer, Llama 2, BPE, LSTM, GANs, VQ-VAE, DQN, A3C, SAC. One notebook per idea, written from the paper.",
    },
    {
      when: "Late 2025 to early 2026",
      title: "Ship applications",
      body: "A run of RAG and multi-agent apps, several as hiring assignments. Fast to build, and where I first met the problem of a model inventing facts.",
    },
    {
      when: "2026",
      title: "Systems with a model inside",
      body: "Go services with Python sidecars: worker pools, WebSockets, call graphs, retries, rate limits. This is where most of my bugs came from, and most of my posts.",
    },
    {
      when: "Now",
      title: "Depth, and measurement",
      body: "A language model trained end to end. Inference techniques built one at a time on a laptop and timed. Reinforcement learning tested against real autoscaling baselines.",
    },
  ],
  habits: [
    {
      title: "Brick by brick",
      body: "I split a project into small pieces, each with a test that says when it is done. I write the test first and watch it fail.",
    },
    {
      title: "A laptop and free tiers",
      body: "No GPU at home and no cloud budget. Training runs on free Kaggle and Colab T4s, and language model calls go to free providers. The limits shape the design, and I have come to like that.",
    },
    {
      title: "Write down what broke",
      body: "Every project here lists what is not done. If a number is on this site, the repo or the post behind it shows how I got it.",
    },
  ],
} as const;

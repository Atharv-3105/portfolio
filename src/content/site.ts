// Everything about the person and the site that is not a project or a post.
// Edit freely. Keep every claim here checkable against a repo or a post.

export const site = {
  name: "Atharva Dwivedi",
  firstName: "Atharva",
  /** Used as the default page description and in link previews. */
  description:
    "I build the systems around models, and I measure what I claim. Go for the services, Python for the models.",
  headline: "I build the systems around models, and I measure what I claim.",
  lede: "Go for the services, Python for the models, and a habit of publishing the result I did not expect. Right now I am working on inference.",
  location: "Kanpur, India",
  email: "atharvdwivedi8@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Atharv-3105" },
    { label: "LinkedIn", href: "https://linkedin.com/in/atharv3105" },
    { label: "Hugging Face", href: "https://huggingface.co/Atharva31" },
    { label: "LeetCode", href: "https://leetcode.com/atharvdwivedi8" },
  ],
} as const;

export const about = {
  intro: [
    "I am an engineer in Kanpur, India. I studied artificial intelligence and machine learning at AKTU and graduated in 2026.",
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

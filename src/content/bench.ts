// The readings shown on the home page bench: what I expected against what I measured.
// Each one must come from a run I can point to. `href` is the write-up; leave it out
// while the write-up is not public and the bench will say so.

export type Reading = {
  lane: "ml" | "sys";
  expected: string;
  measured: string;
  what: string;
  why: string;
  href?: string;
};

export const readings: Reading[] = [
  {
    lane: "ml",
    expected: "9.68",
    measured: "340",
    what: "Loss at step 0, IndicSLM",
    why: "A uniform guess over 16,000 tokens should score ln(16000). Tied embeddings with PyTorch's default init pushed variance through ten layers instead.",
    href: "/writing/ml/indicslm-loss-340",
  },
  {
    lane: "ml",
    expected: "12 / 12",
    measured: "0 / 12",
    what: "Guard audit, first run, JobBot",
    why: "I tested my own anti-fabrication guards against real models. Four bugs made every case fail. After the fixes it was 12 of 12, with no invented skills in either run.",
    href: "/work/jobbot",
  },
  {
    lane: "sys",
    expected: "faster",
    measured: "2.7x slower",
    what: "An INT8 model at half the size",
    why: "Without a kernel that reads small numbers directly, the quantized model moves more memory per token, not less. Qwen3-0.6B on a laptop CPU.",
  },
  {
    lane: "ml",
    expected: "some",
    measured: "0 / 110",
    what: "Correct URLs my model produced",
    why: "It learned what an official link looks like long before it learned a real one. Two thirds had the right shape and a slug that does not exist.",
    href: "/work/indicslm",
  },
  {
    lane: "sys",
    expected: "3.0 s",
    measured: "0.4 s",
    what: "Time to first token, same words reordered",
    why: "Put the question last and the cached prefix is reused. Put it first and only five tokens match, so nothing is saved.",
  },
];

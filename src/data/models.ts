export interface ModelStudy {
  slug: string;
  name: string;
  publisher: string;
  architecture: string;
  artifact: string;
  platform: string;
  status: string;
  summary: string;
  href: string;
}

export const models: ModelStudy[] = [
  {
    slug: "kimi-linear-48b",
    name: "Kimi Linear 48B",
    publisher: "Moonshot AI",
    architecture: "Linear-attention hybrid MoE · 48B total / 3B active",
    artifact: "Q4_K_M GGUF",
    platform: "Apple M5 · 24 GB unified memory · CPU-only",
    status: "Mac streaming study",
    summary:
      "A 24 GB fanless Mac, an expert cache ladder, and the point where memory pressure eats the gain.",
    href: "/writing/kimi-linear-48b-on-a-24gb-mac/",
  },
  {
    slug: "qwen3-8-flash-next",
    name: "Qwen3.8 Flash-Next",
    publisher: "Qwen · experimental preview",
    architecture: "Hybrid attention · n-gram embedding · exact native HTP path",
    artifact: "Publisher checkpoint · three-phone shards",
    platform: "3 × OnePlus 11 · Ethernet switch · Qualcomm QNN/HTP",
    status: "Qualification study",
    summary:
      "Exactness first: a mapped-reader gain, a width-2 parity failure, and latency that remains interactive-only on paper.",
    href: "/writing/qwen3-8-flash-next-on-three-phones/",
  },
  {
    slug: "inkling-2-mini",
    name: "Inkling 2 Mini",
    publisher: "Thinking Machines Lab",
    architecture: "26.4B sparse MoE · 3.4B active · 5.4B effective per token",
    artifact: "IQ4_NL GGUF · local quantization",
    platform: "4 × OnePlus 11 · Ethernet switch · six threads per worker",
    status: "Four-phone study",
    summary:
      "A 26B MoE from Thinking Machines, tested on a four-phone Ethernet cluster; shared depth views, prefix reuse, and a separate look at speculative drafting.",
    href: "/writing/inkling-2-mini-on-four-phones/",
  },
  {
    slug: "qwen4-35b-a3b",
    name: "Qwen4-35B-A3B",
    publisher: "Qwen",
    architecture: "35B total / 3B active MoE",
    artifact: "Q4_K_M GGUF",
    platform: "4 × OnePlus 11 · Ethernet switch · Aeneas-led placement",
    status: "Capability study",
    summary:
      "A complete answer is not the same as a grounded answer. Speed, source adherence, and reasoning effort diverge.",
    href: "/writing/qwen4-35b-a3b-on-four-phones/",
  },
];

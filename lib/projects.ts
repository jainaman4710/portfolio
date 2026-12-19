export interface ProjectImpact {
  value: string
  label: string
}

export interface Project {
  id: string
  title: string
  categories: string[]
  // Optional shorter text for a category badge on this card. Filters keep the full name.
  categoryLabels?: Record<string, string>
  summary: string
  impact: ProjectImpact[]
  tools: string[]
  thumbnail?: string
  // Flat background colour of the thumbnail image, so the frame blends with it
  thumbnailBg?: string
  href: string
}

// Filter labels (Title Case). A project can carry more than one.
// Merged from 8 to 6: Market Research -> Research, Business Analytics + SQL Analytics -> Analytics,
// Business Strategy -> Strategy. Product Management and Product Development stay separate.
export const CATEGORY_ORDER = [
  "Research",
  "Product Management",
  "Analytics",
  "Product Development",
  "ML/DL",
  "Strategy",
]

const thumbnailPath = (file: string) => `/projects/thumbnails/${file}`

export const projects: Project[] = [
  {
    id: "vr-adoption",
    title: "VR Adoption Divergence: B2B vs B2C",
    categories: ["Research"],
    summary:
      "Investigated and analysed the underlying factors behind VR adoption divergence between B2B and B2C market via survey and case studies",
    impact: [
      { value: "42.6%", label: "variance explained, 144-person survey" },
      { value: "3", label: "case studies on B2B vs B2C purchasing decisions" },
      { value: "3", label: "case studies on supplier marketing strategy" },
    ],
    tools: ["Modified UTAUT2", "SEM", "ANOVA", "R"],
    thumbnail: thumbnailPath("vr-adoption-divergence-thumbnail-cropped.png"),
    thumbnailBg: "#EAF1FD",
    href: "/projects/vr-adoption",
  },
  {
    id: "hospitality-revenue",
    title: "Revenue Leakage Diagnosis for a Hotel Chain",
    categories: ["Analytics"],
    summary:
      "Found and sized revenue leakage across a 25-hotel chain, then back-tested a cancellation policy and dynamic pricing.",
    impact: [
      { value: "134,590", label: "bookings, 25 hotels" },
      { value: "+12.55%", label: "from dynamic pricing" },
      { value: "+7.65%", label: "from cancellation policy" },
    ],
    tools: ["Python", "pandas", "matplotlib", "seaborn"],
    thumbnail: thumbnailPath("hospitality-revenue-optimization-thumbnail.png"),
    thumbnailBg: "#FAF7F2",
    href: "/projects/hospitality-revenue",
  },
  {
    id: "ipl-player-analysis",
    title: "IPL Player Evaluation Dashboard",
    categories: ["Analytics", "Product Development"],
    summary:
      "Built a dashboard and a custom metric to analyse the performance of any player involved in IPL 2025 and 2026.",
    impact: [
      { value: "315", label: "players analysed" },
      { value: "397", label: "highest SAV, V Suryavanshi, 2026" },
      { value: "7", label: "separate axes" },
    ],
    tools: ["PostgreSQL", "Evidence.dev", "Cloudflare"],
    thumbnail: thumbnailPath("ipl-thumbnail-cropped.png"),
    thumbnailBg: "#EAF0FA",
    href: "/projects/ipl-player-analysis",
  },
  {
    id: "autoencoder",
    title: "Autoencoder for Topology Optimization",
    categories: ["ML/DL"],
    summary:
      "Trained a convolutional autoencoder to predict optimal 2D layouts from loads and supports, as a fast FEM surrogate.",
    impact: [
      { value: "74.1%", label: "Test Dice" },
      { value: "~30K", label: "FEM samples" },
      { value: "8,192", label: "Latent dimensions" },
    ],
    tools: ["TensorFlow", "Keras", "Autoencoder", "Dice Loss"],
    thumbnail: thumbnailPath("autoencoder-thumbnail-cropped.png"),
    thumbnailBg: "#EFE9FB",
    href: "/projects/autoencoder",
  },
  {
    id: "gnn-eta-prediction",
    title: "Graph Intelligence for Delivery ETAs",
    categories: ["ML/DL"],
    summary:
      "Built a graph attention model that treats Delhivery’s logistics network as a graph of hubs and corridors to predict delivery delays across all 1,639 hubs.",
    impact: [
      { value: "52.57%", label: "Hit Rate@15%" },
      { value: "21.1%", label: "MAPE" },
      { value: "2,750", label: "Graph size (corridors)" },
    ],
    tools: ["PyTorch Geometric", "GATv2", "NetworkX", "Streamlit"],
    thumbnail: thumbnailPath("graph-eta-prediction-thumbnail-cropped.png"),
    thumbnailBg: "#F8FAFC",
    href: "/projects/gnn-eta-prediction",
  },
  {
    id: "promptassist",
    title: "PromptAssist: 0-1 AI Prompt Enhancement Product",
    categories: ["Product Management", "Product Development"],
    categoryLabels: { "Product Management": "PM" },
    summary:
      "Built a Chrome extension for ChatGPT, Gemini and Claude that audits a prompt across 12 fields, applies only the fixes it flags, checks its own work, and asks before writing back. I defined the product and designed the evaluation.",
    impact: [
      { value: "92.1%", label: "Field-level audit accuracy" },
      { value: "0.91", label: "Macro F1, 5 flags" },
      { value: "832", label: "Labelled prompts" },
    ],
    tools: ["Gemini API", "Chrome MV3", "Eval harness"],
    thumbnail: thumbnailPath("promptassist-pipeline-thumbnail-cropped.png"),
    thumbnailBg: "#E8EFFC",
    href: "/projects/promptassist",
  },
  {
    id: "amorist-perfumes",
    title: "Scaling Desire: Amorist Perfumes",
    categories: ["Strategy"],
    summary:
      "Diagnosed a discount-dependent D2C fragrance brand and planned a 3-year rebuild of pricing, portfolio and retention.",
    impact: [
      { value: "75%", label: "Target gross margin by Year 3, up from 70%" },
      { value: "₹1,100", label: "Target order value, up from ₹750" },
      { value: "3.85:1", label: "Target LTV:CAC by Year 3, up from 1.49:1" },
    ],
    tools: ["Unit economics", "LTV:CAC model", "Oliver loyalty model", "Pricing architecture"],
    thumbnail: thumbnailPath("amorist-thumbnail.png"),
    thumbnailBg: "#F3F4F6",
    href: "/projects/amorist-perfumes",
  },
  {
    id: "electromart-analytics",
    title: "ElectroMart Budget Optimisation",
    categories: ["Analytics"],
    summary:
      "Reallocated an electronics retailer’s fixed ₹846 Cr marketing budget across 9 channels to lift projected revenue.",
    impact: [
      { value: "₹1,094 Cr", label: "projected revenue, up from ₹404 Cr" },
      { value: "0.968", label: "R² of Ridge revenue model" },
      { value: "1.65M", label: "order records analysed" },
    ],
    tools: ["Python", "Ridge regression", "Gradient ascent", "dCor"],
    thumbnail: thumbnailPath("electromart-budget-optimisation-thumbnail-cropped.png"),
    thumbnailBg: "#F3F5F7",
    href: "/projects/electromart-analytics",
  },
  {
    id: "ethical-supply-chain",
    title: "Ethical Supply Chain in Electronics",
    categories: ["Research", "Strategy"],
    summary:
      "Mapped ethical and carbon risks across six electronics supply chain stages and proposed five fix areas.",
    impact: [
      { value: "+35.4%", label: "Projected green fund uplift by 2029" },
      { value: "6", label: "Supply chain stages mapped for risk" },
      { value: "6", label: "Companies benchmarked across sectors" },
    ],
    tools: ["Benchmarking", "LCA", "Policy design", "Chart.js"],
    thumbnail: thumbnailPath("ethical-supply-chain-electronics-thumbnail.png"),
    thumbnailBg: "#F2F7EE",
    href: "/projects/ethical-supply-chain",
  },
  {
    id: "linguafly-roadmap",
    title: "LinguaFly Product Roadmap",
    categories: ["Product Management"],
    summary:
      "Planned the MVP for a language-learning app, from competitor gaps and user research to a prioritised, risk-checked 90-day roadmap.",
    impact: [
      { value: "1.32M", label: "students abroad, target market" },
      { value: "4", label: "competitors mapped with full BMC" },
      { value: "6", label: "delivery risks rated and mitigated" },
    ],
    tools: ["RICE", "MoSCoW", "Business Model Canvas"],
    thumbnail: thumbnailPath("linguafly-roadmap-thumbnail-cropped.png"),
    thumbnailBg: "#F5F2EC",
    href: "/projects/linguafly-roadmap",
  },
  {
    id: "mirage-boredom",
    title: "Mirage: Bringing Boredom Back",
    categories: ["Product Development"],
    summary:
      "Designed a smart mirror that makes room for boredom, replacing the reflex to scroll with calm visuals that let the mind wander.",
    impact: [
      { value: "6", label: "states in the mirror's behaviour" },
      { value: "2", label: "settings: private and shared spaces" },
      { value: "25 s", label: "of stillness before visuals fade in" },
    ],
    tools: ["Concept design", "Storyboarding"],
    thumbnail: thumbnailPath("mirage-thumbnail-cropped.png"),
    thumbnailBg: "#F7F4F0",
    href: "/projects/mirage-boredom",
  },
  {
    id: "nykaa-teardown",
    title: "Nykaa Product Teardown",
    categories: ["Product Management", "Research"],
    summary:
      "Mapped where Nykaa loses users between first order and repeat purchase, and ranked four product fixes to win them back.",
    impact: [
      { value: "1,768", label: "Play Store reviews analysed" },
      { value: "+20%", label: "target MAU, to 42M" },
      { value: "75.8", label: "top RICE score of 4 fixes" },
    ],
    tools: ["Root cause", "MoSCoW", "RICE"],
    thumbnail: thumbnailPath("nykaa-teardown-thumbnail-cropped.png"),
    thumbnailBg: "#F7F5F3",
    href: "/projects/nykaa-teardown",
  },
]

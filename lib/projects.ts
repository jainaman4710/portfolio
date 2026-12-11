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
export const CATEGORY_ORDER = [
  "Research",
  "Product Management",
  "Business Analytics",
  "Product Development",
  "Market Research",
  "ML/DL",
  "Business Strategy",
  "SQL Analytics",
]

const thumbnailPath = (file: string) => `/projects/thumbnails/${file}`

export const projects: Project[] = [
  {
    id: "vr-adoption",
    title: "VR Adoption Divergence: B2B vs B2C",
    categories: ["Research", "Market Research"],
    summary:
      "Investigated why enterprise VR adoption grows while consumer VR stalls, across consumers, technologies and producers.",
    impact: [
      { value: "144", label: "Respondents" },
      { value: "42.6%", label: "Variance explained" },
      { value: "+0.331", label: "Price Value effect" },
    ],
    tools: ["Modified UTAUT2", "SEM", "ANOVA", "R"],
    thumbnail: thumbnailPath("vr-adoption-divergence-thumbnail.png"),
    thumbnailBg: "#EAF1FD",
    href: "/projects/vr_adoption_btp.html",
  },
  {
    id: "hospitality-revenue",
    title: "Hotel Revenue Leakage and Pricing",
    categories: ["Business Analytics"],
    summary:
      "Found and sized revenue leakage across a 25-hotel chain, then back-tested a cancellation policy and dynamic pricing.",
    impact: [
      { value: "+20.86%", label: "back-tested uplift, both levers" },
      { value: "+12.55%", label: "from dynamic pricing" },
      { value: "134,590", label: "bookings, 25 hotels" },
    ],
    tools: ["Python", "pandas", "matplotlib", "seaborn"],
    thumbnail: thumbnailPath("hospitality-revenue-optimization-thumbnail.png"),
    thumbnailBg: "#FAF7F2",
    href: "/projects/hospitality-revenue",
  },
  {
    id: "customer-loyalty-analytics",
    title: "Customer Loyalty and Demand Analytics",
    categories: ["Business Analytics", "SQL Analytics"],
    summary:
      "Built a weighted loyalty score on 3,900 retail customers to separate organic demand from discount-driven states.",
    impact: [
      { value: "3,900", label: "Customers" },
      { value: "1,938", label: "High-value" },
      { value: "4 of 50", label: "Discount-led states" },
    ],
    tools: ["Python", "SQL", "Power BI"],
    thumbnail: thumbnailPath("customer-loyalty-thumbnail.png"),
    thumbnailBg: "#E1F5EE",
    href: "/projects/customer_loyalty_portfolio.html",
  },
  {
    id: "ipl-player-analysis",
    title: "IPL Pre-Auction Player Evaluation",
    categories: ["SQL Analytics", "Product Development"],
    summary:
      "Built a pre-auction tool that helps decide whether to retain, release or bid on an IPL player, from ball-by-ball data.",
    impact: [
      { value: "34,812", label: "Deliveries analysed" },
      { value: "7", label: "Independent axes" },
      { value: "24", label: "SQL metric views" },
    ],
    tools: ["PostgreSQL", "Evidence.dev", "Cloudflare"],
    thumbnail: thumbnailPath("ipl-thumbnail.png"),
    thumbnailBg: "#EAF0FA",
    href: "/projects/ipl_player_analysis.html",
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
    thumbnail: thumbnailPath("autoencoder-thumbnail.png"),
    thumbnailBg: "#EFE9FB",
    href: "/projects/autoencoder_report.html",
  },
  {
    id: "gnn-eta-prediction",
    title: "Graph-Based ETA Prediction",
    categories: ["ML/DL"],
    summary:
      "Built a graph attention model to predict Delhivery delivery delays across a 1,639-hub logistics network.",
    impact: [
      { value: "91.6%", label: "ETAs within 50% (XGBoost 72.8%)" },
      { value: "21.1%", label: "MAPE, down from 41.8% for XGBoost" },
      { value: "1,639", label: "hubs and 2,750 corridors modelled" },
    ],
    tools: ["PyTorch Geometric", "GATv2", "NetworkX", "Streamlit"],
    thumbnail: thumbnailPath("graph-eta-prediction-thumbnail.png"),
    thumbnailBg: "#F8FAFC",
    href: "/projects/GNN_ETA_prediction.html",
  },
  {
    id: "promptassist",
    title: "PromptAssist",
    categories: ["Product Management", "Product Development"],
    categoryLabels: { "Product Management": "PM" },
    summary:
      "Built a Chrome extension that audits a rough prompt, fixes only what it finds, and asks before rewriting.",
    impact: [
      { value: "92.1%", label: "Audit accuracy" },
      { value: "0.91", label: "Macro F1, 5 flags" },
      { value: "832", label: "Labelled prompts" },
    ],
    tools: ["Gemini API", "Chrome MV3", "Eval harness"],
    thumbnail: thumbnailPath("promptassist-pipeline-thumbnail.png"),
    thumbnailBg: "#E8EFFC",
    href: "/projects/promptassist_case_study.html",
  },
  {
    id: "amorist-perfumes",
    title: "Scaling Desire: Amorist Perfumes",
    categories: ["Business Strategy"],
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
    href: "/projects/amorist_case_study.html",
  },
  {
    id: "credit-card-fraud",
    title: "Credit Card Fraud Detection",
    categories: ["ML/DL"],
    summary:
      "Compared fraud classifiers on SMOTE-balanced card transaction data to find the best detector for rare fraud.",
    impact: [
      { value: "0.99998", label: "XGBoost test AUC" },
      { value: "8", label: "engineered feature groups" },
      { value: "14", label: "top features selected" },
    ],
    tools: ["XGBoost", "SMOTE", "Keras", "Feature engineering"],
    thumbnail: thumbnailPath("credit-card-fraud-detection-thumbnail.png"),
    thumbnailBg: "#F4F6FA",
    href: "/projects/credit_card_fraud_dashboard.html",
  },
  {
    id: "electromart-analytics",
    title: "ElectroMart Budget Optimisation",
    categories: ["Business Analytics"],
    summary:
      "Reallocated an electronics retailer’s fixed ₹846 Cr marketing budget across 9 channels to lift projected revenue.",
    impact: [
      { value: "₹1,094 Cr", label: "projected revenue, up from ₹404 Cr" },
      { value: "0.968", label: "R² of Ridge revenue model" },
      { value: "1.65M", label: "order records analysed" },
    ],
    tools: ["Python", "Ridge regression", "Gradient ascent", "dCor"],
    thumbnail: thumbnailPath("electromart-budget-optimisation-thumbnail.png"),
    thumbnailBg: "#F3F5F7",
    href: "/projects/electromart_dashboard.html",
  },
  {
    id: "ethical-supply-chain",
    title: "Ethical Supply Chain in Electronics",
    categories: ["Research", "Business Strategy"],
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
    href: "/projects/ethical_supply_chain_dashboard.html",
  },
  {
    id: "fitpass-engagement",
    title: "FITPASS User Engagement Strategy",
    categories: ["Product Management"],
    summary:
      "Planned how FITPASS can keep users coming back, fixing generic plans, no community and a costly first step.",
    impact: [
      { value: "+35%", label: "6-month user growth target" },
      { value: "4.5K–7.5K", label: "est. downloads per challenge" },
      { value: "5", label: "features ranked using RICE" },
    ],
    tools: ["User personas", "MoSCoW", "RICE", "Go-to-market"],
    thumbnail: thumbnailPath("fitpass-engagement-thumbnail.png"),
    thumbnailBg: "#F7F8FA",
    href: "/projects/fitpass_dashboard.html",
  },
  {
    id: "linguafly-roadmap",
    title: "LinguaFly Product Roadmap",
    categories: ["Product Management"],
    summary:
      "Planned a 90-day MVP roadmap for a language app that fast-tracks Indian students heading abroad on a deadline.",
    impact: [
      { value: "1.32M", label: "Indian students abroad, sizing the market" },
      { value: "4", label: "competitors mapped with full BMC" },
      { value: "90 days", label: "planned from kickoff to MVP launch" },
    ],
    tools: ["RICE", "MoSCoW", "Business Model Canvas"],
    thumbnail: thumbnailPath("linguafly-roadmap-thumbnail.png"),
    thumbnailBg: "#F5F2EC",
    href: "/projects/linguafly-casestudy.html",
  },
  {
    id: "mirage-boredom",
    title: "Mirage: Bringing Boredom Back",
    categories: ["Product Development"],
    summary:
      "Designed a smart mirror that turns idle moments into calm visuals, plus its rollout plan and success metrics.",
    impact: [
      { value: "2", label: "product variants: home and public spaces" },
      { value: "24 mo", label: "phased go-to-market plan" },
      { value: "₹15K", label: "est. unit cost, home variant" },
    ],
    tools: ["Product design", "GTM", "Metrics", "Pi + ToF"],
    thumbnail: thumbnailPath("mirage-thumbnail.png"),
    thumbnailBg: "#F7F4F0",
    href: "/projects/mirage_dashboard.html",
  },
  {
    id: "nykaa-teardown",
    title: "Nykaa Product Teardown",
    categories: ["Product Management", "Market Research"],
    summary:
      "Analysed 1,768 Nykaa Play Store reviews to find why users do not return and ranked four product fixes by RICE.",
    impact: [
      { value: "1,768", label: "Play Store reviews analysed" },
      { value: "46.7%", label: "of reviews negative" },
      { value: "75.8", label: "top RICE score of 4 fixes" },
    ],
    tools: ["TextBlob", "Root cause", "MoSCoW", "RICE"],
    thumbnail: thumbnailPath("nykaa-teardown-thumbnail.png"),
    thumbnailBg: "#F7F5F3",
    href: "/projects/nykaa_dashboard.html",
  },
  {
    id: "tata-neu-teardown",
    title: "Tata Neu Super App Teardown",
    categories: ["Product Management", "Market Research"],
    summary:
      "Redesigned Tata Neu's homepage and grocery flow to fix discoverability and personalisation gaps in the super app.",
    impact: [
      { value: "25%", label: "fewer grocery steps (proposed)" },
      { value: "1,301", label: "Play Store reviews analysed" },
      { value: "55%", label: "felt personalisation was lacking" },
    ],
    tools: ["Survey", "Review analysis", "Wireframes", "RICE"],
    thumbnail: thumbnailPath("tata-neu-teardown-thumbnail.png"),
    thumbnailBg: "#F4F2FA",
    href: "/projects/tata_neu_dashboard.html",
  },
]

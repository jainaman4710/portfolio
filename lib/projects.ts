export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  categories: string[]
  stats: { label: string; value: string }[]
  href: string
}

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

export const projects: Project[] = [
  {
    id: "vr-adoption",
    title: "VR Adoption Divergence",
    subtitle: "Bachelor Thesis Project, 2025-26",
    description:
      "A mixed-methods investigation into why enterprise VR adoption accelerates at 24-34% CAGR while consumer headset shipments contract, combining survey analysis, cross-technology case studies, and producer strategy analysis.",
    tags: ["Market Analysis", "B2B vs B2C", "Trend Analysis", "Research"],
    categories: ["Research", "Market Research"],
    stats: [
      { label: "Enterprise CAGR", value: "24-34%" },
      { label: "Consumer trend", value: "Contracting" },
      { label: "Project type", value: "BTP" },
    ],
    href: "/projects/vr_adoption_btp.html",
  },
  {
    id: "hospitality-revenue",
    title: "Hospitality Revenue Optimization",
    subtitle: "Data Analysis Project",
    description:
      "A data-driven investigation into booking behavior, cancellation patterns, and dynamic pricing across a 25-property hotel chain, identifying and quantifying revenue leakage opportunities.",
    tags: ["Revenue Analytics", "Python", "Dynamic Pricing", "EDA"],
    categories: ["Business Analytics"],
    stats: [
      { label: "Transactions", value: "134,590" },
      { label: "Revenue uplift", value: "+20.86%" },
      { label: "Properties", value: "25" },
    ],
    href: "/projects/hospitality_revenue_report.html",
  },
  {
    id: "customer-loyalty-analytics",
    title: "Customer Loyalty and Demand Analytics",
    subtitle: "Data Analytics Project \u00b7 Loyalty scoring, SQL and Power BI",
    description:
      "A loyalty scoring model, a set of SQL views and a Power BI founder dashboard built on 3,900 retail customers, showing who the best customers are and where promotions can be pulled back safely.",
    tags: ["Python", "SQL Server", "Power BI", "Feature Engineering"],
    categories: ["Business Analytics", "SQL Analytics"],
    stats: [
      { label: "Customers", value: "3,900" },
      { label: "SQL views", value: "15" },
      { label: "Dashboard pages", value: "5" },
    ],
    href: "/projects/customer_loyalty_portfolio.html",
  },
  {
    id: "ipl-player-analysis",
    title: "IPL Player Performance Analysis",
    subtitle: "Sports analytics \u00b7 Personal project \u00b7 IPL 2025 and 2026",
    description:
      "Two seasons of ball-by-ball data turned into seven independent ways to look at a player, with all logic in SQL views and a live dashboard, and deliberately no single blended rating.",
    tags: ["SQL", "Postgres", "Evidence.dev", "Dashboard Design"],
    categories: ["SQL Analytics", "Product Development"],
    stats: [
      { label: "Deliveries", value: "34,812" },
      { label: "Evaluation axes", value: "7" },
      { label: "SQL views", value: "24" },
    ],
    href: "/projects/ipl_player_analysis.html",
  },
  {
    id: "autoencoder",
    title: "Convolutional Autoencoder for Topology Optimization",
    subtitle: "Deep Learning Project",
    description:
      "A convolutional autoencoder trained as a supervised surrogate model to predict structurally optimal material distributions, replacing expensive physics solvers with millisecond-scale neural inference.",
    tags: ["Deep Learning", "TensorFlow", "CAE", "Supervised Learning"],
    categories: ["ML/DL"],
    stats: [
      { label: "Accuracy", value: "74.2%" },
      { label: "Training samples", value: "30K" },
      { label: "Inference", value: "<100ms" },
    ],
    href: "/projects/autoencoder_report.html",
  },
  {
    id: "gnn-eta-prediction",
    title: "Graph-Based ETA Prediction",
    subtitle: "Delhivery Network Intelligence",
    description:
      "Modelling Delhivery's logistics network as a directed graph of 1,639 facilities and 2,750 corridors, using a Spatio-Temporal Graph Attention Network to predict delivery delay factors and improve ETA accuracy.",
    tags: ["GNN", "Graph Attention", "Logistics", "Python"],
    categories: ["ML/DL"],
    stats: [
      { label: "MAE improvement", value: "38.96%" },
      { label: "Hit rate @15%", value: "52.57%" },
      { label: "Network facilities", value: "1,639" },
    ],
    href: "/projects/GNN_ETA_prediction.html",
  },
  {
    id: "promptassist",
    title: "PromptAssist",
    subtitle: "Chrome extension \u00b7 Personal project \u00b7 Aug\u2013Oct 2026",
    description:
      "A Chrome extension that audits a rough prompt, fixes only what the audit finds, checks its own work, and asks before writing anything back into ChatGPT, Gemini or Claude, backed by a hand-labelled evaluation.",
    tags: ["Chrome Extension", "Gemini API", "Python", "Evaluation"],
    categories: ["Product Management", "Product Development"],
    stats: [
      { label: "Audit accuracy", value: "92.1%" },
      { label: "Labelled prompts", value: "832" },
      { label: "Evaluation runs", value: "9" },
    ],
    href: "/projects/promptassist_case_study.html",
  },
  {
    id: "amorist-perfumes",
    title: "Amorist Perfumes",
    subtitle: "General Championship Case Study 2026",
    description:
      "A 3-year D2C growth strategy for a mid-premium fragrance brand, moving from discount-driven acquisition toward durable brand equity, defensible pricing, and LTV-compounding retention in India's fastest-growing fragrance segment.",
    tags: ["D2C Strategy", "Brand Equity", "LTV:CAC", "GTM"],
    categories: ["Business Strategy"],
    stats: [
      { label: "Perfume market (India)", value: "$1.25B" },
      { label: "Mid-Premium CAGR", value: "18-20%" },
      { label: "Target LTV:CAC", value: "3.85:1" },
    ],
    href: "/projects/amorist_case_study.html",
  },
  {
    id: "credit-card-fraud",
    title: "Credit Card Fraud Detection",
    subtitle: "ML Dashboard",
    description:
      "Comparing four classifiers on simulated transaction data across EDA, feature engineering, SMOTE class-balancing, and ROC evaluation to detect fraudulent credit card activity.",
    tags: ["Classification", "SMOTE", "scikit-learn", "EDA"],
    categories: ["ML/DL"],
    stats: [
      { label: "Raw transactions", value: "555K" },
      { label: "Period", value: "2019-2020" },
      { label: "Models compared", value: "4" },
    ],
    href: "/projects/credit_card_fraud_dashboard.html",
  },
  {
    id: "electromart-analytics",
    title: "ElectroMart Marketing Analytics",
    subtitle: "General Championship Data Analytics 2025 \u00b7 Gold Medal",
    description:
      "A full-stack data science case study for an Ontario-based e-commerce firm spanning EDA of 1.65M order records, KPI architecture, Ridge Regression with hypothesis testing, and gradient-ascent budget optimisation across 9 marketing channels.",
    tags: ["Ridge Regression", "Budget Optimisation", "Hypothesis Testing", "KPI Design"],
    categories: ["Business Analytics"],
    stats: [
      { label: "Ridge R\u00b2", value: "0.968" },
      { label: "Optimised ROI", value: "+128%" },
      { label: "Order records", value: "1.65M" },
    ],
    href: "/projects/electromart_dashboard.html",
  },
  {
    id: "ethical-supply-chain",
    title: "Ethical Supply Chain in Electronics",
    subtitle: "Portfolio Case Study",
    description:
      "A deep-dive into the environmental, social, and governance challenges embedded in the global electronics supply chain, tracing an iPhone 13's supply network across 50+ countries and proposing policy, tech, and operational solutions.",
    tags: ["ESG", "Supply Chain", "Sustainability", "Policy"],
    categories: ["Research", "Business Strategy"],
    stats: [
      { label: "Forced labour (2022)", value: "28Mn people" },
      { label: "Emissions from semis", value: "37%" },
      { label: "CO2 per iPhone", value: "64kg" },
    ],
    href: "/projects/ethical_supply_chain_dashboard.html",
  },
  {
    id: "fitpass-engagement",
    title: "FITPASS: Engagement & Retention Strategy",
    subtitle: "Product Management Competition",
    description:
      "A strategy to improve user engagement and stickiness for India's largest fitness network, using mobile technology to strengthen retention, personalisation, and community features.",
    tags: ["Retention Strategy", "Personalisation", "Mobile", "GTM"],
    categories: ["Product Management"],
    stats: [
      { label: "Downloads", value: "6M+" },
      { label: "Gym partners", value: "8,100+" },
      { label: "Annual revenue FY23", value: "\u20b929Cr" },
    ],
    href: "/projects/fitpass_dashboard.html",
  },
  {
    id: "linguafly-roadmap",
    title: "LinguaFly Product Roadmap",
    subtitle: "Product Roadmap Case Study",
    description:
      "A product roadmap for a language-learning app targeting Indian students headed abroad and domestic learners bridging the English communication gap, taking the product from vision to MVP in 90 days.",
    tags: ["Product Roadmap", "MVP Planning", "Competitive Analysis"],
    categories: ["Product Management"],
    stats: [
      { label: "Launch languages", value: "2" },
      { label: "Competitors analysed", value: "4" },
      { label: "Days to MVP", value: "90" },
    ],
    href: "/projects/linguafly-casestudy.html",
  },
  {
    id: "mirage-boredom",
    title: "Mirage: Bringing Boredom Back",
    subtitle: "Product Design Challenge",
    description:
      "A product concept addressing the disappearance of idle, unstructured time in an always-on digital environment, and its cost to creativity and deep thought.",
    tags: ["Product Concept", "Behavioural Design"],
    categories: ["Product Development"],
    stats: [
      { label: "Daily screen time", value: "400 min" },
      { label: "Social media time", value: "151 min" },
    ],
    href: "/projects/mirage_dashboard.html",
  },
  {
    id: "nykaa-teardown",
    title: "Nykaa Engagement Gap Teardown",
    subtitle: "Product Teardown Season 12 \u00b7 Product Space",
    description:
      "A root-cause analysis of Nykaa's user retention problem, built on 1,768 analysed Play Store reviews, identifying three structural drivers of churn across onboarding, loyalty design, and app engagement.",
    tags: ["Product Teardown", "Root Cause Analysis", "Retention"],
    categories: ["Product Management", "Market Research"],
    stats: [
      { label: "Market share", value: "30%" },
      { label: "Monthly active users", value: "35M" },
      { label: "Reviews analysed", value: "1,768" },
    ],
    href: "/projects/nykaa_dashboard.html",
  },
  {
    id: "tata-neu-teardown",
    title: "Tata Neu Super App Teardown",
    subtitle: "Product Design Challenge \u00b7 ProductSpace",
    description:
      "A full product analysis of Tata Neu's Daily grocery category and homepage UX, grounded in a 38-person primary survey and 1,300+ Play Store reviews, proposing fixes for discoverability, checkout, and personalisation failures.",
    tags: ["Product Teardown", "UX Research", "Competitive Analysis"],
    categories: ["Product Management", "Market Research"],
    stats: [
      { label: "NeuPass members", value: "75M" },
      { label: "Super-App market share", value: "2%" },
      { label: "Reviews analysed", value: "1,300+" },
    ],
    href: "/projects/tata_neu_dashboard.html",
  },
]

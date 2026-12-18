// Phase data for the Objective 2 technology timelines. Each row: [phase, short label, years, title, summary].
export type Phase = readonly [string, string, string, string, string]
export const PHASES: Record<"pc" | "ev" | "ai", Phase[]> = {
 "pc": [
  [
   "Phase 0",
   "Institutional Era",
   "1950-1974",
   "Centralised Institutional Ownership",
   "Computing existed exclusively as capital-intensive institutional infrastructure. IBM System/360 (1964, ~USD 5B development cost) commanded 70% of the global installed base. The consumer market was non-existent: computers were “Electronic Brains” with zero perceived personal utility and no B2C purchasing mechanisms of any kind."
  ],
  [
   "Phase 1",
   "Hobbyist Genesis",
   "1975-1980",
   "Fragmentation and Hobbyist Genesis",
   "Intel 8080 enabled radical miniaturisation. Altair 8800 (1975, USD 439) received 4,000 orders against a 200-unit break-even expectation. The “1977 Trinity” (Apple II, Commodore PET, TRS-80) established that ordinary individuals would purchase computing if friction was sufficiently reduced. First “Shadow IT” instances appeared: engineers buying Apple IIs with petty cash to escape mainframe queues."
  ],
  [
   "Phase 2",
   "ROI Pivot",
   "1981-1994",
   "Professional Standardisation: The ROI Pivot",
   "VisiCalc’s automatic recalculation eliminated manual recomputation: 200,000+ copies sold by 1982. CFOs could quantify the payback period in weeks. IBM’s 1981 entry (65,000 units in 4 months) provided the institutional legitimacy signal. This is the definitive B2B adoption trigger model: quantifiable ROI preceding and enabling scale. Enterprise VR deployments in training and safety currently mirror this exact phase."
  ],
  [
   "Phase 3",
   "Connected Utility",
   "1995-2010",
   "Connected Utility: The B2C Diffusion Trigger",
   "Windows 95 repositioned the PC from standalone productivity device to internet portal. Household penetration rose from 37% (1997) to 75% (2005), primarily through workplace familiarity creating social learning. Email network effects: the device only had value if the people you communicated with were also connected, creating compounding peer-driven adoption. This workplace-to-home spillover mechanism is precisely what consumer VR currently lacks."
  ],
  [
   "Phase 4",
   "Hybrid and Agentic",
   "2011 to Present",
   "The Hybrid and Agentic Era",
   "Hardware commoditisation moved value from devices to ecosystems, services and software, and the pandemic made the PC an indispensable utility. AI PCs with neural processing units emerged in 2024-2025 (about USD 50.68B, projected 42.8% CAGR to 2034). B2B buying shifted from CapEx to Device-as-a-Service, with on-device AI justified by privacy and compliance. B2C buying split into specialised uses (gaming, creation, professional work) driven by lifestyle and brand rather than necessity. Markets converged on similar devices but still diverge institutionally: enterprise procurement is tax-optimised and compliance-driven, consumer purchasing is emotion-driven."
  ]
 ],
 "ev": [
  [
   "Phase 0",
   "Shadow History",
   "Pre-1996",
   "The EV Shadow History",
   "EVs are not new. From the 1880s to the 1920s they competed with combustion engines and dominated urban transport, until Ford’s assembly line and cheap oil made them uncompetitive for most of the 20th century. The 1970s oil crisis renewed research, but mass adoption needed shifts in battery technology, manufacturing scale and policy that did not arrive until the late 1990s."
  ],
  [
   "Phase 1",
   "Regulatory Genesis",
   "1996-2010",
   "Commercial Genesis and Regulatory Catalyst",
   "The modern EV era began with regulatory mandate, not consumer demand. GM’s EV1 (USD 1B+ investment, 1,117 units produced, lease-only) was compliance infrastructure rather than a commercial product. Tesla’s Roadster (2008, USD 100,000+) established the first true B2C model: performance parity with premium ICE vehicles as a lifestyle statement. B2B adoption was exclusively compliance-driven; B2C was prestige-niche. Combined annual volumes below 2,000 units."
  ],
  [
   "Phase 2",
   "Subsidy Acceleration",
   "2010-2015",
   "Technology and Subsidy Acceleration",
   "Battery cost fell from ~USD 1,200/kWh (2010) to USD 137/kWh (2020), an 89% reduction over a decade. Government subsidies fundamentally altered the EV value proposition: MIT research confirmed direct rebates generated ~8% BEV registration increase per USD 1,000 of incentive. Tax credits showed weaker significance due to consumer time-discounting of deferred benefits. This is the subsidy-as-B2C-enabler model directly applicable to VR; absent a comparable national programme, VR lacks this demand compression mechanism."
  ],
  [
   "Phase 3",
   "Commercial Scaling",
   "2015-2022",
   "Commercial Scaling and Policy Integration",
   "Global EV sales: 6.75M in 2021 (doubled from 2020; 8.8% market share). B2B: TCO parity with regulatory certainty enabled large-scale fleet procurement. B2C: price premiums collapsed from 42% to 12%, 100+ viable models available, public fast-charging networks expanded to enable multi-state travel. Environmental and cost motivations merged into a single mainstream consumer motivation. US Inflation Reduction Act (2022) extended consumer tax credits through 2032."
  ],
  [
   "Phase 4",
   "Regulatory Dominance",
   "2022 to Present",
   "Infrastructure and Regulatory Dominance",
   "17M global EV sales in 2024 (22% of new vehicles). EU 2035 targets, UK 2030 ICE phase-out, China NEV targets at 45% penetration by 2025. B2B: regulatory timelines convert EV purchase from strategic option to compliance obligation: 87% of fleet owners plan electrification within 5 years. B2C: 400,000+ public charging ports globally. IRA subsidy expiry (September 2025) tested structural sustainability; immediate demand uncertainty confirmed ongoing B2C subsidy dependence."
  ]
 ],
 "ai": [
  [
   "Phase 0",
   "Research Era",
   "2017-2022",
   "The Research Era",
   "Transformers were invented in 2017, but commercial use stayed limited. GPT-3 (2020) was API-only at USD 0.02-0.06 per 1,000 tokens, which restricted it to enterprise and research. By 2022 about 42% of large enterprises were deploying AI, with another 40% exploring, but in specialised uses such as fraud detection and predictive maintenance. The consumer AI market was effectively zero."
  ],
  [
   "Phase 1",
   "Consumer Explosion",
   "Nov 2022 to Mar 2023",
   "Consumer Explosion: The Zero-Friction Effect",
   "OpenAI’s 30 November 2022 decision to release ChatGPT as a free, web-accessible application requiring only an email sign-up was the inflexion point. 1M users in 5 days; 100M users in 2 months, faster than any prior technology platform (TikTok took 9 months for equivalent reach). Enterprise was in reactive sandbox mode. B2C peer diffusion through schools, offices, and social media preceded any formal B2B evaluation or capital budgeting process. This directly inverted the traditional enterprise-then-consumer adoption sequence."
  ],
  [
   "Phase 2",
   "Enterprise Scaling",
   "2023-2024",
   "Enterprise Standardisation: ROI Quantification",
   "HBS research (2024) provided the definitive enterprise justification: 25.1% faster task completion, 30% customer service cost reduction, 47% sales productivity increase. ChatGPT Enterprise launched August 2023 with enhanced security and unlimited usage; enterprise customer base grew 10× within months. By end of Phase 2: 78% enterprise adoption, USD 37B enterprise AI market, fastest-scaling software category in history."
  ],
  [
   "Phase 3",
   "Plateau Divergence",
   "2024 to Present",
   "Enterprise Scaling vs. Consumer Plateau",
   "Enterprise: 78% adoption, 92% of Fortune 500, average investment USD 6.5M, but only 6% achieving 5%+ EBIT impact; 70-85% of AI projects failing to reach production. Consumer: 800M weekly active users but only 12% of US adults actively using the product; <2% premium subscription penetration despite strong retention. EU AI Act enforcement (August 2025: penalties up to €35M or 7% of global turnover) adding regulatory friction. The B2B bottleneck is now organisational capability and data quality, not technology availability."
  ]
 ]
}

/** Index of the phase that carries the "VR today" flag, per technology. */
export const VR_FLAG: Partial<Record<"pc" | "ev" | "ai", { at: number; text: string }>> = { pc: { at: 2, text: "Enterprise VR today" } }

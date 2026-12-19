import { ProjectPage } from "../project-page"
import { LinguaflyBehaviors } from "./client"
import "./linguafly.css"

export const linguaflyMeta = {
  title: "LinguaFly \u00b7 Product Roadmap \u00b7 Aman Tater",
  description: "Planned a 90-day MVP roadmap for a language app that fast-tracks Indian students heading abroad on a deadline.",
}

export function LinguaflyPage() {
  return (
    <ProjectPage className="pg-linguafly">
      <section className="lf-hero px-page-tight">
        <div>
          <h1 style={{ fontSize: "40px", maxWidth: "20ch", marginBottom: "16px" }}>
            <span>
              LinguaFly
            </span>
            : Product Roadmap Case Study
          </h1>
          <p className="lf-soft" style={{ maxWidth: "52ch", margin: "0" }}>
            A product roadmap for a language-learning app targeting Indian students heading abroad and
            college students bridging the English communication gap. From vision to MVP in 90 days.
          </p>
        </div>
        <div className="lf-card">
          <h3 style={{ fontSize: "20px", marginBottom: "16px" }}>
            At a Glance
          </h3>
          <div className="lf-row">
            <div>
              <div style={{ fontWeight: "600" }}>
                Languages at launch
              </div>
              <div className="lf-soft" style={{ fontSize: "14px" }}>
                English and Arabic · more planned for Q4
              </div>
            </div>
            <div className="lf-val">
              2
            </div>
          </div>
          <div className="lf-row">
            <div>
              <div style={{ fontWeight: "600" }}>
                Competitors analyzed in depth
              </div>
              <div className="lf-soft" style={{ fontSize: "14px" }}>
                Duolingo, Babbel, Cake, ELSA · full BMC
              </div>
            </div>
            <div className="lf-val">
              4
            </div>
          </div>
          <div className="lf-row">
            <div>
              <div style={{ fontWeight: "600" }}>
                User personas researched
              </div>
              <div className="lf-soft" style={{ fontSize: "14px" }}>
                Outbound student · domestic upskiller
              </div>
            </div>
            <div className="lf-val">
              2
            </div>
          </div>
          <div className="lf-row">
            <div>
              <div style={{ fontWeight: "600" }}>
                Features planned for MVP
              </div>
              <div className="lf-soft" style={{ fontSize: "14px" }}>
                Across all work streams
              </div>
            </div>
            <div className="lf-val">
              22
            </div>
          </div>
          <div className="lf-row">
            <div>
              <div style={{ fontWeight: "600" }}>
                Days to MVP public launch
              </div>
              <div className="lf-soft" style={{ fontSize: "14px" }}>
                From project kickoff
              </div>
            </div>
            <div className="lf-val">
              90
            </div>
          </div>
        </div>
      </section>
      <section className="lf-sec alt px-page-tight" id="vision">
        <h2>
          The North Star
        </h2>
        <p className="lf-lede">
          Every product starts with a clear articulation of what it is trying to achieve and who it
          serves. The vision defines the ultimate destination; the mission defines the path.
        </p>
        <div className="lf-grid2">
          <div className="lf-card">
            <h3 style={{ fontSize: "20px", marginBottom: "16px" }}>
              Vision Statement
            </h3>
            <p style={{ margin: "0" }}>
              To become the go-to language companion for
              {" "}
              <strong>
                students navigating new countries
              </strong>
              {" "}
              · empowering every learner to communicate confidently in any language, anywhere in the world.
            </p>
            <ul className="lf-chk">
              <li>
                Target audience defined
              </li>
              <li>
                Problem addressed
              </li>
              <li>
                Ultimate goal stated
              </li>
              <li>
                Concise, single sentence
              </li>
            </ul>
          </div>
          <div className="lf-card">
            <h3 style={{ fontSize: "20px", marginBottom: "16px" }}>
              Mission Statement
            </h3>
            <p style={{ margin: "0" }}>
              LinguaFly delivers
              {" "}
              <strong>
                fast, structured, and destination-aware
              </strong>
              {" "}
              language learning · helping students going abroad survive and thrive in a foreign-language
              environment, while helping domestic learners build
              {" "}
              <strong>
                systematic communication skills
              </strong>
              {" "}
              for academic and professional growth.
            </p>
            <ul className="lf-chk">
              <li>
                How vision is achieved
              </li>
              <li>
                Both segments covered
              </li>
              <li>
                Language-agnostic framing
              </li>
            </ul>
          </div>
        </div>
        <div className="lf-card" style={{ marginTop: "24px" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
            <div className="lf-ico">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" />
              </svg>
            </div>
            <h3 style={{ fontSize: "20px" }}>
              Core Product Insight
            </h3>
          </div>
          <p style={{ margin: "0 0 16px", maxWidth: "75ch" }}>
            <strong>
              1.32 million Indian students study abroad annually.
            </strong>
            {" "}
            Over 25% land in countries where neither English nor their native language is the daily medium.
            Most apps treat a student leaving in 8 weeks identically to a hobbyist with 2 years. LinguaFly’s
            differentiation is
            {" "}
            <strong>
              urgency-awareness and destination-specificity
            </strong>
            {" "}
            · a gap no competitor currently fills.
          </p>
          <h4 style={{ fontSize: "16px", margin: "24px 0 16px", fontWeight: "600" }}>
            Top Destinations for Indian Students Abroad (MEA Data, 2022)
          </h4>
          <div className="lf-bar">
            <span>
              USA
            </span>
            <i style={{ width: "100%" }}>
            </i>
            <span>
              4,65,791
            </span>
          </div>
          <div className="lf-bar">
            <span>
              Canada
            </span>
            <i style={{ width: "39.4%" }}>
            </i>
            <span>
              1,83,310
            </span>
          </div>
          <div className="lf-bar">
            <span>
              UAE ★
            </span>
            <i style={{ width: "35.2%" }}>
            </i>
            <span>
              1,64,000
            </span>
          </div>
          <div className="lf-bar">
            <span>
              Australia
            </span>
            <i style={{ width: "21.5%" }}>
            </i>
            <span>
              1,00,009
            </span>
          </div>
          <div className="lf-bar">
            <span>
              Saudi Arabia ★
            </span>
            <i style={{ width: "14.1%" }}>
            </i>
            <span>
              65,800
            </span>
          </div>
          <div className="lf-bar">
            <span>
              UK
            </span>
            <i style={{ width: "11.9%" }}>
            </i>
            <span>
              55,465
            </span>
          </div>
          <p style={{ fontSize: "14px", margin: "16px 0 0" }}>
            ★ Arabic-speaking nations (UAE + Saudi + Qatar + Oman) = ~335,350 students → primary language
            target for v1
          </p>
          <p className="lf-soft" style={{ fontSize: "13px", margin: "8px 0 0" }}>
            Source: Ministry of External Affairs, GOI · Annexure-I (2022) · Total Indian students abroad:
            13,24,954
          </p>
        </div>
      </section>
      <section className="lf-sec px-page-tight" id="personas">
        <h2>
          Who We’re Building For
        </h2>
        <p className="lf-lede">
          Two primary archetypes emerged from research: a time-pressured outbound student needing survival
          language fast, and a domestic upskiller who wants to close the English communication gap
          systematically.
        </p>
        <div className="lf-grid2">
          <div className="lf-card">
            <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
              <div className="lf-ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: "20px" }}>
                  Jaya, 23
                </h3>
                <div className="lf-soft" style={{ fontSize: "14px" }}>
                  B.Tech EE · IIT Kanpur → M.Sc Germany, RWTH Aachen
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
              <span className="lf-chip">
                Outbound Learner
              </span>
              <span className="lf-chip">
                Time-Constrained
              </span>
              <span className="lf-chip">
                High-Intent
              </span>
            </div>
            <p className="lf-soft" style={{ margin: "0 0 16px" }}>
              “I’m departing in two months. I just need to communicate with Germans · even if I stutter.”
            </p>
            <ul className="lf-bul">
              <li>
                Quick learner · needs fast-paced content, not slow curricula designed for hobbyists
              </li>
              <li>
                Goal: functional survival communication, not fluency · ordering food, asking directions,
                university registration
              </li>
              <li>
                Max 15–20 min/day due to final semester commitments before departure
              </li>
              <li>
                Anxious about navigating a fully German-speaking environment from day one
              </li>
            </ul>
            <p style={{ margin: "0", fontSize: "14px" }}>
              Represents the
              {" "}
              <strong>
                urgent, destination-specific
              </strong>
              {" "}
              core persona and the primary product justification
            </p>
          </div>
          <div className="lf-card">
            <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "16px" }}>
              <div className="lf-ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: "20px" }}>
                  Dishant, 19
                </h3>
                <div className="lf-soft" style={{ fontSize: "14px" }}>
                  B.Tech Mechanical · MNIT Jaipur · Freshman, Rural Background
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
              <span className="lf-chip">
                Domestic Upskiller
              </span>
              <span className="lf-chip">
                Intermediate Level
              </span>
              <span className="lf-chip">
                Systematic
              </span>
            </div>
            <p className="lf-soft" style={{ margin: "0 0 16px" }}>
              “I have the basics · I just need a system. And I want to understand what my friends type in
              group chat.”
            </p>
            <ul className="lf-bul">
              <li>
                Basic English foundation · refuses to restart from zero; needs accurate level placement at
                onboarding
              </li>
              <li>
                Wants structured improvement in both writing and speaking for future corporate life
              </li>
              <li>
                Struggles with informal language: slang, abbreviations, and conversational tone in messaging
              </li>
              <li>
                Embarrassed to ask friends; needs a private, judgment-free learning environment
              </li>
            </ul>
            <p style={{ margin: "0", fontSize: "14px" }}>
              Represents the
              {" "}
              <strong>
                domestic inclusion
              </strong>
              {" "}
              use case · a very large TAM across tier-2 and tier-3 city college students in India
            </p>
          </div>
        </div>
      </section>
      <section id="comp" className="alt px-page-tight">
        <h2 className="st">
          The Competitive Landscape
        </h2>
        <p className="sd">
          Four key competitors were analyzed using the Business Model Canvas framework. Each occupies a
          distinct niche · and together they leave a clear gap for LinguaFly to exploit.
        </p>
        <div className="ct reveal" id="comp-tabs">
          {" "}
          <button className="ctab active" data-p="duolingo">
            {" "}
            <span className="tn">
              Duolingo
            </span>
            {" "}
            <span className="ts">
              Gamification Leader
            </span>
            {" "}
          </button>
          {" "}
          <button className="ctab" data-p="babbel">
            {" "}
            <span className="tn">
              Babbel
            </span>
            {" "}
            <span className="ts">
              Structured Learning
            </span>
            {" "}
          </button>
          {" "}
          <button className="ctab" data-p="cake">
            {" "}
            <span className="tn">
              Cake
            </span>
            {" "}
            <span className="ts">
              Video-Based
            </span>
            {" "}
          </button>
          {" "}
          <button className="ctab" data-p="elsa">
            {" "}
            <span className="tn">
              ELSA Speak
            </span>
            {" "}
            <span className="ts">
              Pronunciation AI
            </span>
            {" "}
          </button>
          {" "}
        </div>
        <div className="cpanel active reveal" id="panel-duolingo">
          <div className="bmc-outer">
            <div className="bmc-body">
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    ⚙
                  </span>
                  {" "}
                  <span>
                    Key Partners
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Expert Educators &amp; Translators
                    </strong>
                    {" "}
                    · linguists who design and validate curriculum across 40+ language pairs
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Advertisement Partners
                    </strong>
                    {" "}
                    · brands paying for placements shown to free-tier users; core to the freemium model
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      ⚙
                    </span>
                    {" "}
                    <span>
                      Key Activities
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      App Maintenance &amp; A/B Testing
                    </li>
                    <li>
                      Interactive Course Development
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🔍
                    </span>
                    {" "}
                    <span>
                      Key Resources
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      40+ language course library
                    </li>
                    <li>
                      App Platform &amp; Duo Mascot brand
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💼
                  </span>
                  {" "}
                  <span>
                    Value Propositions
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Gamification
                    </strong>
                    {" "}
                    · streaks, XP, leagues, and mascot drive daily habits
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Free access
                    </strong>
                    {" "}
                    · most content free with ads; low barrier to entry
                  </li>
                  <li>
                    {" "}
                    <strong>
                      40+ languages
                    </strong>
                    {" "}
                    · including rare ones (Hawaiian, Latin) no competitor offers
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      👥
                    </span>
                    {" "}
                    <span>
                      Customer Relationship
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Community &amp; Leagues
                    </li>
                    <li>
                      Personalization &amp; streak repair
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🚀
                    </span>
                    {" "}
                    <span>
                      Channel
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Mobile App (Primary)
                    </li>
                    <li>
                      Website (Secondary)
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    👥
                  </span>
                  {" "}
                  <span>
                    Customer Segments
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Casual learners
                    </strong>
                    {" "}
                    · learning for fun, travel, or culture (largest segment)
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Students K-12 &amp; college
                    </strong>
                    {" "}
                    · supplementing coursework
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Professionals
                    </strong>
                    {" "}
                    · learning for career relocation or international roles
                  </li>
                </ul>
              </div>
            </div>
            <div className="bmc-bottom">
              <div className="bmc-cell bot cost">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    📈
                  </span>
                  {" "}
                  <span>
                    Cost Structure
                  </span>
                  {" "}
                </div>
                <p>
                  Digital infrastructure (AWS at scale) · Employee salaries (900+ staff) · Course creation ·
                  Advertising production
                </p>
              </div>
              <div className="bmc-cell bot rev">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💲
                  </span>
                  {" "}
                  <span>
                    Revenue Stream
                  </span>
                  {" "}
                </div>
                <p>
                  Duolingo Super (~$7/mo) · Duolingo English Test (~$59) · In-app Advertising
                </p>
              </div>
            </div>
          </div>
          <div className="bmc-insight">
            {" "}
            <strong>
              Gap for LinguaFly:
            </strong>
            {" "}
            Duolingo treats all learners identically regardless of urgency. A student departing in 8 weeks
            and a hobbyist with 2 years both start at Lesson 1. No destination mode, no departure deadline,
            and no urgency-aware fast-track.
          </div>
        </div>
        <div className="cpanel" id="panel-babbel">
          <div className="bmc-outer">
            <div className="bmc-body">
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    ⚙
                  </span>
                  {" "}
                  <span>
                    Key Partners
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Cambridge English Language Assessment
                    </strong>
                    {" "}
                    · CEFR-aligned content validation; lends academic credibility
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Content Creators / Educators
                    </strong>
                    {" "}
                    · 150+ in-house linguists designing conversation-focused lessons
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Technical Partners
                    </strong>
                    {" "}
                    · app infrastructure and payment processing
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      ⚙
                    </span>
                    {" "}
                    <span>
                      Key Activities
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Platform Maintenance
                    </li>
                    <li>
                      Marketing Content
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🔍
                    </span>
                    {" "}
                    <span>
                      Key Resources
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      App / Web Learning Platform
                    </li>
                    <li>
                      10,000+ hrs curated content
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💼
                  </span>
                  {" "}
                  <span>
                    Value Propositions
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Gamification &amp; Accessibility
                    </strong>
                    {" "}
                    · structured learning with clear CEFR progression
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Real-world scenarios
                    </strong>
                    {" "}
                    · lessons built around practical situations (café, office, airport)
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Academic credibility
                    </strong>
                    {" "}
                    · Cambridge partnership sets it apart from casual apps
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      👥
                    </span>
                    {" "}
                    <span>
                      Customer Relationship
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Self-Service
                    </li>
                    <li>
                      Community
                    </li>
                    <li>
                      Flexibility
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🚀
                    </span>
                    {" "}
                    <span>
                      Channel
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Mobile App
                    </li>
                    <li>
                      Website
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    👥
                  </span>
                  {" "}
                  <span>
                    Customer Segments
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      New language learners
                    </strong>
                    {" "}
                    · absolute beginners wanting a structured, credible starting point
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Continuing learners
                    </strong>
                    {" "}
                    · people resuming a language after years away; CEFR path suits them well
                  </li>
                </ul>
              </div>
            </div>
            <div className="bmc-bottom">
              <div className="bmc-cell bot cost">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    📈
                  </span>
                  {" "}
                  <span>
                    Cost Structure
                  </span>
                  {" "}
                </div>
                <p>
                  Maintenance · Employee Salaries · Office Expenses · Heavy performance marketing spend
                </p>
              </div>
              <div className="bmc-cell bot rev">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💲
                  </span>
                  {" "}
                  <span>
                    Revenue Stream
                  </span>
                  {" "}
                </div>
                <p>
                  Subscription Based Business (only demo is free) · Monthly / Quarterly / Annual plans
                </p>
              </div>
            </div>
          </div>
          <div className="bmc-insight">
            {" "}
            <strong>
              Gap for LinguaFly:
            </strong>
            {" "}
            Babbel’s early paywall (after just 2 lessons) severely limits acquisition in price-sensitive
            markets like India. No gamification depth, no social features, no urgency-aware track, and no
            destination-specific content.
          </div>
        </div>
        <div className="cpanel" id="panel-cake">
          <div className="bmc-outer">
            <div className="bmc-body">
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    ⚙
                  </span>
                  {" "}
                  <span>
                    Key Partners
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      OTT Platforms for Videos
                    </strong>
                    {" "}
                    · license short clips from TV shows and movies; the core content asset
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Google Translate
                    </strong>
                    {" "}
                    · integrated for instant word lookups during lessons
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Community
                    </strong>
                    {" "}
                    · users who submit and rate clips
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Technical Partners
                    </strong>
                    {" "}
                    · CDN and streaming infrastructure
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      ⚙
                    </span>
                    {" "}
                    <span>
                      Key Activities
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      App Maintenance
                    </li>
                    <li>
                      New Video Uploads
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🔍
                    </span>
                    {" "}
                    <span>
                      Key Resources
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Technical Resources
                    </li>
                    <li>
                      Licensed Videos
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💼
                  </span>
                  {" "}
                  <span>
                    Value Propositions
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Video &amp; Phrase-based learning
                    </strong>
                    {" "}
                    · real dialogue from movies and TV shows
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Learning with entertainment
                    </strong>
                    {" "}
                    · lessons feel like watching content, not studying
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Share your recommendation
                    </strong>
                    {" "}
                    · community content discovery layer
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      👥
                    </span>
                    {" "}
                    <span>
                      Customer Relationship
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Learning with Fun
                    </li>
                    <li>
                      Personalised Recommendations
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🚀
                    </span>
                    {" "}
                    <span>
                      Channel
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Mobile App
                    </li>
                    <li>
                      Website
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    👥
                  </span>
                  {" "}
                  <span>
                    Customer Segments
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Language Learners
                    </strong>
                    {" "}
                    · primarily Korean-speaking English learners and K-Drama fans learning Korean
                  </li>
                  <li>
                    Entertainment-motivated learners who find traditional apps dry
                  </li>
                </ul>
              </div>
            </div>
            <div className="bmc-bottom">
              <div className="bmc-cell bot cost">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    📈
                  </span>
                  {" "}
                  <span>
                    Cost Structure
                  </span>
                  {" "}
                </div>
                <p>
                  Digital Maintenance · Employee Salaries · Video content licensing (highest ongoing cost)
                </p>
              </div>
              <div className="bmc-cell bot rev">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💲
                  </span>
                  {" "}
                  <span>
                    Revenue Stream
                  </span>
                  {" "}
                </div>
                <p>
                  Subscription-based (only demo / unit 1 is free) · ~$8–12/mo for full library
                </p>
              </div>
            </div>
          </div>
          <div className="bmc-insight">
            {" "}
            <strong>
              Gap for LinguaFly:
            </strong>
            {" "}
            Cake is locked into English and Korean. Its video licensing model is expensive and hard to scale
            to Arabic or German. No gamification system, no urgency-aware features, and no destination mode.
          </div>
        </div>
        <div className="cpanel" id="panel-elsa">
          <div className="bmc-outer">
            <div className="bmc-body">
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    ⚙
                  </span>
                  {" "}
                  <span>
                    Key Partners
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      Community
                    </strong>
                    {" "}
                    · users who contribute lesson clips and feedback
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Technical Partners
                    </strong>
                    {" "}
                    · cloud AI providers (Google/Azure) powering real-time speech recognition
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Language Expert
                    </strong>
                    {" "}
                    · phoneticians who design pronunciation rubrics for the AI
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      ⚙
                    </span>
                    {" "}
                    <span>
                      Key Activities
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Technical Maintenance
                    </li>
                    <li>
                      AI Model Improvements
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🔍
                    </span>
                    {" "}
                    <span>
                      Key Resources
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Categorised Lessons
                    </li>
                    <li>
                      App Platform + AI Model
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💼
                  </span>
                  {" "}
                  <span>
                    Value Propositions
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      ELSA AI speech recognition
                    </strong>
                    {" "}
                    · phoneme-level feedback (”your ’th’ sounds like ’d’”)
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Dictionary &amp; Short Videos
                    </strong>
                    {" "}
                    · supplementary learning resources
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Pre-made plan / test and personalize
                    </strong>
                    {" "}
                    · IELTS/TOEFL prep tracks
                  </li>
                  <li>
                    {" "}
                    <strong>
                      Stat-based Gamification
                    </strong>
                    {" "}
                    · accuracy scores make practice measurable
                  </li>
                </ul>
              </div>
              <div className="bmc-col-split">
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      👥
                    </span>
                    {" "}
                    <span>
                      Customer Relationship
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Personalization
                    </li>
                    <li>
                      Pronunciation for everything
                    </li>
                    <li>
                      Community
                    </li>
                  </ul>
                </div>
                <div className="bmc-cell half">
                  <div className="bmc-cell-hd">
                    {" "}
                    <span className="bmc-icon">
                      🚀
                    </span>
                    {" "}
                    <span>
                      Channel
                    </span>
                    {" "}
                  </div>
                  <ul>
                    <li>
                      Mobile App
                    </li>
                    <li>
                      Website
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bmc-cell tall">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    👥
                  </span>
                  {" "}
                  <span>
                    Customer Segments
                  </span>
                  {" "}
                </div>
                <ul>
                  <li>
                    {" "}
                    <strong>
                      People working on Pronunciation
                    </strong>
                    {" "}
                    · non-native English speakers from India, Vietnam, Korea, China needing IELTS/TOEFL or corporate
                    clarity
                  </li>
                  <li>
                    Anyone held back specifically by accent confidence rather than vocabulary gaps
                  </li>
                </ul>
              </div>
            </div>
            <div className="bmc-bottom">
              <div className="bmc-cell bot cost">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    📈
                  </span>
                  {" "}
                  <span>
                    Cost Structure
                  </span>
                  {" "}
                </div>
                <p>
                  Employee Salaries · Digital Infrastructure · AI compute costs (real-time inference per session)
                </p>
              </div>
              <div className="bmc-cell bot rev">
                <div className="bmc-cell-hd">
                  {" "}
                  <span className="bmc-icon">
                    💲
                  </span>
                  {" "}
                  <span>
                    Revenue Stream
                  </span>
                  {" "}
                </div>
                <p>
                  Two types of Subscription Plans · ELSA Pro (~$12/mo) · ELSA Lifetime (~$89 one-time)
                </p>
              </div>
            </div>
          </div>
          <div className="bmc-insight">
            {" "}
            <strong>
              Gap for LinguaFly:
            </strong>
            {" "}
            ELSA is English-only and pronunciation-only. Excellent specialist tool but not a full language
            platform. It does nothing for vocabulary, grammar, reading, or script learning · and its narrow
            niche limits total addressable market.
          </div>
        </div>
        <div className="reveal" style={{ marginTop: "2.5rem" }}>
          <div className="x-overflow-x-auto">
            <table className="cm">
              <thead>
                <tr>
                  <th>
                    App
                  </th>
                  <th className="ct2">
                    Free Tier
                  </th>
                  <th className="ct2">
                    Gamification
                  </th>
                  <th className="ct2">
                    Pronunciation AI
                  </th>
                  <th className="ct2">
                    Destination-aware
                  </th>
                  <th className="ct2">
                    Script Learning
                  </th>
                  <th className="ct2">
                    Fast-track Mode
                  </th>
                  <th>
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="br">
                    Duolingo
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="pt">
                      ~
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="pt">
                      ~
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td>
                    Freemium + Ads
                  </td>
                </tr>
                <tr>
                  <td className="br">
                    Babbel
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="pt">
                      ~
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td>
                    Subscription
                  </td>
                </tr>
                <tr>
                  <td className="br">
                    Cake
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="pt">
                      ~
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td>
                    Subscription
                  </td>
                </tr>
                <tr>
                  <td className="br">
                    ELSA Speak
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="pt">
                      ~
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="pt">
                      ~
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="cx">
                      ✗
                    </span>
                    {" "}
                  </td>
                  <td>
                    Subscription
                  </td>
                </tr>
                <tr className="lr">
                  <td className="br">
                    LinguaFly ✦
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ct2">
                    {" "}
                    <span className="tk">
                      ✓✓
                    </span>
                    {" "}
                  </td>
                  <td>
                    Freemium
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section id="research" className="px-page-tight">
        <h2 className="st">
          What Users Actually Said
        </h2>
        <p className="sd">
          Interviews were conducted with users matching both personas. Patterns across pain points,
          learning preferences, and app usage habits were documented and synthesized into product
          decisions.
        </p>
        <div className="rc">
          <div>
            <div className="subt2">
              Pain Points Identified
            </div>
            <div className="pain-cards">
              <div className="pain-card reveal">
                <div className="pn">
                  01
                </div>
                <div>
                  <h4>
                    No milestone transparency
                  </h4>
                  <p>
                    Users didn’t know how long it would take to reach functional conversation vs. fluency. They need
                    upfront time-anchored estimates to plan commitment.
                  </p>
                </div>
              </div>
              <div className="pain-card reveal rd1">
                <div className="pn">
                  02
                </div>
                <div>
                  <h4>
                    Inaccurate starting point
                  </h4>
                  <p>
                    Customisation at sign-up didn’t genuinely change difficulty. Users with prior knowledge still
                    received beginner content · frustrating and demotivating.
                  </p>
                </div>
              </div>
              <div className="pain-card reveal rd2">
                <div className="pn">
                  03
                </div>
                <div>
                  <h4>
                    Script blindness
                  </h4>
                  <p>
                    Users learning Arabic or Japanese could speak phonetically but couldn’t read the script · a
                    confidence gap that caused motivation loss mid-course.
                  </p>
                </div>
              </div>
              <div className="pain-card reveal rd3">
                <div className="pn">
                  04
                </div>
                <div>
                  <h4>
                    Inflexible daily caps
                  </h4>
                  <p>
                    On free days, users wanted to learn more but apps served the same repeated vocabulary in loops
                    instead of new content beyond the daily quota.
                  </p>
                </div>
              </div>
              <div className="pain-card reveal">
                <div className="pn">
                  05
                </div>
                <div>
                  <h4>
                    Notification timing mismatch
                  </h4>
                  <p>
                    Student schedules are irregular. Fixed-time reminders were dismissed repeatedly, breaking
                    streaks unfairly. Users wanted pattern-aware nudges.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="subt2">
              Preferences and Habits
            </div>
            <div className="pref-stack">
              <div className="pref-card reveal">
                <div className="pref-ey">
                  Pace Preference
                </div>
                <p>
                  Several users found standard lesson pace too slow. They want an optional fast-track mode that
                  covers more material per session without sacrificing quality.
                </p>
              </div>
              <div className="pref-card reveal rd1">
                <div className="pref-ey">
                  Flexibility vs Structure
                </div>
                <p>
                  Users want a soft daily quota with an optional extended mode · but also a session timer so they
                  don’t accidentally spend more time than intended.
                </p>
              </div>
              <div className="pref-card reveal rd2">
                <div className="pref-ey">
                  Smart Notifications
                </div>
                <p>
                  Students requested activity-pattern-based reminders. The app should learn when they are
                  typically free, not rely on a manually set time that becomes stale.
                </p>
              </div>
              <div className="pref-card reveal rd3">
                <div className="pref-ey">
                  Script Learning
                </div>
                <p>
                  Users want a dedicated optional track for scripts running parallel to vocabulary · especially
                  for Arabic (RTL), Japanese hiragana/katakana, and German capitalization.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="reveal x-mtop-3rem">
          <div className="flow-interactive">
            <div className="flow-header">
              <h3>
                New User Onboarding Journey
              </h3>
              {" "}
              <span className="flow-step-counter" id="step-counter">
                Step 1 of 7
              </span>
              {" "}
            </div>
            <div className="flow-progress-track">
              <div className="flow-progress-fill" id="flow-progress" style={{ width: "14.28%" }}>
              </div>
            </div>
            <div className="flow-body">
              <div className="flow-step active" id="fs-1">
                <div>
                  <div className="flow-step-title">
                    Welcome to LinguaFly
                  </div>
                  <div className="flow-step-sub">
                    Let’s personalise your learning experience. This takes about 60 seconds and shapes everything ·
                    your pace, your content, your reminders.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    First time learning a language
                  </span>
                  {" "}
                  <span className="flow-opt">
                    Resuming after a break
                  </span>
                  {" "}
                  <span className="flow-opt">
                    I already speak some of it
                  </span>
                  {" "}
                </div>
                <div className="flow-nav">
                  <div className="flow-breadcrumb" id="breadcrumb">
                  </div>
                  {" "}
                  <button className="flow-nav-btn next" data-action="next">
                    Get started →
                  </button>
                  {" "}
                </div>
              </div>
              <div className="flow-step" id="fs-2">
                <div>
                  <div className="flow-step-title">
                    Which language are you learning?
                  </div>
                  <div className="flow-step-sub">
                    We currently support English and Arabic. More languages are coming soon · German and French are
                    next.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    🇪🇳 English
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🇦🇪 Arabic
                  </span>
                  {" "}
                  <span className="flow-opt" data-secondary="">
                    🚩 Notify me when German launches
                  </span>
                  {" "}
                  <span className="flow-opt" data-secondary="">
                    🚩 Notify me when French launches
                  </span>
                  {" "}
                </div>
                <div className="flow-nav">
                  <div className="flow-breadcrumb" id="bc2">
                  </div>
                  <div className="x-display-flex_gap-5rem">
                    {" "}
                    <button className="flow-nav-btn back" data-action="back">
                      ← Back
                    </button>
                    {" "}
                    <button className="flow-nav-btn next" data-action="next">
                      Continue →
                    </button>
                    {" "}
                  </div>
                </div>
              </div>
              <div className="flow-step" id="fs-3">
                <div>
                  <div className="flow-step-title">
                    What is your goal?
                  </div>
                  <div className="flow-step-sub">
                    This shapes which features activate and how your lesson path is structured. Be honest · you can
                    change it later.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    ✈️ Survive abroad · I’m leaving soon
                  </span>
                  {" "}
                  <span className="flow-opt">
                    💬 Hold a basic conversation
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🏆 Become fluent over time
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🌞 Casual learning, no deadline
                  </span>
                  {" "}
                </div>
                <div className="flow-nav">
                  <div>
                  </div>
                  <div className="x-display-flex_gap-5rem">
                    {" "}
                    <button className="flow-nav-btn back" data-action="back">
                      ← Back
                    </button>
                    {" "}
                    <button className="flow-nav-btn next" data-action="next">
                      Continue →
                    </button>
                    {" "}
                  </div>
                </div>
              </div>
              <div className="flow-step" id="fs-4">
                <div>
                  <div className="flow-step-title">
                    Do you have a departure date?
                  </div>
                  <div className="flow-step-sub">
                    If you’re going abroad, entering your date activates Departure Mode · we’ll build a week-by-week
                    milestone plan so you know exactly what you’ll be able to say by when.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    📅 Yes · activating Departure Mode
                  </span>
                  {" "}
                  <span className="flow-opt">
                    No departure date · skip this
                  </span>
                  {" "}
                </div>
                <div style={{ background: "color-mix(in srgb, var(--pf-soft) 7%, transparent)", border: "1px solid color-mix(in srgb, var(--pf-soft) 20%, transparent)", borderRadius: "3px", padding: ".9rem 1rem", fontSize: ".8rem", color: "var(--accent3)", marginTop: ".5rem" }}>
                  {" "}
                  <strong>
                    Departure Mode
                  </strong>
                  {" "}
                  · enter your travel date and we calculate: what you’ll know by Week 2, Week 4, and Week 8. A
                  countdown and milestone plan appear on your home screen.
                </div>
                <div className="flow-nav">
                  <div>
                  </div>
                  <div className="x-display-flex_gap-5rem">
                    {" "}
                    <button className="flow-nav-btn back" data-action="back">
                      ← Back
                    </button>
                    {" "}
                    <button className="flow-nav-btn next" data-action="next">
                      Continue →
                    </button>
                    {" "}
                  </div>
                </div>
              </div>
              <div className="flow-step" id="fs-5">
                <div>
                  <div className="flow-step-title">
                    How much time can you give each day?
                  </div>
                  <div className="flow-step-sub">
                    We’ll build your daily mission around this. You can always do more · this is just the baseline.
                    You can change this any time in settings.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    ⏱ 5 minutes · just the essentials
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🕐 10 minutes · balanced
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🕒 15 minutes · committed
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🕔 20 minutes · fast-track
                  </span>
                  {" "}
                </div>
                <div className="flow-nav">
                  <div>
                  </div>
                  <div className="x-display-flex_gap-5rem">
                    {" "}
                    <button className="flow-nav-btn back" data-action="back">
                      ← Back
                    </button>
                    {" "}
                    <button className="flow-nav-btn next" data-action="next">
                      Continue →
                    </button>
                    {" "}
                  </div>
                </div>
              </div>
              <div className="flow-step" id="fs-6">
                <div>
                  <div className="flow-step-title">
                    Can you read the script?
                  </div>
                  <div className="flow-step-sub">
                    For Arabic especially, knowing whether you can read the script changes your lesson path
                    significantly. Don’t worry if you can’t · we have a parallel Script Track for that.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    ❌ No · I need the Script Track
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🔍 A little · I recognise some characters
                  </span>
                  {" "}
                  <span className="flow-opt">
                    ✓ Yes · I can read it fine
                  </span>
                  {" "}
                </div>
                <div className="flow-nav">
                  <div>
                  </div>
                  <div className="x-display-flex_gap-5rem">
                    {" "}
                    <button className="flow-nav-btn back" data-action="back">
                      ← Back
                    </button>
                    {" "}
                    <button className="flow-nav-btn next" data-action="next">
                      Continue →
                    </button>
                    {" "}
                  </div>
                </div>
              </div>
              <div className="flow-step" id="fs-7">
                <div>
                  <div className="flow-step-title">
                    What is your current level?
                  </div>
                  <div className="flow-step-sub">
                    Be honest · the more accurately we know where you are, the less time you waste on things you
                    already know.
                  </div>
                </div>
                <div className="flow-options">
                  {" "}
                  <span className="flow-opt">
                    🔝 Complete beginner
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🔞 Know a few words
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🔟 Can say basic sentences
                  </span>
                  {" "}
                  <span className="flow-opt">
                    🔠 Can hold a basic conversation
                  </span>
                  {" "}
                  <span className="flow-opt">
                    ▶️ Take a 2-min diagnostic test instead
                  </span>
                  {" "}
                </div>
                <div className="flow-nav">
                  <div>
                  </div>
                  <div className="x-display-flex_gap-5rem">
                    {" "}
                    <button className="flow-nav-btn back" data-action="back">
                      ← Back
                    </button>
                    {" "}
                    <button className="flow-nav-btn next" data-action="finish">
                      Start Learning →
                    </button>
                    {" "}
                  </div>
                </div>
              </div>
              <div className="flow-step" id="fs-result">
                <div className="flow-result">
                  <h4>
                    🎉 Your LinguaFly profile is ready
                  </h4>
                  <p>
                    Based on your answers, we’ve built a personalised lesson path, set your daily mission, and · if
                    you selected Departure Mode · calculated your milestone plan. Your first lesson begins right
                    now.
                  </p>
                </div>
                <div style={{ fontSize: ".8rem", color: "var(--muted)", marginTop: ".5rem", lineHeight: "1.6" }}>
                  This interactive demo shows how the onboarding flow works. Each answer shapes: lesson
                  difficulty, daily quota, notification timing, script track activation, and whether Departure
                  Mode is enabled.
                </div>
                <div className="flow-nav">
                  <div>
                  </div>
                  {" "}
                  <button className="flow-nav-btn restart" data-action="restart">
                    ↻ Restart Demo
                  </button>
                  {" "}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="alt px-page-tight">
        <h2 className="st">
          What Gets Built
        </h2>
        <p className="sd">
          Features were ideated from user research, competitor gap analysis, and original thinking.
          Prioritized using Kano model, MoSCoW framework, and RICE scoring for the must-have set.
        </p>
        <div className="ufg reveal">
          <div className="ufc">
            <div className="ui">
              🤖
            </div>
            <h4>
              AI Conversation Partner
            </h4>
            <p>
              A built-in AI chatbot for practicing full conversations in the target language. Solves the ”I
              have no one to practice with” problem · especially for shy learners. The AI responds, corrects,
              and adapts in real time.
            </p>
          </div>
          <div className="ufc">
            <div className="ui">
              🏆
            </div>
            <h4>
              Social Leaderboards with Friends
            </h4>
            <p>
              Users add friends and compete on weekly XP leaderboards. Unlike anonymous leagues, this is
              friend-specific · creating personal accountability and genuine peer motivation rather than
              competition with strangers.
            </p>
          </div>
          <div className="ufc">
            <div className="ui">
              📅
            </div>
            <h4>
              Departure Mode
            </h4>
            <p>
              User enters a departure date. The app auto-calculates a milestone plan · what they’ll be able to
              say by week 2, week 4, and week 8. Directly addresses the milestone transparency pain point
              identified in research.
            </p>
          </div>
          <div className="ufc">
            <div className="ui">
              🎯
            </div>
            <h4>
              Situational Lesson Packs
            </h4>
            <p>
              Pre-built bundles for real scenarios: ”At the German university registration desk”, ”At an
              Arabic supermarket”, ”Taking a bus in Riyadh”. High utility for destination-specific learners
              who need survival phrases over CEFR levels.
            </p>
          </div>
          <div className="ufc">
            <div className="ui">
              📊
            </div>
            <h4>
              Milestone Progress Dashboard
            </h4>
            <p>
              Visual tracker showing estimated time to each level, words learned vs. target, and skill
              breakdown by listening, speaking, reading, and vocabulary. Replaces vague ”34% done” with
              time-anchored milestones.
            </p>
          </div>
          <div className="ufc">
            <div className="ui">
              🔤
            </div>
            <h4>
              Script Fast-Track Mode
            </h4>
            <p>
              A parallel track for learning Arabic (RTL script) or Japanese (hiragana/katakana) · separate
              from vocabulary lessons. Performance-based review surfaces forgotten characters automatically,
              solving script blindness.
            </p>
          </div>
        </div>
        <div className="mg reveal">
          <div className="mc">
            <div className="mch must">
              <h3>
                Must Have
              </h3>
              {" "}
              <span className="mcc">
                MVP CRITICAL · FREE ONLY
              </span>
              {" "}
            </div>
            <div className="mcb">
              {" "}
              <span className="chip">
                Profile and Stat System
              </span>
              {" "}
              <span className="chip">
                Daily Missions
              </span>
              {" "}
              <span className="chip">
                Customisation + Level Test
              </span>
              {" "}
              <span className="chip">
                Small Lessons (5 min)
              </span>
              {" "}
              <span className="chip">
                Learning Progress Bar
              </span>
              {" "}
              <span className="chip">
                Streak System
              </span>
              {" "}
              <span className="chip">
                Basic Notifications
              </span>
              {" "}
            </div>
          </div>
          <div className="mc">
            <div className="mch should">
              <h3>
                Should Have
              </h3>
              {" "}
              <span className="mcc">
                HIGH VALUE
              </span>
              {" "}
            </div>
            <div className="mcb">
              {" "}
              <span className="chip">
                Weekly Bonus Tests
              </span>
              {" "}
              <span className="chip">
                Monthly Major Test
              </span>
              {" "}
              <span className="chip">
                Video-Based Learning
              </span>
              {" "}
              <span className="chip">
                Downloadable Lessons
              </span>
              {" "}
              <span className="chip">
                Departure Mode
              </span>
              {" "}
              <span className="chip">
                Situational Packs
              </span>
              {" "}
              <span className="chip">
                Smart Notifications
              </span>
              {" "}
              <span className="chip">
                Cute Mascot
              </span>
              {" "}
            </div>
          </div>
          <div className="mc">
            <div className="mch could">
              <h3>
                Could Have
              </h3>
              {" "}
              <span className="mcc">
                NICE TO HAVE
              </span>
              {" "}
            </div>
            <div className="mcb">
              {" "}
              <span className="chip">
                AI Conversation Partner
              </span>
              {" "}
              <span className="chip">
                Social Leaderboards
              </span>
              {" "}
              <span className="chip">
                Script Fast-Track
              </span>
              {" "}
              <span className="chip">
                Pronunciation AI
              </span>
              {" "}
              <span className="chip">
                Milestone Dashboard
              </span>
              {" "}
              <span className="chip">
                Certification Tests
              </span>
              {" "}
            </div>
          </div>
          <div className="mc">
            <div className="mch wont">
              <h3>
                Won’t Have
              </h3>
              {" "}
              <span className="mcc">
                DESCOPED
              </span>
              {" "}
            </div>
            <div className="mcb">
              {" "}
              <span className="chip">
                Google Translate Integration
              </span>
              {" "}
              <span className="chip">
                Compulsory Login
              </span>
              {" "}
              <span className="chip">
                German Lessons
              </span>
              {" "}
              <span className="chip">
                French Lessons
              </span>
              {" "}
              <span className="chip">
                Short Video Learning
              </span>
              {" "}
            </div>
          </div>
        </div>
        <h3 className="subt">
          RICE prioritization of must-have features
        </h3>
        <p style={{ fontSize: ".85rem", color: "var(--muted)", maxWidth: "620px", marginBottom: "1.5rem", lineHeight: "1.65" }}>
          RICE score = (Reach x Impact x Confidence) / Effort. Reach is monthly users affected (0–10
          scale), Impact is user value (1–3), Confidence is certainty % (0–100), Effort is person-weeks.
        </p>
        <div className="rice-table-wrap reveal">
          <div className="x-overflow-x-auto">
            <table className="rice-table">
              <thead>
                <tr>
                  <th>
                    Feature
                  </th>
                  <th className="ct3">
                    Reach
                  </th>
                  <th className="ct3">
                    Impact
                  </th>
                  <th className="ct3">
                    Confidence
                  </th>
                  <th className="ct3">
                    Effort (weeks)
                  </th>
                  <th className="ct3">
                    RICE Score
                  </th>
                  <th className="ct3">
                    Priority
                  </th>
                  <th>
                    Rationale
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="feat">
                    Small Lessons (5 min)
                  </td>
                  <td className="ct3">
                    10
                  </td>
                  <td className="ct3">
                    3
                  </td>
                  <td className="ct3">
                    95%
                  </td>
                  <td className="ct3">
                    3
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent2">
                      95.0
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "100%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p1">
                      P1
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Core product · every user touches this daily; lowest effort, highest certainty
                  </td>
                </tr>
                <tr>
                  <td className="feat">
                    Customisation + Level Test
                  </td>
                  <td className="ct3">
                    10
                  </td>
                  <td className="ct3">
                    3
                  </td>
                  <td className="ct3">
                    90%
                  </td>
                  <td className="ct3">
                    4
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent2">
                      67.5
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "71%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p1">
                      P1
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Directly addresses pain point #2 (wrong starting point); affects 100% of new users
                  </td>
                </tr>
                <tr>
                  <td className="feat">
                    Learning Progress Bar
                  </td>
                  <td className="ct3">
                    10
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    90%
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent2">
                      90.0
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "95%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p1">
                      P1
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Directly solves milestone transparency gap; low effort, high reach
                  </td>
                </tr>
                <tr>
                  <td className="feat">
                    Streak System
                  </td>
                  <td className="ct3">
                    9
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    85%
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent3">
                      76.5
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "80%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p1">
                      P1
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Proven retention mechanic across all language apps; validated by competitor success
                  </td>
                </tr>
                <tr>
                  <td className="feat">
                    Daily Missions
                  </td>
                  <td className="ct3">
                    9
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    85%
                  </td>
                  <td className="ct3">
                    3
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent3">
                      51.0
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "54%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p2">
                      P2
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Drives daily habit; slightly higher effort due to mission logic variation per user level
                  </td>
                </tr>
                <tr>
                  <td className="feat">
                    Profile and Stat System
                  </td>
                  <td className="ct3">
                    8
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    80%
                  </td>
                  <td className="ct3">
                    3
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent3">
                      42.7
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "45%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p2">
                      P2
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Supports personalization and gamification; backend complexity adds to effort
                  </td>
                </tr>
                <tr>
                  <td className="feat">
                    Basic Notifications
                  </td>
                  <td className="ct3">
                    8
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    75%
                  </td>
                  <td className="ct3">
                    2
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-score x-c-accent3">
                      60.0
                    </span>
                    {" "}
                    <div className="rice-bar">
                      <div className="rice-bar-fill" style={{ width: "63%" }}>
                      </div>
                    </div>
                  </td>
                  <td className="ct3">
                    {" "}
                    <span className="rice-badge p2">
                      P2
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Low effort implementation; confidence slightly lower due to timing sensitivity pain point
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="insight warn reveal" style={{ marginBottom: "2rem", marginTop: "2.5rem" }}>
          <h4>
            Premium Introduced Post-MVP Only
          </h4>
          <p>
            Users must first experience the core product, build a habit, and develop genuine affection for
            it before being shown premium options. Introducing premium at MVP stage risks deterring early
            adopters who have not yet validated the product’s value for themselves. Premium gates open in
            v1.1 · at least 4 to 6 weeks post-MVP public launch, after baseline retention data is
            established.
          </p>
        </div>
        <h3 className="subt">
          MVP free vs post-MVP premium
        </h3>
        <div className="fp-wrap reveal">
          <div className="x-overflow-x-auto">
            <table className="fp-t">
              <thead>
                <tr>
                  <th>
                    Feature
                  </th>
                  <th>
                    Free (MVP)
                  </th>
                  <th>
                    Post-MVP Premium
                  </th>
                  <th>
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ft">
                    Stat System
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                    Basic
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                    <span className="pn2">
                      + Skill analytics
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Premium adds skill-level breakdown
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Daily Missions
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Core · always free
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Customisation + Level Test
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    All users get personalised start
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Small Lessons
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Core content · always free
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Learning Progress Bar
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                    <span className="pn2">
                      + Milestone detail
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Premium shows time-anchored milestones
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Streak System
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                    Standard
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                    <span className="pn2">
                      + Streak insurance
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Premium gets extra cheat days
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Basic Notifications
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                    <span className="pn2">
                      + AI pattern-based
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Premium learns your schedule
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Weekly Bonus Tests
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Post-MVP upsell driver
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Monthly Ranking Test
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Competitive leaderboard
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Video-Based Learning
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Richer media library
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Downloadable Lessons
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Offline access for travel
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    AI Conversation Partner
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Key differentiator feature
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Social Leaderboards
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Social engagement driver
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Pronunciation AI
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Speech recognition scoring
                  </td>
                </tr>
                <tr>
                  <td className="ft">
                    Certification Tests
                  </td>
                  <td className="ftd">
                    {" "}
                    <span className="no">
                      —
                    </span>
                    {" "}
                  </td>
                  <td className="ptd">
                    {" "}
                    <span className="yes">
                      ✓
                    </span>
                    {" "}
                  </td>
                  <td className="x-fs-76rem_c-muted">
                    Future high-value revenue stream
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section id="roadmap" className="px-page-tight">
        <h2 className="st">
          The Roadmap Plan
        </h2>
        <p className="sd">
          A 90-day roadmap spanning four work streams: Language Experts, Designers, Engineers, and
          Marketing. The timeline is indicative · actual sprint dates to be confirmed with the team during
          the stakeholder review. The sequence and dependencies are fixed; the exact durations are
          placeholders to be validated.
        </p>
        <div className="insight info reveal x-mbottom-2-5rem">
          <h4>
            Note on Timeline
          </h4>
          <p>
            Dates in this roadmap are placeholders based on estimated effort. They will be revised during
            the stakeholder review session once each team confirms their actual capacity, team size, and
            sprint velocity. The
            {" "}
            <strong>
              sequence of tasks and dependencies
            </strong>
            {" "}
            is what matters here · the relative ordering is fixed even if exact dates shift.
          </p>
        </div>
        <div className="ps reveal">
          <div className="pc2">
            <div className="p-num">
              Phase 1
            </div>
            <div className="p-name">
              MVP Prototype Build
            </div>
            <div className="p-date">
              Jul 1 → Jul 31 (placeholder)
            </div>
          </div>
          <div className="pc2 ms">
            <div className="p-num">
              Milestone
            </div>
            <div className="p-name">
              Limited Beta Testing
            </div>
            <div className="p-date">
              ~Aug 15 (placeholder)
            </div>
          </div>
          <div className="pc2">
            <div className="p-num">
              Phase 3
            </div>
            <div className="p-name">
              Bug Fixes and MVP Polish
            </div>
            <div className="p-date">
              Aug 15 → Sep 30 (placeholder)
            </div>
          </div>
          <div className="pc2 ms2">
            <div className="p-num">
              Milestone
            </div>
            <div className="p-name">
              MVP Public Launch
            </div>
            <div className="p-date">
              ~Sep 30 (placeholder)
            </div>
          </div>
        </div>
        <div className="go reveal">
          <div className="gh">
            <div>
              Task
            </div>
            <div>
              July
            </div>
            <div>
              August
            </div>
            <div>
              September
            </div>
          </div>
          <div className="gm">
            <div className="gml">
              🧪 Limited Beta Testing
            </div>
            <div>
            </div>
            <div className="gmm">
              ▼ ~Aug 15
            </div>
            <div>
            </div>
          </div>
          <div className="gm2">
            <div className="gm2l">
              🚀 MVP Public Launch
            </div>
            <div>
            </div>
            <div>
            </div>
            <div className="gm2m">
              ▼ ~Sep 30
            </div>
          </div>
          <div className="gg2">
            <div>
              Language Expert · English and Arabic only
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              English Lessons
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "4%", width: "89%" }}>
                  English Lessons
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Arabic Lessons
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "4%", width: "89%" }}>
                  Arabic Lessons
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gg2">
            <div>
              Designers · Tasks listed by deliverable
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Wireframing and Ideation
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "2%", width: "28%" }}>
                  Wireframe
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              UI Design · Core Screens
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "18%", width: "78%" }}>
                  Core UI Screens
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Mascot Concept Design
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "50%", width: "46%" }}>
                  Mascot Concept
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Post-Beta UI Fixes
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-f" style={{ left: "8%", width: "55%" }}>
                  Post-Beta Fixes
                </div>
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              MVP Polish and Final Assets
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-m" style={{ left: "55%", width: "42%" }}>
                  MVP Polish
                </div>
              </div>
              <div className="gcol">
                <div className="gbar gb-m" style={{ left: "0%", width: "65%" }}>
                  →
                </div>
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Promotional Website Design
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-o" style={{ left: "50%", width: "46%" }}>
                  Website Design
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gg2">
            <div>
              Engineers
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Base API
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "2%", width: "60%" }}>
                  Base API
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Base UI Implementation
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "28%", width: "66%" }}>
                  Base UI
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              English Lesson Module
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "50%", width: "46%" }}>
                  Eng Module
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Arabic Lesson Module
            </div>
            <div className="gcells">
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "50%", width: "46%" }}>
                  Arabic Module
                </div>
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              User Profile + Progress Bar
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-b" style={{ left: "4%", width: "46%" }}>
                  Profile + Progress
                </div>
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Bug Fixing after Beta
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-f" style={{ left: "9%", width: "70%" }}>
                  Bug Fixing
                </div>
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Stat System
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-m" style={{ left: "3%", width: "60%" }}>
                  Stat System
                </div>
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Notification System
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-m" style={{ left: "3%", width: "44%" }}>
                  Notifications
                </div>
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Customisation Feature
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-m" style={{ left: "30%", width: "58%" }}>
                  Customisation
                </div>
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Downloadable Lessons
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-m" style={{ left: "56%", width: "41%" }}>
                  Downloadable
                </div>
              </div>
            </div>
          </div>
          <div className="gr2">
            <div className="gtsk">
              Promotional Website
            </div>
            <div className="gcells">
              <div className="gcol">
              </div>
              <div className="gcol">
                <div className="gbar gb-o" style={{ left: "9%", width: "62%" }}>
                  Promo Website
                </div>
              </div>
              <div className="gcol">
              </div>
            </div>
          </div>
          <div className="gl">
            <div className="gl-i">
              <div className="gl-d" style={{ background: "var(--blue)" }}>
              </div>
              Beta Build
            </div>
            <div className="gl-i">
              <div className="gl-d" style={{ background: "var(--accent3)" }}>
              </div>
              MVP Build
            </div>
            <div className="gl-i">
              <div className="gl-d" style={{ background: "var(--accent)" }}>
              </div>
              Post-Beta Fixes
            </div>
            <div className="gl-i">
              <div className="gl-d" style={{ background: "#555B6E" }}>
              </div>
              Other
            </div>
            <div className="gl-i" style={{ marginLeft: "auto", fontStyle: "italic", fontSize: ".68rem" }}>
              All dates are placeholder · to be confirmed in stakeholder review
            </div>
          </div>
        </div>
      </section>
      <section id="deps" className="alt px-page-tight">
        <h2 className="st">
          What Blocks What
        </h2>
        <p className="sd">
          All dependencies are identified by the PM before stakeholder review · not discovered during it.
          Risks are rated by severity with mitigation strategies defined in advance.
        </p>
        <div className="dep-visual reveal">
          <div className="dep-section-block">
            <div className="dep-group-label">
              Critical Path to Beta Release
            </div>
            <div className="dep-chain-visual">
              <div className="dv-node critical x-position-relative">
                Base API
                <div className="dv-label">
                  Day 1
                </div>
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node x-position-relative">
                Base UI
                <div className="dv-label">
                  After API
                </div>
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node x-position-relative">
                English Module
                <div className="dv-label">
                  After Base UI
                </div>
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node x-position-relative">
                Arabic Module
                <div className="dv-label">
                  Parallel
                </div>
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node milestone">
                🧪 Beta Testing
              </div>
            </div>
          </div>
          <div className="dep-section-block">
            <div className="dep-group-label">
              Design Must Precede Implementation
            </div>
            <div className="dep-chain-visual">
              <div className="dv-node critical">
                Wireframing
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node">
                UI Design · Core Screens
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node">
                Base UI Implementation
              </div>
              <div className="dv-arr x-p0-5rem_fs-8rem_c-accent3">
                +
              </div>
              <div className="dv-node">
                Mascot Design
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node milestone">
                🧪 Beta Ready
              </div>
            </div>
          </div>
          <div className="dep-section-block">
            <div className="dep-group-label">
              Post-Beta Path to MVP Launch
            </div>
            <div className="dep-chain-visual">
              <div className="dv-node critical">
                Beta Testing Complete
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node">
                Bug Fixing Sprint
              </div>
              <div className="dv-arr x-p0-5rem_fs-8rem_c-accent3">
                +
              </div>
              <div className="dv-node">
                Stat System
              </div>
              <div className="dv-arr x-p0-5rem_fs-8rem_c-accent3">
                +
              </div>
              <div className="dv-node">
                Customisation
              </div>
              <div className="dv-arr x-p0-5rem_fs-8rem_c-accent3">
                +
              </div>
              <div className="dv-node">
                Downloadable Lessons
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node milestone">
                🚀 MVP Launch
              </div>
            </div>
          </div>
          <div className="dep-section-block">
            <div className="dep-group-label">
              Internal Dependency · Data Model
            </div>
            <div className="dep-chain-visual">
              <div className="dv-node">
                User Profile
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node" style={{ fontSize: ".72rem" }}>
                Provides user data model required for notification logic
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node">
                Notification System
              </div>
            </div>
          </div>
          <div>
            <div className="dep-group-label">
              Q4 Dependencies (Not in Current Scope)
            </div>
            <div className="dep-chain-visual">
              <div className="dv-node future">
                Base API ✓
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node future">
                Speech Recognition Integration
              </div>
              <div className="dv-arr">
                <svg viewBox="0 0 20 12">
                  <path d="M0 6 L14 6 M10 2 L14 6 L10 10" stroke="currentColor" strokeWidth="1.5" fill="none">
                  </path>
                </svg>
              </div>
              <div className="dv-node future">
                AI Conversation Partner (Q4)
              </div>
              <div className="dv-arr" style={{ padding: "0 .5rem", fontSize: ".8rem", color: "var(--muted)" }}>
                +
              </div>
              <div className="dv-node future">
                German / French Lessons (Q4)
              </div>
            </div>
          </div>
        </div>
        <div className="rk">
          <div>
            <h3 className="subt">
              Impact and probability matrix
            </h3>
            <div className="ipm-wrap reveal">
              <div className="ipm-title">
                Each risk plotted by likelihood (x-axis) and impact on delivery (y-axis).
              </div>
              <div className="ipm-chart">
                <svg className="ipm-svg" viewBox="0 0 520 300" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                  <rect x="60" y="20" width="140" height="100" fill="#232A3B" opacity=".05" rx="2">
                  </rect>
                  <rect x="200" y="20" width="140" height="100" fill="#555B6E" opacity=".05" rx="2">
                  </rect>
                  <rect x="340" y="20" width="140" height="100" fill="#1E4E9C" opacity=".06" rx="2">
                  </rect>
                  <rect x="60" y="120" width="140" height="100" fill="#555B6E" opacity=".05" rx="2">
                  </rect>
                  <rect x="200" y="120" width="140" height="100" fill="#1E4E9C" opacity=".05" rx="2">
                  </rect>
                  <rect x="340" y="120" width="140" height="100" fill="#1E4E9C" opacity=".07" rx="2">
                  </rect>
                  <rect x="60" y="220" width="140" height="50" fill="#232A3B" opacity=".06" rx="2">
                  </rect>
                  <rect x="200" y="220" width="140" height="50" fill="#555B6E" opacity=".05" rx="2">
                  </rect>
                  <rect x="340" y="220" width="140" height="50" fill="#555B6E" opacity=".05" rx="2">
                  </rect>
                  <line x1="60" y1="270" x2="490" y2="270" stroke="#EBD5DA" strokeWidth="1.2">
                  </line>
                  <line x1="60" y1="270" x2="60" y2="15" stroke="#EBD5DA" strokeWidth="1.2">
                  </line>
                  <text x="275" y="292" fontSize="10" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', system-ui, sans-serif" letterSpacing=".07em">
                    PROBABILITY →
                  </text>
                  <text x="16" y="155" fontSize="10" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', system-ui, sans-serif" letterSpacing=".07em" transform="rotate(-90,16,155)">
                    IMPACT →
                  </text>
                  <text x="130" y="284" fontSize="9" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    Low
                  </text>
                  <text x="270" y="284" fontSize="9" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    Medium
                  </text>
                  <text x="410" y="284" fontSize="9" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    High
                  </text>
                  <text x="52" y="248" fontSize="9" fill="#555B6E" textAnchor="end" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    Low
                  </text>
                  <text x="52" y="172" fontSize="9" fill="#555B6E" textAnchor="end" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    Med
                  </text>
                  <text x="52" y="70" fontSize="9" fill="#555B6E" textAnchor="end" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    High
                  </text>
                  <line x1="200" y1="18" x2="200" y2="270" stroke="#EBD5DA" strokeWidth=".6" strokeDasharray="3,4">
                  </line>
                  <line x1="340" y1="18" x2="340" y2="270" stroke="#EBD5DA" strokeWidth=".6" strokeDasharray="3,4">
                  </line>
                  <line x1="60" y1="120" x2="480" y2="120" stroke="#EBD5DA" strokeWidth=".6" strokeDasharray="3,4">
                  </line>
                  <line x1="60" y1="220" x2="480" y2="220" stroke="#EBD5DA" strokeWidth=".6" strokeDasharray="3,4">
                  </line>
                  <circle cx="410" cy="58" r="16" fill="#1E4E9C" opacity=".9">
                  </circle>
                  <text x="410" y="62" fontSize="10" fill="#FFF9FA" textAnchor="middle" fontWeight="700" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    R1
                  </text>
                  <text x="410" y="84" fontSize="8.5" fill="#1E4E9C" textAnchor="middle" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                    API Delay
                  </text>
                  <circle cx="270" cy="65" r="13" fill="#1E4E9C" opacity=".85">
                  </circle>
                  <text x="270" y="69" fontSize="10" fill="#FFF9FA" textAnchor="middle" fontWeight="700" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    R2
                  </text>
                  <text x="270" y="88" fontSize="8.5" fill="#1E4E9C" textAnchor="middle" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                    Beta Volume
                  </text>
                  <circle cx="395" cy="160" r="12" fill="#555B6E" opacity=".9">
                  </circle>
                  <text x="395" y="164" fontSize="10" fill="#FFF9FA" textAnchor="middle" fontWeight="700" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    R3
                  </text>
                  <text x="395" y="182" fontSize="8.5" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                    Content Delay
                  </text>
                  <circle cx="265" cy="155" r="11" fill="#555B6E" opacity=".85">
                  </circle>
                  <text x="265" y="159" fontSize="10" fill="#FFF9FA" textAnchor="middle" fontWeight="700" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    R4
                  </text>
                  <text x="265" y="177" fontSize="8.5" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                    Scope Creep
                  </text>
                  <circle cx="130" cy="162" r="10" fill="#555B6E" opacity=".8">
                  </circle>
                  <text x="130" y="166" fontSize="10" fill="#FFF9FA" textAnchor="middle" fontWeight="700" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    R5
                  </text>
                  <text x="130" y="182" fontSize="8.5" fill="#555B6E" textAnchor="middle" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                    Notif Timing
                  </text>
                  <circle cx="130" cy="242" r="9" fill="#232A3B" opacity=".85">
                  </circle>
                  <text x="130" y="246" fontSize="10" fill="#FFF9FA" textAnchor="middle" fontWeight="700" fontFamily="'Hanken Grotesk', system-ui, sans-serif">
                    R6
                  </text>
                  <text x="130" y="262" fontSize="8.5" fill="#232A3B" textAnchor="middle" fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif">
                    Store Delay
                  </text>
                </svg>
              </div>
              <div className="ipm-legend">
                <div className="ipm-leg-item">
                  <div className="ipm-leg-dot" style={{ background: "#1E4E9C" }}>
                  </div>
                  High Risk
                </div>
                <div className="ipm-leg-item">
                  <div className="ipm-leg-dot" style={{ background: "#555B6E" }}>
                  </div>
                  Medium Risk
                </div>
                <div className="ipm-leg-item">
                  <div className="ipm-leg-dot" style={{ background: "#232A3B" }}>
                  </div>
                  Low Risk
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="subt">
              Risk register
            </h3>
            <div className="rg reveal">
              <div className="rcard h">
                <div className="rl h">
                  High · R1
                </div>
                <h4>
                  Base API Delay
                </h4>
                <p>
                  If the Base API is not completed in the first 3 weeks of July, all downstream engineering tasks
                  cascade. A 1-week slip here causes a 2-week slip downstream · threatening the Beta date.
                </p>
                <div className="rmit">
                  Begin API development on Day 1 (Jul 1). Assign senior engineer. Flag as a weekly checkpoint ·
                  not just a sprint item.
                </div>
              </div>
              <div className="rcard h">
                <div className="rl h">
                  High · R2
                </div>
                <h4>
                  Beta Feedback Volume Too Low
                </h4>
                <p>
                  If the limited Beta doesn’t attract enough testers, the post-Beta bug-fix sprint will lack
                  signal · weakening final MVP quality before public launch.
                </p>
                <div className="rmit">
                  Pre-register 50+ Beta users by Aug 1 via waitlist. Target university networks (IIT, MNIT
                  communities) that match the core personas directly.
                </div>
              </div>
              <div className="rcard m">
                <div className="rl m">
                  Medium · R3
                </div>
                <h4>
                  Language Content Not Ready
                </h4>
                <p>
                  Language experts creating English and Arabic lessons work in parallel to engineering. If content
                  isn’t handed off by Jul 25, lesson modules cannot be integrated before the Beta.
                </p>
                <div className="rmit">
                  Set a hard content handoff deadline of Jul 25. Start with a minimum of 30 lessons · enough to
                  demonstrate a viable Beta experience.
                </div>
              </div>
              <div className="rcard m">
                <div className="rl m">
                  Medium · R4
                </div>
                <h4>
                  Scope Creep Post-Beta
                </h4>
                <p>
                  Stakeholders may request additional features between Beta and MVP launch. Adding unplanned work
                  in this window risks pushing the launch date.
                </p>
                <div className="rmit">
                  Enforce a feature freeze from Aug 15. Any new requests go to the Q4 backlog. Communicate this
                  boundary clearly and upfront before Beta launches.
                </div>
              </div>
              <div className="rcard m">
                <div className="rl m">
                  Medium · R5
                </div>
                <h4>
                  Notification System Accuracy
                </h4>
                <p>
                  Activity-pattern notifications require user behavior data. At MVP stage, users may not have
                  built habits yet · making smart notifications appear random or poorly timed.
                </p>
                <div className="rmit">
                  Ship basic time-based notifications in MVP. Roll out activity-pattern AI in v1.1 once behavioral
                  data exists (4 to 6 weeks post-launch).
                </div>
              </div>
              <div className="rcard l">
                <div className="rl l">
                  Low · R6
                </div>
                <h4>
                  App Store Approval Delay
                </h4>
                <p>
                  Google Play and Apple App Store reviews can take 3 to 7 days. A submission close to the target
                  date may not clear in time for the public launch announcement.
                </p>
                <div className="rmit">
                  Submit to both stores by Sep 23. Target Sep 30 as the public launch announcement date · build in
                  a 7-day approval buffer.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="comm" className="px-page-tight">
        <h2 className="st">
          After the Roadmap
        </h2>
        <p className="sd">
          The PM identifies risks and dependencies before the stakeholder meeting · not during it. The
          feedback session validates the PM’s pre-existing analysis. A living document protocol ensures
          the roadmap evolves responsibly and transparently.
        </p>
        <div className="insight warn reveal x-mbottom-2-5rem">
          <h4>
            PM Approach · Validation, Not Discovery
          </h4>
          <p>
            Coming to a stakeholder review without pre-identified risks and dependencies signals poor
            preparation. The correct approach: the PM arrives with dependencies mapped and risks rated (done
            in the What Blocks What section above). The stakeholder meeting then
            {" "}
            <strong>
              validates, challenges, and refines
            </strong>
            {" "}
            the PM’s analysis. Questions to stakeholders are oriented around confirmation · not open-ended
            discovery that puts the PM on the back foot.
          </p>
        </div>
        <div className="fg reveal">
          <div className="fb-card">
            <h4>
              PM Pre-Meeting Preparation
            </h4>
            <ul className="fb-ql">
              <li>
                All 4 work stream dependencies mapped and documented (see What Blocks What)
              </li>
              <li>
                6 risks identified, rated by severity, and mitigations proposed
              </li>
              <li>
                Timeline reviewed for internal consistency · no task starts before its dependency completes
              </li>
              <li>
                Feature list cross-checked: only MVP-prioritized features appear in current scope
              </li>
              <li>
                PM’s own confidence estimate per feature cluster scored 1 to 5 before asking stakeholders
              </li>
              <li>
                Change log template prepared for living document protocol
              </li>
            </ul>
          </div>
          <div className="fb-card">
            <h4>
              Stakeholder Review Questions
            </h4>
            <ul className="fb-ql">
              <li>
                I have mapped these 6 dependencies · are there any I’ve missed from your team’s side?
              </li>
              <li>
                I’ve rated these 6 risks · do any look higher or lower severity to you based on your experience?
              </li>
              <li>
                On a scale of 1 to 5, how confident are you in Beta readiness by the target date?
              </li>
              <li>
                On a scale of 1 to 5, is the time allotted per feature appropriate? (3 = just right, 5 = too
                much)
              </li>
              <li>
                Are there any human resource constraints for Q3 I should factor in?
              </li>
              <li>
                Any concerns about the MVP launch date from your team’s side?
              </li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: "1.5rem" }} className="reveal">
          <div className="x-overflow-x-auto">
            <table className="sht">
              <thead>
                <tr>
                  <th>
                    Stakeholder
                  </th>
                  <th>
                    Role
                  </th>
                  <th>
                    Primary Focus in Review
                  </th>
                  <th>
                    Confidence (1–5)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="rl2">
                    Lead Engineer
                  </td>
                  <td>
                    Engineering
                  </td>
                  <td>
                    API timeline validation, technical risk review, dependency sequence
                  </td>
                  <td>
                    <div className="sb">
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2">
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="rl2">
                    Lead Designer
                  </td>
                  <td>
                    Design
                  </td>
                  <td>
                    Task clarity by deliverable, mascot timeline, MVP polish scope
                  </td>
                  <td>
                    <div className="sb">
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2">
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="rl2">
                    Language Expert
                  </td>
                  <td>
                    Content
                  </td>
                  <td>
                    Content delivery deadline (Jul 25 hard date), lesson volume for Beta
                  </td>
                  <td>
                    <div className="sb">
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2">
                      </div>
                      <div className="sd2">
                      </div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="rl2">
                    Business Stakeholder
                  </td>
                  <td>
                    Strategy
                  </td>
                  <td>
                    Premium introduction timing, revenue model, launch date commitment
                  </td>
                  <td>
                    <div className="sb">
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                      <div className="sd2 f">
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="x-mtop-3rem">
          <div className="lg2 reveal">
            <div className="lc">
              <div className="lc-n">
                01
              </div>
              <h4>
                Triggers for Revision
              </h4>
              <p>
                The roadmap is updated · not replaced · when any of the following occur:
              </p>
              <ul className="tl-list">
                <li>
                  Beta user feedback reveals a Must-Have was wrong or missing
                </li>
                <li>
                  A technical blocker pushes a feature to Q4
                </li>
                <li>
                  A competitor releases a feature that changes market priority
                </li>
                <li>
                  New user research updates persona understanding
                </li>
                <li>
                  Stakeholder priority shift changes business goals
                </li>
                <li>
                  Content delivery misses the Jul 25 hard deadline
                </li>
              </ul>
            </div>
            <div className="lc">
              <div className="lc-n">
                02
              </div>
              <h4>
                Version Control Process
              </h4>
              <p>
                Every roadmap change is documented with: version number, date changed, what changed, why it
                changed, and who approved it. This prevents silent scope changes that cause team confusion.
              </p>
              <p style={{ marginTop: ".65rem", fontSize: ".78rem", color: "var(--muted)" }}>
                Changes are communicated to all stakeholders within 24 hours of approval. A changelog is pinned
                at the top of the shared roadmap document · always visible to the whole team.
              </p>
              <p style={{ marginTop: ".65rem", fontSize: ".78rem", color: "var(--muted)" }}>
                Minor changes (sub-feature re-sequencing within the same sprint) can be made by the PM
                unilaterally with documentation. Major changes require stakeholder sign-off.
              </p>
            </div>
            <div className="lc">
              <div className="lc-n">
                03
              </div>
              <h4>
                Escalation Protocol
              </h4>
              <p>
                If a change affects a Must-Have feature, the Beta date, or the MVP launch date · it requires
                sign-off from all key stakeholders, not just the PM.
              </p>
              <p style={{ marginTop: ".65rem", fontSize: ".78rem", color: "var(--muted)" }}>
                If the MVP date is at genuine risk, a full re-planning session is called within 48 hours of the
                blocker being identified. The PM comes to that session with 2 to 3 concrete options, not an open
                question.
              </p>
              <p style={{ marginTop: ".65rem", fontSize: ".78rem", color: "var(--muted)" }}>
                All decisions and rationale are documented in the changelog for future retrospective reference.
              </p>
            </div>
          </div>
        </div>
      </section>
      <LinguaflyBehaviors />
    </ProjectPage>
  )
}

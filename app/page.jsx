'use client'
import { useState } from 'react'
import styles from './page.module.css'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'retention', label: 'Retention' },
  { id: 'journey', label: 'Member journey' },
  { id: 'website', label: 'Website' },
  { id: 'practitioners', label: 'Practitioners' },
  { id: 'amazon', label: 'Amazon' },
]

function Card({ title, sub, pill, pillColor, metric, children }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div>
          <p className={styles.cardTitle}>{title}</p>
          {sub && <p className={styles.cardSub}>{sub}</p>}
        </div>
        {pill && <span className={`${styles.pill} ${styles[pillColor]}`}>{pill}</span>}
      </div>
      <hr className={styles.divider} />
      {children}
      {metric && <span className={styles.metricTag}>{metric}</span>}
    </div>
  )
}

function Points({ items }) {
  return (
    <ul className={styles.points}>
      {items.map((item, i) => (
        <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
      ))}
    </ul>
  )
}

function Overview() {
  return (
    <div>
      <p className={styles.sectionLabel}>All recommendations</p>
      <Card title="AI-powered Branded SMS retention check-ins" sub="Proactive habit support before customers cancel" pill="Retention" pillColor="pTeal" metric="North star: subscription survival rate at 90 days">
        <Points items={[
          'Bi-weekly symptom tracking (bloating, energy, regularity, skin) via SMS — 2–3 taps',
          '60 and 90-day progress reports synthesizing tracked data with science context',
          '<strong>Web app as the value unlock</strong> — check-ins work first, portal pitched after demonstrated value',
          'Frame as guided health support, not automated outreach',
        ]} />
      </Card>
      <Card title="Named competitor comparisons" sub='Replace vague "us vs. probiotics" table' pill="Brand" pillColor="pPurple" metric='Impact: conversion on "Seed vs. Ritual" search traffic'>
        <Points items={[
          'Name Ritual Synbiotic+, Garden of Life, Culturelle directly — customers Google this anyway',
          "Seed's differentiation wins in a fair comparison: 24 strains vs. 2, ViaCap delivery, AFU vs. CFU",
          'Connect each differentiator to a health outcome, not just a spec',
        ]} />
      </Card>
      <Card title="Science toggle on product page" sub="Progressive depth without leaving the page" pill="Conversion" pillColor="pBlue" metric="Impact: conversion for research-driven buyers + HCP recommendation rate">
        <Points items={[
          '<strong>Current problem:</strong> science lives on a separate page — every click away is a conversion risk',
          'Inline scientist mode revealing strain citations, AFU methodology, ViaCap data, MAPPs science',
          'AI "ask about the science" field on the product page — turns 27k annual SciCare questions into conversion asset',
          'Serves HCPs doing due diligence too — same feature, dual audience',
        ]} />
      </Card>
      <Card title="Practitioner channel activation" sub="Fullscript presence exists — flywheel doesn't" pill="B2B2C" pillColor="pAmber" metric="Impact: new subscribers via HCP referral; LTV of referred patients">
        <Points items={[
          'On Fullscript with discount codes — passive, not activated',
          'Protocol guides and condition-specific use cases (IBS, post-antibiotic, skin) for RDs, naturopaths, functional medicine MDs',
          '<strong>Referral loop:</strong> co-branded patient onboarding where practitioner can see adherence — makes DS-01 a care protocol, not a product tip',
        ]} />
      </Card>
      <Card title="Amazon → DTC conversion bridge" sub="Acquisition on Amazon, retention on seed.com" pill="Conversion" pillColor="pCoral" metric="Impact: % Amazon buyers converting to seed.com subscribers within 60 days">
        <Points items={[
          "Amazon buyers are Amazon's customers — Seed can't email, build relationships, or prevent switching",
          'Packaging inserts: QR codes to exclusive onboarding, habit tracker, first progress report only at seed.com',
          'DTC subscription must be meaningfully better — check-ins + progress reports + app are the differentiator',
        ]} />
      </Card>
    </div>
  )
}

function Retention() {
  const gutFacts = [
    { month: 'Month 2', text: 'Your gut and brain share a direct nerve — the vagus nerve sends more signals upward than down' },
    { month: 'Month 4', text: "95% of your body's serotonin is produced in your gut, not your brain" },
    { month: 'Month 6', text: 'Your microbiome weighs roughly 2kg — about the same as your liver' },
    { month: 'Month 9', text: 'Microbiome diversity peaks in early adulthood — consistency with diverse strains slows the decline' },
  ]
  return (
    <div>
      <p className={styles.sectionLabel}>Retention — detail</p>
      <Card title="The core problem">
        <Points items={[
          "Probiotics work invisibly & customers cancel not because the product failed but because they <strong>assumed</strong> it did",
          "Seed's own data: SciCare fielded 27,000 questions in 2024 — most asking \"how do I know it's working?\"",
          'Current reviews show customers canceling at 2–3 months, right before they feel results',
          'A 3-year subscriber (like myself) is still considering switching to Ritual because Seed never showed them what 3 years of consistency built and is still building...',
        ]} />
      </Card>
      <Card title="The check-in mechanic (new customer)">
        <Points items={[
          '<strong>Frequency:</strong> bi-weekly, SMS or email, 2–3 taps max',
          '<strong>Tracks:</strong> bloating, energy, regularity, skin, mood — the exact symptoms Seed claims to address. All responses stored in portal',
          '<strong>Response layer:</strong> each check-in reply powered by SciCare content — feels like a knowledgeable response, not a bot',
          "<strong>Positioning risk:</strong> Seed's reviews already flag frustration with AI-only support — frame as guided health support, not automation",
        ]} />
      </Card>
      <Card title="Progress milestones" metric="North star: subscription survival rate at 90 days">
        <Points items={[
          '<strong>60-day report:</strong> first synthesis — consistency score, symptom trends, cohort comparison. Maps to "66 days to form a habit" messaging',
          '<strong>90-day report:</strong> deeper — gut barrier function timeline, what each strain cluster is doing, what to expect in months 4–12',
          '<strong>Annual report:</strong> 12 months of symptom data, microbiome diversity narrative, what staying consistent has built',
          'The 3-year longitudinal narrative is Seed\'s single most defensible asset. Can also offer additional benefits to Seed customers - RD visits etc.',
        ]} />
      </Card>
      <div className={styles.card}>
        <p className={styles.cardTitle} style={{ marginBottom: '12px' }}>Gut science drip — example content</p>
        <div className={styles.gutGrid}>
          {gutFacts.map((f, i) => (
            <div key={i} className={styles.gutFact}>
              <p className={styles.gutMonth}>{f.month}</p>
              <p className={styles.gutText}>{f.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.insightBox}>
          <p><strong>Why this works:</strong> each fact reframes the product from "supplement I take" to "investment in something I'm learning about." Curiosity is a retention mechanic — people don't cancel things they find genuinely interesting.</p>
        </div>
      </div>
    </div>
  )
}

function Journey() {
  const years = [
    {
      num: 'Y1', title: "Prove it's working", sub: 'Highest-churn window — make the invisible visible', pill: 'Months 1–12', pillColor: 'pTeal',
      points: [
        '<strong>Bi-weekly check-ins</strong> — symptom tracking with science-backed responses',
        '<strong>60-day report</strong> — first milestone, maps to "66 days to form a habit" messaging',
        '<strong>90-day report</strong> — deeper gut health narrative, what to expect in months 4–12',
        '<strong>Gut fact drip</strong> — one surprising insight per check-in, not a newsletter',
        '<strong>No discount yet</strong> — year 1 is about belief, not price. Discounting early trains expectation',
        '<strong>Connect wellness stack</strong> — integration with Oura to press when you started taking it / streaks etc.',
      ]
    },
    {
      num: 'Y2', title: 'Deepen the identity', sub: 'They stayed — make them feel like an insider', pill: 'Months 13–24', pillColor: 'pPurple',
      points: [
        '<strong>Year 1 retrospective report</strong> — cumulative consistency score, 12-month symptom trends, cohort comparison. Switching now means losing this data',
        '<strong>Early product access</strong> — new launches before general availability. Access signal, not a discount',
        '<strong>Deeper curriculum</strong> — move from facts to mechanisms: gut-brain axis, sleep and microbiome, stress response',
        '<strong>10–15% loyalty discount</strong> at renewal — positioned as recognition, not retention panic',
        '<strong>Optional community</strong> — members-only space for the science-curious. High retention value, low build cost',
      ]
    },
    {
      num: 'Y3+', title: 'Make them an advocate', sub: "They're not subscribers — they're believers", pill: 'Year 3 and beyond', pillColor: 'pAmber',
      points: [
        '<strong>3-year longitudinal narrative</strong> — "here\'s what 3 years of consistency looks like in the research." Impossible for Ritual to replicate',
        '<strong>Referral program with real weight</strong> — year 3+ members are most credible advocates. A converted referral earns a month free',
        '<strong>Quarterly human SciCare access</strong> — direct line to team (not AI) for long-term members. Health partner, not vendor',
        '<strong>20%+ loyalty rate</strong> locked in as long as subscription is active — framed as "your loyalty rate"',
        '<strong>Product input</strong> — year 3+ cohort invited to beta test new formulations. Subscribers become stakeholders',
      ]
    },
  ]
  return (
    <div>
      <p className={styles.sectionLabel}>Member journey by year</p>
      {years.map((y, i) => (
        <div key={i} className={styles.card}>
          <div className={styles.yearHeader}>
            <p className={styles.yearNum}>{y.num}</p>
            <div style={{ flex: 1 }}>
              <p className={styles.cardTitle}>{y.title}</p>
              <p className={styles.cardSub}>{y.sub}</p>
            </div>
            <span className={`${styles.pill} ${styles[y.pillColor]}`}>{y.pill}</span>
          </div>
          <hr className={styles.divider} />
          <Points items={y.points} />
        </div>
      ))}
    </div>
  )
}

function Website() {
  return (
    <div>
      <p className={styles.sectionLabel}>Website experience</p>
      <Card title="The core UX problem" sub="Science is treated as supplementary content rather than integrated proof">
        <Points items={[
          'Science lives on a separate page — customers who want depth have to leave the product page, creating an exit point before purchase',
          'The current page tries to serve multiple audiences: consumers, biohackers, and functional medicine doctors doing due diligence',
          'Every click away from the product page is a conversion risk',
        ]} />
      </Card>
      <Card title="Idea 1: Scientist mode toggle">
        <Points items={[
          'Inline on the product page — not a separate URL, not a separate tab',
          '<strong>Default (consumer):</strong> clean storytelling, benefit-led, accessible copy',
          '<strong>Scientist mode:</strong> strain-level citations and PubMed links, AFU vs. CFU methodology, ViaCap delivery data, MAPPs prebiotic science, full QA panel',
          '<strong>Better as progressive disclosure</strong> — expandable sections with one-line answer + "go deeper" expansion. Page stays clean; depth is one tap away',
        ]} />
      </Card>
      <Card title="Idea 2: AI science layer on product page">
        <Points items={[
          'Inline "ask about the science" field — answers strain questions, delivery questions, competitor comparisons without leaving',
          'Powered by SciCare content — turns 27,000 annual manual questions into a conversion asset',
          'Same knowledge layer powering retention check-in responses — one investment, multiple surfaces',
          'Particularly valuable for HCPs doing due diligence — one practitioner recommending DS-01 to 50 patients is worth more than a single consumer conversion',
        ]} />
      </Card>
      <p className={styles.sectionLabel} style={{ marginTop: '2rem' }}>Example Competitor comparison</p>
      <div className={styles.compareGrid}>
        <div className={`${styles.compareCard} ${styles.winner}`}>
          <span className={styles.winBadge}>Recommended</span>
          <p className={styles.compareName}>Seed DS-01</p>
          <p className={styles.compareTag}>Daily Synbiotic</p>
          {[
            ['Strains', '24'],
            ['Measurement', 'AFU (flow cytometry)'],
            ['Delivery', 'ViaCap nested capsule'],
            ['Prebiotic type', 'Non-fermenting MAPPs'],
            ['Clinical trials', 'Published (IBS, gut barrier)'],
            ['Refrigeration', 'Not required'],
          ].map(([label, val]) => (
            <div key={label} className={styles.compareRow}>
              <span className={styles.compareLabel}>{label}</span>
              <span className={styles.compareVal}>{val}</span>
            </div>
          ))}
        </div>
        <div className={styles.compareCard}>
          <div style={{ height: '22px' }} />
          <p className={styles.compareName}>Ritual Synbiotic+</p>
          <p className={styles.compareTag}>Synbiotic</p>
          {[
            ['Strains', '2'],
            ['Measurement', 'CFU'],
            ['Delivery', 'Standard delayed-release'],
            ['Prebiotic type', 'Prebiotic fiber (FOS)'],
            ['Clinical trials', 'Limited'],
            ['Refrigeration', 'Not required'],
          ].map(([label, val]) => (
            <div key={label} className={styles.compareRow}>
              <span className={styles.compareLabel}>{label}</span>
              <span className={styles.compareVal}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Practitioners() {
  return (
    <div>
      <p className={styles.sectionLabel}>Practitioner channel</p>
      <Card title="Current state">
        <Points items={[
          'Seed is on Fullscript — naturopathic doctors, functional medicine MDs, RDs, holistic nutritionists can dispense DS-01',
          'Practitioners get a free month of DS-01 + discount codes to pass to patients',
          '<strong>The infrastructure exists. The activation flywheel doesn\'t.</strong>',
          'Passive presence — Seed gets discovered by practitioners who already believe, not those who need converting',
        ]} />
      </Card>
      <Card title="What's missing" metric="Impact: new subscriber acquisition via HCP referral; LTV of referred patients">
        <Points items={[
          '<strong>Practitioner education content:</strong> protocol guides for IBS, post-antibiotic recovery, skin, metabolic health; shareable patient explainers; CME-style microbiome microlearning',
          '<strong>Upgraded referral mechanic:</strong> co-branded patient onboarding where practitioner can see adherence — makes DS-01 a care protocol, not a product tip',
          '<strong>Scientist toggle</strong> directly serves this audience — an HCP doing due diligence wants strain citations, not consumer copy. And right now it is buried under the Science section, need to reduce clicks to get to appropriate content and build personalized experiences for providers.',
          'A functional medicine doctor recommending DS-01 to 50 patients with clinical authority is more powerful than any consumer ad',
        ]} />
      </Card>
    </div>
  )
}

function Amazon() {
  return (
    <div>
      <p className={styles.sectionLabel}>Amazon strategy</p>
      <Card title="The structural problem">
        <Points items={[
          "Amazon buyers are Amazon's customers — Seed cannot email them, build a relationship, or prevent a competitor switch",
          "DS-01 on Amazon risks training buyers to purchase one-off rather than subscribe — the opposite of Seed's business model",
          'Amazon is best used as a <strong>discovery and acquisition channel</strong>, not a retention channel',
        ]} />
      </Card>
      <Card title="How to bridge Amazon → DTC" metric="Impact: % Amazon buyers converting to seed.com subscribers within 60 days">
        <Points items={[
          '<strong>Packaging inserts:</strong> QR codes to exclusive onboarding, habit tracker, first progress report — only at seed.com. Creates a reason to switch channels',
          '<strong>Experience with Seed directly must be meaningfully better:</strong> check-ins + progress reports + portal are exactly what makes seed.com worth switching to',
          '<strong>Keyword segmentation:</strong> generic searches → Amazon; brand-specific terms ("Seed DS-01") → DTC where the relationship is owned',
          "<strong>Subscribe & Save</strong> on Amazon is a fallback — better than one-off, but Seed doesn't own that subscriber relationship",
        ]} />
      </Card>
    </div>
  )
}


const sectionComponents = { overview: Overview, retention: Retention, journey: Journey, website: Website, practitioners: Practitioners, amazon: Amazon }

export default function Home() {
  const [active, setActive] = useState('overview')
  const ActiveSection = sectionComponents[active]
  return (
    <main className={styles.main}>
      <div className={styles.site}>
        <div className={styles.hero}>
          <p className={styles.heroLabel}>Consulting brief</p>
          <h1 className={styles.heroTitle}>Seed Health — growth opportunities</h1>
          <p className={styles.heroDesc}>Five product and growth recommendations across retention, brand, conversion, and practitioner channels.</p>
          <p className={styles.heroDesc}>Created by Pooja Pradhan</p>
          <div className={styles.heroMeta}>
            <p className={styles.metaItem}>April <span>2026</span></p>
            <p className={styles.metaItem}>Prepared for <span>Jay Shek</span></p>
            <p className={styles.metaItem}>Perspective <span>3-year DS-01 subscriber + PM</span></p>
          </div>
        </div>
        <nav className={styles.nav}>
          {sections.map(s => (
            <button key={s.id} className={`${styles.navBtn} ${active === s.id ? styles.navActive : ''}`} onClick={() => setActive(s.id)}>
              {s.label}
            </button>
          ))}
        </nav>
        <ActiveSection />
      </div>
    </main>
  )
}

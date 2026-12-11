import { VERIFIED_ON_DEC11, NOT_PUBLISHED } from '../../../lib/platforms.js'
import { SITE_NAME, siteUrl, absolute } from '../../../lib/site.js'
import { longDate, splitAnswer } from '../../../lib/format.js'
import {
  graph,
  organizationNode,
  websiteNode,
  webPageNode,
  articleNode,
  breadcrumbNode,
  faqNode,
} from '../../../lib/schema.js'
import PostActions from '../../../components/PostActions.js'

// Fully code-backed static comparison route under /compare.
// Server-rendered without requiring a database record.
const SLUG = 'power-automate-vs-make'
const URL = absolute(`/compare/${SLUG}`)

const TITLE = 'Microsoft Power Automate vs Make (2026): Enterprise Governance, RPA and Visual AI Agents'
const META_TITLE = 'Power Automate vs Make: Governance & AI (2026)'
const META_DESCRIPTION =
  'Power Automate suits Microsoft 365 enterprises needing desktop RPA, Managed Environments, and Copilot Studio governance. Make fits multi-app teams needing visual AI agents, MCP tools, and credit-based usage pricing.'

const SUMMARY =
  'Microsoft Power Automate is the stronger choice for organizations standardized on Microsoft 365 that need desktop RPA for legacy Windows apps and strict Power Platform DLP governance. Make is better suited to cross-app teams that prioritize rapid visual scenario building, Make AI Agents with MCP tools, and usage-based credit tiers.'

const SPEC_ROWS = [
  {
    criterion: 'Price from',
    pa: (
      <>
        Power Automate Premium: $15/user/mo (billed annually). Power Automate Process: $150/bot/mo (billed annually). Basic cloud flows included in qualifying Microsoft 365 plans.{' '}
        <a href="#source-3" className="fn-ref" title="Microsoft Power Automate official pricing">
          [3]
        </a>
      </>
    ),
    make: (
      <>
        Free: $0/mo (1,000 credits/mo). Paid Core, Pro, and Teams plans start at 10,000 credits/mo with volume-based pricing on Make&rsquo;s live calculator; Enterprise is custom.{' '}
        <a href="#source-5" className="fn-ref" title="Make official pricing">
          [5]
        </a>
      </>
    ),
  },
  {
    criterion: 'Free / included tier',
    pa: 'Included cloud flows with standard connectors in qualifying Microsoft 365 subscriptions.',
    make: 'Free plan with $0/mo, 1,000 credits/mo, 2 active scenarios, and 15-minute minimum run intervals.',
  },
  {
    criterion: 'Billing model',
    pa: 'Licensed per user (Premium) or per bot/process (Process), plus Hosted Process and Azure pay-as-you-go options.',
    make: 'Usage-based credits (formerly operations) across Core, Pro, Teams, and Enterprise tiers.',
  },
  {
    criterion: 'Enterprise governance',
    pa: 'Power Platform Managed Environments, tenant-wide flow/connection inventory, consolidated licensing reporting, and Data Loss Prevention (DLP) policies.',
    make: 'Make Grid live automation map with ownership, status, audit history, and role-based access control; organization-wide app/AI policies announced at Waves 2026.',
  },
  {
    criterion: 'Desktop RPA',
    pa: 'True desktop flows for legacy Windows software, green-screen apps, and SAP GUI transactions without APIs.',
    make: 'No desktop RPA; automates through APIs and web application integrations.',
  },
  {
    criterion: 'AI agent capabilities',
    pa: 'Copilot Studio agent flows covered by DLP policies; agents can invoke Power Automate desktop flows directly.',
    make: 'Rebuilt Make AI Agents (Feb 2026), MCP tools (Jun 2026), multi-agent sub-agents (Jul 2026), and Maia plain-language builder.',
  },
  {
    criterion: 'App connectors',
    pa: 'Standard and premium Microsoft/third-party connectors plus custom connectors across Power Platform.',
    make: 'Visual scenario builder connecting 3,500+ apps, routers, filters, and custom HTTP/API modules.',
  },
  {
    criterion: 'Deployment',
    pa: 'Microsoft cloud environments plus local desktop RPA runtimes and hosted VM options.',
    make: 'Managed cloud automation platform.',
  },
  {
    criterion: 'Best suited to',
    pa: 'Microsoft-centric enterprises needing desktop RPA, regulated data controls, and strict IT administration.',
    make: 'Multi-app business and ops teams building fast visual workflows and cross-SaaS AI agents.',
  },
]

const FAQ = [
  {
    q: 'What is the main difference between Power Automate and Make in 2026?',
    a: 'Power Automate is built around Microsoft Power Platform governance, per-user/per-bot licensing, and desktop RPA for legacy Windows applications. Make is a visual, usage-based automation platform designed for rapid cross-app workflows, Make AI Agents, and MCP tool orchestration across third-party SaaS.',
  },
  {
    q: 'Does Make have desktop RPA like Power Automate?',
    a: 'No. Make automates exclusively through APIs and web-connected applications and does not offer desktop UI automation. Power Automate provides native desktop flows for automating legacy Windows software, green-screen terminals, and SAP GUI screens that lack APIs.',
  },
  {
    q: 'How do Power Automate and Make price AI and workflow usage?',
    a: 'Power Automate Premium is $15 per user per month and Power Automate Process is $150 per bot per month (billed annually), with basic flows included in qualifying Microsoft 365 plans. Make offers a $0/mo Free tier with 1,000 credits/month and scales paid tiers by monthly credit volume starting at 10,000 credits/month.',
  },
  {
    q: 'How do their AI agent capabilities compare?',
    a: 'Power Automate connects with Microsoft Copilot Studio, allowing governed agent flows and direct execution of desktop RPA flows under Power Platform DLP policies. Make rebuilt Make AI Agents in February 2026, adding MCP tool support in June 2026, sub-agents in July 2026, and the Maia natural-language builder.',
  },
  {
    q: 'Which platform has stronger enterprise governance?',
    a: 'Power Automate offers mature tenant-level administration through Power Platform Managed Environments, DLP policies covering cloud, desktop, and agent flows, and dependency inventory reporting. Make provides Make Grid for live visual mapping, ownership, and audit history, with organization-wide app and AI policies announced as coming soon at Waves 2026.',
  },
  {
    q: 'Can enterprises use Power Automate and Make together?',
    a: 'Yes. Many organizations standardize on Power Automate for governed core Microsoft 365 processes and legacy desktop RPA, while using Make for fast, cross-SaaS integrations and visual AI agent experimentation.',
  },
]

const SOURCES = [
  {
    platform: 'Microsoft Power Automate',
    label: 'Microsoft Learn — Power Automate 2026 release wave 1 plan',
    url: 'https://learn.microsoft.com/en-my/power-platform/release-plan/2026wave1/power-automate/',
  },
  {
    platform: 'Microsoft Power Automate',
    label: 'Microsoft Power Platform Blog — Tools in Copilot Studio',
    url: 'https://www.microsoft.com/en-us/power-platform/blog/product/tools-in-copilot-studio/',
  },
  {
    platform: 'Microsoft Power Automate',
    label: 'Microsoft — Power Automate Official Pricing',
    url: 'https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing',
  },
  {
    platform: 'Make',
    label: 'Make — Product Overview',
    url: 'https://www.make.com/product',
  },
  {
    platform: 'Make',
    label: 'Make — Official Pricing & Credit Tiers',
    url: 'https://www.make.com/en/pricing',
  },
  {
    platform: 'Make',
    label: 'Make Blog — Waves 2026 "The Glass Box for the Agentic Era" (20 Oct 2026)',
    url: 'https://www.make.com/en/blog/waves26-the-glass-box-for-the-agentic-era',
  },
  {
    platform: 'Make',
    label: 'Make — What\'s New Release Log',
    url: 'https://make.com/whats-new',
  },
]

export const metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: URL,
    siteName: SITE_NAME,
    type: 'article',
    locale: 'en_US',
    images: [
      {
        url: absolute(`/compare/${SLUG}/opengraph-image`),
        width: 1200,
        height: 630,
        alt: META_TITLE,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [absolute(`/compare/${SLUG}/opengraph-image`)],
  },
}

export default function PowerAutomateVsMakePage() {
  const verified = new Date(`${VERIFIED_ON_DEC11}T00:00:00Z`).toISOString()
  const path = `/compare/${SLUG}`

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Comparisons', href: '/#comparisons' },
    { name: 'Power Automate vs Make', href: path },
  ]

  const breadcrumb = breadcrumbNode(path, crumbs)

  const faqList = FAQ.map((f) => {
    const [lead, rest] = splitAnswer(f.a)
    return { ...f, a: lead, more: rest }
  })

  const software = [
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL}#software-power-automate`,
      name: 'Microsoft Power Automate',
      applicationCategory: 'BusinessApplication',
      url: 'https://www.microsoft.com/en-us/power-platform/products/power-automate',
      description:
        'Enterprise cloud workflow, desktop RPA, and Copilot Studio agent orchestration platform within Microsoft Power Platform.',
      publisher: { '@type': 'Organization', name: 'Microsoft' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL}#software-make`,
      name: 'Make',
      applicationCategory: 'BusinessApplication',
      url: 'https://www.make.com',
      description:
        'Visual cloud automation and AI agent platform featuring Make Grid governance, MCP tools, sub-agents, and credit-based usage pricing.',
      publisher: { '@type': 'Organization', name: 'Make (Celonis)' },
    },
  ]

  const jsonLd = graph([
    organizationNode(),
    websiteNode(),
    breadcrumb,
    software,
    faqNode(path, faqList),
    webPageNode({
      path,
      name: META_TITLE,
      description: META_DESCRIPTION,
      about: software.map((n) => ({ '@id': n['@id'] })),
      breadcrumbId: breadcrumb['@id'],
      dateModified: VERIFIED_ON_DEC11,
    }),
    articleNode({
      path,
      headline: TITLE,
      description: META_DESCRIPTION,
      author: {
        '@type': 'Organization',
        name: 'PlayTheTech Editorial Team',
        url: siteUrl(),
      },
      datePublished: VERIFIED_ON_DEC11,
      dateModified: VERIFIED_ON_DEC11,
      image: absolute(`${path}/opengraph-image`),
      about: software.map((n) => ({ '@id': n['@id'] })),
      citation: SOURCES.map((s) => s.url),
    }),
  ])

  const toc = [
    { id: 'comparison-table', label: 'Comparison table' },
    { id: 'governance', label: 'Enterprise governance' },
    { id: 'rpa', label: 'Desktop RPA' },
    { id: 'ai-agents', label: 'AI agents & MCP' },
    { id: 'pricing', label: 'Pricing: users vs usage' },
    { id: 'power-automate-fit', label: 'Where Power Automate is stronger' },
    { id: 'make-fit', label: 'Where Make is stronger' },
    { id: 'verdict', label: 'Verdict' },
    { id: 'faq', label: 'Frequently asked questions' },
    { id: 'sources', label: 'Sources' },
  ]

  const cell = (v) =>
    v === NOT_PUBLISHED ? <span className="not-published">{NOT_PUBLISHED}</span> : v

  return (
    <>
      <div className="post-hero">
        <div className="shell">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((c, i) =>
                i === crumbs.length - 1 ? (
                  <li key={c.href} aria-current="page">
                    {c.name}
                  </li>
                ) : (
                  <li key={c.href}>
                    <a href={c.href}>{c.name}</a>
                  </li>
                ),
              )}
            </ol>
          </nav>

          <p className="eyebrow">Head-to-Head Benchmark &mdash; Enterprise Automation &amp; AI Agents</p>
          <h1>{TITLE}</h1>

          <div className="post-meta">
            <span className="updated">
              Last updated: <time dateTime={VERIFIED_ON_DEC11}>{longDate(verified)}</time>
            </span>
            <span>By PlayTheTech Editorial Team</span>
            <span>Power Automate vs Make</span>
            <span>Verified vendor documentation</span>
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="post-layout">
          <article className="post post-shell">
            <PostActions slug={SLUG} title={TITLE} url={URL} variant="share" />

            <div className="answer">
              <h2 className="answer-heading">The Short Answer</h2>
              <p className="lead">{SUMMARY}</p>
            </div>

            <figure className="shot featured-shot">
              <img
                src="/images/power-automate-vs-make.jpg"
                alt="Power Automate enterprise governance shield versus Make visual AI agent node network"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>
                Microsoft Power Automate (centralized DLP &amp; RPA governance) vs Make (visual
                node-based AI agent orchestration).
              </figcaption>
            </figure>

            <section className="industry-section" data-reveal>
              <h2 id="comparison-table">Power Automate vs Make Comparison Table</h2>
              <p>
                Two years ago, choosing between Power Automate and Make mostly came down to whether
                an organization ran on Microsoft. In 2026, both platforms build AI agents and target
                enterprise automation, so the decision hinges on governance depth, desktop RPA, and
                licensing structure.
              </p>

              <div className="table-wrap">
                <table className="spec">
                  <caption>
                    Microsoft Power Automate compared with Make &mdash; verified vendor documentation,
                    read {longDate(verified)}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Criterion</th>
                      <th scope="col">Microsoft Power Automate</th>
                      <th scope="col">Make</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPEC_ROWS.map((row) => (
                      <tr key={row.criterion}>
                        <th scope="row" className="cell">
                          <strong>{row.criterion}</strong>
                        </th>
                        <td className="cell">{cell(row.pa)}</td>
                        <td className="cell">{cell(row.make)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="table-caption">
                Pricing note: Power Automate bills per user or per bot, whereas Make bills by
                monthly credit usage. Verify exact regional pricing and Microsoft 365 entitlement
                coverage before purchase.
              </p>

              <figure className="shot">
                <img
                  src="/images/power-automate-vs-make-overview.jpg"
                  alt="Side-by-side summary comparing Microsoft Power Automate and Make across governance, desktop RPA, AI agents, and pricing model"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  Power Automate vs Make (2026) — architectural summary across governance, RPA, AI
                  agents, and pricing model (created 11 December 2026).
                </figcaption>
              </figure>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="governance">How do Power Automate and Make differ on enterprise governance?</h2>
              <p>
                Power Automate&rsquo;s governance comes from the wider Microsoft Power Platform.
                Microsoft&rsquo;s 2026 release wave 1 updates add consolidated licensing and usage
                reporting in the admin center, alongside deeper inventory of flow dependencies,
                connections, and environments.
              </p>
              <p>
                Its Data Loss Prevention (DLP) policies cover cloud flows, desktop flows, and agent
                flows in Copilot Studio. For large IT teams that enforce strict rules over which
                connectors users can combine, Power Automate provides granular administrative control.
              </p>
              <p>
                Make takes a visual approach. According to Make, Make Grid renders a live map of
                running automations with ownership, status, and audit history for each scenario,
                paired with role-based access control over who can edit workflows. At its Waves 2026
                event in October, Make outlined a &ldquo;glass box&rdquo; vision and announced
                organization-wide policies on apps and AI models, marked as coming soon.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="rpa">Which platform wins on desktop RPA and legacy ERP automation?</h2>
              <p>
                Power Automate wins by default when you need to automate legacy Windows software
                without an API, such as an on-premise ERP screen or an SAP GUI transaction. Its
                desktop flows deliver true robotic process automation (RPA), and Microsoft allows
                Copilot Studio agents to call desktop flows directly when a task requires exact,
                step-by-step UI execution.
              </p>
              <p>
                Make has no desktop RPA capability. It operates through APIs and web applications,
                which covers modern cloud SaaS stacks well but cannot drive green-screen or
                Windows-only client software that lacks an API.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="ai-agents">How do Copilot Studio and Make AI Agents compare?</h2>
              <p>
                Make released a rebuilt version of Make AI Agents in February 2026, added Model
                Context Protocol (MCP) tools in June 2026, and introduced sub-agents in July 2026 so
                one agent can delegate tasks to another. Its Maia assistant also turns plain-language
                requests into scenarios and agents.
              </p>
              <p>
                Power Automate&rsquo;s agent architecture runs through Microsoft Copilot Studio.
                Agent flows give AI agents deterministic, governed steps to execute, and the same
                DLP policies that protect cloud flows apply to agent flows as well. Make feels faster
                for cross-app experimentation, while Microsoft provides tighter guardrails when
                agents touch regulated enterprise data.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="pricing">How does Power Automate per-user pricing compare to Make usage credits?</h2>
              <p>
                Power Automate is licensed per user ($15/user/mo for Premium, billed annually) or
                per bot ($150/bot/mo for Process, billed annually), and basic cloud flows with
                standard connectors are often covered by existing Microsoft 365 licenses.
              </p>
              <p>
                Make charges by usage credits: its Free plan includes $0/mo for 1,000 credits/month,
                while paid Core, Pro, and Teams plans start at 10,000 credits/month and differ
                mainly in credit volume, execution priority, and team/governance controls. With many
                builders and modest run volumes, Make is often cheaper; with a few high-volume flows
                running inside Microsoft 365, Power Automate frequently costs less.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="power-automate-fit">Where is Power Automate stronger?</h2>

              <h3>Strengths</h3>
              <ul>
                <li>
                  <strong>Enterprise DLP &amp; Admin Controls:</strong> Managed Environments,
                  connector-level DLP policies, and tenant-wide dependency/licensing inventory.
                </li>
                <li>
                  <strong>True Desktop RPA:</strong> Automates legacy Windows software, ERP
                  clients, and SAP GUI screens that have no APIs.
                </li>
                <li>
                  <strong>Copilot Studio Integration:</strong> Agents can call governed agent
                  flows and desktop RPA flows directly.
                </li>
                <li>
                  <strong>Microsoft 365 Synergy:</strong> Standard connectors and basic cloud flows
                  are often already included in existing Microsoft 365 agreements.
                </li>
              </ul>

              <h3>Limitations</h3>
              <ul>
                <li>
                  <strong>Premium Connector Licensing:</strong> Non-standard and custom connectors
                  require stepping up from included Microsoft 365 plans to paid Premium or Process
                  licenses.
                </li>
                <li>
                  <strong>Complex Licensing Matrix:</strong> Balancing user, per-bot, Hosted
                  Process, and Azure pay-as-you-go tiers adds procurement overhead.
                </li>
                <li>
                  <strong>Heavier Setup for Non-Microsoft Teams:</strong> Less intuitive than Make
                  when orchestrating rapid multi-vendor SaaS experiments outside Microsoft.
                </li>
              </ul>

              <p>
                <strong>Skip Power Automate if:</strong> your team operates mostly outside the
                Microsoft ecosystem, does not need desktop RPA, and prefers a visual usage-based
                builder for cross-SaaS workflows.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="make-fit">Where is Make stronger?</h2>

              <h3>Strengths</h3>
              <ul>
                <li>
                  <strong>Visual Canvas &amp; Make Grid:</strong> Live visual map of active
                  scenarios with ownership, status, and audit history.
                </li>
                <li>
                  <strong>Modular AI Agents &amp; MCP:</strong> Rebuilt Make AI Agents (Feb 2026),
                  MCP tool integration (Jun 2026), sub-agents (Jul 2026), and Maia plain-language
                  building.
                </li>
                <li>
                  <strong>Usage-Based Entry Economics:</strong> Free tier (1,000 credits/mo) and
                  scalable 10,000+ credit tiers without per-builder seat fees on entry plans.
                </li>
                <li>
                  <strong>Broad SaaS Connectivity:</strong> Connects 3,500+ cloud apps with routers,
                  filters, and custom HTTP modules.
                </li>
              </ul>

              <h3>Limitations</h3>
              <ul>
                <li>
                  <strong>No Desktop RPA:</strong> Cannot automate legacy on-premise Windows apps or
                  SAP GUI screens without an API.
                </li>
                <li>
                  <strong>Developing Enterprise Policies:</strong> Organization-wide app and AI
                  model governance policies announced at Waves 2026 were still marked as coming soon.
                </li>
                <li>
                  <strong>Credit Scaling at High Volume:</strong> Heavy, high-frequency workflows can
                  require larger monthly credit tiers compared to flat per-user Microsoft 365
                  entitlements.
                </li>
              </ul>

              <p>
                <strong>Skip Make if:</strong> you must automate legacy Windows/ERP desktop screens
                with no APIs, or your IT security team requires Microsoft Power Platform DLP and
                tenant-level Managed Environments.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="verdict">Verdict: should you choose Power Automate or Make?</h2>
              <ul>
                <li>
                  <strong>Choose Power Automate if:</strong> you run on Microsoft 365, need desktop
                  RPA for legacy Windows or SAP GUI systems, or answer to strict IT and compliance
                  teams requiring DLP and Managed Environments.
                </li>
                <li>
                  <strong>Choose Make if:</strong> your stack spans many non-Microsoft SaaS apps
                  and business or ops teams want to build visual workflows and MCP-enabled AI agents
                  quickly.
                </li>
                <li>
                  <strong>Use both if:</strong> you are a mid-to-large enterprise splitting
                  workloads — Power Automate for governed core processes and desktop RPA, and Make
                  for fast, cross-app experiments.
                </li>
              </ul>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="faq">Frequently asked questions</h2>
              {faqList.map((f) => (
                <div key={f.q} className="faq-item">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                  {f.more ? <p className="faq-more">{f.more}</p> : null}
                </div>
              ))}
            </section>

            <section className="sources" data-reveal>
              <h2 id="sources">Sources</h2>
              <ol>
                {SOURCES.map((s, i) => (
                  <li key={s.url} id={`source-${i + 1}`}>
                    <span className="src-label">
                      {s.platform} &mdash; {s.label}
                    </span>{' '}
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow">
                      {s.url}
                    </a>
                  </li>
                ))}
              </ol>
              <p className="src-more">
                All facts were verified against official vendor documentation and release plans on{' '}
                {longDate(verified)}. This comparison is documentation-based, not hands-on testing.
                Neither vendor pays for inclusion or ranking.
              </p>
            </section>

            <section className="industry-related" data-reveal>
              <h2>Related benchmarks</h2>
              <ul className="related-links-list">
                <li>
                  <a href="/compare/n8n-vs-zapier-ai-workflows">
                    <strong>n8n vs Zapier for AI Workflow Automation (2026)</strong> &mdash;
                    execution billing vs task multipliers and self-hosting control
                  </a>
                </li>
                <li>
                  <a href="/compare/oracle-fusion-ai-agents-vs-sap-joule-manufacturing">
                    <strong>Oracle Fusion AI Agents vs SAP Joule (2026)</strong> &mdash;
                    head-to-head evaluation of ERP-native AI agents
                  </a>
                </li>
                <li>
                  <a href="/platform/uipath">
                    <strong>UiPath Agentic Automation profile</strong> &mdash; enterprise RPA and
                    SAP order-to-cash automation
                  </a>
                </li>
                <li>
                  <a href="/platform/microsoft-dynamics-365-copilot">
                    <strong>Microsoft Dynamics 365 + Copilot profile</strong> &mdash; Microsoft
                    ecosystem pricing and capabilities
                  </a>
                </li>
              </ul>
            </section>
          </article>

          <aside className="post-aside" aria-label="Comparison facts and platform links">
            <div className="aside-card toc">
              <p className="aside-label">On this page</p>
              <ol>
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`}>{t.label}</a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="aside-card">
              <p className="aside-label">Comparison at a glance</p>
              <dl className="aside-facts">
                <div>
                  <dt>Format</dt>
                  <dd>Head-to-head comparison</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Governance, RPA &amp; AI agents</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>Primary vendor documentation</dd>
                </div>
                <div>
                  <dt>Last verified</dt>
                  <dd>{longDate(verified)}</dd>
                </div>
              </dl>
            </div>

            <div className="aside-card aside-links">
              <p className="aside-label">Primary vendor links</p>
              <ul>
                <li>
                  <a
                    href="https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    Power Automate Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.make.com/en/pricing"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    Make Official Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="aside-card aside-cta">
              <p className="aside-cta-lead">Need a different tool compared?</p>
              <p>
                We add comparisons based on reader demand. Requests are free and unsponsored.
              </p>
              <a className="button" href="/request">
                Request a comparison
              </a>
            </div>
          </aside>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}

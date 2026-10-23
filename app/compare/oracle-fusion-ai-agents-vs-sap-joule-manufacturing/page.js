import { getPlatform, VERIFIED_ON_OCT23, NOT_PUBLISHED } from '../../../lib/platforms.js'
import { SITE_NAME, absolute } from '../../../lib/site.js'
import { longDate, splitAnswer } from '../../../lib/format.js'
import {
  graph,
  organizationNode,
  websiteNode,
  webPageNode,
  articleNode,
  breadcrumbNode,
  softwareNode,
  faqNode,
  AUTHOR_REF,
} from '../../../lib/schema.js'
import PostActions from '../../../components/PostActions.js'

// A static comparison route under /compare, taking precedence over [slug].
// Fully code-backed and renders server-side without requiring a database record.
const SLUG = 'oracle-fusion-ai-agents-vs-sap-joule-manufacturing'
const URL = absolute(`/compare/${SLUG}`)

const TITLE = 'Oracle Fusion AI Agents vs SAP Joule for Manufacturing (2026)'
const META_TITLE = 'Oracle Fusion AI Agents vs SAP Joule (2026)'
const META_DESCRIPTION =
  'Head-to-head evaluation of Oracle Fusion AI Agents and SAP Joule for manufacturing: ERP connectivity, finance and SCM skills, Joule Base pricing, and commercial terms.'

const SUMMARY =
  'Oracle Fusion AI Agents bundles AI Agent Studio and pre-built SCM and finance agents into the Fusion subscription at no extra license fee. SAP Joule operates natively inside SAP S/4HANA with Joule Base included at ₹0.00/mo in India ($0.00/mo in the US), while autonomous workflows consume metered SAP AI Units. Both eliminate external middleware, but each is bound strictly to its host ERP.'

const SPEC_ROWS = [
  {
    criterion: 'Commercial model',
    oracle: 'Bundled at no additional license cost with Fusion Cloud ERP / SCM subscription',
    sap: 'Joule Base bundled at ₹0.00/mo (India) / $0.00/mo (US); Premium AI consumes metered SAP AI Units',
  },
  {
    criterion: 'ERP connectivity',
    oracle: 'Native — runs inside Oracle Fusion Cloud ERP & SCM (no external connector or replication)',
    sap: 'Native — runs inside SAP S/4HANA Cloud Public and Private Edition (no external connector)',
  },
  {
    criterion: 'Agent customization',
    oracle: 'AI Agent Studio (Navigator → Tools → AI Agent Studio) + Agentic Applications Builder',
    sap: NOT_PUBLISHED,
  },
  {
    criterion: 'Partner marketplace',
    oracle: 'Embedded AI Agent Marketplace with Oracle-validated, partner-built agents',
    sap: NOT_PUBLISHED,
  },
  {
    criterion: 'Manufacturing & SCM skills',
    oracle: 'SCM generative AI for work orders, shift handoffs, maintenance scheduling & supplier insights',
    sap: 'Quotation retrieval filtered by sold-to party, org & division; price renewal & order status',
  },
  {
    criterion: 'Margin protection',
    oracle: NOT_PUBLISHED,
    sap: NOT_PUBLISHED,
  },
  {
    criterion: 'CRM automation',
    oracle: 'Native to Oracle CX only; no third-party CRM connection published',
    sap: 'Native to SAP business objects only; no third-party CRM connection published',
  },
  {
    criterion: 'Implementation timeline',
    oracle: NOT_PUBLISHED,
    sap: NOT_PUBLISHED,
  },
  {
    criterion: 'Microsoft 365 / Teams surface',
    oracle: NOT_PUBLISHED,
    sap: NOT_PUBLISHED,
  },
]

const FAQ = [
  {
    q: 'Does Oracle or SAP include AI at no extra cost?',
    a: 'Both offer zero-dollar entry points, but each is tied to an underlying enterprise cloud subscription. Oracle includes AI Agent Studio and embedded agents at no additional licensing fee for Fusion Cloud subscribers. SAP officially lists Joule Base at ₹0.00 per month on its India pricing page and USD $0.00 per month on the US SAP Store for qualifying cloud contracts, while advanced autonomous workflows consume metered SAP AI Units. In both platforms, the base ERP subscription governs the real annual cost.',
  },
  {
    q: 'How does SAP Joule pricing work in India versus the US?',
    a: 'SAP lists Joule Base at ₹0.00 per month on its official India AI pricing page and USD $0.00 per month on the official US SAP Store for qualifying cloud subscriptions. Both regional listings require active entitlement activation and cloud prerequisites. Complex agents and autonomous processes require separate commercial conditions or consumption-based SAP AI Units on top of the base subscription.',
  },
  {
    q: 'Can either AI agent protect manufacturing margins during quoting?',
    a: 'Neither vendor publishes an autonomous margin protection agent. While Oracle Fusion and SAP S/4HANA store the required historical pricing, rebate, freight, and cost data, neither vendor publishes automated AI safeguards to enforce floor margins or flag margin degradation during rep quoting. Organizations must rely on standard ERP approval rules rather than agentic margin intelligence.',
  },
  {
    q: 'How do these platforms integrate with shop-floor manufacturing operations?',
    a: 'Oracle publishes dedicated SCM AI capabilities covering manufacturing work order generation, shift handover summaries, and equipment maintenance scheduling in Oracle Fusion SCM. SAP Joule documents transactional and navigational skills over sales quotations, price renewals, and sales order status in S/4HANA, but does not detail shop-floor execution agents in its public capabilities guide.',
  },
  {
    q: 'Can either agent connect to a third-party CRM like Salesforce?',
    a: 'Not natively. Oracle Fusion AI Agents interact natively only with Oracle CX. SAP Joule interacts natively only with SAP business objects. If a manufacturing enterprise runs SAP ERP alongside Salesforce CRM, neither vendor publishes an AI assistant that bridges both systems without third-party integration middleware.',
  },
  {
    q: 'Were these platforms evaluated through hands-on testing?',
    a: 'No. This comparison is based strictly on primary-source vendor documentation, published technical capability specifications, and official pricing filings as mandated by PlayTheTech editorial standards.',
  },
]

const SOURCES = [
  {
    platform: 'Oracle Fusion AI Agents',
    label: 'Oracle Documentation — Artificial Intelligence in Oracle Fusion Cloud SCM',
    url: 'https://docs.oracle.com/en/cloud/saas/fusion-ai/aiafl/ai-scm.html',
  },
  {
    platform: 'Oracle Fusion AI Agents',
    label: 'Oracle — Oracle expands AI Agent Studio for Fusion Applications with Agentic Applications Builder (24 March 2026)',
    url: 'https://www.oracle.com/news/announcement/oracle-expands-ai-agent-studio-for-fusion-applications-with-agentic-applications-builder-2026-03-24/',
  },
  {
    platform: 'SAP Joule',
    label: 'SAP India — AI Assistant & Joule Pricing (Official Listing, ₹0.00/mo)',
    url: 'https://www.sap.com/india/products/artificial-intelligence/pricing.html',
  },
  {
    platform: 'SAP Joule',
    label: 'SAP Store — Joule Base (Official Pricing, USD 0.00/mo)',
    url: 'https://store.sap.com/dcp/en/product/display-0000062325_live_v1/joule-base',
  },
  {
    platform: 'SAP Joule',
    label: 'SAP Help Portal — Joule Capabilities (PUBLIC, document version 1.0.0, 2026-08-27)',
    url: 'https://help.sap.com/doc/1b82af8383e2443eaa95a034a70beb1b/CLOUD/en-US/c0bb884c3e27438695f4750b547aac77.pdf',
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

export default function OracleVsJoulePage() {
  const verified = new Date(`${VERIFIED_ON_OCT23}T00:00:00Z`).toISOString()
  const path = `/compare/${SLUG}`

  const oraclePlatform = getPlatform('oracle-fusion-ai-agents')
  const sapPlatform = getPlatform('sap-joule')

  const software = [oraclePlatform, sapPlatform].filter(Boolean).map(softwareNode)

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Comparisons', href: '/#comparisons' },
    { name: 'Oracle Fusion vs SAP Joule', href: path },
  ]

  const breadcrumb = breadcrumbNode(path, crumbs)

  // 7.01: split FAQ answer to 60 words for concise answer engine summary
  const faqList = FAQ.map((f) => {
    const [lead, rest] = splitAnswer(f.a)
    return { ...f, a: lead, more: rest }
  })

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
      dateModified: verified,
    }),
    articleNode({
      path,
      headline: TITLE,
      description: META_DESCRIPTION,
      author: AUTHOR_REF(),
      datePublished: VERIFIED_ON_OCT23,
      dateModified: verified,
      image: absolute(`${path}/opengraph-image`),
      about: software.map((n) => ({ '@id': n['@id'] })),
      citation: SOURCES.map((s) => s.url),
    }),
  ])

  const toc = [
    { id: 'comparison-table', label: 'Comparison table' },
    { id: 'editorial-analysis', label: 'Editorial analysis' },
    { id: 'oracle-analysis', label: 'Oracle Fusion AI Agents' },
    { id: 'sap-analysis', label: 'SAP Joule' },
    { id: 'verdict', label: 'Verdict' },
    { id: 'faq', label: 'FAQ' },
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
                  <li key={c.href} aria-current="page">{c.name}</li>
                ) : (
                  <li key={c.href}><a href={c.href}>{c.name}</a></li>
                ),
              )}
            </ol>
          </nav>

          <p className="eyebrow">Head-to-Head Benchmark &mdash; ERP-Native AI</p>
          <h1>{TITLE}</h1>

          <div className="post-meta">
            <span className="updated">
              Last updated: <time dateTime={verified}>{longDate(verified)}</time>
            </span>
            <span>By PlayTheTech Editorial Team</span>
            <span>Oracle Fusion AI Agents vs SAP Joule</span>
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

            <section className="industry-section" data-reveal>
              <h2 id="comparison-table">Oracle Fusion AI Agents vs SAP Joule Comparison Table</h2>
              <p>
                Both platforms operate directly inside their respective ERP suites rather than connecting
                over external API middleware. While this architecture eliminates synchronization latency,
                each assistant remains strictly contained within its host vendor ecosystem.
              </p>

              <div className="table-wrap">
                <table className="spec">
                  <caption>
                    Oracle Fusion AI Agents compared with SAP Joule &mdash; verified vendor documentation, read{' '}
                    {longDate(verified)}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Dimension</th>
                      <th scope="col">Oracle Fusion AI Agents</th>
                      <th scope="col">SAP Joule</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPEC_ROWS.map((row) => (
                      <tr key={row.criterion}>
                        <th scope="row" className="cell">
                          <strong>{row.criterion}</strong>
                        </th>
                        <td className="cell">{cell(row.oracle)}</td>
                        <td className="cell">{cell(row.sap)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="table-caption">
                Verified against vendor documentation. Where no official capability is documented, the cell
                reads &ldquo;{NOT_PUBLISHED}&rdquo; rather than an estimated score.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="editorial-analysis">How do Oracle Fusion AI Agents and SAP Joule compare for manufacturing?</h2>
              <p>
                The architectural contrast between Oracle Fusion and SAP Joule reflects two distinct
                approaches to enterprise AI delivery. Oracle emphasizes extensibility and pre-built domain
                coverage across multiple suites: AI Agent Studio provides a development environment to build
                and validate custom agents, supported by an embedded marketplace for partner-built tools.
              </p>
              <p>
                SAP focuses on deeply integrated transactional fluency inside S/4HANA. Joule operates over
                native SAP business objects to inspect expiring prices, query open quotations, and report
                sales order statuses with explicit filtering by sold-to party, sales organization, and
                distribution channel.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="oracle-analysis">Oracle Fusion AI Agents: strengths and limitations</h2>

              <h3>Strengths</h3>
              <ul>
                <li>
                  <strong>Comprehensive Bundling:</strong> Oracle includes AI Agent Studio and pre-built agents
                  at no extra licensing fee for Fusion Cloud ERP and SCM subscribers.
                </li>
                <li>
                  <strong>Manufacturing &amp; SCM AI:</strong> Oracle documents generative AI features across
                  work order generation, shift handover summaries, and equipment maintenance scheduling.
                </li>
                <li>
                  <strong>Extensible Studio &amp; Marketplace:</strong> The Agentic Applications Builder allows
                  configuring custom agents with access to Fusion knowledge stores, while partner agents are
                  validated natively within Fusion.
                </li>
                <li>
                  <strong>Multi-Suite Transactional Scope:</strong> Agents operate across ERP, SCM, HCM, and CX
                  within native transactional permissions and audit frameworks.
                </li>
              </ul>

              <h3>Limitations</h3>
              <ul>
                <li>
                  <strong>Ecosystem Lock-in:</strong> No published bridge to non-Oracle ERPs, non-Oracle CRMs,
                  or Microsoft 365 collaboration surfaces.
                </li>
                <li>
                  <strong>Unpublished Base Subscription:</strong> Oracle publishes no list price for Fusion
                  Cloud, meaning &ldquo;no additional cost&rdquo; only applies after enterprise negotiation.
                </li>
                <li>
                  <strong>Partner Marketplace Commercials:</strong> Commercial terms and ongoing maintenance
                  agreements for partner-developed agents are not published.
                </li>
              </ul>

              <p>
                <strong>Skip it if:</strong> Your manufacturing organization does not already run Oracle
                Fusion Cloud ERP.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="sap-analysis">SAP Joule: strengths and limitations</h2>

              <h3>Strengths</h3>
              <ul>
                <li>
                  <strong>Native S/4HANA Operation:</strong> Operates directly on core SAP business objects
                  without requiring external connectors, data replication, or middleware.
                </li>
                <li>
                  <strong>Verified Entry Pricing:</strong> Joule Base is officially listed at ₹0.00/mo on SAP
                  India pricing and USD $0.00/mo on the US SAP Store for qualifying cloud subscriptions.
                </li>
                <li>
                  <strong>Explicit Sales &amp; Quotation Skills:</strong> Documented skills allow filtering
                  quotations by sold-to party, sales organization, and division, alongside price renewals.
                </li>
                <li>
                  <strong>Strict Enterprise Governance:</strong> Clear boundaries distinguish responses
                  grounded in SAP content from external foundation model knowledge.
                </li>
              </ul>

              <h3>Limitations</h3>
              <ul>
                <li>
                  <strong>Metered Premium AI:</strong> Autonomous multi-step processes and advanced AI packages
                  require separate commercial conditions and consume metered SAP AI Units.
                </li>
                <li>
                  <strong>Single-Ecosystem Boundary:</strong> Joule operates exclusively within SAP applications
                  with no native surface in Salesforce CRM or Microsoft Teams.
                </li>
                <li>
                  <strong>No Published End-User Studio:</strong> SAP does not publish a visual end-user agent
                  studio comparable to Oracle AI Agent Studio in its public capabilities guide.
                </li>
              </ul>

              <p>
                <strong>Skip it if:</strong> Your commercial sales team operates predominantly in Salesforce CRM
                or requires an AI assistant spanning multiple disparate ERP environments.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="verdict">Verdict: which platform fits your manufacturing operation?</h2>
              <p>
                Neither platform represents a universal winner. Because both assistants run natively inside
                their respective host ERPs, your existing enterprise system of record dictates the decision:
              </p>
              <ul>
                <li>
                  <strong>Choose Oracle Fusion AI Agents if:</strong> Your enterprise runs Oracle Fusion Cloud
                  ERP and SCM, and you require configurable agent workflows, AP/AR automation, and maintenance
                  scheduling included in your existing license.
                </li>
                <li>
                  <strong>Choose SAP Joule if:</strong> Your manufacturing master data, price books, and
                  deliveries are centralized in SAP S/4HANA and you need native quotation lookups and order
                  tracking without building integration connectors.
                </li>
                <li>
                  <strong>Choose neither if:</strong> You are looking for an AI layer that unifies SAP ERP data
                  with Salesforce CRM engagement, as neither vendor provides out-of-the-box cross-vendor
                  bridging.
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
                    <span className="src-label">{s.platform} &mdash; {s.label}</span>{' '}
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.url}</a>
                  </li>
                ))}
              </ol>
              <p className="src-more">
                All figures were verified against official vendor documentation on {longDate(verified)}.
                Neither vendor pays for inclusion or ranking. Pricing and feature availability are subject
                to change by the vendors.
              </p>
            </section>

            <section className="industry-related" data-reveal>
              <h2>Related benchmarks</h2>
              <ul className="related-links-list">
                <li>
                  <a href="/compare/erp-ai-platforms-2026">
                    <strong>ERP AI Platforms (2026)</strong> &mdash; how Oracle, SAP, Infor, Epicor,
                    NetSuite and Microsoft charge for ERP AI
                  </a>
                </li>
                <li>
                  <a href="/compare/best-ai-sales-platforms-manufacturing-2026">
                    <strong>Best AI Sales Platforms for Manufacturing (2026)</strong> &mdash; six
                    platforms benchmarked across nine criteria
                  </a>
                </li>
                <li>
                  <a href="/industry/manufacturing-distribution">
                    <strong>Manufacturing &amp; Distribution sector benchmark</strong> &mdash; the
                    bottlenecks behind these criteria
                  </a>
                </li>
                <li>
                  <a href="/platform">
                    <strong>All platform profiles</strong> &mdash; pricing tables and sources per
                    vendor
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
                  <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>
                ))}
              </ol>
            </div>

            <div className="aside-card">
              <p className="aside-label">Comparison at a glance</p>
              <dl className="aside-facts">
                <div>
                  <dt>Format</dt>
                  <dd>Head-to-head ERP comparison</dd>
                </div>
                <div>
                  <dt>Target Sector</dt>
                  <dd>Manufacturing &amp; Distribution</dd>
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
              <p className="aside-label">Platform profiles</p>
              <ul>
                {oraclePlatform ? (
                  <li>
                    <a href={`/platform/${oraclePlatform.slug}`}>{oraclePlatform.name}</a>
                  </li>
                ) : null}
                {sapPlatform ? (
                  <li>
                    <a href={`/platform/${sapPlatform.slug}`}>{sapPlatform.name}</a>
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="aside-card aside-cta">
              <p className="aside-cta-lead">Need a different tool compared?</p>
              <p>
                We add comparisons based on reader demand. Requests are free and unsponsored.
              </p>
              <a className="button" href="/request">Request a comparison</a>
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

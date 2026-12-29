import { VERIFIED_ON_DEC29 } from '../../../lib/platforms.js'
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
// Every NetSuite figure is from Oracle's help center; every Infor figure is from
// infor.com. No partner or third-party comparison sources.
const SLUG = 'netsuite-next-vs-infor-velocity-suite'
const URL = absolute(`/compare/${SLUG}`)

const TITLE = 'NetSuite Next vs Infor Velocity Suite: Expiring AI Unit Pools vs Flat-Fee ERP AI (2026)'
const META_TITLE = 'NetSuite AI Units vs Infor Velocity (2026)'
const META_DESCRIPTION =
  'NetSuite Next includes 1,000 pooled AI Units per user per month of term. Infor Velocity Suite charges one flat annual fee. Pricing and limits compared.'

const SUMMARY =
  'NetSuite Next gives each eligible user 1,000 AI Units per month of term, loaded upfront into one shared pool. Unused units expire at term end, and an empty pool can block AI features until you buy add-on packs, which have no published price. Infor Velocity Suite has no usage meter: one quoted annual fee. Choose by the ERP you run.'

// Source numbers match the order of SOURCES below.
const ref = (n, title) => (
  <a href={`#source-${n}`} className="fn-ref" title={title}>
    [{n}]
  </a>
)

// win: which column holds the stronger position on that row, if either.
const SPEC_ROWS = [
  {
    criterion: 'Pricing model',
    ns: <>AI Units included with eligible user licences, in one shared account pool {ref(1, 'Included AI Unit allocations')}{ref(4, 'Shared pools')}</>,
    infor: <>One flat annual fee, quoted per customer {ref(8, 'Infor Velocity Suite')}</>,
    win: 'infor',
  },
  {
    criterion: 'Published price',
    ns: <>Not published (no NetSuite list price; add-on pack prices not published) {ref(6, 'Expiration and additional AI Units')}</>,
    infor: <>Not published (quoted per customer) {ref(8, 'Infor Velocity Suite')}</>,
  },
  {
    criterion: 'Included AI per user',
    ns: <>1,000 units per eligible user per month of term; 5,000 per eligible five-user pack {ref(1, 'Included AI Unit allocations')}</>,
    infor: <>No per-user allocation; Infor states you can &ldquo;deploy unlimited AI agents&rdquo; {ref(9, 'Infor APAC')}</>,
    win: 'infor',
  },
  {
    criterion: 'What 1,000 units buys',
    ns: <>About 100 simple Ask Oracle questions, or 5 to 20 research questions (Oracle estimates) {ref(2, 'How AI Unit usage is calculated')}</>,
    infor: 'Not applicable',
  },
  {
    criterion: 'Unused allowance',
    ns: <>Provisioned upfront for the whole term; unused units do not carry into a new term and are not refunded {ref(1, 'Included AI Unit allocations')}{ref(6, 'Expiration and additional AI Units')}</>,
    infor: 'Not applicable (no units)',
  },
  {
    criterion: 'When usage runs out',
    ns: <>AI features &ldquo;may be limited, reduced, suspended, or blocked&rdquo; until more units are bought; no overage invoice {ref(6, 'Expiration and additional AI Units')}</>,
    infor: <>No usage meter published; Infor states &ldquo;no surprise invoices or usage anxiety&rdquo; {ref(8, 'Infor Velocity Suite')}</>,
    win: 'infor',
  },
  {
    criterion: 'Extra capacity',
    ns: <>Pooled add-on packs of 10,000 and 25,000 units; price not published {ref(6, 'Expiration and additional AI Units')}</>,
    infor: 'Not applicable',
  },
  {
    criterion: 'Published usage terms',
    ns: <>Allocation, pooling, expiry and per-feature estimates all documented {ref(1, 'Included AI Unit allocations')}&ndash;{ref(6, 'Expiration and additional AI Units')}</>,
    infor: 'Scope of “unlimited” and fee boundaries not published',
    win: 'ns',
  },
  {
    criterion: 'Implementation',
    ns: 'No AI implementation service bundled; admins switch Next on in-product',
    infor: <>Implementation experts included in the fee; forward-deployed engineers for custom use cases {ref(8, 'Infor Velocity Suite')}{ref(10, 'Infor blog')}</>,
    win: 'infor',
  },
  {
    criterion: 'External AI connectivity',
    ns: <>NetSuite AI Connector (MCP) for outside AI tools; uses no NetSuite AI Units, but you pay your own AI provider {ref(3, 'Features that consume AI Units')}</>,
    infor: <>Claude connector inside Infor applications {ref(8, 'Infor Velocity Suite')}</>,
    win: 'ns',
  },
  {
    criterion: 'Test environments',
    ns: <>Each sandbox gets its own pool equal to production; development accounts get 10,000 units per month of term {ref(5, 'Non-production accounts')}</>,
    infor: 'Not published',
    win: 'ns',
  },
  {
    criterion: 'Availability',
    ns: <>United States and Canada since NetSuite 2026.2 (July 2026); further countries in phases {ref(7, 'NetSuite Next rollout')}</>,
    infor: <>Pairs with every Infor CloudSuite {ref(8, 'Infor Velocity Suite')}; regional limits not stated</>,
  },
]

const FAQ = [
  {
    q: 'How many AI Units does NetSuite include?',
    a: 'Each eligible single-user licence includes 1,000 NetSuite AI Units per month of its licence term, and each eligible five-user pack includes 5,000. All units are provisioned upfront into one shared account pool. A 10-user account on a 36-month term receives 360,000 units for the term.',
  },
  {
    q: 'What happens when NetSuite AI Units run out?',
    a: 'Oracle states that access to some AI features "may be limited, reduced, suspended, or blocked" until more units are bought. There is no overage invoice. Extra capacity comes in 10,000- and 25,000-unit pooled packs, and Oracle does not publish their price.',
  },
  {
    q: 'Does the NetSuite AI Connector use AI Units?',
    a: "No. Oracle states the AI Connector does not consume NetSuite AI Units because requests run outside NetSuite on the customer's chosen AI provider. You still pay that provider for its usage.",
  },
  {
    q: 'Is Infor Velocity Suite really unlimited?',
    a: 'Infor states customers can "deploy unlimited AI agents, process insights, and industry-specific automations" for one annual fee. Infor does not publish where the fee\'s scope ends, so confirm covered modules, environments and volumes in your contract.',
  },
  {
    q: 'How much does Infor Velocity Suite cost?',
    a: 'Infor does not publish a price. Its product page states pricing is quoted per customer as a single annual fee that includes implementation experts.',
  },
]

const SOURCES = [
  {
    platform: 'NetSuite',
    label: 'Oracle Help Center — Included AI Unit allocations',
    url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914111835.html',
  },
  {
    platform: 'NetSuite',
    label: 'Oracle Help Center — How AI Unit usage is calculated',
    url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914112555.html',
  },
  {
    platform: 'NetSuite',
    label: 'Oracle Help Center — Features that consume NetSuite AI Units',
    url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914112754.html',
  },
  {
    platform: 'NetSuite',
    label: 'Oracle Help Center — Shared pools and account-level usage',
    url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914112932.html',
  },
  {
    platform: 'NetSuite',
    label: 'Oracle Help Center — Non-production accounts',
    url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914113059.html',
  },
  {
    platform: 'NetSuite',
    label: 'Oracle Help Center — Expiration and additional NetSuite AI Units',
    url: 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914113246.html',
  },
  {
    platform: 'NetSuite',
    label: 'Oracle NetSuite — NetSuite Next begins rolling out with NetSuite 2026.2',
    url: 'https://www.netsuite.com/portal/resource/articles/erp/netsuite-next-begins-rolling-out-with-netsuite-2026-2.shtml',
  },
  {
    platform: 'Infor',
    label: 'Infor — Infor Velocity Suite',
    url: 'https://www.infor.com/platform/velocity-suite',
  },
  {
    platform: 'Infor',
    label: 'Infor APAC — Scale AI at predictable cost with Infor Velocity Suite',
    url: 'https://www.infor.com/apac/resources/scale-ai-at-predictable-cost-velocity-suite',
  },
  {
    platform: 'Infor',
    label: 'Infor Blog — The Agentic Enterprise Is Here (20 May 2026)',
    url: 'https://www.infor.com/blog/the-agentic-enterprise',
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

export default function NetSuiteNextVsInforVelocityPage() {
  const verified = new Date(`${VERIFIED_ON_DEC29}T00:00:00Z`).toISOString()
  const path = `/compare/${SLUG}`

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Comparisons', href: '/#comparisons' },
    { name: 'NetSuite Next vs Infor Velocity Suite', href: path },
  ]

  const breadcrumb = breadcrumbNode(path, crumbs)

  const faqList = FAQ.map((f) => {
    const [lead, rest] = splitAnswer(f.a)
    return { ...f, a: lead, more: rest }
  })

  const software = [
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL}#software-netsuite-next`,
      name: 'NetSuite Next',
      applicationCategory: 'BusinessApplication',
      url: 'https://www.netsuite.com/portal/resource/articles/erp/netsuite-next-begins-rolling-out-with-netsuite-2026-2.shtml',
      description:
        'AI-native NetSuite ERP with Ask Oracle, metered in NetSuite AI Units: 1,000 per eligible user per month of term in one shared, expiring pool.',
      publisher: { '@type': 'Organization', name: 'Oracle NetSuite' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL}#software-infor-velocity-suite`,
      name: 'Infor Velocity Suite',
      applicationCategory: 'BusinessApplication',
      url: 'https://www.infor.com/platform/velocity-suite',
      description:
        'All-inclusive AI package for Infor CloudSuite: industry AI agents, GenAI, process mining, RPA, automations and implementation experts for one annual fee.',
      publisher: { '@type': 'Organization', name: 'Infor' },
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
      dateModified: VERIFIED_ON_DEC29,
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
      datePublished: VERIFIED_ON_DEC29,
      dateModified: VERIFIED_ON_DEC29,
      image: absolute(`${path}/opengraph-image`),
      about: software.map((n) => ({ '@id': n['@id'] })),
      citation: SOURCES.map((s) => s.url),
    }),
  ])

  const toc = [
    { id: 'comparison-table', label: 'Comparison table' },
    { id: 'netsuite-next', label: 'NetSuite Next' },
    { id: 'infor-velocity-suite', label: 'Infor Velocity Suite' },
    { id: 'pool-math', label: 'How fast a pool runs out' },
    { id: 'flat-fee-risk', label: "Infor's flat fee and risk" },
    { id: 'verdict', label: 'Verdict' },
    { id: 'faq', label: 'Frequently asked questions' },
    { id: 'sources', label: 'Sources' },
  ]

  const mark = <span className="win-mark" role="img" aria-label="Stronger on this row">✓</span>
  const cell = (row, side) => (
    <td className={row.win === side ? 'cell win' : 'cell'}>
      {row.win === side ? mark : null}
      {row[side]}
    </td>
  )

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

          <p className="eyebrow">Head-to-Head Benchmark &mdash; ERP AI Pricing</p>
          <h1>{TITLE}</h1>

          <div className="post-meta">
            <span className="updated">
              Last updated: <time dateTime={VERIFIED_ON_DEC29}>{longDate(verified)}</time>
            </span>
            <span>By PlayTheTech Editorial Team</span>
            <span>NetSuite Next vs Infor Velocity Suite</span>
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
              <picture>
                <source srcSet="/images/netsuite-next-vs-infor-velocity-suite.webp" type="image/webp" />
                <img
                  src="/images/netsuite-next-vs-infor-velocity-suite.jpg"
                  alt="NetSuite Next expiring AI Unit pool versus Infor Velocity Suite flat-fee AI pricing"
                  width={1280}
                  height={720}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
              <figcaption>
                NetSuite Next (pooled AI Units that expire at term end) vs Infor Velocity Suite (one
                quoted annual fee).
              </figcaption>
            </figure>

            <section className="industry-section" data-reveal>
              <h2 id="comparison-table">How do NetSuite Next and Infor Velocity Suite compare?</h2>
              <p>
                Figures checked against vendor documentation on {longDate(verified)}. ✓ marks the
                stronger position on each row where one exists.
              </p>

              <div className="table-wrap">
                <table className="spec">
                  <caption>
                    NetSuite Next compared with Infor Velocity Suite &mdash; verified vendor
                    documentation, read {longDate(verified)}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Criterion</th>
                      <th scope="col">NetSuite Next</th>
                      <th scope="col">Infor Velocity Suite</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPEC_ROWS.map((row) => (
                      <tr key={row.criterion}>
                        <th scope="row" className="cell">
                          <strong>{row.criterion}</strong>
                        </th>
                        {cell(row, 'ns')}
                        {cell(row, 'infor')}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="table-caption">
                Neither vendor publishes a price. NetSuite meters AI in units drawn from a shared pool;
                Infor quotes one annual fee per customer. Confirm both in writing before purchase.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="netsuite-next">What is NetSuite Next?</h2>
              <p>
                NetSuite Next is Oracle&rsquo;s rebuild of NetSuite around the Ask Oracle assistant.
                Ask Oracle, Narrative Insights, Text Enhance, Case Summary, Prompt Studio and the
                Transaction Matching Assistant all draw from the same account-wide AI Unit pool{' '}
                {ref(3, 'Features that consume AI Units')}.
              </p>
              <ul>
                <li>
                  <strong>Entry price:</strong> Included with eligible user licences. Add-on pack
                  prices are not published.
                </li>
                <li>
                  <strong>ERP:</strong> Native to NetSuite. Requires a NetSuite subscription.
                </li>
              </ul>

              <h3>Strengths</h3>
              <ul>
                <li>
                  Oracle documents the meter in detail: allocation, pooling, expiry and per-question
                  estimates {ref(1, 'Included AI Unit allocations')}&ndash;{ref(6, 'Expiration and additional AI Units')}.
                </li>
                <li>
                  No overage invoices. Running out limits AI features; it does not produce a surprise
                  bill.
                </li>
                <li>
                  The shared pool lets heavy users draw on light users&rsquo; allocation, with no
                  per-user cap documented {ref(4, 'Shared pools')}.
                </li>
                <li>
                  The AI Connector lets outside AI tools work on NetSuite data without using any
                  NetSuite AI Units {ref(3, 'Features that consume AI Units')}.
                </li>
                <li>
                  Sandboxes and development accounts get separate pools, so testing does not drain
                  production {ref(5, 'Non-production accounts')}.
                </li>
                <li>
                  Bill Capture, NetSuite EPM and NetSuite Data Intelligence do not use AI Units{' '}
                  {ref(3, 'Features that consume AI Units')}.
                </li>
              </ul>

              <h3>Limitations</h3>
              <ul>
                <li>
                  The allowance is small for heavy use: 1,000 units is roughly 100 simple questions or
                  5 to 20 research questions per user per month {ref(2, 'How AI Unit usage is calculated')}.
                </li>
                <li>
                  Add-on packs have no published price, so the cost of running out cannot be planned
                  from public information.
                </li>
                <li>
                  Unused units are lost at term end, with no refund or credit{' '}
                  {ref(6, 'Expiration and additional AI Units')}.
                </li>
                <li>
                  Consumption is calculated after each task runs, so two similar questions can cost
                  different amounts {ref(2, 'How AI Unit usage is calculated')}.
                </li>
                <li>
                  Oracle&rsquo;s published availability is the United States and Canada; other
                  countries are being added in phases {ref(7, 'NetSuite Next rollout')}.
                </li>
              </ul>

              <p>
                <strong>Skip NetSuite Next if:</strong> your team plans daily research-style Ask
                Oracle questions and you cannot get add-on pack pricing in writing before signing.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="infor-velocity-suite">What is Infor Velocity Suite?</h2>
              <p>
                Infor Velocity Suite is Infor&rsquo;s all-inclusive AI package for Infor CloudSuite.
                Infor states it bundles industry AI agents, generative AI, process mining, RPA,
                prebuilt Value+ automations, agent-building tools and implementation experts into
                one annual fee {ref(8, 'Infor Velocity Suite')}.
              </p>
              <ul>
                <li>
                  <strong>Entry price:</strong> Flat annual fee, quoted per customer. No figure
                  published.
                </li>
                <li>
                  <strong>ERP:</strong> Pairs with every Infor CloudSuite. Agents work on live ERP
                  data.
                </li>
              </ul>

              <h3>Strengths</h3>
              <ul>
                <li>
                  No usage meter, so adoption does not raise the bill {ref(8, 'Infor Velocity Suite')}
                  {ref(9, 'Infor APAC')}.
                </li>
                <li>Implementation experts are included in the fee {ref(8, 'Infor Velocity Suite')}.</li>
                <li>
                  Agents are built around micro-vertical processes in manufacturing, distribution and
                  service industries {ref(8, 'Infor Velocity Suite')}.
                </li>
                <li>
                  Process mining is included, which shows where automation is worth applying{' '}
                  {ref(8, 'Infor Velocity Suite')}.
                </li>
                <li>
                  Infor states Value+ automations often deploy in less than 30 days{' '}
                  {ref(8, 'Infor Velocity Suite')}.
                </li>
                <li>
                  Forward-deployed engineers work with customers when the 100+ prebuilt use cases do
                  not fit {ref(10, 'Infor blog')}.
                </li>
              </ul>

              <h3>Limitations</h3>
              <ul>
                <li>No published price, so the flat fee cannot be compared without a quote.</li>
                <li>
                  What &ldquo;unlimited&rdquo; covers at the edges (modules, CloudSuite footprint,
                  volumes) is not published.
                </li>
                <li>
                  A flat fee costs the same at low adoption, so small or slow rollouts pay for
                  capacity they do not use.
                </li>
                <li>Infor does not publish test-environment or regional availability terms.</li>
              </ul>

              <p>
                <strong>Skip Infor Velocity Suite if:</strong> you do not run Infor CloudSuite, or you
                need a published price sheet before you talk to sales.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="pool-math">How fast can a NetSuite AI Unit pool run out?</h2>
              <p>
                Faster than the headline number suggests, if a few people use Ask Oracle for
                analysis. The pool is loaded upfront, so heavy months borrow from later ones until
                the pool is empty.
              </p>
              <p>
                Oracle&rsquo;s own example: 10 eligible General Access users on a 36-month term
                receive 360,000 AI Units for the whole term {ref(1, 'Included AI Unit allocations')}.
                That averages 10,000 units a month for the account.
              </p>
              <p>
                Illustration using Oracle&rsquo;s estimates {ref(2, 'How AI Unit usage is calculated')}:
                if five analysts in that 10-user account each ask four research questions a working
                day at about 100 units each, they use 2,000 units a day. Over 21 working days that
                is 42,000 units a month, more than four times the 10,000-unit monthly average. At that
                pace the 360,000-unit pool lasts about 8.5 months of a 36-month term, before counting
                anyone else&rsquo;s use.
              </p>
              <p>
                Light use fits comfortably. Five simple questions per user per working day across
                all 10 users comes to about 10,500 units a month (10 users &times; 5 questions &times;
                10 units &times; 21 days), close to the 10,000-unit monthly average.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="flat-fee-risk">How does Infor&rsquo;s flat fee change the risk?</h2>
              <p>
                Infor carries usage risk; the buyer carries pricing risk. Infor states the fee covers
                technology, capacity and expertise in one annual price, and contrasts it with vendors
                that charge &ldquo;per user, per bot, or per transaction&rdquo;{' '}
                {ref(8, 'Infor Velocity Suite')}{ref(9, 'Infor APAC')}.
              </p>
              <p>
                The catch is that the fee is quoted, not published. Before you assume flat is
                cheaper, compare the quote with the usage you expect in year one. Get in writing
                which CloudSuite modules, environments and volumes the fee covers.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="verdict">Which platform should you choose?</h2>
              <ul>
                <li>
                  <strong>Choose NetSuite Next if:</strong> you already run NetSuite, most users will
                  ask a handful of simple questions a day, and you are willing to watch the AI Unit
                  pool and limit research-heavy roles.
                </li>
                <li>
                  <strong>Choose Infor Velocity Suite if:</strong> you already run Infor CloudSuite,
                  you want finance, supply chain and operations teams to use AI without rationing,
                  and you would rather negotiate one fee than monitor a meter.
                </li>
                <li>
                  <strong>Do not switch ERPs for either.</strong> Both AI layers only work inside
                  their own ERP, so AI pricing should not drive an ERP migration on its own.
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
                Editorial disclosure: This comparison is based on public vendor pricing and
                documentation, read on {longDate(verified)}, not hands-on testing. Recheck pricing
                and availability with each vendor before purchase. Neither vendor pays for inclusion
                or ranking.
              </p>
            </section>

            <section className="industry-related" data-reveal>
              <h2>Related benchmarks</h2>
              <ul className="related-links-list">
                <li>
                  <a href="/platform/netsuite-next">
                    <strong>NetSuite Next profile</strong> &mdash; Ask Oracle, SuiteAgents, AI
                    Connector and AI Unit terms
                  </a>
                </li>
                <li>
                  <a href="/platform/infor-velocity-suite">
                    <strong>Infor Velocity Suite profile</strong> &mdash; flat-fee AI for Infor
                    CloudSuite
                  </a>
                </li>
                <li>
                  <a href="/compare/erp-ai-platforms-2026">
                    <strong>ERP AI in 2026</strong> &mdash; how six ERP vendors charge for AI
                  </a>
                </li>
                <li>
                  <a href="/compare/oracle-fusion-ai-agents-vs-sap-joule-manufacturing">
                    <strong>Oracle Fusion AI Agents vs SAP Joule (2026)</strong> &mdash; ERP-native
                    AI agents for manufacturing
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
                  <dd>ERP AI pricing &amp; usage limits</dd>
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
                    href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0914111835.html"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    NetSuite AI Unit allocations
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.infor.com/platform/velocity-suite"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    Infor Velocity Suite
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

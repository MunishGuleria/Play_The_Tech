import { getPlatform, VERIFIED_ON_DEC15, NOT_PUBLISHED } from '../../../lib/platforms.js'
import { SITE_NAME, siteUrl, absolute } from '../../../lib/site.js'
import { longDate, splitAnswer } from '../../../lib/format.js'
import {
  graph,
  organizationNode,
  websiteNode,
  webPageNode,
  articleNode,
  breadcrumbNode,
  softwareNode,
  itemListNode,
  faqNode,
} from '../../../lib/schema.js'
import PostActions from '../../../components/PostActions.js'

// Fully code-backed static comparison route under /compare.
// Server-rendered without requiring a database record.
const SLUG = 'intercom-fin-vs-zendesk-ai-vs-salesforce-agentforce'
const URL = absolute(`/compare/${SLUG}`)

const TITLE =
  'Intercom Fin vs. Zendesk AI vs. Salesforce Agentforce for Customer Support (2026): Outcome Pricing, Agent Autonomy and TCO'
const META_TITLE = 'Fin vs Zendesk AI vs Agentforce (2026)'
const META_DESCRIPTION =
  'Compare Intercom Fin ($0.99/outcome), Zendesk AI ($1.50/verified resolution), and Salesforce Agentforce ($500/100k Flex Credits) on pricing math, autonomy, and 10,000-ticket TCO.'

const SUMMARY =
  'Intercom Fin ($0.99/outcome) fits teams wanting fast deployment across any helpdesk with clear per-resolution pricing. Zendesk AI ($1.50–$2.00/verified resolution) suits Zendesk Suite teams valuing second-LLM resolution verification. Salesforce Agentforce ($500 per 100k Flex Credits) fits Salesforce-native teams whose agents must update records and run system actions.'

const SPEC_ROWS = [
  {
    criterion: 'Price from',
    fin: (
      <>
        $0.99 per outcome; Intercom seats $29, $85, or $132/seat/mo (annual); external helpdesks from
        $49/mo (50 resolutions included).{' '}
        <a href="#source-1" className="fn-ref" title="Intercom pricing">
          [1]
        </a>
      </>
    ),
    zendesk: (
      <>
        $1.50 per automated resolution (committed pack) or $2.00 pay-as-you-go; Copilot add-on
        $50/agent/mo on Suite plans.{' '}
        <a href="#source-3" className="fn-ref" title="Zendesk pricing">
          [3]
        </a>
      </>
    ),
    agentforce: (
      <>
        $500 per 100k Flex Credits (~$0.10 per 20-credit action; $0.30–$0.60 typical 3–6 action
        exchange), plus Salesforce platform/Data 360 costs.{' '}
        <a href="#source-5" className="fn-ref" title="Salesforce Agentforce pricing">
          [5]
        </a>
      </>
    ),
  },
  {
    criterion: 'Included free resolutions',
    fin: '50 resolutions included on external helpdesk entry tier ($49/mo).',
    zendesk: '5 to 15 automated resolutions per agent per month included.',
    agentforce: 'None included in list Flex Credit packs; metered per action.',
  },
  {
    criterion: 'Billing definition',
    fin: 'Resolution, configured procedure handoff, or disqualification — capped at once per conversation.',
    zendesk: 'Verified Resolutions only (second-LLM confirmed); Assisted Escalations and Contained Resolutions are free.',
    agentforce: 'Work performed: metered per action taken across both resolved and unresolved conversations.',
  },
  {
    criterion: 'Helpdesk requirement',
    fin: 'Works natively on Intercom or integrates with external helpdesks (Zendesk, Salesforce, HubSpot, Freshdesk).',
    zendesk: 'Requires Zendesk Suite.',
    agentforce: 'Requires Salesforce Service Cloud / CRM ecosystem.',
  },
  {
    criterion: 'Autonomy & system actions',
    fin: 'End-to-end resolution across chat, email, voice, and configured multi-step Procedures.',
    zendesk: 'Autonomous resolution across tickets and messaging with LLM verification checks.',
    agentforce: 'Deepest native CRM/ERP action execution (order lookups, record updates, Flow triggers).',
  },
  {
    criterion: 'Resolution verification',
    fin: 'Confirmed by user or assumed when user exits without requesting a human; refunded if reopened.',
    zendesk: 'Second LLM reviews conversation to confirm reply solved the issue before billing.',
    agentforce: 'Not resolution-gated; every executed action consumes Flex Credits.',
  },
  {
    criterion: 'Human agent copilot',
    fin: 'Included in Intercom seat tiers.',
    zendesk: '$50/agent/month add-on on top of Suite plans.',
    agentforce: 'Included via Salesforce agent/service seat licenses + Flex Credit actions.',
  },
  {
    criterion: 'Corporate ownership',
    fin: 'Acquired by Salesforce on 10 September 2026 (~$3.6B); operating within Salesforce AI Labs.',
    zendesk: 'Independent (Zendesk).',
    agentforce: 'Salesforce.',
  },
  {
    criterion: 'Best suited to',
    fin: 'Teams prioritizing rapid setup, helpdesk flexibility, and predictable per-outcome billing.',
    zendesk: 'Zendesk Suite organizations wanting stricter LLM-verified resolution billing.',
    agentforce: 'Salesforce-centric support teams automating multi-step record updates and backend actions.',
  },
]

const TCO_ROWS = [
  {
    platform: 'Intercom Fin',
    math: '6,000 × $0.99',
    cost: '~$5,940 + seats',
  },
  {
    platform: 'Zendesk AI',
    math: '6,000 × $1.50 (committed)',
    cost: '~$9,000 + seats + Copilot',
  },
  {
    platform: 'Salesforce Agentforce',
    math: '10,000 × ~4 actions × $0.10',
    cost: '~$4,000 + platform and data costs',
  },
]

const FAQ = [
  {
    q: 'Did Salesforce acquire Intercom Fin?',
    a: 'Yes. Salesforce completed its acquisition of Fin (the AI company formerly named Intercom, while Intercom remains the helpdesk product name) on 10 September 2026 for approximately $3.6 billion. Fin continues operating with over 30,000 customer companies and no pricing change has been announced.',
  },
  {
    q: 'How do Fin, Zendesk AI, and Agentforce differ in pricing?',
    a: 'Fin charges $0.99 per outcome (resolution, configured procedure handoff, or disqualification), capped once per conversation. Zendesk charges $1.50 committed ($2.00 pay-as-you-go) only for Verified Resolutions confirmed by a second LLM. Agentforce charges $500 per 100k Flex Credits per action (~$0.10 per 20-credit action), regardless of whether the ticket resolves.',
  },
  {
    q: 'Which is cheapest at 10,000 monthly support conversations?',
    a: 'At 10,000 conversations with a 60% resolution rate (6,000 resolved), Fin AI usage totals ~$5,940 plus seats, Zendesk committed usage totals ~$9,000 plus seats and Copilot, and Agentforce action credits total ~$4,000 at 4 actions per conversation — though Agentforce bills all 10,000 conversations and adds Salesforce and Data 360 costs.',
  },
  {
    q: 'Can Intercom Fin work without switching to the Intercom helpdesk?',
    a: 'Yes. Teams using another helpdesk such as Zendesk, Salesforce, or HubSpot can deploy Fin starting at $49/month (including 50 resolutions) plus $0.99 per additional outcome.',
  },
  {
    q: 'What is a Zendesk Verified Resolution?',
    a: 'Introduced at Relate 2026 (effective 18 May 2026), a Verified Resolution is an unassisted conversation that ends without human escalation and passes a second-LLM review confirming the reply solved the customer issue. Assisted Escalations and Contained Resolutions do not consume your billable allowance.',
  },
  {
    q: 'Were these platforms evaluated through hands-on testing?',
    a: 'No. This comparison is based on official vendor pricing schedules, product documentation, and public acquisition announcements rather than hands-on testing.',
  },
]

const SOURCES = [
  {
    platform: 'Intercom / Fin',
    label: 'Intercom — Official Pricing (Fin AI Agent $0.99/outcome & Helpdesk Seats)',
    url: 'https://www.intercom.com/pricing',
  },
  {
    platform: 'Intercom / Fin',
    label: 'Intercom — Fin AI Agent Capabilities & Procedures',
    url: 'https://www.intercom.com/fin',
  },
  {
    platform: 'Zendesk',
    label: 'Zendesk — Official Pricing (Automated Resolutions & Copilot Add-on)',
    url: 'https://www.zendesk.com/pricing/',
  },
  {
    platform: 'Zendesk',
    label: 'Zendesk — AI Agents & Verified Resolutions Overview',
    url: 'https://www.zendesk.com/service/ai/ai-agents/',
  },
  {
    platform: 'Salesforce',
    label: 'Salesforce — Agentforce Pricing & Flex Credits',
    url: 'https://www.salesforce.com/agentforce/pricing/',
  },
  {
    platform: 'Salesforce',
    label: 'Salesforce Newsroom — Fin Acquisition Announcement (10 September 2026)',
    url: 'https://www.salesforce.com/news/',
  },
  {
    platform: 'Futurum Group',
    label: 'Futurum Group — Zendesk Relate 2026 Analysis (20 May 2026)',
    url: 'https://futurumgroup.com/?p=89957',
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

export default function SupportAiComparisonPage() {
  const verified = new Date(`${VERIFIED_ON_DEC15}T00:00:00Z`).toISOString()
  const path = `/compare/${SLUG}`

  const agentforcePlatform = getPlatform('salesforce-agentforce')

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Comparisons', href: '/#comparisons' },
    { name: 'Fin vs Zendesk AI vs Agentforce', href: path },
  ]

  const breadcrumb = breadcrumbNode(path, crumbs)

  const faqList = FAQ.map((f) => {
    const [lead, rest] = splitAnswer(f.a)
    return { ...f, a: lead, more: rest }
  })

  const software = [
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL}#software-fin`,
      name: 'Intercom Fin',
      applicationCategory: 'BusinessApplication',
      url: 'https://www.intercom.com/fin',
      description:
        'AI customer support agent charging $0.99 per outcome (resolution, procedure handoff, or disqualification), compatible with Intercom or external helpdesks.',
      publisher: { '@type': 'Organization', name: 'Fin (Salesforce)' },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${URL}#software-zendesk-ai`,
      name: 'Zendesk AI',
      applicationCategory: 'BusinessApplication',
      url: 'https://www.zendesk.com/service/ai/ai-agents/',
      description:
        'Zendesk Suite AI agents billing $1.50–$2.00 per LLM-verified automated resolution, plus optional $50/agent/mo Copilot.',
      publisher: { '@type': 'Organization', name: 'Zendesk' },
    },
    agentforcePlatform
      ? softwareNode(agentforcePlatform)
      : {
          '@type': 'SoftwareApplication',
          '@id': `${URL}#software-agentforce`,
          name: 'Salesforce Agentforce',
          applicationCategory: 'BusinessApplication',
          url: 'https://www.salesforce.com/agentforce/',
          description:
            'Action-metered enterprise AI agents priced at $500 per 100k Flex Credits.',
          publisher: { '@type': 'Organization', name: 'Salesforce' },
        },
  ]

  const jsonLd = graph([
    organizationNode(),
    websiteNode(),
    breadcrumb,
    software,
    itemListNode(
      path,
      'Customer support AI platforms compared',
      [
        { name: 'Intercom Fin', url: 'https://www.intercom.com/fin' },
        { name: 'Zendesk AI', url: 'https://www.zendesk.com/service/ai/ai-agents/' },
        {
          name: 'Salesforce Agentforce',
          url: absolute('/platform/salesforce-agentforce'),
        },
      ],
    ),
    faqNode(path, faqList),
    webPageNode({
      path,
      name: META_TITLE,
      description: META_DESCRIPTION,
      about: software.map((n) => ({ '@id': n['@id'] })),
      breadcrumbId: breadcrumb['@id'],
      dateModified: VERIFIED_ON_DEC15,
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
      datePublished: VERIFIED_ON_DEC15,
      dateModified: VERIFIED_ON_DEC15,
      image: absolute(`${path}/opengraph-image`),
      about: software.map((n) => ({ '@id': n['@id'] })),
      citation: SOURCES.map((s) => s.url),
    }),
  ])

  const toc = [
    { id: 'comparison-table', label: 'Comparison table' },
    { id: 'outcome-pricing', label: 'Three meanings of outcome' },
    { id: 'autonomy', label: 'Agent autonomy' },
    { id: 'tco-example', label: '10,000-ticket TCO math' },
    { id: 'platform-fit', label: 'Strengths & skip-it-if' },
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

          <p className="eyebrow">Multi-Platform Benchmark &mdash; AI Customer Support</p>
          <h1>{TITLE}</h1>

          <div className="post-meta">
            <span className="updated">
              Last updated: <time dateTime={VERIFIED_ON_DEC15}>{longDate(verified)}</time>
            </span>
            <span>By PlayTheTech Editorial Team</span>
            <span>3 support AI platforms</span>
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
              <h2 id="comparison-table">
                Intercom Fin vs. Zendesk AI vs. Salesforce Agentforce Comparison Table
              </h2>
              <p>
                Two years ago, buying AI for customer support meant buying more seats. In 2026, all
                three leading platforms charge mainly for what the AI actually does&mdash;but they
                define &ldquo;does&rdquo; very differently, and that difference decides your bill.
                Salesforce also completed its acquisition of Fin (formerly Intercom) on 10 September
                2026, with no pricing change announced.{' '}
                <a href="#source-6" className="fn-ref" title="Salesforce Fin acquisition">
                  [6]
                </a>
              </p>

              <div className="table-wrap">
                <table className="spec">
                  <caption>
                    Intercom Fin, Zendesk AI, and Salesforce Agentforce compared &mdash; verified
                    vendor documentation, read {longDate(verified)}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Criterion</th>
                      <th scope="col">Intercom Fin</th>
                      <th scope="col">Zendesk AI</th>
                      <th scope="col">Salesforce Agentforce</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SPEC_ROWS.map((row) => (
                      <tr key={row.criterion}>
                        <th scope="row" className="cell">
                          <strong>{row.criterion}</strong>
                        </th>
                        <td className="cell">{cell(row.fin)}</td>
                        <td className="cell">{cell(row.zendesk)}</td>
                        <td className="cell">{cell(row.agentforce)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="table-caption">
                Note: Fin and Zendesk meter per resolved outcome, while Agentforce meters per
                executed action. Underlying helpdesk/CRM seat licenses and Data 360 fees are billed
                separately.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="outcome-pricing">
                How do Fin, Zendesk AI, and Agentforce define &ldquo;outcome&rdquo; pricing?
              </h2>
              <p>
                <strong>Intercom Fin</strong> charges per outcome. Fin&rsquo;s pricing defines an
                outcome as a resolution, a procedure handoff (a workflow configured to end with a
                human), or a disqualification, at $0.99 each. Fin is charged at most once per
                conversation. On the Intercom helpdesk, seats add $29, $85, or $132 per seat a month
                billed annually, while teams on another helpdesk can run Fin from $49/month with 50
                resolutions included.{' '}
                <a href="#source-1" className="fn-ref">
                  [1]
                </a>{' '}
                <a href="#source-2" className="fn-ref">
                  [2]
                </a>
              </p>
              <p>
                <strong>Zendesk AI</strong> moved to outcome-based billing for its AI agents at
                Relate 2026. Since 18 May 2026, only Verified Resolutions draw from your allowance;
                Assisted Escalations and Contained Resolutions are free. A verified resolution is a
                conversation ending without human escalation, confirmed by a second LLM verifying
                the reply solved the issue. The published rate is $1.50 per automated resolution on
                a committed pack or $2.00 pay-as-you-go, with 5 to 15 automated resolutions per agent
                month included for free. Copilot for human agents is separate at $50/agent/month on
                top of any Suite plan.{' '}
                <a href="#source-3" className="fn-ref">
                  [3]
                </a>{' '}
                <a href="#source-4" className="fn-ref">
                  [4]
                </a>
              </p>
              <p>
                <strong>Salesforce Agentforce</strong> charges for work done rather than results.
                List price is $500 per 100k Flex Credits, metered by the number of actions taken. In
                Salesforce&rsquo;s pricing examples, one action is 20 credits (about $0.10), and a
                typical exchange runs 3&ndash;6 actions at $0.30&ndash;$0.60, excluding Data 360
                credits or other consumption services.{' '}
                <a href="#source-5" className="fn-ref">
                  [5]
                </a>
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="autonomy">How far can each AI agent act on its own?</h2>
              <p>
                <strong>Intercom Fin</strong> is built to resolve conversations end to end and hand
                off cleanly through configured Procedures. Salesforce&rsquo;s acquisition
                announcement reported more than 30,000 customer companies and an average resolution
                rate of 76%&mdash;a vendor figure that teams should still test on their own ticket
                mix.{' '}
                <a href="#source-6" className="fn-ref">
                  [6]
                </a>
              </p>
              <p>
                <strong>Zendesk AI</strong> has repositioned around an autonomous service workforce.
                Analyst coverage from Futurum Group highlighted the focus on verifiable resolution
                and AI agent reliability, with the second-LLM check ensuring Zendesk bills only for
                resolutions it can verify.{' '}
                <a href="#source-7" className="fn-ref">
                  [7]
                </a>
              </p>
              <p>
                <strong>Salesforce Agentforce</strong> has the broadest freedom to act inside
                business systems: it can look up orders, update CRM records, or run troubleshooting
                flows directly in Salesforce. That autonomy is most valuable when support work
                requires changing system data rather than answering FAQs, and it demands stricter
                governance and testing.{' '}
                <a href="#source-5" className="fn-ref">
                  [5]
                </a>
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="tco-example">How do TCO costs compare at 10,000 conversations per month?</h2>
              <p>
                Consider an illustrative support team handling 10,000 conversations per month where
                AI resolves 60% (6,000 conversations):
              </p>

              <div className="table-wrap">
                <table className="spec">
                  <caption>
                    Illustrative monthly AI cost at 10,000 conversations (60% resolution rate)
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Platform</th>
                      <th scope="col">Billing basis</th>
                      <th scope="col">AI cost per month (approx.)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TCO_ROWS.map((r) => (
                      <tr key={r.platform}>
                        <th scope="row" className="cell">
                          <strong>{r.platform}</strong>
                        </th>
                        <td className="cell">{r.math}</td>
                        <td className="cell">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                The headline numbers mislead in both directions. Agentforce looks cheapest on raw
                credits, but it bills every conversation&mdash;including the 40% the AI did not
                resolve&mdash;and adds Salesforce platform and Data 360 charges. Fin and Zendesk
                charge only when they succeed, so low resolution rates cost less, while high
                resolution rates scale your bill directly.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="platform-fit">Strengths, limitations and skip-it-if guidance</h2>

              <h3>Intercom Fin</h3>
              <ul>
                <li>
                  <strong>Strengths:</strong> Fast setup, works on Intercom or external helpdesks,
                  and caps charges at one $0.99 outcome per conversation.
                </li>
                <li>
                  <strong>Limitations:</strong> Configured procedure handoffs and disqualifications
                  count as billable outcomes alongside resolutions; roadmap integration under
                  Salesforce ownership is still unfolding.
                </li>
              </ul>
              <p>
                <strong>Skip Fin if:</strong> you run complex multi-object Salesforce workflows where
                tight native CRM action execution matters more than helpdesk portability.
              </p>

              <h3>Zendesk AI</h3>
              <ul>
                <li>
                  <strong>Strengths:</strong> Stricter second-LLM Verified Resolution billing,
                  free Assisted Escalations, and native integration inside Zendesk Suite.
                </li>
                <li>
                  <strong>Limitations:</strong> Highest per-resolution rate ($1.50–$2.00), small
                  included monthly allowance (5–15 per agent), and separate $50/agent/mo Copilot
                  pricing.
                </li>
              </ul>
              <p>
                <strong>Skip Zendesk AI if:</strong> your team does not use Zendesk Suite or high
                resolution volumes make $1.50–$2.00 per resolution uneconomical.
              </p>

              <h3>Salesforce Agentforce</h3>
              <ul>
                <li>
                  <strong>Strengths:</strong> Deepest native execution across Salesforce Service
                  Cloud, Data 360, and Flow triggers for transactional support tasks.
                </li>
                <li>
                  <strong>Limitations:</strong> Bills per action on both resolved and unresolved
                  tickets, and total cost depends on Salesforce seat tiers and Data 360 credits.
                </li>
              </ul>
              <p>
                <strong>Skip Agentforce if:</strong> your support operations do not live on
                Salesforce or you want strict pay-only-when-resolved outcome guarantees.
              </p>
            </section>

            <section className="industry-section" data-reveal>
              <h2 id="verdict">Verdict: which support AI platform should you choose?</h2>
              <ul>
                <li>
                  <strong>Choose Intercom Fin if:</strong> you want fast deployment, predictable
                  $0.99 per-outcome pricing, and strong out-of-the-box resolution without changing
                  helpdesks.
                </li>
                <li>
                  <strong>Choose Zendesk AI if:</strong> you already run Zendesk Suite and value its
                  stricter, second-LLM verified definition of a billable resolution.
                </li>
                <li>
                  <strong>Choose Salesforce Agentforce if:</strong> your support data lives in
                  Salesforce and your agents must update records and trigger backend workflows, not
                  just answer questions.
                </li>
              </ul>
              <p>
                Before signing, run a 30-day pilot on your real ticket mix, count resolutions the
                way each vendor defines them, and model renewal volume. With Fin and Agentforce now
                under one owner, ask Salesforce directly how the two roadmaps will fit together.
              </p>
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
                All figures were verified against official vendor pricing and documentation on{' '}
                {longDate(verified)}. This comparison is documentation-based, not hands-on testing.
                Neither vendor pays for inclusion or ranking.
              </p>
            </section>

            <section className="industry-related" data-reveal>
              <h2>Related benchmarks</h2>
              <ul className="related-links-list">
                <li>
                  <a href="/platform/salesforce-agentforce">
                    <strong>Salesforce Agentforce profile</strong> &mdash; Flex Credits, Data Cloud,
                    and governance limits
                  </a>
                </li>
                <li>
                  <a href="/compare/microsoft-365-copilot-vs-salesforce-agentforce">
                    <strong>Microsoft Copilot vs Agentforce (2026)</strong> &mdash; enterprise
                    ecosystem and licensing benchmark
                  </a>
                </li>
                <li>
                  <a href="/compare/best-ai-sales-agents-2026">
                    <strong>Best AI Sales Agents (2026)</strong> &mdash; multi-platform autonomous
                    agent roundup
                  </a>
                </li>
                <li>
                  <a href="/compare/power-automate-vs-make">
                    <strong>Power Automate vs Make (2026)</strong> &mdash; enterprise governance,
                    RPA, and visual AI agents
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
                  <dd>3-platform support roundup</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Outcome pricing, autonomy &amp; TCO</dd>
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
                {agentforcePlatform ? (
                  <li>
                    <a href={`/platform/${agentforcePlatform.slug}`}>{agentforcePlatform.name}</a>
                  </li>
                ) : null}
                <li>
                  <a href="https://www.intercom.com/pricing" target="_blank" rel="noopener noreferrer nofollow">
                    Intercom Fin Pricing
                  </a>
                </li>
                <li>
                  <a href="https://www.zendesk.com/pricing/" target="_blank" rel="noopener noreferrer nofollow">
                    Zendesk Official Pricing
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

/**
 * The /compare routes that are React pages rather than rows in the posts table.
 *
 * Every list of comparisons on this site is built from a Postgres query, so
 * these two were invisible everywhere: the home catalogue, /llms.txt and the
 * ItemList schema all silently skipped them. They are declared here once and
 * read by each of those, so a third consumer cannot fall out of sync again.
 *
 * `updated_at` is the date the page's figures were last read from source — the
 * same value the page itself prints — not the date the file was edited.
 */
import { VERIFIED_ON, VERIFIED_ON_ERP, VERIFIED_ON_OCT23, VERIFIED_ON_NOV03, VERIFIED_ON_DEC11, VERIFIED_ON_DEC15, VERIFIED_ON_DEC29, VERIFIED_ON_DEC30 } from './platforms.js'

export const STATIC_COMPARISONS = [
  {
    slug: 'gpt-6-3-astra-skydive-vs-deepseek-v4-1-flash',
    title: 'OpenAI GPT-6.3 Astra & Skydive vs DeepSeek V4.1 Flash: Agent Cost and Computer Use (2026)',
    type: 'comparison',
    pair: 'GPT-6.3 Astra & Skydive vs DeepSeek V4.1 Flash',
    tool_1: 'DeepSeek V4.1 Flash',
    tool_2: 'GPT-6.3 Astra & Skydive',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_DEC30,
    summary:
      'DeepSeek-V4.1-Flash costs 27 to 33 times less per token than GPT-6.3 Astra at peak rates, and its MIT-licensed weights can run on your own servers. Astra scores higher on Terminal-Bench 4.1 (67.3% vs 61.1%) and can work on one task for hours. Skydive is a ChatGPT desktop feature for staff, not an API.',
  },
  {
    slug: 'netsuite-next-vs-infor-velocity-suite',
    title: 'NetSuite Next vs Infor Velocity Suite: Expiring AI Unit Pools vs Flat-Fee ERP AI (2026)',
    type: 'comparison',
    pair: 'NetSuite Next vs Infor Velocity Suite',
    tool_1: 'NetSuite Next',
    tool_2: 'Infor Velocity Suite',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_DEC29,
    summary:
      'NetSuite Next gives each eligible user 1,000 AI Units per month of term, loaded upfront into one shared pool. Unused units expire at term end, and an empty pool can block AI features until you buy add-on packs, which have no published price. Infor Velocity Suite has no usage meter: one quoted annual fee. Choose by the ERP you run.',
  },
  {
    slug: 'intercom-fin-vs-zendesk-ai-vs-salesforce-agentforce',
    title:
      'Intercom Fin vs. Zendesk AI vs. Salesforce Agentforce for Customer Support (2026): Outcome Pricing, Agent Autonomy and TCO',
    type: 'roundup',
    pair: '3 support AI platforms · outcome vs action billing',
    tool_1: 'Intercom Fin',
    tool_2: 'Zendesk AI',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_DEC15,
    summary:
      'Intercom Fin ($0.99/outcome) fits teams wanting fast deployment across any helpdesk with clear per-resolution pricing. Zendesk AI ($1.50–$2.00/verified resolution) suits Zendesk Suite teams valuing second-LLM resolution verification. Salesforce Agentforce ($500 per 100k Flex Credits) fits Salesforce-native teams whose agents must update records and run system actions.',
  },
  {
    slug: 'power-automate-vs-make',
    title: 'Microsoft Power Automate vs Make (2026): Enterprise Governance, RPA and Visual AI Agents',
    type: 'comparison',
    pair: 'Power Automate vs Make',
    tool_1: 'Microsoft Power Automate',
    tool_2: 'Make',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_DEC11,
    summary:
      'Microsoft Power Automate is the stronger choice for organizations standardized on Microsoft 365 that need desktop RPA for legacy Windows apps and strict Power Platform DLP governance. Make is better suited to cross-app teams that prioritize rapid visual scenario building, Make AI Agents with MCP tools, and usage-based credit tiers.',
  },
  {
    slug: 'n8n-vs-zapier-ai-workflows',
    title: 'n8n vs Zapier for AI Workflow Automation: Pricing, Agents and Control',
    type: 'comparison',
    pair: 'n8n vs Zapier',
    tool_1: 'n8n',
    tool_2: 'Zapier',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_NOV03,
    summary:
      'n8n is the stronger fit for teams that need custom logic, self-hosting options and pricing based on complete workflow executions. Zapier suits business teams that prioritize a large catalogue of ready-made app connections and managed automation, but task-based billing and AI model multipliers require careful monitoring. The better choice depends on workflow complexity, ownership and usage volume.',
  },
  {
    slug: 'oracle-fusion-ai-agents-vs-sap-joule-manufacturing',
    title: 'Oracle Fusion AI Agents vs SAP Joule for Manufacturing (2026)',
    type: 'comparison',
    pair: 'Oracle Fusion vs SAP Joule',
    tool_1: 'Oracle Fusion AI Agents',
    tool_2: 'SAP Joule',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_OCT23,
    summary:
      'Oracle Fusion AI Agents bundles AI Agent Studio and SCM/finance agents into the Fusion subscription at no extra license fee. SAP Joule operates natively inside SAP S/4HANA with Joule Base included at ₹0.00/mo ($0.00 in the US), while autonomous workflows consume metered SAP AI Units. Both eliminate external middleware, but each is locked to its host ERP.',
  },
  {
    slug: 'erp-ai-platforms-2026',
    title: 'ERP AI in 2026: how Oracle, SAP, Infor, Epicor, NetSuite and Microsoft actually charge for it',
    type: 'roundup',
    pair: '6 ERP vendors · 5 pricing models',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_OCT23,
    summary:
      'Oracle bundles AI Agent Studio at no additional cost. Infor charges one flat fee for unlimited use. Epicor bills Prism Business Communications against outcomes. NetSuite includes 1,000 AI Units per user per month of term in one expiring pool, and SAP lists Joule Base at ₹0.00/month on India pricing ($0.00 in the US) with Premium AI on separate commercial terms. Margin protection is unpublished by every ERP vendor in the table.',
  },
  {
    slug: 'best-ai-sales-platforms-manufacturing-2026',
    title: 'Best AI Sales Platforms for Manufacturing (2026)',
    type: 'roundup',
    pair: '6 platforms · 9 criteria',
    author: 'PlayTheTech Editorial Team',
    updated_at: VERIFIED_ON_OCT23,
    summary:
      'SAP Joule wins inside S/4HANA because it runs in the ERP rather than connecting to it. Salezx is the only platform publishing seat-independent pricing and a 48-hour go-live. Dynamics 365 Sales Enterprise bundles Copilot at $105/user. Agentforce is strongest on Salesforce data but metered.',
  },
]

/**
 * Shaped like a row from the posts table so the home catalogue can render it
 * through the same card as a real post. The OG route stands in for the
 * thumbnail: these pages have no /images/thumbs entry, and it is a real
 * 1200x630 PNG generated from the same data the page shows.
 */
export function staticComparisonCards() {
  return STATIC_COMPARISONS.map((c) => ({
    ...c,
    updated_at: new Date(`${c.updated_at}T00:00:00Z`),
    image: `/compare/${c.slug}/opengraph-image`,
  }))
}

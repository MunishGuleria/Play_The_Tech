import { getAllPosts } from '../lib/posts.js'
import { STATIC_COMPARISONS } from '../lib/static-comparisons.js'
import { siteUrl } from '../lib/site.js'
import { getAllIndustries } from '../lib/industries.js'
import { getAllPlatforms, platformVerifiedOn, VERIFIED_ON, VERIFIED_ON_ERP, VERIFIED_ON_OCT23, VERIFIED_ON_NOV03, VERIFIED_ON_DEC11, VERIFIED_ON_DEC15, VERIFIED_ON_DEC29, VERIFIED_ON_DEC30 } from '../lib/platforms.js'

// Static routes under /compare — they take precedence over the DB-driven [slug],
// so they never appear in the posts list and have to be listed explicitly.
const MANUFACTURING_BENCHMARK = 'best-ai-sales-platforms-manufacturing-2026'
const ERP_ROUNDUP = 'erp-ai-platforms-2026'
const ORACLE_VS_JOULE = 'oracle-fusion-ai-agents-vs-sap-joule-manufacturing'
const N8N_VS_ZAPIER = 'n8n-vs-zapier-ai-workflows'
const POWER_AUTOMATE_VS_MAKE = 'power-automate-vs-make'
const FIN_ZENDESK_AGENTFORCE = 'intercom-fin-vs-zendesk-ai-vs-salesforce-agentforce'
const NETSUITE_VS_INFOR = 'netsuite-next-vs-infor-velocity-suite'
const ASTRA_VS_DEEPSEEK = 'gpt-6-3-astra-skydive-vs-deepseek-v4-1-flash'

export const revalidate = 3600

// Last content change to lib/faq-data.js (git history). Update when the FAQ changes.
const FAQ_UPDATED = '2026-10-23'

// Published posts, industry hubs, and the home page. /request stays out.
export default async function sitemap() {
  const base = siteUrl()
  const posts = getAllPosts()

  const allDates = [
    ...posts.map((p) => new Date(p.updated_at).getTime()),
    ...STATIC_COMPARISONS.map((c) => new Date(`${c.updated_at}T00:00:00Z`).getTime()),
  ].filter(Number.isFinite)
  const newest = allDates.length ? new Date(Math.max(...allDates)) : new Date()
  const industries = getAllIndustries()
  const industriesUpdated = new Date(
    Math.max(...industries.map((ind) => new Date(`${ind.updatedOn}T00:00:00Z`).getTime())),
  )
  const platforms = getAllPlatforms()
  const oct23Verified = new Date(`${VERIFIED_ON_OCT23}T00:00:00Z`)
  const erpVerified = new Date(`${VERIFIED_ON_ERP}T00:00:00Z`)
  const nov03Verified = new Date(`${VERIFIED_ON_NOV03}T00:00:00Z`)
  const dec11Verified = new Date(`${VERIFIED_ON_DEC11}T00:00:00Z`)
  const dec15Verified = new Date(`${VERIFIED_ON_DEC15}T00:00:00Z`)
  const dec29Verified = new Date(`${VERIFIED_ON_DEC29}T00:00:00Z`)
  const dec30Verified = new Date(`${VERIFIED_ON_DEC30}T00:00:00Z`)

  return [
    { url: `${base}/`, lastModified: new Date(newest), changeFrequency: 'weekly', priority: 1 },
    // Real content dates, not the newest comparison: stamping every page with
    // the latest publish date told crawlers unchanged pages had changed.
    { url: `${base}/industry`, lastModified: industriesUpdated, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/faq`, lastModified: new Date(`${FAQ_UPDATED}T00:00:00Z`), changeFrequency: 'weekly', priority: 0.9 },
    ...industries.map((ind) => ({
      url: `${base}/industry/${ind.slug}`,
      lastModified: new Date(`${ind.updatedOn}T00:00:00Z`),
      changeFrequency: 'weekly',
      priority: 0.9,
    })),
    {
      url: `${base}/compare/${ASTRA_VS_DEEPSEEK}`,
      lastModified: dec30Verified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${base}/compare/${NETSUITE_VS_INFOR}`,
      lastModified: dec29Verified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${base}/compare/${FIN_ZENDESK_AGENTFORCE}`,
      lastModified: dec15Verified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${base}/compare/${POWER_AUTOMATE_VS_MAKE}`,
      lastModified: dec11Verified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${base}/compare/${N8N_VS_ZAPIER}`,
      lastModified: nov03Verified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${base}/compare/${ORACLE_VS_JOULE}`,
      lastModified: oct23Verified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${base}/compare/${MANUFACTURING_BENCHMARK}`,
      lastModified: oct23Verified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${base}/compare/${ERP_ROUNDUP}`,
      lastModified: oct23Verified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${base}/platform`,
      // The index lists every profile, so it is as fresh as the newest pass.
      lastModified: erpVerified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...platforms.map((p) => ({
      url: `${base}/platform/${p.slug}`,
      lastModified: new Date(`${platformVerifiedOn(p)}T00:00:00Z`),
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${base}/compare/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: 'weekly',
      priority: p.slug === 'best-ai-sales-agents-2026' ? 1.0 : 0.85,
    })),
  ]
}

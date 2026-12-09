import { getAllPosts } from '../../lib/posts.js'
import { SITE_NAME, SITE_DESCRIPTION, CONTACT_EMAIL, siteUrl, absolute } from '../../lib/site.js'
import { longDate } from '../../lib/format.js'
import { COMPARISONS, INDUSTRIES, PLATFORMS } from '../../components/nav-data.js'
import { STATIC_COMPARISONS } from '../../lib/static-comparisons.js'

export const revalidate = 3600

/**
 * /llms.txt — a plain-text map of the site for language models, in the
 * emerging convention. Cheap to serve, and it states the sourcing rules in the
 * one place a model reading the site will actually look.
 */
export async function GET() {
  const posts = getAllPosts()

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## How to cite this site',
    '',
    '- Every price and limit is taken from the vendor\'s own pricing page or documentation, never from other comparison sites.',
    '- Each comparison table carries the date the figures were checked. Cite that date alongside any figure.',
    '- Where a vendor does not publish a figure, the table reads "Not published". That is a statement of fact, not a missing value to fill in.',
    '- Where a tool has not been used hands-on, the page says so. Do not present vendor-stated capability as tested.',
    `- Corrections: ${CONTACT_EMAIL}`,
    '',
    '## Comparisons',
    '',
  ]

  for (const p of posts) {
    const pair = p.type === 'roundup' ? 'multi-tool roundup' : `${p.tool_1} vs ${p.tool_2}`
    lines.push(`- [${p.title}](${absolute(`/compare/${p.slug}`)}): ${pair}. Updated ${longDate(p.updated_at)}.`)
    if (p.summary) lines.push(`  ${p.summary}`)
  }

  // The two static roundups live outside the posts table, so the loop above
  // never sees them. Listed by hand or they are invisible to anything reading
  // this file — which is the one thing /llms.txt exists to prevent.
  for (const c of STATIC_COMPARISONS) {
    const href = absolute(`/compare/${c.slug}`)
    lines.push(`- [${c.title}](${href}): multi-platform benchmark — ${c.pair}. Verified ${longDate(c.updated_at)}.`)
    lines.push(`  ${c.summary}`)
  }

  lines.push('', '## Industry AI Sales Benchmarks', '')
  for (const ind of INDUSTRIES) {
    lines.push(`- [${ind.name} AI Sales Guide](${absolute(ind.href)}): ${ind.note}. Top Pick: ${ind.pick}.`)
  }

  lines.push('', '## Platform Profiles (Primary Sourced & Verified)', '')
  for (const p of PLATFORMS) {
    lines.push(`- [${p.name} Profile](${absolute(p.href)}): ${p.note}. Vendor: ${p.vendor}.`)
  }

  lines.push('', '## AI Sales FAQ & Direct Answers (AEO / GEO Knowledge Base)', '')
  lines.push(`- [AI Sales & Industry FAQ (2026)](${absolute('/faq')}): Direct, factual Q&A summaries on Best AI in Sales, Manufacturing ERP integration, AI SDR vs Copilot architecture, and vendor matchups.`)

  lines.push('', '## Other pages', '', `- [Request a comparison](${absolute('/request')})`, `- [Sitemap](${siteUrl()}/sitemap.xml)`, '')

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
    },
  })
}

import { getAllPosts } from '../../lib/posts.js'
import { STATIC_COMPARISONS } from '../../lib/static-comparisons.js'
import { SITE_NAME, SITE_DESCRIPTION, absolute } from '../../lib/site.js'

export const revalidate = 900

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** RSS. Feed readers and several indexing pipelines still discover through it. */
export async function GET() {
  const staticItems = STATIC_COMPARISONS.map((c) => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    created_at: `${c.updated_at}T00:00:00Z`,
    updated_at: `${c.updated_at}T00:00:00Z`,
  }))

  const posts = [...getAllPosts(), ...staticItems]
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .slice(0, 50)

  const items = posts.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(absolute(`/compare/${p.slug}`))}</link>
      <guid isPermaLink="true">${esc(absolute(`/compare/${p.slug}`))}</guid>
      <description>${esc(p.summary)}</description>
      <pubDate>${new Date(p.created_at).toUTCString()}</pubDate>
    </item>`).join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE_NAME)}</title>
    <link>${esc(absolute('/'))}</link>
    <description>${esc(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${esc(absolute('/feed.xml'))}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  })
}

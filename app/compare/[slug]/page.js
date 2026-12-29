import fs from 'node:fs'
import path from 'node:path'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '../../../lib/posts.js'
import { longDate, isoDate } from '../../../lib/format.js'
import { toPlainText } from '../../../lib/markdown.js'
import { SITE_NAME, absolute } from '../../../lib/site.js'
import PostActions from '../../../components/PostActions.js'

export const revalidate = 300

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

const KNOWN_IMAGES = new Set([
  '11x-vs-artisan',
  'ai-sdr-vs-sales-copilot',
  'best-ai-sales-agents-2026',
  'hubspot-vs-salesforce',
  'microsoft-365-copilot-vs-salesforce-agentforce',
])

function getPostImage(slug) {
  if (KNOWN_IMAGES.has(slug)) {
    return `/images/${slug}.jpg`
  }
  try {
    if (fs.existsSync(path.join(process.cwd(), 'public', 'images', `${slug}.jpg`))) {
      return `/images/${slug}.jpg`
    }
  } catch {}
  return `/compare/${slug}/opengraph-image`
}

export function getPostSeoMetadata(post) {
  const POST_SEO_OVERRIDES = {
    'ai-sdr-vs-sales-copilot': {
      title: 'AI SDR vs Sales Copilot (2026)',
      description: 'Compare autonomous AI SDRs and sales copilots (11x vs Salezx). Benchmark pipeline generation, ERP data access, and pricing to pick the right fit.',
    },
    'best-ai-sales-agents-2026': {
      title: 'Best AI Sales Agents (2026)',
      description: 'Rankings of the 10 best AI sales agents and copilots in 2026. Compare Agentforce, Microsoft Copilot, Relevance AI, Instantly and Salezx on architecture & cost.',
    },
    'microsoft-365-copilot-vs-salesforce-agentforce': {
      title: 'Microsoft Copilot vs Agentforce (2026)',
      description: 'Compare Microsoft 365 Copilot vs Salesforce Agentforce for sales teams. Benchmark per-user pricing, Data Cloud actions, and ecosystem workflow fit.',
    },
    '11x-vs-artisan': {
      title: '11x vs Artisan: AI SDR Comparison (2026)',
      description: 'Compare 11x and Artisan AI SDR platforms. Benchmark multichannel outreach, contact data quality, pricing tiers, and pipeline conversion rates.',
    },
    'hubspot-vs-salesforce': {
      title: 'HubSpot vs Salesforce (2026)',
      description: 'Compare HubSpot vs Salesforce for growing sales teams. Benchmark TCO, onboarding fees, custom objects, and enterprise scalability.',
    },
  }

  if (POST_SEO_OVERRIDES[post.slug]) {
    return POST_SEO_OVERRIDES[post.slug]
  }

  let title = post.title
  if (title.length > 45) {
    if (post.tool_1 && post.tool_2) {
      title = `${post.tool_1} vs ${post.tool_2} (2026)`
    } else {
      title = `${title.slice(0, 42).trim()}...`
    }
  }

  let description = post.summary || toPlainText(post.html, 150)
  if (description.length > 155) {
    const firstSentence = description.split(/(?<=[.!?])\s+/)[0]
    if (firstSentence && firstSentence.length >= 100 && firstSentence.length <= 155) {
      description = firstSentence
    } else {
      const truncated = description.slice(0, 150).trim()
      const lastSpace = truncated.lastIndexOf(' ')
      description = (lastSpace > 110 ? truncated.slice(0, lastSpace) : truncated) + '...'
    }
  }

  return { title, description }
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Page not found', robots: { index: false, follow: false } }

  const url = absolute(`/compare/${post.slug}`)
  const seo = getPostSeoMetadata(post)
  const metaTitle = `${seo.title} — ${SITE_NAME}`
  const description = seo.description
  const imageUrl = absolute(getPostImage(post.slug))

  return {
    title: {
      absolute: metaTitle,
    },
    description,
    keywords: [post.tool_1, post.tool_2, `${post.tool_1} vs ${post.tool_2}`, 'pricing', 'comparison'],
    alternates: { canonical: url },
    openGraph: {
      title: metaTitle,
      description,
      url,
      type: 'article',
      siteName: SITE_NAME,
      publishedTime: isoDate(post.created_at),
      modifiedTime: isoDate(post.updated_at),
      authors: post.author ? [post.author] : undefined,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
          type: imageUrl.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description,
      images: [imageUrl],
    },
  }
}

export default async function ComparePage({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound() // a real 404 status, not a 200 with an apology on it

  const url = absolute(`/compare/${post.slug}`)
  const { html, opensWithHeading, headings, faq: rawFaq = [], alsoCited = [] } = post
  // The markdown extractor also captured bold lines under the FAQ heading
  // ("Sources:", a tool name) as questions. Only real questions go in FAQPage.
  const faq = rawFaq.filter((f) => /\?\s*$/.test(f.q) && f.a)
  const related = getRelatedPosts(post)

  const sources = [
    { n: 1, tool: post.tool_1, site: post.website_1, href: post.link_1 },
    { n: 2, tool: post.tool_2, site: post.website_2, href: post.link_2 },
  ].filter((s) => s.href)

  const sections = headings.filter((h) => h.depth === 2)

  const seo = getPostSeoMetadata(post)

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: seo.description,
    author: post.author ? { '@type': 'Organization', name: post.author } : undefined,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: absolute('/') },
    datePublished: isoDate(post.created_at),
    dateModified: isoDate(post.updated_at),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    // Naming the entities compared is what lets an answer engine match this page
    // to an "X vs Y" question rather than inferring it from prose.
    about: [
      { name: post.tool_1, site: post.website_1, doc: post.link_1 },
      { name: post.tool_2, site: post.website_2, doc: post.link_2 },
    ].map((t) => ({
      '@type': 'Service',
      name: t.name,
      category: 'Business software (SaaS)',
      ...(t.site ? { url: /^https?:/.test(t.site) ? t.site : `https://${t.site}` } : {}),
      ...(t.doc ? { sameAs: [t.doc] } : {}),
    })),
    inLanguage: 'en',
    isAccessibleForFree: true,
    url,
    // No Review or AggregateRating, ever. GUARDRAILS R6.3.
  }

  const crumbLabel = post.type === 'roundup' ? 'AI Sales Agents 2026' : `${post.tool_1} vs ${post.tool_2}`
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
      { '@type': 'ListItem', position: 2, name: 'Comparisons', item: absolute('/#comparisons') },
      { '@type': 'ListItem', position: 3, name: crumbLabel, item: url },
    ],
  }

  // The biggest answer-engine win available on this page: the FAQ the post
  // already contains, expressed as data rather than only as prose.
  const faqSchema = faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null

  return (
    <>
      <div className="post-hero">
        <div className="shell">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/#comparisons">Comparisons</a></li>
              <li aria-current="page">{crumbLabel}</li>
            </ol>
          </nav>

          <h1>{post.title}</h1>

          <div className="post-meta">
            <span className="updated">
              Last updated: <time dateTime={isoDate(post.updated_at)}>{longDate(post.updated_at)}</time>
            </span>
            {post.author ? <span>By {post.author}</span> : null}
            {post.type === 'roundup' ? null : <span>{post.tool_1} vs {post.tool_2}</span>}
            <span>Verified vendor documentation</span>
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="post-layout">
          <article className="post post-shell">
            <PostActions slug={post.slug} title={post.title} url={url} variant="share" />

            {post.summary ? (
              <div className="answer">
                <h2 className="answer-heading">The short answer</h2>
                <p className="lead">{post.summary}</p>
              </div>
            ) : null}

            {getPostImage(post.slug).startsWith('/images/') ? (
              <figure className="shot featured-shot">
                <picture>
                  <source
                    srcSet={getPostImage(post.slug).replace(/\.jpg$/, '.webp')}
                    type="image/webp"
                  />
                  <img
                    src={getPostImage(post.slug)}
                    alt={`${post.title} interface breakdown`}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </picture>
                <figcaption>
                  {post.type === 'roundup'
                    ? `${post.title} — Platform analytics and command matrix`
                    : `${post.tool_1} vs ${post.tool_2} interface and workflow breakdown`}
                </figcaption>
              </figure>
            ) : null}

            {opensWithHeading ? null : (
              <h2 id="how-they-compare">
                How do {post.tool_1} and {post.tool_2} compare?
              </h2>
            )}

            {/* Markdown rendered on the server. Authored by the single admin account. */}
            <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />

            {sources.length ? (
              <section className="sources" aria-labelledby="sources-heading">
                <h2 id="sources-heading">Sources</h2>
                <ol>
                  {sources.map((s) => (
                    <li key={s.n} id={`source-${s.n}`}>
                      <span className="src-label">{s.tool} — </span>
                      <a href={s.href} rel="nofollow noopener" target="_blank">
                        {s.site || s.href}
                      </a>
                    </li>
                  ))}
                </ol>

                {alsoCited.length ? (
                  <>
                    <p className="src-more">Also cited on this page</p>
                    <ul className="src-list">
                      {alsoCited.map((l) => (
                        <li key={l.host}>
                          <a href={l.href} rel="nofollow noopener" target="_blank">{l.host}</a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </section>
            ) : null}
          </article>

          {/* Sticky rail. Fills the column a 70ch measure would otherwise leave
              empty, and keeps the contents list reachable while scrolling. */}
          <aside className="post-aside">
            <div className="aside-card">
              <p className="aside-label">At a glance</p>
              <dl className="aside-facts">
                <div>
                  <dt>Format</dt>
                  <dd>{post.type === 'roundup' ? 'Multi-tool roundup' : 'Head-to-head'}</dd>
                </div>
                <div>
                  <dt>{post.type === 'roundup' ? 'Leading tools' : 'Tools'}</dt>
                  <dd>{post.tool_1} · {post.tool_2}</dd>
                </div>
                <div>
                  <dt>Updated</dt>
                  <dd>
                    <time dateTime={isoDate(post.updated_at)}>{longDate(post.updated_at)}</time>
                  </dd>
                </div>
                <div>
                  <dt>Sourcing</dt>
                  <dd>Vendor documentation</dd>
                </div>
                {post.author ? (
                  <div>
                    <dt>By</dt>
                    <dd>{post.author}</dd>
                  </div>
                ) : null}
              </dl>
            </div>

            {sections.length > 1 ? (
              <nav className="aside-card toc" aria-labelledby="toc-label">
                <p className="aside-label" id="toc-label">On this page</p>
                <ol>
                  {sections.map((h) => (
                    <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>
                  ))}
                </ol>
              </nav>
            ) : null}

            {related.length ? (
              <div className="aside-card">
                <p className="aside-label">Related</p>
                <ul className="aside-related">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <a href={`/compare/${r.slug}`}>{r.title}</a>
                      <span>{r.type === 'roundup' ? 'Multi-tool roundup' : `${r.tool_1} vs ${r.tool_2}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="aside-card aside-cta">
              <p className="aside-label">Not the pair you need?</p>
              <p>Tell us which two tools you are choosing between and we will compare them.</p>
              <a className="button" href="/request">Request a comparison</a>
            </div>

          </aside>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqSchema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      ) : null}
    </>
  )
}

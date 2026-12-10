#!/usr/bin/env node
/**
 * Submits all URLs from the live sitemap.xml to IndexNow.
 *
 * Usage:
 *   node scripts/indexnow.mjs
 *   node scripts/indexnow.mjs https://www.playthetech.com
 */

const BASE_URL = (process.argv[2] || process.env.SITE_URL || 'https://www.playthetech.com').replace(/\/+$/, '')
const HOST = new URL(BASE_URL).host
const KEY = 'b6b8bafbea7c4acd81d6ebab5a9c6c4e'
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

async function main() {
  // 1. Verify the key file is reachable on the live deployment
  const keyRes = await fetch(KEY_LOCATION)
  if (!keyRes.ok) {
    throw new Error(`Key file check failed: ${KEY_LOCATION} returned HTTP ${keyRes.status}`)
  }
  const keyText = (await keyRes.text()).trim()
  if (keyText !== KEY) {
    throw new Error(`Key file mismatch at ${KEY_LOCATION}`)
  }
  console.log(`Verified key file at ${KEY_LOCATION}`)

  // 2. Fetch sitemap.xml and extract <loc> URLs
  const sitemapUrl = `${BASE_URL}/sitemap.xml`
  const smRes = await fetch(sitemapUrl)
  if (!smRes.ok) {
    throw new Error(`Failed to fetch ${sitemapUrl}: HTTP ${smRes.status}`)
  }
  const xml = await smRes.text()
  const urls = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))]

  if (!urls.length) {
    throw new Error(`No URLs found in ${sitemapUrl}`)
  }
  console.log(`Found ${urls.length} URLs in ${sitemapUrl}`)

  // 3. Submit to IndexNow (max 10,000 URLs per request)
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls.slice(0, 10000),
  }

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  const body = await res.text().catch(() => '')
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow submission failed: HTTP ${res.status} — ${body}`)
  }

  console.log(`IndexNow accepted ${payload.urlList.length} URLs (HTTP ${res.status})`)
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})

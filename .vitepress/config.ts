import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createContentLoader, defineConfig, type HeadConfig } from 'vitepress'
import { description, origin, publicationGlobs, publicPath, publishedEntries, siteName } from './site.ts'

function xml(value: unknown) {
  return String(value ?? '').replace(/[<>&"']/g, char => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  }[char]!))
}

export default defineConfig({
  title: siteName,
  description,
  lang: 'en',
  base: '/',
  cleanUrls: true,
  appearance: true,
  lastUpdated: false,
  srcExclude: ['README.md', 'templates/**', '**/drafts/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Tax-Free Severance research', href: '/research.xml' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  sitemap: { hostname: origin },
  markdown: { toc: { level: [2, 3] } },
  transformPageData(page) {
    const path = publicPath(page.relativePath)
    const canonical = origin + path
    const fm = page.frontmatter
    const isResearch = fm.kind === 'research' && fm.status === 'published'
    if (fm.kind && fm.status !== 'published') {
      throw new Error(`Move unpublished content out of the public routes: ${page.relativePath}`)
    }
    const title = path === '/' ? siteName : `${page.title} | ${siteName}`
    const summary = page.description || description
    const tags: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: summary }],
      ['meta', { property: 'og:type', content: isResearch ? 'article' : 'website' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: summary }],
    ]
    const structured = path === '/'
      ? { '@type': 'WebSite', name: siteName, url: canonical, description: summary, inLanguage: 'en' }
      : isResearch ? {
        '@type': 'Article', headline: page.title, description: summary,
        url: canonical, mainEntityOfPage: canonical, datePublished: fm.date,
        dateModified: fm.lastReviewed || fm.date,
        author: { '@type': 'Person', name: fm.author },
        articleSection: fm.category, inLanguage: 'en',
      } : null
    if (structured) {
      tags.push(['script', { type: 'application/ld+json', id: 'page-structured-data' },
        JSON.stringify({ '@context': 'https://schema.org', ...structured }).replace(/</g, '\\u003c')])
    }
    return { frontmatter: { ...fm, head: [...(fm.head || []), ...tags] } }
  },
  transformHtml(html, _, { page }) {
    // VitePress renders its 404 layout on the client. Supply a no-script fallback.
    if (page !== '404.md') return
    return html
      .replace('</head>', '<meta name="robots" content="noindex">\n</head>')
      .replace('</body>', '<noscript><main class="prose page"><h1>Page not found</h1><p><a href="/">Return to the homepage</a></p></main></noscript>\n</body>')
  },
  async buildEnd(config) {
    const entries = publishedEntries(await createContentLoader(publicationGlobs).load(), 'research')
    const items = entries.map(({ frontmatter, url }) => {
      const link = origin + url
      return `<item><title>${xml(frontmatter.title)}</title><link>${xml(link)}</link><guid>${xml(link)}</guid><description>${xml(frontmatter.description)}</description><pubDate>${new Date(frontmatter.date).toUTCString()}</pubDate></item>`
    })
    await writeFile(resolve(config.outDir, 'research.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${siteName} research</title>
<link>${origin}/research/</link>
<description>${xml(description)}</description>
<language>en</language>
${items.join('\n')}
</channel></rss>
`)
  },
})

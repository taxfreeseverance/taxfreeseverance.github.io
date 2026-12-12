import type { ContentData } from 'vitepress'

export const origin = 'https://taxfreeseverance.org'
export const siteName = 'Tax-Free Severance'
export const description = 'An independent public-interest initiative advocating for financial protection through tax reform for individuals facing involuntary job loss in India.'
export const discussions = 'https://github.com/taxfreeseverance/community/discussions'
export const publicationGlobs = ['research/*/index.md', 'conversations/*/index.md']

export const navigation = [
  ['The Issue', '/the-issue/'],
  ['Resources', '/resources/'],
  ['About', '/about/'],
  ['Get Involved', '/support/'],
]

export const footerLinks = [
  ['Privacy', '/privacy/'],
  ['Community Guidelines', '/community-guidelines/'],
  ['Corrections', '/corrections/'],
]

export function publicPath(path: string) {
  const stem = path.replace(/^\/+/, '').replace(/\.(md|html)$/, '')
  const directory = stem.replace(/(^|\/)index$/, '').replace(/\/$/, '')
  return directory ? '/' + directory + '/' : '/'
}

export function publishedEntries(pages: ContentData[], kind: 'research' | 'conversation') {
  const pattern = kind === 'research' ? /^\/research\/[^/]+\/$/ : /^\/conversations\/[^/]+\/$/
  return pages.filter(({ url, frontmatter }) =>
    pattern.test(url) && frontmatter.kind === kind && frontmatter.status === 'published'
  ).sort((a, b) => String(b.frontmatter.date).localeCompare(String(a.frontmatter.date)))
}

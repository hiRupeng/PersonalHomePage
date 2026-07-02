import MarkdownIt from 'markdown-it'
import type { BlogMeta } from '@/types'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
})

export function renderMarkdown(content: string): string {
  return md.render(content)
}

export function parseFrontmatter(raw: string): { meta: BlogMeta; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) {
    return {
      meta: { slug: '', title: '', date: '', category: '', excerpt: '' },
      content: raw,
    }
  }

  const frontmatterStr = match[1]
  const content = match[2]

  const meta: Record<string, string> = {}
  const lines = frontmatterStr.split('\n')
  for (const line of lines) {
    const colonIndex = line.indexOf(':')
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim()
      let value = line.slice(colonIndex + 1).trim()
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1)
      }
      meta[key] = value
    }
  }

  return {
    meta: {
      slug: meta.slug || '',
      title: meta.title || '',
      date: meta.date || '',
      category: meta.category || '',
      excerpt: meta.excerpt || '',
    },
    content,
  }
}

export async function loadAllBlogPosts(): Promise<{ meta: BlogMeta; content: string }[]> {
  const modules = import.meta.glob('@/data/blog/*.md', {
    query: '?raw',
    import: 'default',
  })

  const posts: { meta: BlogMeta; content: string }[] = []

  for (const path in modules) {
    const raw = (await modules[path]()) as string
    const slug = path.split('/').pop()?.replace('.md', '') || ''
    const { meta, content } = parseFrontmatter(raw)
    meta.slug = slug
    posts.push({ meta, content })
  }

  return posts
}

export async function loadBlogPost(slug: string): Promise<{ meta: BlogMeta; content: string }> {
  const modules = import.meta.glob('@/data/blog/*.md', {
    query: '?raw',
    import: 'default',
  })

  const targetPath = `/src/data/blog/${slug}.md`
  const loader = modules[targetPath]
  if (!loader) {
    return {
      meta: { slug, title: '', date: '', category: '', excerpt: '' },
      content: '',
    }
  }

  const raw = (await loader()) as string
  const { meta, content } = parseFrontmatter(raw)
  meta.slug = slug
  return { meta, content }
}

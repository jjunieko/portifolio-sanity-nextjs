import { createClient } from '@sanity/client'
import experience from './career.json'
import { projects } from './profile'

const fallback = { experience, projects, name: 'João Júnior' }

export async function portfolio() {
  const projectId = process.env.SANITY_PROJECT_ID
  const dataset = process.env.SANITY_DATASET
  if (!projectId || !dataset) return fallback
  try {
    const client = createClient({
      projectId,
      dataset,
      apiVersion: '2025-02-19',
      useCdn: true,
      maxRetries: 0,
      timeout: 5000,
    })
    // Only expressly approved public projects may leave the CMS.
    const items =
      await client.fetch(`*[_type=="projects"][0].projects[publicPortfolio == true]{
      title, description, url, "stack":array::join(technologies[].technology,", ")
    }`)
    const approved = items?.filter((item) => {
      if (
        !item?.title ||
        typeof item.url !== 'string' ||
        !URL.canParse(item.url)
      )
        return false
      const url = new URL(item.url)
      return url.protocol === 'https:' && !url.username && !url.password
    })
    return approved?.length ? { ...fallback, projects: approved } : fallback
  } catch {
    console.warn('Sanity indisponível. Usando o conteúdo local.')
    return fallback
  }
}

import { createClient } from '@sanity/client'
import experience from './career.json'
import { projects } from './profile'

import pt from './pt.json'
import en from './en.json'
import es from './es.json'
import englishJobs from './career.en.json'
import spanishJobs from './career.es.json'

const languages = {
  'pt-BR': { t: pt, experience, cv: '/joao-junior-cv.pdf' },
  en: { t: en, experience: englishJobs, cv: '/joao-junior-cv-en.pdf' },
  es: { t: es, experience: spanishJobs, cv: '/joao-junior-cv-es.pdf' },
}

export async function portfolio(locale) {
  const { t, ...profile } = languages[locale]
  const { projects: translations, ...labels } = t
  const fallback = {
    ...profile,
    name: 'João Júnior',
    t: labels,
    projects: projects.map((project) => ({
      ...project,
      description: translations?.[project.title] ?? project.description,
    })),
  }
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
    const items = await client.fetch(
      `*[_type=="projects"][0].projects[publicPortfolio == true]{
      title, "description":select($locale=="en"=>descriptionEn,$locale=="es"=>descriptionEs,description), url, "stack":array::join(technologies[].technology,", ")
    }`,
      { locale },
    )
    const approved = items?.filter((item) => {
      if (
        !item?.title ||
        !item.description ||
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

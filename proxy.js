import { NextResponse } from 'next/server'

const supported = { pt: 'pt-BR', en: 'en', es: 'es' }

function preferredLocale(header) {
  const preferences = header.split(',').map((entry) => {
    const [tag, weight] = entry
      .trim()
      .toLowerCase()
      .split(/\s*;\s*q=/)
    const language = tag.split('-')[0]
    return { language, quality: Number(weight ?? 1) }
  })
  const best = preferences
    .filter(
      ({ language, quality }) =>
        Object.hasOwn(supported, language) && quality > 0 && quality <= 1,
    )
    .sort((a, b) => b.quality - a.quality)[0]
  return supported[best?.language] ?? 'pt-BR'
}

export function proxy(request) {
  if (
    request.nextUrl.locale !== 'pt-BR' ||
    request.headers.has('x-nextjs-data')
  ) {
    return NextResponse.next()
  }
  const saved = request.cookies.get('NEXT_LOCALE')?.value
  const locale = Object.values(supported).includes(saved)
    ? saved
    : preferredLocale(request.headers.get('accept-language') ?? '')
  if (locale === 'pt-BR') return NextResponse.next()

  const url = new URL(request.url)
  url.pathname = '/' + locale
  const response = NextResponse.redirect(url)
  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.set('Vary', 'Accept-Language, Cookie')
  return response
}

export const config = { matcher: '/' }

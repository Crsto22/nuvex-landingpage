import Link from 'next/link'
import { ChevronRightIcon } from '@/components/landing/icons'
import JsonLd from './json-ld'
import { absoluteUrl } from '@/lib/site'

export type BreadcrumbItem = {
  name: string
  href: string
}

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
  /** "light" para fondos claros (texto navy) y "dark" para fondos oscuros. */
  tone?: 'light' | 'dark'
}

/**
 * Migas de pan visibles + BreadcrumbList para Google.
 * El último elemento es la página actual y no se enlaza.
 */
export default function Breadcrumbs({ items, tone = 'light' }: BreadcrumbsProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  }

  const muted = tone === 'dark' ? 'text-white/70' : 'text-[#101d69]/60'
  const strong = tone === 'dark' ? 'text-white' : 'text-[#101d69]'
  const chevron = tone === 'dark' ? 'text-white/40' : 'text-[#101d69]/40'
  const hover = tone === 'dark' ? 'hover:text-white' : 'hover:text-[#101d69]'

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Ruta de navegación" className="mb-6">
        <ol className={`flex flex-wrap items-center gap-1 text-xs sm:text-sm ${muted}`}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1

            return (
              <li key={item.href} className="flex items-center gap-1">
                {isLast ? (
                  <span aria-current="page" className={`font-semibold ${strong}`}>
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={item.href}
                      className={`transition-colors hover:underline ${hover}`}
                    >
                      {item.name}
                    </Link>
                    <ChevronRightIcon size={12} className={chevron} />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}

import Link from 'next/link'
import { ArrowRightIcon, CheckCircleIcon } from './icons'
import { pickHeroBackground } from './hero-background'
import HeroBackground, { isBlueHero } from './HeroBackground'
import HeroVisual, { type HeroVisualVariant } from './HeroVisual'
import Header from './Header'
import Footer from './Footer'
import FloatingButtons from './FloatingButtons'
import Breadcrumbs, { type BreadcrumbItem } from '@/components/seo/breadcrumbs'
import { registerUrl, whatsappUrl } from '@/lib/site'

type PageShellProps = {
  breadcrumbs: BreadcrumbItem[]
  title: string
  highlight?: string
  lead: string
  children: React.ReactNode
  /** Texto del botón principal. Por defecto invita a la prueba gratis. */
  ctaLabel?: string
  ctaHref?: string
  ctaNote?: string
  bullets?: string[]
  visual?: HeroVisualVariant
}

export default function PageShell({
  breadcrumbs,
  title,
  highlight,
  lead,
  children,
  ctaLabel = 'Empezar gratis 14 días',
  ctaHref = registerUrl,
  ctaNote = 'Sin tarjeta de crédito. Configúralo en minutos.',
  bullets = [],
  visual = 'facturacion',
}: PageShellProps) {
  const isExternal = ctaHref.startsWith('http')
  const heroBackground = pickHeroBackground(title)
  const isBlue = isBlueHero(heroBackground)

  return (
    <main className="w-full bg-white">
      <Header />

      <section className="relative overflow-hidden bg-white pt-6 pb-12 md:pt-8 md:pb-16">
        <HeroBackground src={heroBackground} />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mt-2 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div
              className={`flex flex-col gap-6 lg:col-span-7 ${
                isBlue ? 'lg:order-last' : ''
              }`}
            >
              <div>
                <h1 className="text-2xl font-extrabold leading-tight text-[#101d69] sm:text-3xl lg:text-[2.6rem]">
                  {title}{' '}
                  {highlight ? (
                    <span className="text-[#fd741a]">{highlight}</span>
                  ) : null}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
                  {lead}
                </p>
              </div>

              {bullets.length > 0 && (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-sm text-[#101d69]/80"
                    >
                      <CheckCircleIcon
                        size={17}
                        className="mt-0.5 shrink-0 text-[#fd741a]"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {isExternal ? (
                  <a
                    href={ctaHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fd741a] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#e2650f]"
                  >
                    {ctaLabel}
                    <ArrowRightIcon size={16} />
                  </a>
                ) : (
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#fd741a] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#e2650f]"
                  >
                    {ctaLabel}
                    <ArrowRightIcon size={16} />
                  </Link>
                )}
                <span className="text-xs text-gray-500">{ctaNote}</span>
              </div>
            </div>

            <div className={`lg:col-span-5 ${isBlue ? 'lg:order-first' : ''}`}>
              <HeroVisual variant={visual} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="lg:col-span-8">
            <div className="rich-text">{children}</div>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <p className="text-sm font-bold text-[#101d69]">
                Prueba Nuvex gratis
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                14 días con todas las funciones, sin tarjeta de crédito.
              </p>
              <a
                href={registerUrl}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#101d69] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0d1650]"
              >
                Crear mi cuenta
                <ArrowRightIcon size={16} />
              </a>
              <a
                href={whatsappUrl('Hola, quiero saber más sobre Nuvex')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-[#101d69] px-5 py-3 text-sm font-semibold text-[#101d69] transition-colors hover:bg-[#101d69] hover:text-white"
              >
                Hablar por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
      <FloatingButtons />
    </main>
  )
}

import Link from 'next/link'
import { ArrowRightIcon } from './icons'
import { Code, MagnifyingGlass, Receipt, Storefront, Tag, Truck } from '@/lib/icons'

const links = [
  {
    title: 'Facturación electrónica SUNAT',
    description:
      'Emite facturas, boletas, notas de crédito y guías de remisión conectadas a SUNAT.',
    href: '/facturacion-electronica',
    icon: Receipt,
    tone: 'bg-[#101d69]',
  },
  {
    title: 'Sistema POS en la nube',
    description:
      'Vende, controla tu inventario por talla y color y cuadra tu caja desde un solo lugar.',
    href: '/sistema-pos',
    icon: Storefront,
    tone: 'bg-[#fd741a]',
  },
  {
    title: 'Enlace de Envíos',
    description:
      'Tu cliente completa el envío desde un link y los datos llegan solos a la venta.',
    href: '/envios',
    icon: Truck,
    tone: 'bg-[#0ea5e9]',
  },
  {
    title: 'Precios y planes',
    description:
      'Compara los planes de Nuvex y elige el que se ajusta a tu tienda. Desde S/ 19 al mes.',
    href: '/precios',
    icon: Tag,
    tone: 'bg-[#10b981]',
  },
  {
    title: 'Sistemas a medida',
    description:
      'Desarrollamos ERP, ecommerce e integraciones para tu operación.',
    href: '/sistemas-a-medida',
    icon: Code,
    tone: 'bg-[#7c3aed]',
  },
  {
    title: 'Consulta de comprobantes',
    description:
      'Descarga tus comprobantes electrónicos en PDF, XML y CDR.',
    href: '/consulta',
    icon: MagnifyingGlass,
    tone: 'bg-[#f43f5e]',
  },
]

export default function ExploreLinks() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#f5f7ff] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#fd741a]/20 bg-[#fd741a]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#fd741a]">
            Explora
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-[#101d69] md:text-3xl">
            Explora Nuvex
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
            Todo lo que necesitas para vender, facturar y controlar tu negocio en Perú.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => {
            const Icon = link.icon

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#101d69]/20 hover:shadow-xl"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-md ${link.tone}`}
                    >
                      <Icon size={22} weight="bold" />
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-[#101d69] transition-all duration-200 group-hover:bg-[#101d69] group-hover:text-white">
                      <ArrowRightIcon size={14} />
                    </span>
                  </div>

                  <span className="block text-base font-bold text-[#101d69]">
                    {link.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-gray-600">
                    {link.description}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

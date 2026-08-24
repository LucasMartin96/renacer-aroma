import {
  HeartHandshake,
  type LucideIcon,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { JsonLd } from '../components/seo/JsonLd'
import { organizationJsonLd, websiteJsonLd } from '../components/seo/jsonLdBuilders'
import { Seo } from '../components/seo/Seo'
import { ProductImage } from '../components/ui/ProductImage'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { buildWhatsAppUrl } from '../features/checkout/buildWhatsAppUrl'
import { ProductGrid } from '../features/catalog/ProductGrid'
import { PRODUCTS } from '../data/products'
import { placeholderImage } from '../lib/placeholder'
import type { Product } from '../types/product'

const FEATURED_LIMIT = 8
const HERO_WHATSAPP_MESSAGE = 'Hola! Vi renacerAroma.com y quiero hacer una consulta.'

interface ValueProp {
  icon: LucideIcon
  title: string
  description: string
}

// home-page spec: "Franja de valor: 3-4 items (envíos a todo el país, larga
// duración, atención personalizada, precios accesibles) con íconos de línea
// fina." Decorative icons (aria-hidden, always paired with visible text) use
// `text-brand-primary`, never accent — see components/ui/Field.tsx for why
// accent is never a small-text/icon foreground color on this palette.
const VALUE_PROPS: readonly ValueProp[] = [
  {
    icon: Truck,
    title: 'Envíos a todo el país',
    description: 'Recibí tu pedido estés donde estés.',
  },
  {
    icon: Sparkles,
    title: 'Larga duración',
    description: 'Fórmulas concentradas, pensadas para durar todo el día.',
  },
  {
    icon: HeartHandshake,
    title: 'Atención personalizada',
    description: 'Te acompañamos para elegir el aroma ideal.',
  },
  {
    icon: Wallet,
    title: 'Precios accesibles',
    description: 'Calidad premium sin pagar el precio de la marca original.',
  },
]

interface HowToBuyStep {
  icon: LucideIcon
  title: string
  description: string
}

// home-page spec: "Cómo comprar: 3 pasos ilustrados (elegís → agregás al
// carrito → confirmás por WhatsApp)."
const HOW_TO_BUY_STEPS: readonly HowToBuyStep[] = [
  { icon: Search, title: 'Elegís', description: 'Explorá el catálogo y encontrá tu aroma ideal.' },
  {
    icon: ShoppingBag,
    title: 'Agregás al carrito',
    description: 'Sumá los productos y tamaños que quieras.',
  },
  {
    icon: MessageCircle,
    title: 'Confirmás por WhatsApp',
    description: 'Coordinamos entrega y pago en un mensaje.',
  },
]

// Reusable classes for the two on-dark (bg-brand-primary) CTAs below —
// Hero's primary "Ver catálogo" and FinalCta's closing CTA both sit on the
// same teal section background, so both need the inverse (cream fill / teal
// text) treatment to read clearly and stay AA-compliant (~9.9:1), instead of
// the site-wide primary Button styling (teal fill / cream text), which would
// be invisible against an already-teal section.
const INVERSE_LINK_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded bg-brand-cream px-6 py-3 text-sm tracking-title text-brand-primary transition-colors duration-brand ease-brand hover:bg-brand-cream-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary'

// Standard primary CTA (teal fill / cream text), used where the surrounding
// section is cream, not teal — matches the site-wide Button 'primary'
// variant classes (NotFound.tsx/CartDrawer.tsx/Checkout.tsx precedent for a
// <Link> that must look like a primary Button).
const PRIMARY_LINK_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded bg-brand-primary px-6 py-3 text-sm tracking-title text-brand-cream transition-colors duration-brand ease-brand hover:bg-brand-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

// Ghost/outline CTA for the hero's secondary action, styled for the dark
// teal hero background (cream text/border instead of ink/hairline).
const GHOST_ON_DARK_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded border border-brand-cream/50 px-6 py-3 text-sm tracking-title text-brand-cream transition-colors duration-brand ease-brand hover:border-brand-cream disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary'

export default function Home() {
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, FEATURED_LIMIT)
  const whatsappUrl = buildWhatsAppUrl(HERO_WHATSAPP_MESSAGE, site.whatsappNumber)

  return (
    <>
      <Seo
        title={`${site.name} — ${site.tagline}`}
        description="Perfumes inspirados en fragancias reconocidas, con envíos a todo el país y atención personalizada."
        path="/"
      />
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />

      <Hero whatsappUrl={whatsappUrl} />
      <ValueStrip />
      {featured.length > 0 && <FeaturedSection products={featured} />}
      <AboutSection />
      <HowToBuySection />
      <FinalCta />
    </>
  )
}

// home-page spec: "Hero a pantalla casi completa: fondo turquesa profundo...
// titular serif grande, subtítulo corto, CTA primario ('Ver catálogo') y
// secundario ('Consultar por WhatsApp')."
function Hero({ whatsappUrl }: { whatsappUrl: string | null }) {
  return (
    <section className="flex min-h-[90vh] flex-col items-center justify-center bg-brand-primary px-6 py-section text-center">
      <img
        src="/logo.png"
        alt={site.name}
        width={128}
        height={128}
        className="h-28 w-28 object-contain sm:h-32 sm:w-32"
      />
      <p className="mt-6 text-xs uppercase tracking-label text-brand-cream/70">{site.tagline}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl text-brand-cream sm:text-5xl lg:text-6xl">
        {site.name}
      </h1>
      <p className="mt-6 max-w-xl text-brand-cream/80">
        Fragancias inspiradas en las composiciones más reconocidas, pensadas para durar y
        acompañarte todos los días.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link to="/catalogo" className={INVERSE_LINK_CLASSES}>
          Ver catálogo
        </Link>
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={GHOST_ON_DARK_CLASSES}
          >
            Consultar por WhatsApp
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Número de WhatsApp no configurado todavía"
            className={GHOST_ON_DARK_CLASSES}
          >
            Consultar por WhatsApp
          </button>
        )}
      </div>
    </section>
  )
}

function ValueStrip() {
  return (
    <section className="border-b border-hairline bg-surface px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {VALUE_PROPS.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <Icon aria-hidden="true" strokeWidth={1.5} size={32} className="text-brand-primary" />
            <p className="mt-4 font-serif text-lg text-ink">{title}</p>
            <p className="mt-1 text-sm text-ink-muted">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function FeaturedSection({ products }: { products: readonly Product[] }) {
  return (
    <section className="px-6 py-section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Selección" title="Destacados" align="center" />
        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
        <div className="mt-12 text-center">
          <Link to="/catalogo" className={PRIMARY_LINK_CLASSES}>
            Ver todo el catálogo
          </Link>
        </div>
      </div>
    </section>
  )
}

// home-page spec: "Sobre Renacer Aroma: bloque editorial a dos columnas
// (texto + imagen), tono cálido y de oficio."
function AboutSection() {
  return (
    <section className="bg-surface-alt px-6 py-section">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Nuestra historia" title="Sobre Renacer Aroma" />
          <p className="mt-6 text-ink-muted">
            Nacimos de la pasión por la perfumería y el oficio de interpretar grandes fragancias con
            ingredientes de calidad. Cada Renacer es una composición propia, pensada para que
            encuentres tu aroma sin pagar el precio de la marca original.
          </p>
          <p className="mt-4 text-ink-muted">
            Trabajamos con proveedores confiables y controlamos cada lote para asegurar la misma
            experiencia olfativa, frasco tras frasco.
          </p>
        </div>
        <ProductImage
          src={placeholderImage('Sobre Renacer Aroma')}
          alt="Elaboración artesanal de perfumes Renacer Aroma"
          width={600}
          height={800}
          className="mx-auto"
        />
      </div>
    </section>
  )
}

function HowToBuySection() {
  return (
    <section className="px-6 py-section">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Proceso" title="Cómo comprar" align="center" />
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {HOW_TO_BUY_STEPS.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-hairline-strong">
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  size={24}
                  className="text-brand-primary"
                />
              </div>
              <p className="mt-4 text-xs uppercase tracking-label text-brand-primary">
                Paso {index + 1}
              </p>
              <p className="mt-1 font-serif text-lg text-ink">{title}</p>
              <p className="mt-1 text-sm text-ink-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="bg-brand-primary px-6 py-section text-center text-brand-cream">
      <h2 className="font-serif text-3xl">¿Lista para encontrar tu aroma?</h2>
      <p className="mt-4 text-brand-cream/80">
        Explorá el catálogo completo y armá tu pedido en minutos.
      </p>
      <Link to="/catalogo" className={`${INVERSE_LINK_CLASSES} mt-8`}>
        Ver catálogo
      </Link>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { site } from '../../config/site'

// Legal requirement (brief): "Incluí un disclaimer discreto en el footer
// aclarando que son fragancias alternativas sin relación con las casas
// originales." home-page spec: "Disclaimer present — GIVEN the footer
// renders, THEN it states products are alternative fragrances unrelated to
// original houses."
const DISCLAIMER =
  'Renacer Aroma Perfumería elabora fragancias alternativas propias, inspiradas en composiciones reconocidas. No son productos originales y no tienen relación ni afiliación con las casas perfumísticas ni con las marcas mencionadas.'

const SOCIAL_LINKS = [
  { label: 'Instagram', href: site.social.instagram },
  { label: 'Facebook', href: site.social.facebook },
  { label: 'TikTok', href: site.social.tiktok },
] as const

const PAYMENT_METHODS = ['Efectivo', 'Transferencia bancaria'] as const

// Site-wide layout piece (design: rendered inside AppLayout, once, wrapping
// every route) — moved out of Home.tsx per this WU's own instruction
// ("footer must appear on every page (add it to the App shell, not just
// Home)"). Untested-by-design presentational leaf EXCEPT for the disclaimer
// wording and the contact/social/payment content, which carry the two real
// success criteria this component is responsible for (see Footer.test.tsx).
export function Footer() {
  return (
    <footer className="bg-brand-primary px-6 py-16 text-brand-cream">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            width={56}
            height={56}
            className="mb-3 h-14 w-14 rounded-sm object-cover"
          />
          <p className="font-serif text-xl">{site.name}</p>
          <p className="mt-2 text-sm text-brand-cream/70">{site.tagline}</p>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <p className="text-xs uppercase tracking-label text-brand-cream/70">Navegación</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:underline">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/catalogo" className="hover:underline">
                Catálogo
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-label text-brand-cream/70">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="hover:underline">
                {site.email}
              </a>
            </li>
            <li>{site.contact.locality}</li>
            <li>{site.contact.hours}</li>
          </ul>
          <ul className="mt-4 flex gap-4 text-sm">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-label text-brand-cream/70">Medios de pago</p>
          <ul className="mt-3 space-y-2 text-sm">
            {PAYMENT_METHODS.map((method) => (
              <li key={method}>{method}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-7xl border-t border-brand-cream/20 pt-6 text-xs text-brand-cream/70">
        {DISCLAIMER}
      </p>
    </footer>
  )
}

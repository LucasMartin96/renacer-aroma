import { Link } from 'react-router-dom'

// Reused for two cases (design D9 + routing table): the catch-all 404 route
// (wired eagerly in WU8, task 8.5) AND the in-place "unknown product id"
// view rendered by ProductDetail.tsx (this WU) at the SAME url instead of a
// redirect. Pulled forward from WU8 for that second case. Untested by
// design — static content, no branching (mirrors EmptyState/Card).
//
// Uses Button's own primary-variant classes directly (not the Button
// component) because Button renders a <button>, and nesting an <a> (Link)
// inside a <button> is invalid HTML — the link itself needs to carry the
// button styling.
// WU8 AA contrast fix: "404" eyebrow recolored from `text-brand-accent`
// (~2.6:1 on cream, fails AA — see components/ui/Field.tsx for the
// computation) to `text-brand-primary` (~9.9:1).
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-section text-center">
      <p className="text-xs uppercase tracking-label text-brand-primary">404</p>
      <h1 className="mt-2 font-serif text-3xl text-ink">Página no encontrada</h1>
      <p className="mt-4 text-ink-muted">
        No encontramos lo que buscás. Puede que el enlace esté roto o el producto ya no esté
        disponible.
      </p>
      <Link
        to="/catalogo"
        className="mt-8 inline-flex items-center justify-center gap-2 rounded bg-brand-primary px-6 py-3 text-sm tracking-title text-brand-cream transition-colors duration-brand ease-brand hover:bg-brand-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        Volver al catálogo
      </Link>
    </div>
  )
}

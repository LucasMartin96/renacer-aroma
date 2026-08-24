export interface SeoProps {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

// Pulled forward from WU6 (task 8.3) because Catalog and ProductDetail pages
// both need per-route metadata (filter-aware title, D9's `noindex` on an
// unknown product id) before WU8 lands. Only the metadata-tag half of 8.3's
// scope was built there — JsonLd.tsx / jsonLdBuilders.ts (Product/
// Organization/WebSite JSON-LD) landed in WU8, since no WU6 task required
// structured data. React 19 hoists <title>/<meta>/<link> rendered from any
// component depth to <head> (design: "SEO / a11y / Perf Mechanics").
// Untested by design — pure presentational leaf, no branching beyond the
// single `noindex`/`image` optional-tag toggles.
//
// WU8: `image` now defaults to the site-wide `/og-default.png` (brand-color
// card, 1200x630) so every route gets a real Open Graph image even without a
// per-product photo — routes that DO pass a specific `image` (ProductDetail)
// still override it.
export function Seo({
  title,
  description,
  path,
  image = '/og-default.png',
  noindex = false,
}: SeoProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      <link rel="canonical" href={path} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}

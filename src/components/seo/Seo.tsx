export interface SeoProps {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

// Pulled forward from WU8 (task 8.3) because WU6's Catalog and ProductDetail
// pages both need per-route metadata (filter-aware title, D9's `noindex` on
// an unknown product id) before WU8 lands. Only the metadata-tag half of
// 8.3's scope is built here — JsonLd.tsx / jsonLdBuilders.ts (Product/
// Organization/WebSite JSON-LD) remain fully deferred to WU8, since no WU6
// task requires structured data. React 19 hoists <title>/<meta>/<link>
// rendered from any component depth to <head> (design: "SEO / a11y / Perf
// Mechanics"). Untested by design — pure presentational leaf, no branching
// beyond the single `noindex`/`image` optional-tag toggles.
export function Seo({ title, description, path, image, noindex = false }: SeoProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}
      <link rel="canonical" href={path} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}

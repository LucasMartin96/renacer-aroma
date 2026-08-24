export interface JsonLdProps {
  data: object
}

// Design D7: rendered in place, not hoisted — React 19 hoists <title>/<meta>/
// <link> to <head> from any depth, but an inline non-`src` <script> is NOT
// hoisted, and JSON-LD is valid anywhere in the document, so in-place is
// correct and dependency-free. Threat-matrix mitigation (b): the `:id` route
// param never reaches here directly — ProductDetail.tsx looks the product up
// in the catalog first (unknown id -> NotFound, D9) — but the serialization
// itself is still `<`-escaped so a `</script>` breakout is structurally
// impossible even though today's data is always local/trusted.
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

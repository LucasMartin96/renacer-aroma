// a11y pass (spec: "semantic HTML landmarks", design: "SkipLink is the first
// focusable node"). Untested by design — pure presentational leaf, no
// branching; its behavior is the browser's native #anchor-jump, not
// something this component computes.
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:text-brand-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hairline-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      Saltar al contenido principal
    </a>
  )
}

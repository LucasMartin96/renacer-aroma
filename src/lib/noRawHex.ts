// brand-design-system spec, "No raw hex" scenario: no hex color literal may
// appear outside the two files that are allowed to hold the palette source
// of truth (tailwind.config.ts) and the one external-URL builder that needs
// raw hex for a third-party placeholder service (src/lib/placeholder.ts).
export const RAW_HEX_ALLOW_LIST = ['tailwind.config.ts', 'src/lib/placeholder.ts'] as const

const HEX_LITERAL_PATTERN = /#[0-9a-fA-F]{3,8}\b/

export interface ScannedFile {
  readonly path: string
  readonly content: string
}

function normalize(path: string): string {
  return path.replace(/\\/g, '/')
}

function isAllowListed(path: string, allowList: readonly string[]): boolean {
  const normalized = normalize(path)
  return allowList.some((allowed) => normalized.endsWith(allowed))
}

export function findRawHexViolations(
  files: readonly ScannedFile[],
  allowList: readonly string[] = RAW_HEX_ALLOW_LIST,
): string[] {
  const violations: string[] = []

  for (const file of files) {
    if (isAllowListed(file.path, allowList)) continue

    const lines = file.content.split('\n')
    lines.forEach((line, index) => {
      if (HEX_LITERAL_PATTERN.test(line)) {
        violations.push(`${file.path}:${index + 1}`)
      }
    })
  }

  return violations
}

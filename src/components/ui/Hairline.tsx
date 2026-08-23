import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export type HairlineProps = HTMLAttributes<HTMLHRElement>

// D2: "hairlines, not shadows" — the brand's sole divider primitive.
// Untested by design (pure presentational leaf).
export function Hairline({ className, ...props }: HairlineProps) {
  return <hr className={cn('border-t border-hairline', className)} {...props} />
}

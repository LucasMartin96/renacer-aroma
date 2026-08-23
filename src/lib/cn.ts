import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Merges conditional classnames (clsx) and resolves conflicting Tailwind
// utility classes (tailwind-merge), so components can compose variant
// classes with consumer-supplied `className` overrides safely.
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

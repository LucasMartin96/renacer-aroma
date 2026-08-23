import { type ImgHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export interface ProductImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'width' | 'height'
> {
  alt: string
  width: number
  height: number
  priority?: boolean
}

// Required (non-optional) alt/width/height compile-time enforcement mirrors
// IconButton's required `label` — the seo-accessibility-performance spec's
// "Image CLS guard" scenario. Untested standalone by design: no dedicated
// test is assigned in tasks.md 2.6 (only IconButton + Pagination are); the
// CLS-guard behavior is exercised where real product data flows through it
// (ProductCard/ProductDetail, WU6).
export function ProductImage({
  alt,
  width,
  height,
  priority = false,
  className,
  ...props
}: ProductImageProps) {
  return (
    <img
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
      className={cn('aspect-portrait w-full bg-surface-alt object-cover', className)}
      {...props}
    />
  )
}

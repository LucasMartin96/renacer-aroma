export type Gender = 'Femenino' | 'Masculino' | 'Unisex'

export type Family = 'Amaderado' | 'Floral' | 'Oriental' | 'Cítrico' | 'Fougère' | 'Gourmand'

export type Intensity = 'Suave' | 'Media' | 'Alta'

export interface ProductSize {
  readonly ml: number
  readonly price: number
}

export interface ProductNotes {
  readonly top: string[]
  readonly heart: string[]
  readonly base: string[]
}

export interface Product {
  readonly id: string
  readonly name: string
  readonly inspiredBy: string
  readonly brandNote?: string
  readonly gender: Gender
  readonly family: Family
  // Non-empty, ml ascending, price ascending.
  readonly sizes: readonly ProductSize[]
  readonly intensity: Intensity
  readonly duration: string
  readonly description: string
  readonly notes: ProductNotes
  readonly image: string
  readonly featured?: boolean
  readonly stock: boolean
}

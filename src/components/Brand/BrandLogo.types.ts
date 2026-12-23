import type { ComponentPropsWithRef } from 'react'

/** `default` has black letters for light surfaces; `inverse` has white letters for dark ones. */
export type BrandLogoAppearance = 'default' | 'inverse'

export type BrandLogoOrientation = 'horizontal' | 'stacked'

export interface BrandLogoProps extends Omit<
  ComponentPropsWithRef<'img'>,
  'src' | 'children'
> {
  appearance?: BrandLogoAppearance
  /** Kept for existing callers: the brand has a single drawing and this no longer changes it. */
  orientation?: BrandLogoOrientation
}

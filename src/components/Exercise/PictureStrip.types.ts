import type { ComponentPropsWithRef } from 'react'
import type { KeyValueListProps } from '../Details/KeyValueList.types'
import type { PictureRegion } from '../../internal/PictureImage.types'

export interface PictureStripItem {
  id: string
  src: string
  alt: string
  caption: string
  /** Structured evidence shown alongside a comparison picture. */
  facts?: KeyValueListProps['items']
  region?: PictureRegion
  /** Contextual image evidence, such as an official flag, over the picture. */
  imageBadge?: { src: string; alt: string }
}
export interface PictureStripProps extends ComponentPropsWithRef<'section'> {
  items: readonly PictureStripItem[]
  /** Leave room for accompanying metadata while preserving the complete picture. */
  density?: 'regular' | 'compact'
}

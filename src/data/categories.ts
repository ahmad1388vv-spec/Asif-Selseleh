import type { CategoryId } from '../lib/types'
import { img, PHOTOS } from './images'
import dryFruits from '../assets/cat-dry-fruits.jpg'
import nuts from '../assets/cat-nuts.jpg'

export interface Category {
  id: CategoryId
  labelKey: string
  image: string
}

/** The four storefront worlds shown under the hero. */
export const CATEGORIES: Category[] = [
  { id: 'rugs', labelKey: 'cat.rugs', image: img(PHOTOS.rugRed, 420) },
  { id: 'fashion', labelKey: 'cat.fashion', image: img(PHOTOS.shirtLine, 420) },
  { id: 'dryFruits', labelKey: 'cat.dryFruits', image: dryFruits },
  { id: 'nuts', labelKey: 'cat.nuts', image: nuts },
]

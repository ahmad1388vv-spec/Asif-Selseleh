import type { CategoryId } from '../lib/types'
import { img, PHOTOS } from './images'

export interface Category {
  id: CategoryId | 'offers'
  labelKey: string
  image: string
}

export const CATEGORIES: Category[] = [
  { id: 'fashion', labelKey: 'cat.fashion', image: img(PHOTOS.shirtLine, 320) },
  { id: 'beauty', labelKey: 'cat.beauty', image: img(PHOTOS.serum, 320) },
  { id: 'home', labelKey: 'cat.home', image: img(PHOTOS.vase, 320) },
  { id: 'rugs', labelKey: 'cat.rugs', image: img(PHOTOS.rugRed, 320) },
  { id: 'baby', labelKey: 'cat.baby', image: img(PHOTOS.knitBrown, 320) },
  { id: 'electronics', labelKey: 'cat.electronics', image: img(PHOTOS.headphones, 320) },
  { id: 'accessories', labelKey: 'cat.accessories', image: img(PHOTOS.bagBrown, 320) },
  { id: 'offers', labelKey: 'cat.offers', image: img(PHOTOS.makeup, 320) },
]

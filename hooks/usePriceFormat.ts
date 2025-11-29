import { useMemo } from 'react'
import { formatPrice, formatPriceWithDiscount, isFree } from '@/lib/utils/priceFormat'

export function usePriceFormat() {
  const priceUtils = useMemo(() => ({
    formatPrice,
    formatPriceWithDiscount,
    isFree
  }), [])

  return priceUtils
}
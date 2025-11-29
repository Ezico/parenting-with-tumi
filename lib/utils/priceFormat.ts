/**
 * Format price with currency and handle free items
 * @param price - The price to format
 * @param currency - Currency symbol (default: '£')
 * @param locale - Locale for number formatting (default: 'en-GB')
 * @returns Formatted price string or "Free" if price is 0
 */

export function formatPrice(
  price: number, 
  currency: string = '£', 
  locale: string = 'en-GB'
): string {
  if (price === 0 || price === null || price === undefined) {
    return 'Free'
  }

  // Format the price with currency
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'GBP', // This will be overridden by the currency parameter
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
    .format(price)
    .replace('GBP', currency) // Replace GBP with custom currency symbol
}

/**
 * Format price with original price for discounts
 * @param currentPrice - The current price
 * @param originalPrice - The original price (for showing discounts)
 * @param currency - Currency symbol (default: '£')
 * @returns Object with formatted prices and discount info
 */
export function formatPriceWithDiscount(
  currentPrice: number,
  originalPrice: number | null,
  currency: string = '£'
): {
  current: string
  original: string | null
  hasDiscount: boolean
  discountPercent: number | null
} {
  const currentFormatted = formatPrice(currentPrice, currency)
  
  if (!originalPrice || originalPrice <= currentPrice) {
    return {
      current: currentFormatted,
      original: null,
      hasDiscount: false,
      discountPercent: null
    }
  }

  const discountPercent = Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
  
  return {
    current: currentFormatted,
    original: formatPrice(originalPrice, currency),
    hasDiscount: true,
    discountPercent
  }
}

/**
 * Check if price is free
 * @param price - The price to check
 * @returns boolean indicating if the price is free
 */

export function isFree(price: number | null | undefined): boolean {
  return price === 0 || price === null || price === undefined
}


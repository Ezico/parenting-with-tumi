import { formatPrice, formatPriceWithDiscount, isFree } from '@/lib/utils/priceFormat'

interface PriceDisplayProps {
  price: number
  originalPrice?: number | null
  currency?: string
  className?: string
  showFreeBadge?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function PriceDisplay({
  price,
  originalPrice = null,
  currency = '£',
  className = '',
  showFreeBadge = false,
  size = 'md'
}: PriceDisplayProps) {
  const priceInfo = formatPriceWithDiscount(price, originalPrice, currency)
  
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl'
  }

  if (isFree(price) && showFreeBadge) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
          Free
        </span>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className={`font-bold text-brand-green ${sizeClasses[size]}`}>
        {priceInfo.current}
      </span>
      
      {priceInfo.hasDiscount && priceInfo.original && (
        <>
          <span className="text-slate-gray/60 line-through text-sm">
            {priceInfo.original}
          </span>
          <span className="bg-red-100 text-red-800 px-1 py-0.5 rounded text-xs font-medium">
            -{priceInfo.discountPercent}%
          </span>
        </>
      )}
    </div>
  )
}
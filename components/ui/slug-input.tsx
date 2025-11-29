'use client'

import { useState, useEffect, useCallback } from 'react'
import { CheckCircle, XCircle, AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import { slugChecker } from '@/lib/utils/slugCheck'

interface SlugInputProps {
  value: string
  onChange: (value: string) => void
  table: string
  excludeId?: string
  className?: string
  placeholder?: string
  required?: boolean
  onAvailabilityChange?: (available: boolean) => void
  onRegenerateRequest?: () => void // For manual regeneration
  showRegenerateButton?: boolean
}

export function SlugInput({
  value,
  onChange,
  table,
  excludeId,
  className = '',
  placeholder = 'Enter slug...',
  required = false,
  onAvailabilityChange,
  onRegenerateRequest,
  showRegenerateButton = false
}: SlugInputProps) {
  const [checking, setChecking] = useState(false)
  const [availability, setAvailability] = useState<{
    available: boolean
    message: string
    suggestions?: string[]
  } | null>(null)

  // Debounced slug check
  const checkSlug = useCallback((slug: string) => {
    if (slug.length < 2) {
      setAvailability(null)
      setChecking(false)
      onAvailabilityChange?.(false)
      return
    }

    setChecking(true)
    
    slugChecker.checkSlugAvailabilityDebounced(
      { table, slug, excludeId },
      (result) => {
        setChecking(false)
        setAvailability(result)
        onAvailabilityChange?.(result.available)
      }
    )
  }, [table, excludeId, onAvailabilityChange])

  useEffect(() => {
    checkSlug(value)
  }, [value, checkSlug])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      slugChecker.cleanup()
    }
  }, [])

  const getStatusIcon = () => {
    if (checking) {
      return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
    }
    
    if (!availability) {
      return <AlertCircle className="h-4 w-4 text-gray-400" />
    }

    if (availability.available) {
      return <CheckCircle className="h-4 w-4 text-green-500" />
    } else {
      return <XCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getStatusColor = () => {
    if (checking) return 'border-blue-300 focus:border-blue-500'
    if (!availability) return 'border-gray-300 focus:border-brand-green'
    if (availability.available) return 'border-green-300 focus:border-green-500'
    return 'border-red-300 focus:border-red-500'
  }

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none transition-colors duration-300 ${getStatusColor()} ${className}`}
          placeholder={placeholder}
          required={required}
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          {showRegenerateButton && onRegenerateRequest && (
            <button
              type="button"
              onClick={onRegenerateRequest}
              className="text-gray-400 hover:text-brand-green transition-colors duration-200"
              title="Regenerate slug from title"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          )}
          {getStatusIcon()}
        </div>
      </div>

      {/* Status Message */}
      {availability && (
        <div className={`text-sm flex items-center gap-2 ${
          availability.available ? 'text-green-600' : 'text-red-600'
        }`}>
          {availability.message}
        </div>
      )}

      {/* Suggestions */}
      {availability?.suggestions && availability.suggestions.length > 0 && (
        <div className="space-y-1">
          <p className="text-sm text-gray-600">Available suggestions:</p>
          <div className="flex flex-wrap gap-2">
            {availability.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => onChange(suggestion)}
                className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-2 py-1 rounded transition-colors duration-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
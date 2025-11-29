import { createClient } from '@/lib/supabase/client'

interface SlugCheckOptions {
  table: string
  slug: string
  excludeId?: string // For editing existing items
}

export class SlugChecker {
  private supabase = createClient()
  private debounceTimers: Map<string, NodeJS.Timeout> = new Map()

  async checkSlugAvailability({ table, slug, excludeId }: SlugCheckOptions): Promise<{
    available: boolean
    message: string
    suggestions?: string[]
  }> {
    if (!slug.trim()) {
      return { available: false, message: 'Slug is required' }
    }

    // Validate slug format
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
    if (!slugRegex.test(slug)) {
      return { 
        available: false, 
        message: 'Slug can only contain lowercase letters, numbers, and hyphens' 
      }
    }

    try {
      // Build query
      let query = this.supabase
        .from(table)
        .select('id, slug')
        .eq('slug', slug)

      // Exclude current item when editing
      if (excludeId) {
        query = query.neq('id', excludeId)
      }

      const { data, error } = await query

      if (error) {
        console.error(`Error checking slug in ${table}:`, error)
        return { available: false, message: 'Error checking slug availability' }
      }

      if (data && data.length > 0) {
        // Generate suggestions
        const suggestions = this.generateSuggestions(slug, table, excludeId)
        return { 
          available: false, 
          message: 'This slug is already taken',
          suggestions
        }
      }

      return { available: true, message: 'Slug is available' }
    } catch (error) {
      console.error(`Error checking slug in ${table}:`, error)
      return { available: false, message: 'Error checking slug availability' }
    }
  }

  private async generateSuggestions(slug: string, table: string, excludeId?: string): Promise<string[]> {
    const suggestions: string[] = []
    const baseSlug = slug
    
    // Try adding numbers
    for (let i = 1; i <= 5; i++) {
      const suggestion = `${baseSlug}-${i}`
      const { available } = await this.checkSlugAvailability({ table, slug: suggestion, excludeId })
      if (available) {
        suggestions.push(suggestion)
        if (suggestions.length >= 3) break
      }
    }

    // If we still need suggestions, try adding timestamp
    if (suggestions.length < 3) {
      const timestamp = Date.now().toString().slice(-4)
      const timestampSuggestion = `${baseSlug}-${timestamp}`
      const { available } = await this.checkSlugAvailability({ table, slug: timestampSuggestion, excludeId })
      if (available) {
        suggestions.push(timestampSuggestion)
      }
    }

    return suggestions
  }

  // Debounced version for real-time checking
  checkSlugAvailabilityDebounced(
    options: SlugCheckOptions, 
    callback: (result: { available: boolean; message: string; suggestions?: string[] }) => void
  ): void {
    const key = `${options.table}-${options.slug}-${options.excludeId || ''}`
    
    // Clear existing timer
    if (this.debounceTimers.has(key)) {
      clearTimeout(this.debounceTimers.get(key)!)
    }

    // Set new timer
    const timer = setTimeout(async () => {
      if (options.slug.length > 2) { // Only check if slug has reasonable length
        const result = await this.checkSlugAvailability(options)
        callback(result)
      }
      this.debounceTimers.delete(key)
    }, 500) // 500ms debounce

    this.debounceTimers.set(key, timer)
  }

  // Cleanup method to clear all timers
  cleanup() {
    this.debounceTimers.forEach(timer => clearTimeout(timer))
    this.debounceTimers.clear()
  }
}

// Singleton instance
export const slugChecker = new SlugChecker()

// Helper function for direct usage
export async function checkSlugAvailability(options: SlugCheckOptions) {
  return await slugChecker.checkSlugAvailability(options)
}
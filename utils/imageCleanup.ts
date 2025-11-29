// utils/imageCleanup.ts
import { createClient } from '@/lib/supabase/client'

export async function deleteImageFromStorage(imageUrl: string, bucket: string) {
  const supabase = createClient()
  
  try {
    const urlObj = new URL(imageUrl)
    const pathParts = urlObj.pathname.split('/')
    const bucketIndex = pathParts.indexOf('object') + 2
    if (bucketIndex < pathParts.length) {
      const filePath = pathParts.slice(bucketIndex).join('/')
      
      const { error } = await supabase.storage
        .from(bucket)
        .remove([filePath])

      if (error) {
        console.warn(`Failed to delete image from ${bucket}:`, error)
        return false
      }
      return true
    }
  } catch (error) {
    console.error('Error deleting image from storage:', error)
    return false
  }
  
  return false
}
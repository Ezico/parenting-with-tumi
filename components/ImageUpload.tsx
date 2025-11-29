// components/ImageUpload.tsx
'use client'
import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Upload, X, Loader2 } from 'lucide-react'

interface ImageUploadProps {
  onImageUploaded: (url: string) => void
  currentImage?: string
  bucket?: string
  maxSizeMB?: number
}

export default function ImageUpload({ 
  onImageUploaded, 
  currentImage, 
  bucket = 'blog-images',
  maxSizeMB = 5 
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [removing, setRemoving] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()

  // Extract file path from public URL
  const extractFilePathFromUrl = (url: string): string | null => {
    try {
      const urlObj = new URL(url)
      // Supabase storage URLs typically look like:
      // https://xyz.supabase.co/storage/v1/object/public/bucket-name/folder/filename.jpg
      const pathParts = urlObj.pathname.split('/')
      const bucketIndex = pathParts.indexOf('object') + 2 // Skip 'object' and 'public'
      if (bucketIndex < pathParts.length) {
        return pathParts.slice(bucketIndex).join('/')
      }
      return null
    } catch {
      return null
    }
  }

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true)
      setUploadError(null)

      const file = event.target.files?.[0]
      if (!file) return

      // Check file size
      if (file.size > maxSizeMB * 1024 * 1024) {
        setUploadError(`File size must be less than ${maxSizeMB}MB`)
        resetFileInput()
        return
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        setUploadError('Please upload an image file (JPEG, PNG, etc.)')
        resetFileInput()
        return
      }

      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`
      const filePath = `${bucket}/${fileName}`

      // Upload to Supabase storage
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file)

      if (uploadError) {
        throw uploadError
      }

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath)

      onImageUploaded(publicUrl)
      resetFileInput()
      
    } catch (error: any) {
      console.error('Upload error:', error)
      setUploadError(error.message || 'Error uploading image. Please try again.')
      resetFileInput()
    } finally {
      setUploading(false)
    }
  }

  const handleRemoveImage = async () => {
    if (!currentImage) return

    try {
      setRemoving(true)
      
      // Extract file path from the current image URL
      const filePath = extractFilePathFromUrl(currentImage)
      
      if (filePath) {
        // Delete the image from Supabase storage
        const { error: deleteError } = await supabase.storage
          .from(bucket)
          .remove([filePath])

        if (deleteError) {
          console.warn('Failed to delete image from storage:', deleteError)
          // Continue with removal from UI even if storage deletion fails
        }
      }

      // Clear the image from the form
      onImageUploaded('')
      setUploadError(null)
      resetFileInput()
      
    } catch (error) {
      console.error('Error removing image:', error)
      setUploadError('Error removing image. Please try again.')
    } finally {
      setRemoving(false)
    }
  }

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleLabelClick = () => {
    if (uploading) return
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-4">
      {/* Current Image Preview */}
      {currentImage && (
        <div className="relative">
          <img
            src={currentImage}
            alt="Current"
            className="w-full h-48 object-cover rounded-xl border-2 border-brand-green/20"
          />
          <button
            type="button"
            onClick={handleRemoveImage}
            disabled={removing || uploading}
            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {removing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <X className="h-4 w-4" />
            )}
          </button>
          {removing && (
            <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
              <div className="text-white text-sm font-medium">Removing...</div>
            </div>
          )}
        </div>
      )}

      {/* Upload Area */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          disabled={uploading || removing}
          className="hidden"
        />
        
        <div
          onClick={handleLabelClick}
          className={`
            border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300
            ${uploading || removing
              ? 'border-slate-300 bg-slate-50 cursor-not-allowed' 
              : 'border-brand-green/30 hover:border-brand-green/50 hover:bg-brand-green/5 cursor-pointer'
            }
          `}
        >
          {uploading ? (
            <div className="flex flex-col items-center space-y-2">
              <Loader2 className="h-8 w-8 text-brand-green animate-spin" />
              <div className="text-slate-gray">Uploading image...</div>
              <div className="text-sm text-slate-gray/60">Please wait</div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <Upload className="h-8 w-8 text-brand-green" />
              <div className="text-slate-gray font-medium">Click to upload image</div>
              <div className="text-sm text-slate-gray/60">
                Supports JPG, PNG, WEBP • Max {maxSizeMB}MB
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {uploadError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-800 text-sm font-medium">{uploadError}</div>
        </div>
      )}
    </div>
  )
}
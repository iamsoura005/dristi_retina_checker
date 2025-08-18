import { useState, useCallback } from 'react'
import { UploadState } from '@/types'

export const useImageUpload = () => {
  const [uploadState, setUploadState] = useState<UploadState>({
    isUploading: false,
    progress: 0,
    error: null
  })

  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleImageUpload = useCallback(async (file: File) => {
    setUploadState({
      isUploading: true,
      progress: 0,
      error: null
    })

    setUploadedFile(file)

    try {
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setUploadState(prev => ({
          ...prev,
          progress
        }))
      }

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 500))

      setUploadState({
        isUploading: false,
        progress: 100,
        error: null
      })

      return true
    } catch (error) {
      setUploadState({
        isUploading: false,
        progress: 0,
        error: error instanceof Error ? error.message : 'Upload failed'
      })
      return false
    }
  }, [])

  const resetUpload = useCallback(() => {
    setUploadState({
      isUploading: false,
      progress: 0,
      error: null
    })
    setUploadedFile(null)
  }, [])

  return {
    uploadState,
    uploadedFile,
    handleImageUpload,
    resetUpload
  }
}

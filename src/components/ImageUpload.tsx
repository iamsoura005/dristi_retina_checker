import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, Eye, AlertCircle, CheckCircle, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { validateImageFile } from '@/lib/utils'

interface ImageUploadProps {
  onImageUpload: (file: File) => void
  isLoading: boolean
  uploadProgress?: number
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ 
  onImageUpload, 
  isLoading, 
  uploadProgress = 0 
}) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [imageQuality, setImageQuality] = useState<number | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    // Validate the file
    const validation = validateImageFile(file)
    if (!validation.isValid) {
      setValidationError(validation.error || 'Invalid file')
      return
    }

    setValidationError(null)
    setUploadedFile(file)

    // Create preview URL
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)

    // Simulate image quality analysis
    setTimeout(() => {
      setImageQuality(Math.random() * 0.3 + 0.7) // Random quality between 0.7-1.0
    }, 500)

    // Call the upload handler
    onImageUpload(file)
  }, [onImageUpload])

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const removeImage = () => {
    setUploadedFile(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
    }
    setValidationError(null)
    setImageQuality(null)
  }

  const getQualityBadge = (quality: number) => {
    if (quality >= 0.9) return { variant: 'success' as const, text: 'Excellent' }
    if (quality >= 0.8) return { variant: 'normal' as const, text: 'Good' }
    if (quality >= 0.7) return { variant: 'warning' as const, text: 'Fair' }
    return { variant: 'destructive' as const, text: 'Poor' }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!uploadedFile ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors">
              <CardContent className="p-0">
                <div
                  {...getRootProps()}
                  className={`p-12 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? isDragReject
                        ? 'bg-red-50 border-red-300'
                        : 'bg-primary-50 border-primary-400'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <input {...getInputProps()} />
                  
                  <motion.div
                    animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Upload className={`h-16 w-16 mx-auto mb-4 ${
                      isDragActive ? 'text-primary-600' : 'text-gray-400'
                    }`} />
                  </motion.div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {isDragActive ? 'Drop your image here' : 'Upload Fundus Image'}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    Drag and drop your retinal image, or click to browse
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    <Badge variant="outline">JPEG</Badge>
                    <Badge variant="outline">PNG</Badge>
                    <Badge variant="outline">Max 10MB</Badge>
                  </div>

                  <Button variant="medical" className="mt-2">
                    <ImageIcon className="mr-2 h-4 w-4" />
                    Choose File
                  </Button>
                </div>
              </CardContent>
            </Card>

            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center"
              >
                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                <span className="text-red-700">{validationError}</span>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary-100 rounded-lg">
                      <Eye className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Image Preview</h3>
                      <p className="text-sm text-gray-600">{uploadedFile.name}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={removeImage}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {previewUrl && (
                  <div className="relative mb-4">
                    <img
                      src={previewUrl}
                      alt="Uploaded fundus image"
                      className="w-full h-64 object-cover rounded-lg border"
                    />
                    {imageQuality && (
                      <div className="absolute top-2 right-2">
                        <Badge variant={getQualityBadge(imageQuality).variant}>
                          {getQualityBadge(imageQuality).text} Quality
                        </Badge>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">File Size:</span>
                    <span className="font-medium">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                  
                  {imageQuality && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Image Quality:</span>
                      <span className="font-medium">{(imageQuality * 100).toFixed(1)}%</span>
                    </div>
                  )}

                  {isLoading && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Processing:</span>
                        <span className="font-medium">{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}

                  <div className="flex items-center text-sm text-green-600">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Ready for analysis
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

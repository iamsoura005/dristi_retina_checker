import { useState, useCallback } from 'react'
import { PredictionResult } from '@/types'
import { apiService, handleApiError, withRetry } from '@/services/api'
import { tensorflowService } from '@/services/tensorflowService'

type InferenceMode = 'server' | 'client' | 'auto'

export const usePrediction = (mode: InferenceMode = 'auto') => {
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [inferenceMode, setInferenceMode] = useState<'server' | 'client'>('server')

  const predict = useCallback(async (file: File): Promise<PredictionResult | null> => {
    setIsLoading(true)
    setError(null)

    try {
      let result: PredictionResult

      // Determine inference mode
      const useClientSide = await shouldUseClientSide(mode)
      setInferenceMode(useClientSide ? 'client' : 'server')

      if (useClientSide) {
        // Client-side inference with TensorFlow.js
        console.log('Using client-side inference')
        result = await predictClientSide(file)
      } else {
        // Server-side inference via API
        console.log('Using server-side inference')
        result = await predictServerSide(file)
      }

      setResult(result)
      setIsLoading(false)
      return result

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Prediction failed'
      setError(errorMessage)
      setIsLoading(false)
      return null
    }
  }, [mode])

  const predictServerSide = async (file: File): Promise<PredictionResult> => {
    return withRetry(
      () => apiService.predictDisease(file),
      2, // max retries
      1000 // delay
    )
  }

  const predictClientSide = async (file: File): Promise<PredictionResult> => {
    // Ensure model is loaded
    if (!tensorflowService.isModelLoaded()) {
      const loaded = await tensorflowService.loadModel()
      if (!loaded) {
        throw new Error('Failed to load client-side model')
      }
    }

    return tensorflowService.predict(file)
  }

  const shouldUseClientSide = async (mode: InferenceMode): Promise<boolean> => {
    if (mode === 'server') return false
    if (mode === 'client') return true

    // Auto mode: decide based on availability and performance
    try {
      // Check if server is available
      const healthCheck = await apiService.healthCheck()
      const serverAvailable = healthCheck.status === 'healthy'

      // Check if client-side model is available
      const clientAvailable = tensorflowService.isModelLoaded() ||
                             await tensorflowService.loadModel()

      // Prefer server-side if available, fall back to client-side
      if (serverAvailable) {
        return false
      } else if (clientAvailable) {
        console.log('Server unavailable, falling back to client-side inference')
        return true
      } else {
        throw new Error('Neither server nor client-side inference available')
      }
    } catch (error) {
      // If server check fails, try client-side
      const clientAvailable = await tensorflowService.loadModel()
      if (clientAvailable) {
        console.log('Server check failed, using client-side inference')
        return true
      }
      throw new Error('No inference method available')
    }
  }

  const reset = useCallback(() => {
    setResult(null)
    setError(null)
    setIsLoading(false)
  }, [])

  return {
    predict,
    isLoading,
    result,
    error,
    reset
  }
}

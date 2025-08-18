export interface PredictionResult {
  predictions: {
    Normal: number
    Diabetic_Retinopathy: number
    Glaucoma: number
    Cataract: number
  }
  predicted_class: string
  confidence: number
  processing_time: number
  image_quality_score: number
  recommendations: string[]
}

export interface DiseaseInfo {
  name: string
  description: string
  symptoms: string[]
  riskFactors: string[]
  treatment: string[]
  prevention: string[]
  severity: 'low' | 'medium' | 'high'
  color: string
}

export interface UploadState {
  isUploading: boolean
  progress: number
  error: string | null
}

export interface ModelInfo {
  version: string
  accuracy: number
  lastUpdated: string
  modelSize: string
}

export type DiseaseType = 'Normal' | 'Diabetic_Retinopathy' | 'Glaucoma' | 'Cataract'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Info, 
  Download, 
  Eye,
  Clock,
  Target
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PredictionResult, DiseaseType } from '@/types'
import { formatConfidence, getConfidenceColor } from '@/lib/utils'

interface PredictionResultsProps {
  result: PredictionResult
  onNewPrediction: () => void
}

export const PredictionResults: React.FC<PredictionResultsProps> = ({ 
  result, 
  onNewPrediction 
}) => {
  const [selectedDisease, setSelectedDisease] = useState<DiseaseType | null>(null)

  const diseaseInfo = {
    Normal: {
      name: 'Normal',
      description: 'Healthy retinal condition with no signs of disease',
      symptoms: ['Clear vision', 'No visual disturbances', 'Normal eye pressure'],
      riskFactors: ['Age-related changes', 'Family history'],
      treatment: ['Regular eye exams', 'Healthy lifestyle'],
      prevention: ['Regular checkups', 'UV protection', 'Healthy diet'],
      severity: 'low' as const,
      color: 'text-green-600',
      icon: CheckCircle
    },
    Diabetic_Retinopathy: {
      name: 'Diabetic Retinopathy',
      description: 'Damage to blood vessels in the retina caused by diabetes',
      symptoms: ['Blurred vision', 'Dark spots', 'Vision loss', 'Difficulty seeing at night'],
      riskFactors: ['Diabetes duration', 'Poor blood sugar control', 'High blood pressure'],
      treatment: ['Blood sugar control', 'Laser therapy', 'Anti-VEGF injections', 'Surgery'],
      prevention: ['Diabetes management', 'Regular eye exams', 'Blood pressure control'],
      severity: 'high' as const,
      color: 'text-red-600',
      icon: AlertTriangle
    },
    Glaucoma: {
      name: 'Glaucoma',
      description: 'Group of eye conditions that damage the optic nerve',
      symptoms: ['Gradual vision loss', 'Tunnel vision', 'Eye pain', 'Halos around lights'],
      riskFactors: ['Age over 60', 'Family history', 'High eye pressure', 'Thin corneas'],
      treatment: ['Eye drops', 'Laser therapy', 'Surgery', 'Regular monitoring'],
      prevention: ['Regular eye exams', 'Exercise', 'Eye protection'],
      severity: 'high' as const,
      color: 'text-orange-600',
      icon: Eye
    },
    Cataract: {
      name: 'Cataract',
      description: 'Clouding of the natural lens of the eye',
      symptoms: ['Cloudy vision', 'Light sensitivity', 'Difficulty night driving', 'Faded colors'],
      riskFactors: ['Age', 'UV exposure', 'Smoking', 'Diabetes', 'Steroids'],
      treatment: ['Surgery (lens replacement)', 'Stronger glasses (early stages)'],
      prevention: ['UV protection', 'No smoking', 'Healthy diet', 'Regular exams'],
      severity: 'medium' as const,
      color: 'text-yellow-600',
      icon: TrendingUp
    }
  }

  const sortedPredictions = Object.entries(result.predictions)
    .sort(([, a], [, b]) => b - a)
    .map(([disease, confidence]) => ({
      disease: disease as DiseaseType,
      confidence,
      info: diseaseInfo[disease as DiseaseType]
    }))

  const topPrediction = sortedPredictions[0]

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold font-heading text-gray-900 mb-2">
          Analysis Results
        </h2>
        <p className="text-gray-600">
          AI-powered retinal disease classification completed
        </p>
      </motion.div>

      {/* Main Result Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-2 border-primary-200 bg-gradient-to-br from-primary-50 to-white">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
              <topPrediction.info.icon className={`h-12 w-12 ${topPrediction.info.color}`} />
            </div>
            <CardTitle className="text-2xl">
              Primary Diagnosis: {topPrediction.info.name}
            </CardTitle>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Target className="h-4 w-4 mr-1" />
                Confidence: {formatConfidence(topPrediction.confidence)}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {result.processing_time.toFixed(1)}s
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">Confidence Level</span>
                  <Badge variant={topPrediction.confidence > 0.8 ? 'high' : topPrediction.confidence > 0.6 ? 'medium' : 'low'}>
                    {topPrediction.confidence > 0.8 ? 'High' : topPrediction.confidence > 0.6 ? 'Medium' : 'Low'}
                  </Badge>
                </div>
                <Progress 
                  value={topPrediction.confidence * 100} 
                  color={getConfidenceColor(topPrediction.confidence)}
                  animated
                />
              </div>
              
              <div className="bg-white rounded-lg p-4 border">
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-gray-700">{topPrediction.info.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* All Predictions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              All Predictions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sortedPredictions.map((prediction, index) => (
                <motion.div
                  key={prediction.disease}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  onClick={() => setSelectedDisease(prediction.disease)}
                >
                  <div className="flex items-center space-x-3">
                    <prediction.info.icon className={`h-5 w-5 ${prediction.info.color}`} />
                    <span className="font-medium">{prediction.info.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-32">
                      <Progress 
                        value={prediction.confidence * 100} 
                        color={getConfidenceColor(prediction.confidence)}
                        className="h-2"
                      />
                    </div>
                    <span className="text-sm font-medium w-12 text-right">
                      {formatConfidence(prediction.confidence)}
                    </span>
                    <Info className="h-4 w-4 text-gray-400" />
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommendations */}
      {result.recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-orange-500" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.recommendations.map((recommendation, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-start space-x-2"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{recommendation}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button variant="medical" size="lg">
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
        <Button variant="outline" size="lg" onClick={onNewPrediction}>
          Analyze Another Image
        </Button>
      </motion.div>

      {/* Disease Information Modal */}
      <AnimatePresence>
        {selectedDisease && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedDisease(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">{diseaseInfo[selectedDisease].name}</h3>
                <Button variant="ghost" onClick={() => setSelectedDisease(null)}>
                  ×
                </Button>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-700">{diseaseInfo[selectedDisease].description}</p>
                
                <div>
                  <h4 className="font-semibold mb-2">Symptoms</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {diseaseInfo[selectedDisease].symptoms.map((symptom, index) => (
                      <li key={index}>{symptom}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Risk Factors</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {diseaseInfo[selectedDisease].riskFactors.map((factor, index) => (
                      <li key={index}>{factor}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Treatment Options</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {diseaseInfo[selectedDisease].treatment.map((treatment, index) => (
                      <li key={index}>{treatment}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Prevention</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {diseaseInfo[selectedDisease].prevention.map((prevention, index) => (
                      <li key={index}>{prevention}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

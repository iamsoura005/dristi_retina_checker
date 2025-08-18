import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Zap, Eye } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface LoadingSpinnerProps {
  message?: string
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message = "Analyzing your retinal image..." 
}) => {
  const steps = [
    { icon: Eye, text: "Processing image", delay: 0 },
    { icon: Brain, text: "Running AI analysis", delay: 0.5 },
    { icon: Zap, text: "Generating results", delay: 1 }
  ]

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card className="border-2 border-primary-200">
        <CardContent className="p-8 text-center">
          {/* Main spinner */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto mb-6"
          >
            <div className="w-full h-full border-4 border-primary-200 border-t-primary-600 rounded-full" />
          </motion.div>

          {/* Message */}
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-semibold text-gray-900 mb-2"
          >
            {message}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 mb-8"
          >
            Our AI is carefully examining your fundus image for signs of retinal diseases.
          </motion.p>

          {/* Processing steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: step.delay }}
                className="flex items-center justify-center space-x-3"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: step.delay 
                  }}
                >
                  <step.icon className="h-5 w-5 text-primary-600" />
                </motion.div>
                <span className="text-gray-700">{step.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Progress indicator */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "easeInOut" }}
            className="h-1 bg-primary-600 rounded-full mt-8 mx-auto max-w-xs"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-sm text-gray-500 mt-4"
          >
            This usually takes 2-3 seconds
          </motion.p>
        </CardContent>
      </Card>
    </div>
  )
}

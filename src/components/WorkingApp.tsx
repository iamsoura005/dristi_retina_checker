import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, Brain, FileDown, ArrowRight, Eye, Zap, Shield, ArrowLeft, Download } from 'lucide-react'

type ViewType = 'landing' | 'analyze' | 'reports'

interface AnalysisResult {
  predictions: { [key: string]: number }
  predicted_class: string
  confidence: number
  processing_time: number
  image_quality_score: number
  recommendations: string[]
}

export const WorkingApp: React.FC = () => {
  const navigate = useNavigate()
  const [currentView, setCurrentView] = useState<ViewType>('landing')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'checking'>('checking')

  // Helper function to calculate risk level
  const calculateRiskLevel = (predicted_class: string, confidence: number): string => {
    if (predicted_class === 'Normal') {
      return confidence > 0.8 ? 'low' : 'moderate'
    } else {
      return confidence > 0.7 ? 'high' : 'moderate'
    }
  }

  // Function to generate and download PDF report
  const downloadPDFReport = () => {
    if (!analysisResult || !selectedFile) return

    const riskLevel = calculateRiskLevel(analysisResult.predicted_class, analysisResult.confidence)
    const currentDate = new Date().toLocaleDateString()
    const currentTime = new Date().toLocaleTimeString()

    // Create HTML content for the PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Fundus Analysis Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
          .header { text-align: center; border-bottom: 2px solid #0ea5e9; padding-bottom: 20px; margin-bottom: 30px; }
          .title { color: #0ea5e9; font-size: 28px; margin: 0; }
          .subtitle { color: #666; font-size: 14px; margin: 5px 0; }
          .section { margin: 25px 0; }
          .section-title { color: #0ea5e9; font-size: 18px; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px; }
          .result-box { background: #f8f9fa; border: 1px solid #e9ecef; border-radius: 8px; padding: 20px; margin: 15px 0; }
          .diagnosis { font-size: 24px; font-weight: bold; color: #10b981; margin-bottom: 10px; }
          .confidence { font-size: 18px; color: #666; }
          .risk-high { color: #ef4444; font-weight: bold; }
          .risk-moderate { color: #f59e0b; font-weight: bold; }
          .risk-low { color: #10b981; font-weight: bold; }
          .recommendations { background: #f0f9ff; border-left: 4px solid #0ea5e9; padding: 15px; margin: 15px 0; }
          .recommendations ul { margin: 10px 0; padding-left: 20px; }
          .recommendations li { margin: 8px 0; }
          .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; text-align: center; }
          .disclaimer { background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 5px; padding: 15px; margin: 20px 0; }
          .meta-info { display: flex; justify-content: space-between; margin: 20px 0; }
          .meta-item { background: #f8f9fa; padding: 10px; border-radius: 5px; text-align: center; flex: 1; margin: 0 5px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 class="title">Fundus Analysis Report</h1>
          <p class="subtitle">AI-Powered Retinal Disease Detection</p>
          <p class="subtitle">Generated on ${currentDate} at ${currentTime}</p>
        </div>

        <div class="section">
          <h2 class="section-title">Patient Information</h2>
          <p><strong>Image File:</strong> ${selectedFile.name}</p>
          <p><strong>File Size:</strong> ${(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
          <p><strong>Analysis Date:</strong> ${currentDate}</p>
          <p><strong>Analysis Time:</strong> ${currentTime}</p>
        </div>

        <div class="section">
          <h2 class="section-title">Analysis Results</h2>
          <div class="result-box">
            <div class="diagnosis">Diagnosis: ${analysisResult.predicted_class.replace('_', ' ')}</div>
            <div class="confidence">Confidence: ${(analysisResult.confidence * 100).toFixed(1)}%</div>
          </div>

          <div class="meta-info">
            <div class="meta-item">
              <strong>Risk Level</strong><br>
              <span class="risk-${riskLevel}">${riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)}</span>
            </div>
            <div class="meta-item">
              <strong>Processing Time</strong><br>
              ${analysisResult.processing_time.toFixed(2)} seconds
            </div>
            <div class="meta-item">
              <strong>Image Quality</strong><br>
              ${(analysisResult.image_quality_score * 100).toFixed(1)}%
            </div>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">Detailed Predictions</h2>
          <div class="result-box">
            ${Object.entries(analysisResult.predictions)
              .sort(([,a], [,b]) => b - a)
              .map(([disease, confidence]) => {
                const percentage = (confidence * 100).toFixed(1);
                const isHighest = disease === analysisResult.predicted_class;
                const barColor = isHighest ? (disease === 'Normal' ? '#10b981' : '#ef4444') : '#6b7280';

                return `
                  <div style="margin-bottom: 15px; padding: 10px; background: ${isHighest ? 'rgba(59, 130, 246, 0.1)' : 'rgba(0, 0, 0, 0.05)'}; border-radius: 8px; border-left: 4px solid ${barColor};">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                      <strong style="color: ${barColor};">${disease.replace('_', ' ')}${isHighest ? ' (Predicted)' : ''}</strong>
                      <span style="font-weight: bold; color: ${barColor};">${percentage}%</span>
                    </div>
                    <div style="width: 100%; height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
                      <div style="width: ${percentage}%; height: 100%; background: ${barColor}; border-radius: 4px;"></div>
                    </div>
                  </div>
                `;
              }).join('')}
          </div>
        </div>

        ${analysisResult.recommendations && analysisResult.recommendations.length > 0 ? `
        <div class="section">
          <h2 class="section-title">Medical Recommendations</h2>
          <div class="recommendations">
            <ul>
              ${analysisResult.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
          </div>
        </div>
        ` : ''}

        <div class="disclaimer">
          <strong>Important Disclaimer:</strong> This AI analysis is for screening purposes only. Always consult with a qualified healthcare professional for diagnosis and treatment. This report should not be used as a substitute for professional medical advice.
        </div>

        <div class="footer">
          <p>Report generated by Fundus Analysis AI System</p>
          <p>For questions or concerns, please consult your healthcare provider</p>
        </div>
      </body>
      </html>
    `

    // Create a new window and print as PDF
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(htmlContent)
      printWindow.document.close()

      // Wait for content to load, then trigger print
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.print()
          printWindow.close()
        }, 500)
      }
    }
  }

  // Check API connection on mount
  useEffect(() => {
    checkConnection()
  }, [])

  const checkConnection = async () => {
    try {
      setConnectionStatus('checking')
      const response = await fetch('http://localhost:8000/health')
      if (response.ok) {
        setConnectionStatus('connected')
      } else {
        setConnectionStatus('disconnected')
      }
    } catch (error) {
      console.error('Connection check failed:', error)
      setConnectionStatus('disconnected')
    }
  }

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    const url = URL.createObjectURL(file)
    setImageUrl(url)
    setAnalysisResult(null)
  }

  const handleClearFile = () => {
    setSelectedFile(null)
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl)
    }
    setImageUrl(null)
    setAnalysisResult(null)
  }

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert('Please select a file first')
      return
    }

    try {
      setIsAnalyzing(true)
      const formData = new FormData()
      formData.append('file', selectedFile)

      const response = await fetch('http://localhost:8000/api/predict', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }))
        throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`)
      }

      const result = await response.json()
      console.log('Analysis result:', result)
      setAnalysisResult(result)
    } catch (error) {
      console.error('Analysis failed:', error)
      const errorMessage = error instanceof Error ? error.message : 'Analysis failed. Please try again.'
      alert(`Analysis failed: ${errorMessage}`)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const renderLandingPage = () => (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0ea5e9 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.3,
          zIndex: 0
        }}
        onError={(e) => {
          console.warn('Video failed to load, using gradient background')
          e.currentTarget.style.display = 'none'
        }}
      >
        <source src="/videoplayback.webm" type="video/webm" />
      </video>
      
      {/* Gradient Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.7) 50%, rgba(14, 165, 233, 0.3) 100%)',
        zIndex: 1
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        textAlign: 'center'
      }}>
        {/* Logo Section */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #3b82f6, #10b981)',
              borderRadius: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Eye size={32} color="white" />
            </div>
            <h1 style={{
              fontSize: '3rem',
              fontWeight: '700',
              margin: 0,
              background: 'linear-gradient(135deg, #3b82f6, #10b981)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              RetinalAI
            </h1>
          </div>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1rem',
            background: 'rgba(59, 130, 246, 0.2)',
            borderRadius: '9999px',
            border: '1px solid rgba(59, 130, 246, 0.3)'
          }}>
            <Zap size={20} style={{ color: '#0ea5e9' }} />
            <span style={{ color: '#0ea5e9', fontWeight: '500' }}>
              AI-Powered Clinical Analysis
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ marginBottom: '3rem', maxWidth: '800px' }}>
          <h2 style={{
            fontSize: '4rem',
            fontWeight: '700',
            lineHeight: '1.1',
            marginBottom: '1.5rem',
            margin: 0
          }}>
            Advanced Fundus
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #3b82f6, #10b981)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Image Analysis
            </span>
          </h2>
          
          <p style={{
            fontSize: '1.25rem',
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            margin: 0
          }}>
            Harness the power of artificial intelligence to detect diabetic retinopathy, 
            glaucoma, and other retinal conditions with clinical-grade accuracy.
          </p>
        </div>

        {/* Connection Status */}
        <div style={{
          marginBottom: '2rem',
          padding: '0.75rem 1.5rem',
          background: connectionStatus === 'connected' 
            ? 'rgba(16, 185, 129, 0.2)' 
            : connectionStatus === 'disconnected' 
            ? 'rgba(239, 68, 68, 0.2)' 
            : 'rgba(59, 130, 246, 0.2)',
          border: `1px solid ${
            connectionStatus === 'connected' 
              ? 'rgba(16, 185, 129, 0.3)' 
              : connectionStatus === 'disconnected' 
              ? 'rgba(239, 68, 68, 0.3)' 
              : 'rgba(59, 130, 246, 0.3)'
          }`,
          borderRadius: '0.75rem',
          color: connectionStatus === 'connected' 
            ? '#10b981' 
            : connectionStatus === 'disconnected' 
            ? '#ef4444' 
            : '#3b82f6'
        }}>
          {connectionStatus === 'connected' && '✅ Backend Connected'}
          {connectionStatus === 'disconnected' && '❌ Backend Disconnected'}
          {connectionStatus === 'checking' && '🔄 Checking Connection...'}
        </div>

        {/* CTA Button */}
        <div style={{ marginBottom: '4rem' }}>
          <button
            onClick={() => setCurrentView('analyze')}
            disabled={connectionStatus !== 'connected'}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              fontWeight: '600',
              background: connectionStatus === 'connected' 
                ? 'linear-gradient(135deg, #3b82f6, #10b981)' 
                : 'rgba(107, 114, 128, 0.5)',
              color: 'white',
              border: 'none',
              borderRadius: '0.75rem',
              cursor: connectionStatus === 'connected' ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              transition: 'all 0.3s ease',
              boxShadow: connectionStatus === 'connected' 
                ? '0 10px 25px rgba(59, 130, 246, 0.3)' 
                : 'none',
              opacity: connectionStatus === 'connected' ? 1 : 0.6
            }}
            onMouseOver={(e) => {
              if (connectionStatus === 'connected') {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)'
              }
            }}
            onMouseOut={(e) => {
              if (connectionStatus === 'connected') {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(59, 130, 246, 0.3)'
              }
            }}
          >
            <Upload size={20} />
            Start Analysis
            <ArrowRight size={20} />
          </button>

          {/* Color Blindness Checker Button */}
          <button
            onClick={() => navigate('/color-vision-test')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              border: 'none',
              borderRadius: '0.75rem',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
              marginTop: '1rem',
              width: '100%'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)';
            }}
          >
            <Eye size={20} />
            Color Blindness Checker
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          maxWidth: '1000px',
          width: '100%'
        }}>
          {[
            {
              icon: <Brain size={24} />,
              title: 'AI-Powered Detection',
              description: 'Advanced machine learning algorithms trained on thousands of retinal images'
            },
            {
              icon: <Shield size={24} />,
              title: 'Clinical Accuracy',
              description: 'Medical-grade precision with confidence scoring for reliable diagnoses'
            },
            {
              icon: <FileDown size={24} />,
              title: 'Comprehensive Reports',
              description: 'Detailed PDF reports with findings, recommendations, and visual annotations'
            }
          ].map((feature, index) => (
            <div
              key={index}
              style={{
                padding: '2rem',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '1.5rem',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white'
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                marginBottom: '0.75rem',
                margin: 0
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: '1.5',
                margin: 0
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderAnalyzePage = () => (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0ea5e9 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2rem'
      }}>
        <button
          onClick={() => setCurrentView('landing')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '0.75rem',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>

        <h1 style={{
          fontSize: '2rem',
          fontWeight: '700',
          margin: 0,
          background: 'linear-gradient(135deg, #3b82f6, #10b981)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Fundus Analysis
        </h1>

        <div style={{ width: '150px' }} /> {/* Spacer */}
      </div>

      {/* Main Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: selectedFile ? '1fr 1fr' : '1fr',
        gap: '2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Upload Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '1.5rem',
          padding: '2rem'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            Upload Fundus Image
          </h2>

          {!selectedFile ? (
            <div
              style={{
                border: '2px dashed rgba(255, 255, 255, 0.3)',
                borderRadius: '1rem',
                padding: '3rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onDragOver={(e) => {
                e.preventDefault()
                e.currentTarget.style.borderColor = '#3b82f6'
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'
              }}
              onDragLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                e.currentTarget.style.background = 'transparent'
              }}
              onDrop={(e) => {
                e.preventDefault()
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)'
                e.currentTarget.style.background = 'transparent'
                const files = e.dataTransfer.files
                if (files.length > 0) {
                  handleFileSelect(files[0])
                }
              }}
              onClick={() => {
                const input = document.createElement('input')
                input.type = 'file'
                input.accept = 'image/*'
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0]
                  if (file) handleFileSelect(file)
                }
                input.click()
              }}
            >
              <Upload size={48} style={{ color: '#3b82f6', marginBottom: '1rem' }} />
              <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                Drop your fundus image here
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
                or click to browse files
              </p>
            </div>
          ) : (
            <div>
              <div style={{
                position: 'relative',
                borderRadius: '1rem',
                overflow: 'hidden',
                marginBottom: '1rem'
              }}>
                <img
                  src={imageUrl!}
                  alt="Selected fundus"
                  style={{
                    width: '100%',
                    height: '300px',
                    objectFit: 'cover'
                  }}
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    background: isAnalyzing
                      ? 'rgba(107, 114, 128, 0.5)'
                      : 'linear-gradient(135deg, #3b82f6, #10b981)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    cursor: isAnalyzing ? 'not-allowed' : 'pointer',
                    fontWeight: '500'
                  }}
                >
                  {isAnalyzing ? '🔄 Analyzing...' : '🧠 Analyze Image'}
                </button>

                <button
                  onClick={handleClearFile}
                  style={{
                    padding: '0.75rem 1rem',
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '0.5rem',
                    color: '#fca5a5',
                    cursor: 'pointer'
                  }}
                >
                  Clear
                </button>
              </div>

              <div style={{
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.6)'
              }}>
                <p><strong>File:</strong> {selectedFile.name}</p>
                <p><strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
          )}
        </div>

        {/* Results Section */}
        {selectedFile && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '1.5rem',
            padding: '2rem'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: 'white'
            }}>
              Analysis Results
            </h2>

            {isAnalyzing ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '3rem',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  border: '3px solid rgba(59, 130, 246, 0.3)',
                  borderTop: '3px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginBottom: '1rem'
                }} />
                <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                  AI is analyzing your fundus image...
                </p>
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            ) : analysisResult ? (
              <div>
                {(() => {
                  const riskLevel = calculateRiskLevel(analysisResult.predicted_class, analysisResult.confidence);
                  return (
                    <>
                      <div style={{
                        padding: '1.5rem',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        borderRadius: '1rem',
                        marginBottom: '1.5rem'
                      }}>
                        <h3 style={{
                          color: '#10b981',
                          fontSize: '1.25rem',
                          marginBottom: '0.5rem'
                        }}>
                          Diagnosis: {analysisResult.predicted_class}
                        </h3>
                        <p style={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          fontSize: '1rem'
                        }}>
                          Confidence: {(analysisResult.confidence * 100).toFixed(1)}%
                        </p>
                      </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '0.75rem'
                  }}>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                      Risk Level
                    </p>
                        <p style={{
                          fontSize: '1.1rem',
                          fontWeight: '600',
                          color: riskLevel === 'high' ? '#ef4444' :
                                riskLevel === 'moderate' ? '#f59e0b' : '#10b981'
                        }}>
                          {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)}
                        </p>
                  </div>

                  <div style={{
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '0.75rem'
                  }}>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                      Processing Time
                    </p>
                    <p style={{ fontSize: '1.1rem', fontWeight: '600', color: 'white' }}>
                      {analysisResult.processing_time.toFixed(2)}s
                    </p>
                  </div>
                </div>

                {analysisResult.recommendations && analysisResult.recommendations.length > 0 && (
                  <div style={{
                    padding: '1.5rem',
                    background: 'rgba(59, 130, 246, 0.1)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '1rem'
                  }}>
                    <h4 style={{
                      color: '#3b82f6',
                      fontSize: '1.1rem',
                      marginBottom: '1rem'
                    }}>
                      Recommendations:
                    </h4>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0
                    }}>
                      {analysisResult.recommendations.map((rec, index) => (
                        <li key={index} style={{
                          color: 'rgba(255, 255, 255, 0.8)',
                          marginBottom: '0.5rem',
                          paddingLeft: '1.5rem',
                          position: 'relative'
                        }}>
                          <span style={{
                            position: 'absolute',
                            left: 0,
                            color: '#3b82f6'
                          }}>•</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                      {/* Disease Confidence Progress Bars */}
                      <div style={{
                        marginTop: '2rem',
                        padding: '1.5rem',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '1rem'
                      }}>
                        <h3 style={{
                          color: '#0ea5e9',
                          fontSize: '1.1rem',
                          marginBottom: '1rem',
                          fontWeight: '600'
                        }}>
                          Disease Confidence Levels
                        </h3>

                        {Object.entries(analysisResult.predictions)
                          .sort(([,a], [,b]) => b - a) // Sort by confidence (highest first)
                          .map(([disease, confidence]) => {
                            const percentage = confidence * 100;
                            const isHighest = disease === analysisResult.predicted_class;

                            // Color coding based on disease type and confidence
                            const getBarColor = () => {
                              if (isHighest) {
                                if (disease === 'Normal') return '#10b981'; // Green for normal
                                else return '#ef4444'; // Red for diseases
                              } else {
                                return '#6b7280'; // Gray for lower confidence
                              }
                            };

                            const getBackgroundColor = () => {
                              if (isHighest) {
                                if (disease === 'Normal') return 'rgba(16, 185, 129, 0.1)';
                                else return 'rgba(239, 68, 68, 0.1)';
                              } else {
                                return 'rgba(107, 114, 128, 0.1)';
                              }
                            };

                            return (
                              <div key={disease} style={{
                                marginBottom: '1rem',
                                padding: '0.75rem',
                                background: getBackgroundColor(),
                                borderRadius: '0.5rem',
                                border: isHighest ? `1px solid ${getBarColor()}` : '1px solid rgba(255, 255, 255, 0.1)'
                              }}>
                                <div style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  marginBottom: '0.5rem'
                                }}>
                                  <span style={{
                                    color: isHighest ? getBarColor() : 'rgba(255, 255, 255, 0.8)',
                                    fontWeight: isHighest ? '600' : '500',
                                    fontSize: '0.9rem'
                                  }}>
                                    {disease.replace('_', ' ')}
                                    {isHighest && ' (Predicted)'}
                                  </span>
                                  <span style={{
                                    color: isHighest ? getBarColor() : 'rgba(255, 255, 255, 0.6)',
                                    fontWeight: '600',
                                    fontSize: '0.9rem'
                                  }}>
                                    {percentage.toFixed(1)}%
                                  </span>
                                </div>

                                {/* Progress Bar */}
                                <div style={{
                                  width: '100%',
                                  height: '8px',
                                  background: 'rgba(255, 255, 255, 0.1)',
                                  borderRadius: '4px',
                                  overflow: 'hidden'
                                }}>
                                  <div style={{
                                    width: `${percentage}%`,
                                    height: '100%',
                                    background: getBarColor(),
                                    borderRadius: '4px',
                                    transition: 'width 0.8s ease-in-out',
                                    boxShadow: isHighest ? `0 0 8px ${getBarColor()}40` : 'none'
                                  }} />
                                </div>
                              </div>
                            );
                          })}

                        <div style={{
                          marginTop: '1rem',
                          padding: '0.75rem',
                          background: 'rgba(59, 130, 246, 0.1)',
                          border: '1px solid rgba(59, 130, 246, 0.3)',
                          borderRadius: '0.5rem',
                          fontSize: '0.8rem',
                          color: 'rgba(255, 255, 255, 0.7)',
                          textAlign: 'center'
                        }}>
                          💡 Higher percentages indicate stronger AI confidence for that condition
                        </div>
                      </div>

                      {/* Download PDF Report Button */}
                      <div style={{
                        marginTop: '2rem',
                        display: 'flex',
                        justifyContent: 'center'
                      }}>
                        <button
                          onClick={downloadPDFReport}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.75rem 1.5rem',
                            background: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '0.75rem',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)'
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)'
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(14, 165, 233, 0.4)'
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)'
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(14, 165, 233, 0.3)'
                          }}
                        >
                          <Download size={20} />
                          Download Report as PDF
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '3rem',
                textAlign: 'center',
                color: 'rgba(255, 255, 255, 0.6)'
              }}>
                <Brain size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Click "Analyze Image" to start the AI analysis</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )

  const renderReportsPage = () => (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0ea5e9 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '2rem',
        padding: '3rem',
        maxWidth: '600px'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #3b82f6, #10b981)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          📊 Reports Dashboard
        </h1>

        <p style={{
          fontSize: '1.2rem',
          color: 'rgba(255, 255, 255, 0.8)',
          marginBottom: '2rem'
        }}>
          Advanced analytics and reporting features coming soon!
        </p>

        <button
          onClick={() => setCurrentView('landing')}
          style={{
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, #3b82f6, #10b981)',
            color: 'white',
            border: 'none',
            borderRadius: '0.75rem',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            margin: '0 auto'
          }}
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
      </div>
    </div>
  )

  // Main render function
  switch (currentView) {
    case 'landing':
      return renderLandingPage()
    case 'analyze':
      return renderAnalyzePage()
    case 'reports':
      return renderReportsPage()
    default:
      return renderLandingPage()
  }
}

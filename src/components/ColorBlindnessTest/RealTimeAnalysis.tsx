import React, { useEffect, useState } from 'react';
import { Brain, TrendingUp, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { RealTimeAnalysis as RealTimeAnalysisType, ColorPlate } from '../../types/colorTest';

interface RealTimeAnalysisProps {
  currentAnswer: string;
  plate: ColorPlate;
  responseTime: number;
  onAnalysisUpdate: (analysis: RealTimeAnalysisType) => void;
}

const RealTimeAnalysis: React.FC<RealTimeAnalysisProps> = ({
  currentAnswer,
  plate,
  responseTime,
  onAnalysisUpdate
}) => {
  const [analysis, setAnalysis] = useState<RealTimeAnalysisType>({
    currentAnswer: '',
    confidenceLevel: 0,
    likelyDeficiency: null,
    recommendedAction: 'Enter the number you see',
    partialMatch: false,
    responseTime: 0
  });

  useEffect(() => {
    const newAnalysis = analyzeAnswer(currentAnswer, plate, responseTime);
    setAnalysis(newAnalysis);
    onAnalysisUpdate(newAnalysis);
  }, [currentAnswer, plate, responseTime, onAnalysisUpdate]);

  const analyzeAnswer = (answer: string, plate: ColorPlate, time: number): RealTimeAnalysisType => {
    if (!answer) {
      return {
        currentAnswer: answer,
        confidenceLevel: 0,
        likelyDeficiency: null,
        recommendedAction: 'Enter the number you see in the colored dots',
        partialMatch: false,
        responseTime: time
      };
    }

    // Check for exact matches
    const isNormalMatch = plate.correctAnswers.normal.includes(answer);
    const isProtanMatch = plate.correctAnswers.protan.includes(answer);
    const isDeutanMatch = plate.correctAnswers.deutan.includes(answer);
    const isTritanMatch = plate.correctAnswers.tritan.includes(answer);

    // Check for partial matches
    const normalAnswers = plate.correctAnswers.normal;
    const partialMatch = normalAnswers.some(correct => 
      correct.includes(answer) || answer.includes(correct)
    );

    let confidenceLevel = 0;
    let likelyDeficiency: string | null = null;
    let recommendedAction = '';

    if (isNormalMatch) {
      confidenceLevel = 95;
      recommendedAction = 'Excellent! This suggests normal color vision.';
    } else if (isProtanMatch) {
      confidenceLevel = 85;
      likelyDeficiency = 'Protanomaly/Protanopia';
      recommendedAction = 'This pattern suggests red color weakness.';
    } else if (isDeutanMatch) {
      confidenceLevel = 85;
      likelyDeficiency = 'Deuteranomaly/Deuteranopia';
      recommendedAction = 'This pattern suggests green color weakness.';
    } else if (isTritanMatch) {
      confidenceLevel = 80;
      likelyDeficiency = 'Tritanomaly/Tritanopia';
      recommendedAction = 'This pattern suggests blue-yellow color weakness.';
    } else if (partialMatch) {
      confidenceLevel = 40;
      recommendedAction = 'Partial match detected. Look more carefully at the pattern.';
    } else {
      confidenceLevel = 20;
      recommendedAction = 'This answer is unexpected. Double-check the number you see.';
    }

    // Adjust confidence based on response time
    if (time < 2) {
      confidenceLevel = Math.max(confidenceLevel - 10, 0);
    } else if (time > 10) {
      confidenceLevel = Math.max(confidenceLevel - 5, 0);
    }

    return {
      currentAnswer: answer,
      confidenceLevel,
      likelyDeficiency,
      recommendedAction,
      partialMatch,
      responseTime: time
    };
  };

  const getConfidenceColor = () => {
    if (analysis.confidenceLevel >= 80) return '#10b981';
    if (analysis.confidenceLevel >= 60) return '#f59e0b';
    if (analysis.confidenceLevel >= 40) return '#ef4444';
    return '#6b7280';
  };

  const getConfidenceIcon = () => {
    if (analysis.confidenceLevel >= 80) return <CheckCircle size={16} />;
    if (analysis.confidenceLevel >= 40) return <AlertCircle size={16} />;
    return <Brain size={16} />;
  };

  if (!currentAnswer) {
    return (
      <div style={{
        padding: '1rem',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '0.75rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: '1rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: '0.9rem'
        }}>
          <Brain size={16} />
          Waiting for your answer...
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: '1.5rem',
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '0.75rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      marginTop: '1rem'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'white',
          fontWeight: '600'
        }}>
          <TrendingUp size={18} />
          Real-time Analysis
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: '0.8rem'
        }}>
          <Clock size={14} />
          {analysis.responseTime.toFixed(1)}s
        </div>
      </div>

      {/* Confidence Level */}
      <div style={{
        marginBottom: '1rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.5rem'
        }}>
          <span style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.9rem'
          }}>
            Confidence Level
          </span>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: getConfidenceColor(),
            fontWeight: '600'
          }}>
            {getConfidenceIcon()}
            {analysis.confidenceLevel}%
          </div>
        </div>
        
        <div style={{
          width: '100%',
          height: '8px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${analysis.confidenceLevel}%`,
            height: '100%',
            background: getConfidenceColor(),
            borderRadius: '4px',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      {/* Analysis Results */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
        <div>
          <div style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '0.8rem',
            marginBottom: '0.25rem'
          }}>
            Your Answer
          </div>
          <div style={{
            color: 'white',
            fontWeight: '600',
            fontSize: '1.1rem'
          }}>
            "{analysis.currentAnswer}"
          </div>
        </div>

        {analysis.likelyDeficiency && (
          <div>
            <div style={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.8rem',
              marginBottom: '0.25rem'
            }}>
              Possible Indication
            </div>
            <div style={{
              color: '#f59e0b',
              fontWeight: '600',
              fontSize: '0.9rem'
            }}>
              {analysis.likelyDeficiency}
            </div>
          </div>
        )}

        <div>
          <div style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '0.8rem',
            marginBottom: '0.25rem'
          }}>
            Recommendation
          </div>
          <div style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '0.9rem',
            lineHeight: '1.4'
          }}>
            {analysis.recommendedAction}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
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
        💡 This is real-time analysis for guidance only. Complete the full test for accurate results.
      </div>
    </div>
  );
};

export default RealTimeAnalysis;

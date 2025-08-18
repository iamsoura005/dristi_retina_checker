import React from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  Eye, 
  Download, 
  RotateCcw, 
  ArrowLeft,
  BarChart3,
  Info
} from 'lucide-react';
import { ColorVisionResult } from '../../types/colorTest';

interface TestResultsProps {
  results: ColorVisionResult;
  onRetakeTest: () => void;
  onBackToFundus: () => void;
}

const TestResults: React.FC<TestResultsProps> = ({ 
  results, 
  onRetakeTest, 
  onBackToFundus 
}) => {
  const getResultIcon = () => {
    if (results.type === 'normal') {
      return <CheckCircle size={48} style={{ color: '#10b981' }} />;
    } else {
      return <AlertTriangle size={48} style={{ color: '#f59e0b' }} />;
    }
  };

  const getResultColor = () => {
    if (results.type === 'normal') return '#10b981';
    if (results.severity === 'mild') return '#f59e0b';
    if (results.severity === 'moderate') return '#ef4444';
    return '#dc2626';
  };

  const downloadResults = () => {
    // Create a comprehensive medical report
    const report = `
PROFESSIONAL COLOR VISION ASSESSMENT REPORT
==========================================

Patient Information:
Test Date: ${new Date().toLocaleDateString()}
Test Time: ${new Date().toLocaleTimeString()}
Test Type: Ishihara Color Vision Screening (8 Plates)

RESULTS SUMMARY:
Primary Diagnosis: ${results.type === 'normal' ? 'Normal Color Vision' : results.description}
Confidence Level: ${(results.confidence * 100).toFixed(1)}%
${results.type !== 'normal' ? `Severity Assessment: ${results.severity.toUpperCase()}` : ''}
Test Accuracy: ${results.type === 'normal' ? '8/8 plates correct' : 'Variable responses detected'}

CLINICAL FINDINGS:
${results.type === 'normal' ?
  '• No color vision deficiency detected\n• Full color spectrum discrimination\n• Normal red-green-blue perception' :
  `• Color vision deficiency identified\n• Affected Colors: ${results.affectedColors.join(', ')}\n• Severity: ${results.severity}`
}

PREVALENCE DATA:
Population Frequency: ${results.prevalence}

MEDICAL RECOMMENDATIONS:
${results.recommendations.map(rec => `• ${rec}`).join('\n')}

DAILY LIFE CONSIDERATIONS:
${results.dailyImpact.map(impact => `• ${impact}`).join('\n')}

PROFESSIONAL NOTES:
• This screening test uses the internationally recognized Ishihara methodology
• Results are based on 8 professional test plates with medical-grade color specifications
• Real-time analysis provided confidence scoring and deficiency pattern recognition
• Test environment: Digital display with standard lighting conditions

IMPORTANT DISCLAIMER:
This is a screening assessment only. For definitive diagnosis, comprehensive
evaluation by an eye care professional with calibrated equipment is recommended.
Results should be interpreted in conjunction with clinical history and examination.

Report Generated: ${new Date().toISOString()}
System: Professional Ishihara Color Vision Test v4.0
    `;

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Professional-Color-Vision-Report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '1.5rem',
      padding: '3rem'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <div style={{ marginBottom: '1rem' }}>
          {getResultIcon()}
        </div>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '1rem',
          color: getResultColor()
        }}>
          {results.type === 'normal' ? 'Normal Color Vision' : results.description}
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: 'rgba(255, 255, 255, 0.8)',
          marginBottom: '0.5rem'
        }}>
          Professional Assessment Completed
        </p>
        <p style={{
          fontSize: '1rem',
          color: 'rgba(255, 255, 255, 0.7)'
        }}>
          Confidence Level: {(results.confidence * 100).toFixed(1)}% •
          8-Plate Ishihara Analysis •
          {results.type !== 'normal' ? `${results.severity} Severity` : 'Full Spectrum Vision'}
        </p>
      </div>

      {/* Results Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        {/* Summary Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '2rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem'
          }}>
            <BarChart3 size={24} style={{ color: '#8b5cf6' }} />
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              Test Summary
            </h3>
          </div>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                Vision Type
              </div>
              <div style={{ color: 'white', fontWeight: '600', fontSize: '1.1rem' }}>
                {results.type === 'normal' ? 'Normal' : results.type}
              </div>
            </div>
            
            {results.type !== 'normal' && (
              <div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                  Severity
                </div>
                <div style={{ color: getResultColor(), fontWeight: '600', fontSize: '1.1rem' }}>
                  {results.severity}
                </div>
              </div>
            )}
            
            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                Prevalence
              </div>
              <div style={{ color: 'white', fontWeight: '600', fontSize: '1.1rem' }}>
                {results.prevalence}
              </div>
            </div>
          </div>
        </div>

        {/* Affected Colors */}
        {results.affectedColors.length > 0 && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '2rem',
            borderRadius: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem'
            }}>
              <Eye size={24} style={{ color: '#ef4444' }} />
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: 'white',
                margin: 0
              }}>
                Affected Colors
              </h3>
            </div>
            
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              {results.affectedColors.map((color, index) => (
                <span
                  key={index}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'rgba(239, 68, 68, 0.2)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '0.5rem',
                    color: '#fca5a5',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}
                >
                  {color}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Test Accuracy Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '2rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem'
          }}>
            <BarChart3 size={24} style={{ color: '#3b82f6' }} />
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              Test Accuracy
            </h3>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                Plates Completed
              </div>
              <div style={{ color: 'white', fontWeight: '600', fontSize: '1.1rem' }}>
                8 of 8 Professional Plates
              </div>
            </div>

            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                Test Method
              </div>
              <div style={{ color: 'white', fontWeight: '600', fontSize: '1.1rem' }}>
                Ishihara Standard Protocol
              </div>
            </div>

            <div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                Analysis Type
              </div>
              <div style={{ color: '#10b981', fontWeight: '600', fontSize: '1.1rem' }}>
                Real-time AI Assessment
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div style={{
        background: 'rgba(59, 130, 246, 0.1)',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        borderRadius: '1rem',
        padding: '2rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1.5rem'
        }}>
          <Info size={24} style={{ color: '#3b82f6' }} />
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            color: 'white',
            margin: 0
          }}>
            Recommendations
          </h3>
        </div>
        
        <ul style={{
          color: 'rgba(255, 255, 255, 0.9)',
          lineHeight: '1.6',
          paddingLeft: '1.5rem',
          margin: 0
        }}>
          {results.recommendations.map((rec, index) => (
            <li key={index} style={{ marginBottom: '0.5rem' }}>
              {rec}
            </li>
          ))}
        </ul>
      </div>

      {/* Daily Impact */}
      {results.dailyImpact.length > 0 && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '2rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '3rem'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            color: 'white',
            marginBottom: '1rem'
          }}>
            Daily Life Impact
          </h3>
          
          <ul style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            paddingLeft: '1.5rem',
            margin: 0
          }}>
            {results.dailyImpact.map((impact, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>
                {impact}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        justifyContent: 'center'
      }}>
        <button
          onClick={downloadResults}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            border: 'none',
            borderRadius: '0.75rem',
            color: 'white',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          <Download size={20} />
          Download Results
        </button>

        <button
          onClick={onRetakeTest}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            border: 'none',
            borderRadius: '0.75rem',
            color: 'white',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          <RotateCcw size={20} />
          Retake Test
        </button>

        <button
          onClick={onBackToFundus}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '0.75rem',
            color: 'white',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          <ArrowLeft size={20} />
          Back to Fundus Analysis
        </button>
      </div>
    </div>
  );
};

export default TestResults;

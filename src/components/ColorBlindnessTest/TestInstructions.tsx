import React from 'react';
import { Eye, AlertCircle, CheckCircle, Play } from 'lucide-react';

interface TestInstructionsProps {
  onStartTest: () => void;
}

const TestInstructions: React.FC<TestInstructionsProps> = ({ onStartTest }) => {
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
        <div style={{
          fontSize: '4rem',
          marginBottom: '1rem'
        }}>
          👁️
        </div>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Professional Ishihara Color Vision Test
        </h2>
        <p style={{
          fontSize: '1.2rem',
          color: 'rgba(255, 255, 255, 0.8)',
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          Complete 8-plate medical-grade assessment using internationally recognized Ishihara methodology
          with real-time analysis and comprehensive results.
        </p>
      </div>

      {/* Instructions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginBottom: '3rem'
      }}>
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
            marginBottom: '1rem'
          }}>
            <Eye size={24} style={{ color: '#8b5cf6' }} />
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              How It Works
            </h3>
          </div>
          <ul style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            paddingLeft: '1.5rem'
          }}>
            <li>Look carefully at each colored dot pattern</li>
            <li>Enter the number you see (0-99)</li>
            <li>Use "Cannot see number" if nothing is visible</li>
            <li>Real-time analysis provides instant feedback</li>
            <li>Complete all 8 plates for accurate assessment</li>
          </ul>
        </div>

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
            marginBottom: '1rem'
          }}>
            <CheckCircle size={24} style={{ color: '#10b981' }} />
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              Best Conditions
            </h3>
          </div>
          <ul style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            paddingLeft: '1.5rem'
          }}>
            <li>Use good lighting conditions</li>
            <li>Remove colored glasses if wearing any</li>
            <li>Sit at comfortable viewing distance</li>
            <li>Ensure screen brightness is adequate</li>
          </ul>
        </div>
      </div>

      {/* Professional Features */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '1.5rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎯</div>
          <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>8 Medical Plates</h4>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
            Complete Ishihara test series with control, red-green, protan, deutan, severity, tritan, and combined assessments
          </p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '1.5rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
          <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Real-time Analysis</h4>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
            Instant feedback with confidence levels, deficiency detection, and response time tracking
          </p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '1.5rem',
          borderRadius: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📊</div>
          <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Professional Results</h4>
          <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
            Comprehensive analysis with severity assessment, recommendations, and exportable reports
          </p>
        </div>
      </div>

      {/* Sample Plate */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        padding: '2rem',
        borderRadius: '1rem',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        textAlign: 'center',
        marginBottom: '3rem'
      }}>
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          color: 'white',
          marginBottom: '1rem'
        }}>
          Practice Plate - Control Test
        </h3>
        <p style={{
          color: 'rgba(255, 255, 255, 0.8)',
          marginBottom: '2rem'
        }}>
          Everyone should be able to see the number "12" in this sample plate:
        </p>

        {/* Sample plate visualization */}
        <div style={{
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'linear-gradient(45deg, #D4A574, #E6B887)',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#5C8A3A',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            12
          </div>
        </div>

        <p style={{
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: '0.9rem',
          marginTop: '1rem'
        }}>
          If you can't see "12" clearly, adjust your screen brightness and lighting
        </p>
      </div>

      {/* Important Notice */}
      <div style={{
        background: 'rgba(255, 193, 7, 0.1)',
        border: '1px solid rgba(255, 193, 7, 0.3)',
        borderRadius: '1rem',
        padding: '1.5rem',
        marginBottom: '3rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '1rem'
        }}>
          <AlertCircle size={24} style={{ color: '#fbbf24' }} />
          <h3 style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            color: '#fbbf24',
            margin: 0
          }}>
            Important Notice
          </h3>
        </div>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          lineHeight: '1.6',
          margin: 0
        }}>
          This is a screening test only. For definitive diagnosis of color vision deficiencies, 
          please consult with an eye care professional who can perform comprehensive testing 
          with calibrated equipment.
        </p>
      </div>

      {/* Start Button */}
      <div style={{
        textAlign: 'center'
      }}>
        <button
          onClick={onStartTest}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem 2rem',
            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            border: 'none',
            borderRadius: '0.75rem',
            color: 'white',
            fontSize: '1.2rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(139, 92, 246, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(139, 92, 246, 0.3)';
          }}
        >
          <Play size={24} />
          Start Color Vision Test
        </button>
      </div>
    </div>
  );
};

export default TestInstructions;

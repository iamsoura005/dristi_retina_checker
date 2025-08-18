import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, Play, BarChart3, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

// Simple test plates data
const testPlates = [
  {
    id: 1,
    name: 'Control Plate',
    description: 'Everyone should see the number 12',
    correctAnswer: '12',
    colors: { background: '#D4A574', number: '#5C8A3A' }
  },
  {
    id: 2,
    name: 'Red-Green Test',
    description: 'Normal sees "8", Color blind sees "3"',
    correctAnswer: '8',
    colors: { background: '#E8B896', number: '#B22222' }
  },
  {
    id: 3,
    name: 'Deutan Test',
    description: 'Normal sees "29", Deutan sees "70"',
    correctAnswer: '29',
    colors: { background: '#90EE90', number: '#FF6347' }
  },
  {
    id: 4,
    name: 'Final Assessment',
    description: 'Normal sees "42", Various deficiencies see different numbers',
    correctAnswer: '42',
    colors: { background: '#F0E68C', number: '#8B0000' }
  }
];

type TestPhase = 'instructions' | 'testing' | 'results';

const ColorBlindnessTest: React.FC = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<TestPhase>('instructions');
  const [currentPlateIndex, setCurrentPlateIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [noNumberVisible, setNoNumberVisible] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [responseStartTime] = useState<number>(Date.now());

  const currentPlate = testPlates[currentPlateIndex];

  const handleStartTest = () => {
    setPhase('testing');
    setCurrentPlateIndex(0);
    setAnswers([]);
    setResponseStartTime(Date.now());
  };

  const handleSubmitAnswer = () => {
    const answer = noNumberVisible ? 'No number visible' : userAnswer;
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    // Move to next plate or finish test
    if (currentPlateIndex < testPlates.length - 1) {
      setCurrentPlateIndex(prev => prev + 1);
      setUserAnswer('');
      setNoNumberVisible(false);
      setResponseStartTime(Date.now());
    } else {
      // Test complete
      setPhase('results');
    }
  };

  const handleRetakeTest = () => {
    setPhase('instructions');
    setCurrentPlateIndex(0);
    setUserAnswer('');
    setNoNumberVisible(false);
    setAnswers([]);
  };

  const handleBackToFundus = () => {
    navigate('/');
  };

  const calculateResults = () => {
    let correctCount = 0;
    answers.forEach((answer, index) => {
      if (answer === testPlates[index].correctAnswer) {
        correctCount++;
      }
    });

    const accuracy = (correctCount / testPlates.length) * 100;

    if (accuracy >= 75) {
      return {
        type: 'normal',
        accuracy,
        description: 'Normal Color Vision',
        recommendation: 'No color vision deficiency detected. Your color vision appears normal.'
      };
    } else if (accuracy >= 50) {
      return {
        type: 'mild',
        accuracy,
        description: 'Possible Mild Color Vision Deficiency',
        recommendation: 'Some color discrimination challenges detected. Consider professional evaluation.'
      };
    } else {
      return {
        type: 'significant',
        accuracy,
        description: 'Possible Color Vision Deficiency',
        recommendation: 'Significant color discrimination challenges detected. Professional evaluation recommended.'
      };
    }
  };

  if (phase === 'instructions') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem'
          }}>
            <button
              onClick={handleBackToFundus}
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
            >
              <ArrowLeft size={20} />
              Back to Fundus Analysis
            </button>

            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              margin: 0,
              background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Interactive Color Vision Test
            </h1>

            <div style={{ width: '200px' }} />
          </div>

          {/* Instructions Content */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '1.5rem',
            padding: '3rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '4rem',
              marginBottom: '2rem'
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
              Interactive Ishihara Color Vision Test
            </h2>

            <p style={{
              fontSize: '1.2rem',
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '3rem',
              lineHeight: '1.6'
            }}>
              Take a 4-plate interactive color vision test with real-time feedback and professional results.
            </p>

            {/* Features Grid */}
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
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎯</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>4 Test Plates</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                  Control plate, red-green tests, and comprehensive assessment plates
                </p>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1.5rem',
                borderRadius: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Interactive Testing</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                  Real-time feedback and progress tracking through each test plate
                </p>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1.5rem',
                borderRadius: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📊</div>
                <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>Professional Results</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                  Comprehensive analysis with recommendations and accuracy scoring
                </p>
              </div>
            </div>

            {/* Sample Plate */}
            <div style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #D4A574, #E6B887)',
              margin: '2rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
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
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '1rem',
              marginBottom: '3rem'
            }}>
              Everyone should be able to see the number "12" in this control plate
            </p>

            {/* Start Button */}
            <button
              onClick={handleStartTest}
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
            >
              <Play size={24} />
              Start Interactive Color Vision Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'testing') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 1.5rem',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '0.75rem',
              color: 'white'
            }}>
              <BarChart3 size={20} style={{ color: '#8b5cf6' }} />
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                  Plate {currentPlateIndex + 1} of {testPlates.length}
                </div>
                <div style={{
                  width: '200px',
                  height: '6px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  marginTop: '0.25rem'
                }}>
                  <div style={{
                    width: `${((currentPlateIndex + 1) / testPlates.length) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
                    borderRadius: '3px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            </div>
          </div>

          {/* Test Content */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '1.5rem',
            padding: '3rem',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: 'white'
            }}>
              {currentPlate.name}
            </h2>

            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '2rem',
              fontSize: '1.1rem'
            }}>
              {currentPlate.description}
            </p>

            {/* Interactive Color Plate */}
            <div style={{
              width: window.innerWidth < 768 ? '250px' : '300px',
              height: window.innerWidth < 768 ? '250px' : '300px',
              borderRadius: '50%',
              background: `linear-gradient(45deg, ${currentPlate.colors.background}, ${currentPlate.colors.background}dd)`,
              margin: '2rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Dot pattern overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `radial-gradient(circle at 30% 40%, ${currentPlate.colors.background}aa 2px, transparent 2px),
                           radial-gradient(circle at 70% 60%, ${currentPlate.colors.background}bb 1.5px, transparent 1.5px),
                           radial-gradient(circle at 20% 80%, ${currentPlate.colors.background}cc 2.5px, transparent 2.5px)`,
                backgroundSize: '20px 20px, 15px 15px, 25px 25px'
              }} />

              {/* Number */}
              <div style={{
                fontSize: window.innerWidth < 768 ? '3rem' : '4rem',
                fontWeight: 'bold',
                color: currentPlate.colors.number,
                textShadow: '3px 3px 6px rgba(0,0,0,0.4)',
                zIndex: 2,
                position: 'relative'
              }}>
                {currentPlate.correctAnswer}
              </div>
            </div>

            {/* Answer Input */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              marginTop: '2rem'
            }}>
              <div>
                <label style={{
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: 'white',
                  marginBottom: '1rem',
                  display: 'block'
                }}>
                  What number do you see?
                </label>

                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,2}$/.test(value)) {
                      setUserAnswer(value);
                      if (noNumberVisible) setNoNumberVisible(false);
                    }
                  }}
                  disabled={noNumberVisible}
                  placeholder="0-99"
                  style={{
                    width: '120px',
                    height: '60px',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    background: noNumberVisible ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.9)',
                    border: '2px solid rgba(139, 92, 246, 0.5)',
                    borderRadius: '0.75rem',
                    color: noNumberVisible ? 'rgba(255, 255, 255, 0.5)' : '#333',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                />
              </div>

              {/* No Number Checkbox */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <input
                  type="checkbox"
                  id="noNumber"
                  checked={noNumberVisible}
                  onChange={(e) => {
                    setNoNumberVisible(e.target.checked);
                    if (e.target.checked) setUserAnswer('');
                  }}
                  style={{
                    width: '20px',
                    height: '20px',
                    accentColor: '#8b5cf6'
                  }}
                />
                <label
                  htmlFor="noNumber"
                  style={{
                    color: 'white',
                    fontSize: '1rem',
                    cursor: 'pointer'
                  }}
                >
                  I can't see any number
                </label>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmitAnswer}
                disabled={!userAnswer && !noNumberVisible}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '1rem 2rem',
                  background: (!userAnswer && !noNumberVisible)
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  color: (!userAnswer && !noNumberVisible) ? 'rgba(255, 255, 255, 0.5)' : 'white',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: (!userAnswer && !noNumberVisible) ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: (!userAnswer && !noNumberVisible)
                    ? 'none'
                    : '0 4px 15px rgba(139, 92, 246, 0.3)'
                }}
              >
                <ArrowRight size={20} />
                {currentPlateIndex < testPlates.length - 1 ? 'Next Plate' : 'View Results'}
              </button>
            </div>

            {/* Real-time Feedback */}
            {userAnswer && (
              <div style={{
                marginTop: '2rem',
                padding: '1rem',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: userAnswer === currentPlate.correctAnswer ? '#10b981' : '#f59e0b',
                  fontWeight: '600'
                }}>
                  {userAnswer === currentPlate.correctAnswer ? (
                    <>
                      <CheckCircle size={16} />
                      Excellent! This suggests normal color vision for this plate.
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={16} />
                      Different answer detected. This may indicate color vision variation.
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Results phase
  const results = calculateResults();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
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
              {results.type === 'normal' ? (
                <CheckCircle size={48} style={{ color: '#10b981' }} />
              ) : (
                <AlertTriangle size={48} style={{ color: '#f59e0b' }} />
              )}
            </div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              color: results.type === 'normal' ? '#10b981' : '#f59e0b'
            }}>
              {results.description}
            </h1>
            <p style={{
              fontSize: '1.2rem',
              color: 'rgba(255, 255, 255, 0.8)'
            }}>
              Test completed with {results.accuracy.toFixed(1)}% accuracy
            </p>
          </div>

          {/* Results Summary */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '2rem',
              borderRadius: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{
                color: 'white',
                marginBottom: '1rem'
              }}>
                Test Accuracy
              </h3>
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: results.type === 'normal' ? '#10b981' : '#f59e0b',
                marginBottom: '0.5rem'
              }}>
                {results.accuracy.toFixed(1)}%
              </div>
              <p style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem'
              }}>
                {answers.filter((answer, index) => answer === testPlates[index].correctAnswer).length} out of {testPlates.length} plates correct
              </p>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '2rem',
              borderRadius: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{
                color: 'white',
                marginBottom: '1rem'
              }}>
                Assessment Type
              </h3>
              <div style={{
                fontSize: '1.2rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '0.5rem'
              }}>
                Interactive Ishihara Test
              </div>
              <p style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem'
              }}>
                4-plate color vision screening
              </p>
            </div>
          </div>

          {/* Detailed Results */}
          <div style={{
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem'
          }}>
            <h3 style={{
              color: '#3b82f6',
              marginBottom: '1rem'
            }}>
              Professional Assessment
            </h3>
            <p style={{
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.6',
              fontSize: '1.1rem'
            }}>
              {results.recommendation}
            </p>
          </div>

          {/* Your Answers */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '2rem',
            borderRadius: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            marginBottom: '3rem'
          }}>
            <h3 style={{
              color: 'white',
              marginBottom: '1.5rem'
            }}>
              Your Responses
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem'
            }}>
              {answers.map((answer, index) => (
                <div
                  key={index}
                  style={{
                    padding: '1rem',
                    background: answer === testPlates[index].correctAnswer
                      ? 'rgba(16, 185, 129, 0.1)'
                      : 'rgba(245, 158, 11, 0.1)',
                    border: `1px solid ${answer === testPlates[index].correctAnswer
                      ? 'rgba(16, 185, 129, 0.3)'
                      : 'rgba(245, 158, 11, 0.3)'}`,
                    borderRadius: '0.5rem'
                  }}
                >
                  <div style={{
                    fontSize: '0.8rem',
                    color: 'rgba(255, 255, 255, 0.7)',
                    marginBottom: '0.5rem'
                  }}>
                    Plate {index + 1}: {testPlates[index].name}
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{
                      color: 'white',
                      fontWeight: '600'
                    }}>
                      Your answer: {answer}
                    </span>
                    {answer === testPlates[index].correctAnswer ? (
                      <CheckCircle size={16} style={{ color: '#10b981' }} />
                    ) : (
                      <AlertTriangle size={16} style={{ color: '#f59e0b' }} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center'
          }}>
            <button
              onClick={handleRetakeTest}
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
              <Eye size={20} />
              Retake Test
            </button>

            <button
              onClick={handleBackToFundus}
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
      </div>
    </div>
  );
};

export default ColorBlindnessTest;

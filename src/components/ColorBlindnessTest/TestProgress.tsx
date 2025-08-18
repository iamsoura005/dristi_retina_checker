import React from 'react';
import { BarChart3 } from 'lucide-react';

interface TestProgressProps {
  current: number;
  total: number;
}

const TestProgress: React.FC<TestProgressProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem 1.5rem',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '0.75rem',
      color: 'white'
    }}>
      <BarChart3 size={20} style={{ color: '#8b5cf6' }} />
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem'
      }}>
        <div style={{
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>
          Plate {current} of {total}
        </div>
        
        <div style={{
          width: '200px',
          height: '6px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '3px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${percentage}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
            borderRadius: '3px',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>
      
      <div style={{
        fontSize: '0.8rem',
        color: 'rgba(255, 255, 255, 0.7)'
      }}>
        {Math.round(percentage)}%
      </div>
    </div>
  );
};

export default TestProgress;

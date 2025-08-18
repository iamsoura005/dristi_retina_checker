import React from 'react';
import { ArrowRight, EyeOff } from 'lucide-react';

interface NumberInputProps {
  value: string;
  onChange: (value: string) => void;
  noNumberVisible: boolean;
  onNoNumberChange: (checked: boolean) => void;
  onSubmit: () => void;
  disabled: boolean;
}

const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  noNumberVisible,
  onNoNumberChange,
  onSubmit,
  disabled
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    // Only allow numbers and limit to 2 digits
    if (/^\d{0,2}$/.test(inputValue)) {
      onChange(inputValue);
      if (noNumberVisible) {
        onNoNumberChange(false);
      }
    }
  };

  const handleNoNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    onNoNumberChange(checked);
    if (checked) {
      onChange('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !disabled) {
      onSubmit();
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.5rem',
      marginTop: '2rem'
    }}>
      {/* Number Input */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <label style={{
          fontSize: '1.1rem',
          fontWeight: '600',
          color: 'white'
        }}>
          Enter the number you see:
        </label>
        
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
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
          onFocus={(e) => {
            if (!noNumberVisible) {
              e.target.style.borderColor = '#8b5cf6';
              e.target.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.2)';
            }
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(139, 92, 246, 0.5)';
            e.target.style.boxShadow = 'none';
          }}
        />
      </div>

      {/* No Number Visible Checkbox */}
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
          onChange={handleNoNumberChange}
          style={{
            width: '20px',
            height: '20px',
            accentColor: '#8b5cf6'
          }}
        />
        <label 
          htmlFor="noNumber"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'white',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          <EyeOff size={18} />
          I can't see any number
        </label>
      </div>

      {/* Submit Button */}
      <button
        onClick={onSubmit}
        disabled={disabled}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          padding: '1rem 2rem',
          background: disabled 
            ? 'rgba(255, 255, 255, 0.1)' 
            : 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          border: 'none',
          borderRadius: '0.75rem',
          color: disabled ? 'rgba(255, 255, 255, 0.5)' : 'white',
          fontSize: '1.1rem',
          fontWeight: '600',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: disabled 
            ? 'none' 
            : '0 4px 15px rgba(139, 92, 246, 0.3)'
        }}
        onMouseOver={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.4)';
          }
        }}
        onMouseOut={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)';
          }
        }}
      >
        <ArrowRight size={20} />
        Next Plate
      </button>

      {/* Help Text */}
      <p style={{
        fontSize: '0.9rem',
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
        maxWidth: '400px',
        lineHeight: '1.5'
      }}>
        Look carefully at the colored dots. If you see a number, enter it above. 
        If you can't see any number at all, check the box instead.
      </p>
    </div>
  );
};

export default NumberInput;

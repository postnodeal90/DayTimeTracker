import React from 'react';

interface RandomTextFieldProps {
  value: number | null;
}

const RandomTextField: React.FC<RandomTextFieldProps> = ({ value }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <label style={{ 
        display: 'block', 
        marginBottom: '8px',
        color: '#555',
        fontSize: '14px'
      }}>
        Daily Random Number:
      </label>
      <input 
        type="text" 
        value={value !== null ? value : ''} 
        readOnly
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '16px',
          border: '2px solid #ddd',
          borderRadius: '5px',
          backgroundColor: 'white',
          boxSizing: 'border-box'
        }}
      />
    </div>
  );
};

export default RandomTextField;

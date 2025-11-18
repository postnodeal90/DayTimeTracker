import React from 'react';

interface RandomButtonProps {
  value: number | null;
}

const RandomButton: React.FC<RandomButtonProps> = ({ value }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button 
        style={{
          width: '100%',
          padding: '15px',
          fontSize: '18px',
          fontWeight: 'bold',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          transition: 'background-color 0.3s'
        }}
        onMouseOver={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#45a049'}
        onMouseOut={(e) => (e.target as HTMLButtonElement).style.backgroundColor = '#4CAF50'}
      >
        {value !== null ? value : 'Loading...'}
      </button>
    </div>
  );
};

export default RandomButton;

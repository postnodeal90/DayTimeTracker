import React from 'react';

interface TimeInfoProps {
  nextUpdate: string;
}

const TimeInfo: React.FC<TimeInfoProps> = ({ nextUpdate }) => {
  const currentPHTime = new Date().toLocaleString('en-US', { 
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div style={{ 
      marginTop: '25px', 
      padding: '15px',
      backgroundColor: '#e3f2fd',
      borderRadius: '5px',
      fontSize: '13px',
      color: '#1976d2'
    }}>
      <p style={{ margin: '5px 0' }}>
        <strong>Current PH Time:</strong> {currentPHTime}
      </p>
      <p style={{ margin: '5px 0' }}>
        <strong>Next Update:</strong> {nextUpdate}
      </p>
    </div>
  );
};

export default TimeInfo;

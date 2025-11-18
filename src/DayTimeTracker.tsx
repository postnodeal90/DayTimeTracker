import React from 'react';
import { useDailyRandom } from './hooks/useDailyRandom';
import RandomButton from './components/RandomButton';
import RandomTextField from './components/RandomTextField';
import TimeInfo from './components/TimeInfo';

const DayTimeTracker: React.FC = () => {
  const { randomNumber, nextUpdate } = useDailyRandom();

  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: 'Arial, sans-serif',
      maxWidth: '500px',
      margin: '50px auto',
      backgroundColor: '#f5f5f5',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ 
        textAlign: 'center', 
        color: '#333',
        marginBottom: '30px'
      }}>
        Daily PH Time Tracker
      </h2>
      
      <RandomButton value={randomNumber} />
      <RandomTextField value={randomNumber} />
      <TimeInfo nextUpdate={nextUpdate} />
    </div>
  );
};

export default DayTimeTracker;

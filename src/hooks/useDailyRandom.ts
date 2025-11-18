import { useState, useEffect } from 'react';

// Set TEST_MODE to true to update every 5 seconds instead of daily
const TEST_MODE = false;
const TEST_INTERVAL = 5000; // 5 seconds

interface UseDailyRandomReturn {
  randomNumber: number | null;
  nextUpdate: string;
}

export const useDailyRandom = (): UseDailyRandomReturn => {
  const [randomNumber, setRandomNumber] = useState<number | null>(null);
  const [nextUpdate, setNextUpdate] = useState<string>('');

  // Generate random number based on current PH date (or timestamp in test mode)
  const generateDailyNumber = (): number => {
    const phTime = new Date().toLocaleString('en-US', { 
      timeZone: 'Asia/Manila' 
    });
    const phDate = new Date(phTime);
    
    let seed: number;
    if (TEST_MODE) {
      // In test mode, use timestamp divided by interval to change every TEST_INTERVAL ms
      seed = Math.floor(Date.now() / TEST_INTERVAL);
    } else {
      // Normal mode: use date as seed
      seed = phDate.getFullYear() * 10000 + 
             (phDate.getMonth() + 1) * 100 + 
             phDate.getDate();
    }
    
    const random = Math.floor((Math.sin(seed) * 10000) % 9000) + 1000;
    return Math.abs(random);
  };

  // Calculate milliseconds until next midnight in Philippine Time
  const getMillisecondsUntilMidnight = (): number => {
    const now = new Date();
    const phTime = new Date(now.toLocaleString('en-US', { 
      timeZone: 'Asia/Manila' 
    }));
    
    const nextMidnight = new Date(phTime);
    nextMidnight.setHours(24, 0, 0, 0);
    
    const phTimeString = nextMidnight.toLocaleString('en-US', { 
      timeZone: 'Asia/Manila' 
    });
    const nextMidnightPH = new Date(phTimeString);
    
    const diff = nextMidnightPH.getTime() - phTime.getTime();
    return diff > 0 ? diff : 0;
  };

  // Format next update time
  const formatNextUpdate = (): string => {
    if (TEST_MODE) {
      const nextUpdate = new Date(Date.now() + TEST_INTERVAL);
      return nextUpdate.toLocaleString('en-US', { 
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }) + ' (Test Mode - 5s)';
    }
    
    const now = new Date();
    const phTime = new Date(now.toLocaleString('en-US', { 
      timeZone: 'Asia/Manila' 
    }));
    
    const nextMidnight = new Date(phTime);
    nextMidnight.setHours(24, 0, 0, 0);
    
    return nextMidnight.toLocaleString('en-US', { 
      timeZone: 'Asia/Manila',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  useEffect(() => {
    setRandomNumber(generateDailyNumber());
    setNextUpdate(formatNextUpdate());

    if (TEST_MODE) {
      // Test mode: update every TEST_INTERVAL milliseconds
      const testInterval = setInterval(() => {
        setRandomNumber(generateDailyNumber());
        setNextUpdate(formatNextUpdate());
      }, TEST_INTERVAL);

      return () => clearInterval(testInterval);
    } else {
      // Production mode: update at midnight
      const msUntilMidnight = getMillisecondsUntilMidnight();

      const midnightTimeout = setTimeout(() => {
        setRandomNumber(generateDailyNumber());
        setNextUpdate(formatNextUpdate());

        const dailyInterval = setInterval(() => {
          setRandomNumber(generateDailyNumber());
          setNextUpdate(formatNextUpdate());
        }, 24 * 60 * 60 * 1000);

        return () => clearInterval(dailyInterval);
      }, msUntilMidnight);

      return () => clearTimeout(midnightTimeout);
    }
  }, []);

  return { randomNumber, nextUpdate };
};

import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState<number>(1);

  useEffect(() => {
    // Smooth timer to count from 1% to 100%
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (onComplete) onComplete();
          return 100;
        }
        const increment = Math.floor(Math.random() * 3) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      boxSizing: 'border-box',
      fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
      userSelect: 'none',
      overflow: 'hidden'
    }}>
      <div style={{
        maxWidth: '550px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        {/* Static Clean Brand Logo Image */}
        <div style={{
          marginBottom: '2.5rem',
          maxWidth: '480px',
          width: '90%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <img
            src="/images/dreamlenz_logo.png"
            alt="DreamLenz Professional Photography"
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain',
              display: 'block'
            }}
          />
        </div>

        {/* Clean Percentage Counter Display */}
        <div style={{
          fontFamily: "'Outfit', 'Helvetica Neue', sans-serif",
          fontWeight: 700,
          fontSize: '2.2rem',
          color: progress === 100 ? '#dc2626' : '#1e293b',
          letterSpacing: '-0.02em',
          transition: 'color 0.3s ease'
        }}>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
};

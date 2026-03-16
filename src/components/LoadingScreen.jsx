import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onFinish }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Timer untuk mulai fade out
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2000); // 2 detik

    // Timer untuk menghilangkan komponen
    const finishTimer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 3000); // 3 detik total

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div style={{
      ...styles.overlay,
      opacity: fadeOut ? 0 : 1,
      transition: 'opacity 1s ease'
    }}>
      <div style={styles.content}>
        {/* Kupu-kupu sederhana */}
        <div style={styles.butterfly}>🦋</div>
        <p style={styles.text}>Tunggu Sebentar...</p>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #FFF0F5, #FFD1DC)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  content: {
    textAlign: 'center',
  },
  butterfly: {
    fontSize: '60px',
    animation: 'flutter 1.5s ease-in-out infinite alternate',
    marginBottom: '20px'
  },
  text: {
    color: '#D4A574',
    fontFamily: 'Quicksand, sans-serif',
    fontSize: '1.2rem'
  }
};

export default LoadingScreen;
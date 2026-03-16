import React, { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      style={{
        ...styles.button,
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        transform: visible ? 'scale(1)' : 'scale(0)'
      }}
      aria-label="Scroll to top"
    >
      <svg width="24" height="24" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="15" fill="white"/>
        <circle cx="50" cy="30" r="8" fill="white" opacity="0.7"/>
        <circle cx="30" cy="50" r="8" fill="white" opacity="0.7"/>
        <circle cx="70" cy="50" r="8" fill="white" opacity="0.7"/>
        <circle cx="50" cy="70" r="8" fill="white" opacity="0.7"/>
      </svg>
    </button>
  );
};

const styles = {
  button: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '55px',
    height: '55px',
    borderRadius: '50%',
    border: 'none',
    background: 'linear-gradient(135deg, #FFB6C1, #D4A574)',
    color: 'white',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 5px 20px rgba(212, 165, 116, 0.4)',
    transition: 'all 0.4s ease',
    zIndex: 1000,
  }
};

export default ScrollToTop;
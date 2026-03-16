import React, { useEffect } from 'react';

const CursorEffect = () => {
  useEffect(() => {
    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.className = 'cursor-particle';
      
      // Random pilih antara bunga atau bintang
      const isFlower = Math.random() > 0.5;
      
      if (isFlower) {
        particle.innerHTML = '🌸'; // Emoji bunga
      } else {
        particle.innerHTML = '✨'; // Emoji bintang
      }
      
      particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        font-size: ${Math.random() * 10 + 10}px;
        z-index: 9998;
        animation: particleFade 1s ease-out forwards;
      `;
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1000);
    };

    const handleMouseMove = (e) => {
      // Hanya buat particle setiap 5 gerakan mouse biar tidak terlalu banyak
      if (Math.random() > 0.8) {
        createParticle(e.clientX, e.clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return null; // Komponen ini tidak render apa-apa secara visual
};

export default CursorEffect;
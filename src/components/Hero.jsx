import React from 'react';
// Tidak perlu import lagi karena pakai folder public

const Hero = () => {
  return (
    <section style={styles.section}>
      {/* Hiasan Bunga & Pita */}
      <div style={styles.flower1}><FlowerSVG /></div>
      <div style={styles.ribbon1}><RibbonSVG /></div>
      <div style={styles.flower2}><FlowerSVG /></div>
      <div style={styles.ribbon2}><RibbonSVG /></div>
      <div style={styles.flower3}><SmallFlowerSVG /></div>

      <div style={styles.container}>
        <div style={styles.avatarWrapper}>
          <div style={styles.avatar}>
            {/* LANGSUNG PANGGIL DARI PUBLIC */}
            <img src="/foto.jpg.jpeg" alt="Foto Rakhel" style={styles.fotoStyle} />
          </div>
        </div>

        <div style={styles.content}>
          <p style={styles.greeting}>Assalamualaikum, I am</p>
          <h1 className="font-display" style={styles.name}>
            Rakhel Hatee Jroeh
          </h1>
          <p style={styles.tagline}>
            Siswi Kelas 1 MAN Model
          </p>
          
          <div style={styles.buttonGroup}>
            <a href="#about" className="btn-primary">Tentang Saya</a>
            <a href="#grades" className="btn-secondary">Nilai Saya</a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ----- KOMPONEN BUNGA ----- */
const FlowerSVG = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="20" fill="#FFD1DC" opacity="0.8"/>
    <circle cx="30" cy="35" r="18" fill="#FFB6C1" opacity="0.6"/>
    <circle cx="70" cy="35" r="18" fill="#FFB6C1" opacity="0.6"/>
    <circle cx="35" cy="65" r="18" fill="#FFB6C1" opacity="0.6"/>
    <circle cx="65" cy="65" r="18" fill="#FFB6C1" opacity="0.6"/>
    <circle cx="50" cy="50" r="10" fill="#FFC0CB"/>
    <path d="M50 80 Q55 95 50 100 Q45 95 50 80" fill="#8B9E6F"/>
  </svg>
);

const SmallFlowerSVG = () => (
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
    <circle cx="25" cy="25" r="8" fill="#FFD1DC"/>
    <circle cx="25" cy="15" r="7" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="33" cy="20" r="7" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="33" cy="30" r="7" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="25" cy="35" r="7" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="17" cy="30" r="7" fill="#FFB6C1" opacity="0.7"/>
    <circle cx="17" cy="20" r="7" fill="#FFB6C1" opacity="0.7"/>
  </svg>
);

const RibbonSVG = () => (
  <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
    <path d="M10 30 Q30 10 60 30 Q90 50 110 30" stroke="#E8A0BF" strokeWidth="3" fill="none"/>
    <path d="M10 35 Q30 15 60 35 Q90 55 110 35" stroke="#D4A574" strokeWidth="2" fill="none" opacity="0.6"/>
    <circle cx="60" cy="32" r="5" fill="#FFD1DC"/>
  </svg>
);

/* ----- STYLING ----- */
const styles = {
  section: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '2rem',
    background: 'var(--bg-pink-soft)'
  },
  flower1: { position: 'absolute', top: '5%', left: '5%', opacity: 0.7, animation: 'float-slow 6s ease-in-out infinite', zIndex: 1 },
  ribbon1: { position: 'absolute', top: '10%', right: '5%', opacity: 0.6, transform: 'rotate(15deg)', animation: 'float-slow 8s ease-in-out infinite', zIndex: 1 },
  flower2: { position: 'absolute', bottom: '10%', right: '10%', opacity: 0.6, transform: 'scale(0.8)', animation: 'float 7s ease-in-out infinite', zIndex: 1 },
  ribbon2: { position: 'absolute', bottom: '15%', left: '5%', opacity: 0.5, transform: 'rotate(-10deg)', animation: 'float 9s ease-in-out infinite', zIndex: 1 },
  flower3: { position: 'absolute', top: '40%', left: '15%', opacity: 0.4, animation: 'float-slow 10s ease-in-out infinite', zIndex: 1 },
  
  container: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 2, position: 'relative' },
  avatarWrapper: { marginBottom: '2rem' },
  
  avatar: {
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #FFF0F5, #FFD1DC)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '5px solid white',
    boxShadow: '0 25px 60px rgba(232, 160, 191, 0.4)',
    overflow: 'hidden',
    animation: 'float 6s ease-in-out infinite'
  },
  
  fotoStyle: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%'
  },
  
  content: { maxWidth: '600px' },
  greeting: { color: 'var(--accent-rose)', fontSize: '1.2rem', fontWeight: '600', letterSpacing: '2px', marginBottom: '0.5rem' },
  name: { fontSize: '3.8rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.8rem', lineHeight: 1.1 },
  tagline: { fontSize: '1.5rem', color: 'var(--accent-pink)', fontWeight: '600', marginBottom: '2rem' },
  buttonGroup: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }
};

export default Hero;
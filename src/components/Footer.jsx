import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <h3 className="font-display" style={styles.name}>Rakhel Hatee Jroeh</h3>
      <p style={styles.tagline}>Siswi MAN Model | Banda Aceh</p>
      <p style={styles.copyright}>Made with love in 2026</p>
    </footer>
  );
};

const styles = {
  footer: {
    padding: '3rem 2rem',
    background: '#FFF0F5', // Samakan dengan background
    borderTop: '1px solid #FFD1DC',
    textAlign: 'center'
  },
  name: { fontSize: '1.8rem', color: 'var(--accent-rose)', marginBottom: '0.5rem' },
  tagline: { color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' },
  copyright: { color: 'var(--text-muted)', fontSize: '0.8rem' }
};

export default Footer;
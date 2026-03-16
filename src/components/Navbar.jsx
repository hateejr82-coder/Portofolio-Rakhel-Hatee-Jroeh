import React from 'react';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <a href="#home" style={styles.logo}>RHJ</a>
        <div style={styles.menu}>
          <a href="#home" style={styles.link}>Home</a>
          <a href="#about" style={styles.link}>About</a>
          <a href="#skills" style={styles.link}>Skills</a>
          <a href="#projects" style={styles.link}>Projects</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    background: 'rgba(255, 240, 245, 0.9)',
    backdropFilter: 'blur(10px)',
    padding: '1rem 2rem',
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(212, 165, 116, 0.1)'
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--accent-rose)',
    textDecoration: 'none',
    fontFamily: 'Cormorant Garamond, serif'
  },
  menu: {
    display: 'flex',
    gap: '1.5rem'
  },
  link: {
    color: 'var(--text-primary)',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'color 0.3s ease'
  }
};

export default Navbar;
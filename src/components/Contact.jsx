// File: src/components/Contact.jsx
import React from 'react';

const Contact = () => {
  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <div className="section-title">
          <p>Get In Touch</p>
          <h2 className="font-display">Hubungi Saya</h2>
          <div className="section-divider"></div>
        </div>

        <div style={styles.grid}>
          <ContactCard
            icon={
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            }
            title="Email"
            value="rakheljroeh77@gmail.com"
            link="mailto:rakheljroeh77@gmail.com"
          />

          <ContactCard
            icon={
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            }
            title="Instagram"
            value="@rkhel.hateejroeh"
            link="https://instagram.com/rkhel.hateejroeh"
          />

          <ContactCard
            icon={
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            }
            title="Alamat"
            value="Lamcot, Darul Imarah, Aceh Besar"
          />
        </div>
      </div>
    </section>
  );
};

const ContactCard = ({ icon, title, value, link }) => {
  const Wrapper = link ? 'a' : 'div';
  
  return (
    <Wrapper href={link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
      <div className="card" style={styles.card}>
        <div style={styles.iconWrapper}>{icon}</div>
        <h4 style={styles.cardTitle}>{title}</h4>
        <p style={styles.cardValue}>{value}</p>
      </div>
    </Wrapper>
  );
};

const styles = {
  section: {
    padding: '6rem 0',
    background: 'var(--bg-soft)'
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 2rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem'
  },
  card: {
    textAlign: 'center',
    cursor: 'pointer',
    padding: '2.5rem 2rem'
  },
  iconWrapper: {
    width: '70px',
    height: '70px',
    background: 'var(--bg-cream)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem',
    color: 'var(--accent-rose)',
    transition: 'all 0.3s ease'
  },
  cardTitle: {
    fontSize: '1.1rem',
    color: 'var(--text-primary)',
    marginBottom: '0.5rem'
  },
  cardValue: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem'
  }
};

export default Contact;
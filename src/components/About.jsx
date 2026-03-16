import React from 'react';

const About = () => {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <div className="section-title">
          <p>About Me</p>
          <h2 className="font-display">Tentang Saya</h2>
          <div className="section-divider"></div>
        </div>

        <div style={styles.grid}>
          {/* Card Info Pribadi */}
          <div className="card" style={styles.infoCard}>
            <h3 className="font-display" style={styles.cardTitle}>
              Siswi MAN Model
            </h3>
            <p style={styles.cardText}>
              Saya adalah siswi kelas 1 di Madrasah Aliyah Negeri (MAN) Model. 
              Saya suka belajar hal baru dan aktif dalam kegiatan sekolah.
            </p>
            
            <div style={styles.infoList}>
              <InfoRow label="Nama" value="Rakhel Hatee Jroeh" />
              <InfoRow label="Kelas" value="X Pre-internasional" />
              <InfoRow label="Alamat" value="Darul Imarah,Lamcot" />
            </div>
          </div>

          {/* Card Hobi */}
          <div style={styles.hobbyCard}>
            <h3 className="font-display" style={styles.hobbyTitle}>
              Hobi Saya
            </h3>
            <div style={styles.hobbyList}>
              <HobbyItem emoji="📚" text="Membaca Buku & Artikel" />
              <HobbyItem emoji="🎧" text="Mendengarkan Musik" />
              <HobbyItem emoji="🎨" text="Melukis" />
              <HobbyItem emoji="✨" text="Mencoba Hal Baru" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InfoRow = ({ label, value }) => (
  <div style={styles.infoRow}>
    <span style={styles.infoLabel}>{label}</span>
    <span style={styles.infoValue}>{value}</span>
  </div>
);

const HobbyItem = ({ emoji, text }) => (
  <div style={styles.hobbyItem}>
    <span style={styles.emoji}>{emoji}</span>
    <span>{text}</span>
  </div>
);

const styles = {
  section: {
    padding: '6rem 0',
    background: 'var(--bg-pink-soft)'
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 2rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    alignItems: 'stretch'
  },
  infoCard: {
    padding: '2.5rem'
  },
  cardTitle: {
    fontSize: '1.8rem',
    color: 'var(--accent-rose)',
    marginBottom: '1rem'
  },
  cardText: {
    color: 'var(--text-secondary)',
    lineHeight: 1.8,
    marginBottom: '1.5rem'
  },
  infoList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem'
  },
  infoRow: {
    display: 'flex',
    padding: '0.8rem 0',
    borderBottom: '1px solid #FFD1DC'
  },
  infoLabel: {
    fontWeight: '600',
    width: '90px',
    color: 'var(--text-primary)'
  },
  infoValue: {
    color: 'var(--text-secondary)',
    flex: 1
  },
  hobbyCard: {
    background: 'linear-gradient(135deg, #FFF0F5, #FFD1DC)',
    borderRadius: '20px',
    padding: '2.5rem',
    color: 'var(--text-primary)'
  },
  hobbyTitle: {
    fontSize: '1.8rem',
    marginBottom: '1.5rem'
  },
  hobbyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  hobbyItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '1rem',
    background: 'rgba(255,255,255,0.6)',
    padding: '10px 15px',
    borderRadius: '10px'
  },
  emoji: {
    fontSize: '1.3rem'
  }
};

export default About;
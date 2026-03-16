import React from 'react';

const Certificates = () => {
  // Data Sertifikat (Ganti nama file sesuai yang ada di folder public)
  const data = [
    { id: 1, title: "Sertifikat 1", file: "/setifikat1rhj.pdf" },
    { id: 2, title: "Sertifikat 2", file: "/sertifikat2.pdf" }, // Ganti nama filenya
    { id: 3, title: "Sertifikat 3", file: "/sertifikat3.pdf" }  // Ganti nama filenya
  ];

  return (
    <section id="certificates" style={styles.section}>
      <div style={styles.container}>
        <div className="section-title">
          <p>Achievements</p>
          <h2 className="font-display">Sertifikat Saya</h2>
          <div className="section-divider"></div>
        </div>

        <div style={styles.grid}>
          {data.map((item) => (
            <div key={item.id} style={styles.card}>
              {/* Icon Dokumen */}
              <div style={styles.iconWrapper}>
                <span style={styles.iconText}>PDF</span>
              </div>
              
              <h3 style={styles.title}>{item.title}</h3>
              
              {/* Tombol Buka File */}
              <a href={item.file} target="_blank" rel="noopener noreferrer" style={styles.button}>
                Lihat Sertifikat
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '4rem 0',
    background: 'white'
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
    background: '#FFF0F5',
    borderRadius: '15px',
    padding: '2rem',
    textAlign: 'center',
    boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem'
  },
  iconWrapper: {
    width: '80px',
    height: '80px',
    background: 'linear-gradient(135deg, #FFB6C1, #D4A574)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '0.5rem'
  },
  iconText: {
    color: 'white',
    fontWeight: '700',
    fontSize: '1.2rem'
  },
  title: {
    color: 'var(--text-primary)',
    fontSize: '1.1rem',
    fontWeight: '600'
  },
  button: {
    display: 'inline-block',
    marginTop: 'auto',
    padding: '10px 25px',
    background: 'var(--accent-rose)',
    color: 'white',
    borderRadius: '20px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: 'transform 0.3s ease'
  }
};

export default Certificates;
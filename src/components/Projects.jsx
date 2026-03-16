import React from 'react';

const Projects = () => {
  // Data dummy proyek
  const projects = [
    { title: "Poster Kesaktian Pancasila", desc: "Membuat poster digital menggunakan Canva.", year: "2023" },
    { title: "Presentasi Bisnis Plan", desc: "Presentasi ide usaha makanan ringan lokal.", year: "2024" },
    { title: "Video Pembelajaran", desc: "Membuat video edukasi tentang Lingkungan.", year: "2024" }
  ];

  return (
    <section id="projects" style={styles.section}>
      <div style={styles.container}>
        <div className="section-title">
          <p>Portfolio</p>
          <h2 className="font-display">Proyek & Karya</h2>
          <div className="section-divider"></div>
        </div>

        {/* Carousel Container (Scroll Horizontal) */}
        <div style={styles.carousel}>
          {projects.map((item, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.cardIcon}>📁</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardDesc}>{item.desc}</p>
              <span style={styles.year}>{item.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '4rem 0', background: 'white' },
  container: { maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' },
  carousel: {
    display: 'flex', gap: '1.5rem', overflowX: 'auto', padding: '1rem 0',
    scrollSnapType: 'x mandatory', scrollbarWidth: 'none' // Hide scrollbar
  },
  card: {
    minWidth: '280px', padding: '2rem', borderRadius: '15px',
    background: 'linear-gradient(135deg, #FFF0F5, #FFD1DC)',
    scrollSnapAlign: 'start', textAlign: 'center'
  },
  cardIcon: { fontSize: '2rem', marginBottom: '1rem' },
  cardTitle: { color: 'var(--text-primary)', marginBottom: '0.5rem' },
  cardDesc: { fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' },
  year: { fontSize: '0.8rem', color: 'var(--accent-rose)', fontWeight: 'bold' }
};

export default Projects;
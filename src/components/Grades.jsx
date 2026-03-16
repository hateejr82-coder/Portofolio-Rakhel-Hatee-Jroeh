import React from 'react';

const Grades = () => {
  return (
    <section id="grades" style={styles.section}>
      <div style={styles.container}>
        <div className="section-title">
          <p>Achievement</p>
          <h2 className="font-display">Nilai Pelajaran</h2>
          <div className="section-divider"></div>
        </div>

        <div style={styles.grid}>
          <GradeCard subject="Al-Quran Hadits" score="92" />
          <GradeCard subject="Aqidah Akhlak" score="94" />
          <GradeCard subject="Matematika" score="88" />
          <GradeCard subject="B. Indonesia" score="91" />
          <GradeCard subject="B. Inggris" score="94" />
          <GradeCard subject="Ilmu Pengetahuan Alam" score="92" />
          <GradeCard subject="Ilmu Pengetajuan Sosial" score="92" />
        </div>
      </div>
    </section>
  );
};

const GradeCard = ({ subject, score }) => (
  <div className="card" style={styles.card}>
    <h4 style={styles.subject}>{subject}</h4>
    <span style={styles.score}>{score}</span>
  </div>
);

const styles = {
  section: {
    padding: '4rem 0',
    background: 'var(--bg-cream)'
  },
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 2rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    textAlign: 'center',
    padding: '1.5rem'
  },
  subject: {
    fontSize: '1rem',
    color: 'var(--text-primary)',
    marginBottom: '0.5rem'
  },
  score: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--accent-rose)'
  }
};

export default Grades;
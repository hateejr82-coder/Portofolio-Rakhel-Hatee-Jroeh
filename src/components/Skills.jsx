import React, { useState } from 'react';

const Skills = () => {
  return (
    <section id="skills" style={styles.section}>
      <div style={styles.container}>
        <div className="section-title">
          <p>My Skills</p>
          <h2 className="font-display">Keahlian</h2>
          <div className="section-divider"></div>
        </div>

        <div style={styles.accordionContainer}>
          <AccordionItem title="Microsoft Office" content="Mampu mengoperasikan Word, Excel, dan PowerPoint untuk menyelesaikan tugas sekolah." />
          <AccordionItem title="Desain Grafis Dasar" content="Bisa menggunakan Canva untuk membuat poster dan presentasi yang menarik." />
          <AccordionItem title="Public Speaking" content="Berani tampil di depan kelas untuk presentasi dan menjadi MC acara." />
          <AccordionItem title="Bahasa Inggris" content="Memahami bahasa Inggris pasif dan aktif untuk komunikasi dasar." />
        </div>
      </div>
    </section>
  );
};

const AccordionItem = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={styles.item}>
      <button onClick={() => setIsOpen(!isOpen)} style={styles.header}>
        <span style={styles.title}>{title}</span>
        <span style={{...styles.icon, transform: isOpen ? 'rotate(180deg)' : 'rotate(0)'}}>▼</span>
      </button>
      {isOpen && (
        <div style={styles.content}>
          <p>{content}</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  section: { padding: '4rem 0', background: '#FFF0F5' },
  container: { maxWidth: '800px', margin: '0 auto', padding: '0 2rem' },
  accordionContainer: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  item: { background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', overflow: 'hidden' },
  header: {
    width: '100%', padding: '1.2rem 1.5rem',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: 'transparent', border: 'none', cursor: 'pointer',
    fontFamily: 'Quicksand, sans-serif', fontSize: '1rem', fontWeight: '600', color: 'var(--text-primary)'
  },
  title: { color: 'var(--accent-rose)' },
  icon: { fontSize: '0.8rem', color: 'var(--accent-rose)', transition: 'transform 0.3s ease' },
  content: { padding: '0 1.5rem 1.5rem', color: 'var(--text-secondary)', lineHeight: '1.6' }
};

export default Skills;
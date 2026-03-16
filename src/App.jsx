import React, { useState } from 'react';
import './index.css';
import './App.css';

// Komponen Utama
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';      // Baru
import Grades from './components/Grades';      // Nilai Pelajaran
import Projects from './components/Projects';  // Baru
import Certificates from './components/Certificates'; // Baru
import Contact from './components/Contact';
import Footer from './components/Footer';

// Efek
import LoadingScreen from './components/LoadingScreen';
import CursorEffect from './components/CursorEffect';
import ScrollToTop from './components/ScrollToTop';

function App() {
  const [loading, setLoading] = useState(true);

  // Fungsi Translate
  const handleTranslate = () => {
    window.open(`https://translate.google.com/translate?sl=id&tl=en&u=${window.location.href}`, '_blank');
  };

  return (
    <div className="App">
      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <CursorEffect />
          <Navbar /> {/* Navbar Dipasang */}
          
          {/* Konten Utama */}
          <Hero />
          <About />
          <Skills />      {/* Accordion Keahlian */}
          <Grades />
          <Projects />    {/* Carousel Proyek */}
          <Certificates />
          <Contact />
          <Footer />
          
          {/* Tombol Scroll & Translate */}
          <ScrollToTop />
          
          {/* Tombol Translate (Posisi Kiri Bawah) */}
          <button onClick={handleTranslate} style={styles.translateBtn} title="Translate to English">
            🌐
          </button>
        </>
      )}
    </div>
  );
}

// Style untuk tombol translate
const styles = {
  translateBtn: {
    position: 'fixed',
    bottom: '30px',
    left: '30px',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    border: 'none',
    background: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    fontSize: '1.5rem',
    cursor: 'pointer',
    zIndex: 999
  }
}

export default App;
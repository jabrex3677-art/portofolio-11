import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import styles from './App.module.css';

// ==========================================================================
// 🎬 COMPONENT: INTRO / SPLASH SCREEN LAYER (SEKARANG BISA TYPING REPEAT)
// ==========================================================================
const IntroSection = () => {
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  
  // Logika efek ketikan keyboard untuk halaman opening
  const [introText, setIntroText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(120);

  const fullText = 'MY PORTOFOLIO';

  useEffect(() => {
    const handleIntroTyping = () => {
      if (!isDeleting) {
        // Proses mengetik maju
        setIntroText(fullText.substring(0, introText.length + 1));
        setTypingSpeed(120);
        
        if (introText === fullText) {
          // Kalau sudah selesai mengetik penuh, jeda dulu baru hapus
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Proses menghapus mundur
        setIntroText(fullText.substring(0, introText.length - 1));
        setTypingSpeed(60);

        if (introText === '') {
          // Kalau sudah terhapus semua, mulai ngetik dari awal lagi
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }
    };

    const timer = setTimeout(handleIntroTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [introText, isDeleting, loopNum, typingSpeed]);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      navigate('/home');
    }, 600);
  };

  return (
    <div className={`${styles.introWrapper} ${isExiting ? styles.fadeOutIntro : ''}`}>
      <div className={styles.laserScanner}></div>
      <div className={styles.introBgGrid}></div>
      <div className={styles.particleContainer}>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
      </div>

      <div className={styles.introContent}>
        <p className={styles.introSub}>PROJECT PORTFOLIO</p>
        <h1 className={styles.introTitle}>
          WELCOME TO <span style={{ borderRight: '3px solid #ffcc00', paddingRight: '5px' }}>{introText}</span>
        </h1>
        <div className={styles.introLine}></div>
        <button onClick={handleEnter} className={styles.btnEnter}>
          ENTER PROLOGUE
        </button>
      </div>
    </div>
  );
};

// ==========================================================================
// 🏠 COMPONENT: PREMIUM HOMEPAGE
// ==========================================================================
const Home = () => {
  const kataKata = ['Programmer', 'Web Developer', 'Designer'];
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loop, setLoop] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loop % kataKata.length;
      const fullText = kataKata[i];

      if (!isDeleting) {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(100);
      } else {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(50);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoop(loop + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loop, typingSpeed]);

  return (
    <div className={styles.fadeInUp} style={{ width: '100%' }}>
      <div className={styles.bgGridOverlay}></div>
      <header className={styles.hero}>
        <div className={styles.heroText}>
          
          <p className={styles.greeting}>Hello, my name is</p>
          <h1 className={styles.name}>Muhammad Jibril</h1>
          <p className={styles.subGreeting}>And I'm a <span className={styles.typingTxt}>{text}</span></p>
          <div className={styles.actionButtonGroup}>
            <Link to="/about"><button className={styles.btnGet}>Get Started!</button></Link>
            <Link to="/contact"><button className={styles.btnSecondary}>Let's Talk →</button></Link>
          </div>
        </div>
       {/* 🎯 KANAN: LINGKARAN FOTO PROFIL MODERN */}
        <div className={styles.circleContainer}>
          <div className={styles.circleGlowPremium}>
            <img 
              src="/gw3.png" 
              alt="Muhammad Jibril Profil" 
              className={styles.heroAvatarImage}
            />
          </div>
        </div>
      </header>
    </div>
  );
};

// ==========================================================================
// 👤 COMPONENT: ABOUT
// ==========================================================================
const About = () => (
  <div className={styles.fadeInUp}>
    <section className={styles.aboutContainer}>
      <div className={styles.boxGlow}>
        <div className={styles.innerContent} style={{ width: '90%', height: '93%', borderRadius: '15px', overflow: 'hidden' }}>
          
          {/* MASUKIN DI SINI (MENGGANTIKAN TEKS MJ LAMA) */}
          <img 
            src="/fotoku.jfif" 
            alt="Muhammad Jibril" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} 
          />

        </div>
      </div>
      <div className={styles.aboutText}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'left' }}>About Me</h2>
        <div className={styles.sectionLine} style={{ margin: '10px 0 30px 0' }}></div>
        <p className={styles.aboutDescription}>
          HALLO!! Nama saya <strong>MUHAMMAD JIBRIL</strong>, Saya dari DI Yogyakarta. Saya adalah 
          seorang pelajar di <strong>SMA IT HSI IDN</strong> yang memiliki minat besar di bidang teknologi, 
          desain, dan pengembangan web. Selain belajar akademik, saya juga aktif mengasah 
          keterampilan dalam desain grafis dan pemrograman. Cita-cita saya adalah 
          menjadi seorang desainer profesional dan programmer yang mampu menciptakan karya 
          bermanfaat.
        </p>
      </div>
    </section>
  </div>
);

// ==========================================================================
// 📊 COMPONENT: SKILLS
// ==========================================================================
const Skills = () => {
  const listSkills = [
    { name: 'HTML5 & CSS3', percentage: '90%' },
    { name: 'JavaScript (ES6+)', percentage: '75%' },
    { name: 'ReactJS Basics', percentage: '70%' },
    { name: 'UI/UX Design (Figma)', percentage: '85%' },
    { name: 'Git & GitHub', percentage: '80%' }
  ];

  return (
    <div className={styles.fadeInUp} style={{ width: '100%' }}>
      <div className={styles.sectionWrapper}>
        <h2 className={styles.sectionTitle}>My Skills</h2>
        <div className={styles.sectionLine}></div>
        <div className={styles.skillsContainer}>
          {listSkills.map((skill, index) => (
            <div key={index} className={styles.skillRow}>
              <div className={styles.skillInfo}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillPercent}>{skill.percentage}</span>
              </div>
              <div className={styles.progressBarBackend}>
                <div className={styles.progressBarFill} style={{ '--target-width': skill.percentage }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==========================================================================
// 💼 COMPONENT: PROJECT (GAMBAR FULL DI ATAS CARD SEPERTI CONTOH SS)
// ==========================================================================
const Project = () => {
  const [kategoriTerpilih, setKategoriTerpilih] = useState('Semua');
  const [isAnimate, setIsAnimate] = useState(true);

  const dataProjek = [
    { 
      id: 1, 
      category: 'IT',
      title: 'Aplikasi Card', 
      desc: 'Projek Semester 1 membangun struktur dan tata letak web statis interaktif.', 
      link: 'https://github.com/jabrex3677-art/project-1.git',
      image: '/card.png' // 👈 Sementara pakai avatar, nanti ganti ke nama file screenshot tokomu/projekmu
    },
    { 
      id: 2, 
      category: 'IT',
      title: 'To-Do list', 
      desc: 'Projek Semester 2 mengasah logika dasar algoritma Javascript dan DOM.', 
      link: 'https://github.com/jabrex3677-art/project-2.git',
      image: '/to-dolist.png'
    },
    { 
      id: 3, 
      category: 'IT',
      title: 'Dashboard-cuaca', 
      desc: 'Tugas akhir merancang prototype aplikasi mobile modern bertema dark mode.', 
      link: 'https://github.com/jabrex3677-art/project-3.git',
      image: '/dashboard.png'
    },
    { 
      id: 4, 
      category: 'B. Inggris',
      title: 'English Presentation Speech', 
      desc: 'Tugas presentasi bahasa Inggris interaktif mengenai perkembangan kecerdasan buatan.', 
      link: 'https://github.com/muhammadjibril',
      image: '/guru.png'
    },
    { 
      id: 5, 
      category: 'Tahfidz',
      title: 'Ujian Hafalan Juz 27', 
      desc: 'Ujian kelancaran hafalan, makharijul huruf, dan hukum tajwid pada Juz 27.', 
      link: 'https://drive.google.com/file/d/1wTABn_Im8TTwg_mqPYxRNnqOSv2lYfmz/view?usp=drive_link',
      image: '/quran.png'
    },
    { 
      id: 6, 
      category: 'Tahfidz',
      title: 'Ujian Hafalan Juz 28', 
      desc: 'Ujian kelancaran hafalan mutqin pada Juz 28 sebagai target lanjutan.', 
      link: 'https://drive.google.com/file/d/1MA3cRiVI1Brw7bfwuQMYrVbTfQFUzTnY/view?usp=drive_link',
      image: '/quran.png'
    }
  ];

  const handleFilterClick = (menu) => {
    setIsAnimate(false);
    setTimeout(() => {
      setKategoriTerpilih(menu);
      setIsAnimate(true);
    }, 150);
  };

  const projekDisaring = kategoriTerpilih === 'Semua' 
    ? dataProjek 
    : dataProjek.filter(projek => projek.category === kategoriTerpilih);

  return (
    <div className={styles.fadeInUp} style={{ width: '100%' }}>
      <div className={styles.sectionWrapper}>
        <h2 className={styles.sectionTitle}>My Projects</h2>
        <div className={styles.sectionLine}></div>

        {/* 📋 MENU TOMBOL FILTER KATEGORI */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Semua', 'B. Inggris', 'IT', 'Tahfidz'].map((menu) => (
            <button
              key={menu}
              onClick={() => handleFilterClick(menu)}
              style={{
                padding: '10px 24px',
                backgroundColor: kategoriTerpilih === menu ? '#ffcc00' : 'transparent',
                color: kategoriTerpilih === menu ? '#121212' : '#ffffff',
                border: '2px solid #ffcc00',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '0.95rem',
                transition: 'all 0.3s ease',
                boxShadow: kategoriTerpilih === menu ? '0 0 15px rgba(255, 204, 0, 0.4)' : 'none'
              }}
            >
              {menu}
            </button>
          ))}
        </div>

        {/* 🎯 GRID KARTU PROJEK */}
        <div 
          className={styles.projectGrid}
          style={{
            opacity: isAnimate ? 1 : 0,
            transform: isAnimate ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease'
          }}
        >
          {projekDisaring.length === 0 ? (
            <p style={{ color: '#aaa', gridColumn: '1/-1', textAlign: 'center' }}>Belum ada projek di pelajaran ini.</p>
          ) : (
            projekDisaring.map((projek) => (
              <div key={projek.id} className={styles.projectCard}>
                
                {/* 📸 BOX GAMBAR ATAS (FULL LEBAR CARD) */}
                <div style={{ width: '100%', height: '200px', overflow: 'hidden' }}>
                  <img 
                    src={projek.image} 
                    alt={projek.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                {/* 📝 AREA TEKS BAWAH GAMBAR */}
                <div className={styles.proyekInfo} style={{ padding: '25px 20px 20px 20px' }}>
                  <span style={{ fontSize: '0.75rem', backgroundColor: 'rgba(255, 204, 0, 0.1)', color: '#ffcc00', padding: '4px 10px', borderRadius: '10px', fontWeight: 'bold', display: 'inline-block', marginBottom: '12px' }}>
                    {projek.category}
                  </span>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '1.4rem', color: '#fff' }}>{projek.title}</h3>
                  <p style={{ color: '#ccc', fontSize: '0.95rem', lineHeight: '1.5', margin: '0 0 15px 0' }}>{projek.desc}</p>
                  <a 
                    href={projek.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ color: '#ffcc00', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}
                  >
                    Lihat Proyek →
                  </a>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

// ==========================================================================
// 📬 COMPONENT: CONTACT & GUESTBOOK (DENGAN AUTO-SAVE DRAFT)
// ==========================================================================
const Contact = () => {
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  const [guestbook, setGuestbook] = useState([]);

  useEffect(() => {
    const savedData = localStorage.getItem('guestbookData');
    if (savedData) setGuestbook(JSON.parse(savedData));

    const savedDraft = localStorage.getItem('contactFormDraft');
    if (savedDraft) setFormData(JSON.parse(savedDraft));
  }, []);

  useEffect(() => {
    localStorage.setItem('contactFormDraft', JSON.stringify(formData));
  }, [formData]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.pesan) return alert('Nama dan Pesan wajib diisi!');
    
    const newGuest = { ...formData, id: Date.now() };
    const updatedGuestbook = [newGuest, ...guestbook];
    
    setGuestbook(updatedGuestbook);
    localStorage.setItem('guestbookData', JSON.stringify(updatedGuestbook));
    
    const resetForm = { nama: '', email: '', pesan: '' };
    setFormData(resetForm);
    localStorage.removeItem('contactFormDraft');
  };

  return (
    <div className={styles.fadeInUp}>
      <div className={styles.sectionWrapper}>
        <h2 className={styles.sectionTitle}>Contact & Guestbook</h2>
        <div className={styles.sectionLine}></div>
        <div className={styles.contactLayout}>
          <div className={styles.formCard}>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}><label>Nama:</label><input type="text" name="nama" value={formData.nama} onChange={handleChange} placeholder="Nama Anda" /></div>
              <div className={styles.formGroup}><label>Email:</label><input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Anda" /></div>
              <div className={styles.formGroup}><label>Pesan:</label><textarea name="pesan" value={formData.pesan} onChange={handleChange} rows="4" placeholder="Tulis pesan hangat..."></textarea></div>
              <button type="submit" className={styles.btnSubmit}>Kirim ke Guestbook</button>
            </form>
          </div>
          <div className={styles.guestbookCard}>
            <h3 style={{ fontSize: '1.4rem', color: '#ffcc00', textAlign: 'left' }}>Buku Tamu Lokal</h3>
            <div className={styles.guestList} style={{ marginTop: '20px' }}>
              {guestbook.length === 0 ? <p style={{ color: '#666', textAlign: 'left' }}>Belum ada pesan yang masuk.</p> : 
                guestbook.map((item) => (
                  <div key={item.id} className={styles.guestItem}>
                    <strong>{item.nama}</strong> <span style={{ color: '#888', fontSize: '0.8rem' }}>({item.email || 'No Email'})</span>
                    <p style={{ marginTop: '8px', fontSize: '0.95rem', color: 'inherit' }}>{item.pesan}</p>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================================================
// 🛡️ MAIN NAVIGATION LAYOUT WRAPPER
// ==========================================================================
const MainLayout = ({ children, isLightMode, setIsLightMode }) => {
  return (
    <div className={`${styles.portfolioContainer} ${isLightMode ? styles.lightMode : ''}`}>
      <nav className={styles.navbar}>
        <Link to="/" className={styles.logoLink}>
          <div className={styles.logo}>Jab<span>rex_</span></div>
        </Link>
        <div className={styles.navLinks}>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/project">Proyek</Link>
          <Link to="/contact">Contact</Link>
          <button onClick={() => setIsLightMode(!isLightMode)} className={styles.themeToggleBtn}>
            {isLightMode ? '🌙' : '☀️'}
          </button>
        </div>
      </nav>
      <main className={styles.pageContent}>{children}</main>
    </div>
  );
};

// ==========================================================================
// 🚀 CENTRAL ROUTING SYSTEM (SPA)
// ==========================================================================
function App() {
  const [isLightMode, setIsLightMode] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<IntroSection />} />
        <Route path="/home" element={<MainLayout isLightMode={isLightMode} setIsLightMode={setIsLightMode}><Home /></MainLayout>} />
        <Route path="/about" element={<MainLayout isLightMode={isLightMode} setIsLightMode={setIsLightMode}><About /></MainLayout>} />
        <Route path="/skills" element={<MainLayout isLightMode={isLightMode} setIsLightMode={setIsLightMode}><Skills /></MainLayout>} />
        <Route path="/project" element={<MainLayout isLightMode={isLightMode} setIsLightMode={setIsLightMode}><Project /></MainLayout>} />
        <Route path="/contact" element={<MainLayout isLightMode={isLightMode} setIsLightMode={setIsLightMode}><Contact /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
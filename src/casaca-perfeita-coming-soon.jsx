import React, { useState, useEffect } from 'react';

const CasacaPerfeitaComingSoon = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const [currentBg, setCurrentBg] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  const backgrounds = [
    '/images/rio1.webp',
    '/images/rio2.webp',
    '/images/rio3.webp',
    '/images/rio4.webp',
    '/images/rio5.webp'
  ];

  useEffect(() => {
    setIsVisible(true);
    
    const wordInterval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % 2);
    }, 3500);

    const bgInterval = setInterval(() => {
      setCurrentBg(prev => (prev + 1) % backgrounds.length);
    }, 6000);

    return () => {
      clearInterval(wordInterval);
      clearInterval(bgInterval);
    };
  }, []);

  const currentText = currentWord === 0 ? 'Próximamente' : 'Em breve';
  const currentSubtext = currentWord === 0 ? 'Moda brasilera con estilo único' : 'Moda brasileira com estilo único';

  return (
    <div style={styles.container}>
      {/* Hero Background */}
      <div style={styles.heroContainer}>
        {backgrounds.map((bg, index) => (
          <div
            key={index}
            style={{
              ...styles.heroImage,
              backgroundImage: `url(${bg})`,
              opacity: currentBg === index ? 1 : 0
            }}
          />
        ))}
        <div style={styles.heroOverlay} />
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Logo arriba */}
        <div style={{
          ...styles.logoContainer,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(-30px)'
        }}>
          <img 
            src="/images/logo.png"
            alt="Casaca Perfeita" 
            style={styles.logo}
          />
        </div>

        {/* Texto grande en el medio */}
        <div style={styles.middleSection}>
          <div>
            <h1 
              style={{
                ...styles.mainHeading,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.9)'
              }}
              key={currentWord}
            >
              {currentText}
            </h1>
            <p 
              style={{
                ...styles.subtext,
                opacity: isVisible ? 1 : 0
              }}
              key={currentWord + '-sub'}
            >
              {currentSubtext}
            </p>
          </div>
        </div>

        {/* Instagram abajo */}
        <div style={{
          ...styles.bottomSection,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)'
        }}>
          <a 
            href="https://instagram.com/casacaperfeita" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.instagramLink}
          >
            Instagram
          </a>
        </div>
      </div>

      <style>{`
        @font-face {
          font-family: 'Gliker';
          src: url('/fonts/gliker-regular.woff2') format('woff2'),
               url('/fonts/gliker-regular.woff') format('woff'),
               url('/fonts/gliker-regular.eot') format('embedded-opentype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        @media (max-width: 768px) {
          h1 {
            font-size: 48px !important;
          }
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    width: '100vw',
    height: '100vh',
    overflow: 'hidden',
    fontFamily: "'Gliker', serif"
  },
  heroContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0
  },
  heroImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: 'opacity 2s ease-in-out'
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)',
    zIndex: 1
  },
  content: {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100vh',
    textAlign: 'center',
    color: 'white',
    padding: 'clamp(40px, 8vh, 80px) clamp(20px, 5vw, 40px)'
  },
  logoContainer: {
    transition: 'all 1s ease-out',
    flex: '0 0 auto'
  },
  logo: {
    width: 'clamp(180px, 35vw, 350px)',
    height: 'auto',
    filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.5))'
  },
  middleSection: {
    flex: '1 1 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 10px'
  },
  mainHeading: {
    fontFamily: "'Gliker', serif",
    fontSize: 'clamp(48px, 11vw, 140px)',
    fontWeight: '400',
    letterSpacing: 'clamp(1px, 0.3vw, 5px)',
    color: 'rgba(255,255,255,0.95)',
    textShadow: '0 3px 30px rgba(0,0,0,0.4)',
    transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)',
    lineHeight: '1.1',
    margin: '0 0 15px 0',
    whiteSpace: 'nowrap',
    overflow: 'visible'
  },
  subtext: {
    fontFamily: "'Gliker', serif",
    fontSize: 'clamp(14px, 2.5vw, 22px)',
    fontWeight: '400',
    letterSpacing: 'clamp(2px, 0.3vw, 4px)',
    color: 'rgba(255,255,255,0.85)',
    textTransform: 'uppercase',
    transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
    margin: 0,
    padding: '0 20px'
  },
  bottomSection: {
    flex: '0 0 auto',
    transition: 'all 1s ease-out 0.3s'
  },
  instagramLink: {
    fontFamily: "'Gliker', serif",
    fontSize: 'clamp(18px, 3vw, 32px)',
    fontWeight: '400',
    letterSpacing: '3px',
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    display: 'inline-block',
    cursor: 'pointer'
  }
};

export default CasacaPerfeitaComingSoon;
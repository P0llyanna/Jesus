import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowcaseImageSection } from './components/ShowcaseImageSection';
import { RealGiftPage } from './components/RealGiftPage';
import { Snowfall } from './components/Snowfall';

type Page = 'home' | 'real-gift';

function getPageFromHash(): Page {
  return window.location.hash === '#real-gift' ? 'real-gift' : 'home';
}

export function App() {
  const [page, setPage] = useState<Page>(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToRegisterForm = () => {
    const target = document.getElementById('register-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRegisterClick = () => {
    if (page !== 'home') {
      window.history.pushState(null, '', '#register-form');
      setPage('home');
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToRegisterForm);
      });
      return;
    }
    scrollToRegisterForm();
  };

  const handleRealGiftClick = () => {
    if (page !== 'real-gift') {
      window.location.hash = 'real-gift';
      setPage('real-gift');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Snowfall />
      <Navbar
        onRegisterClick={handleRegisterClick}
        onRealGiftClick={handleRealGiftClick}
      />
      <main>
        {page === 'real-gift' ? (
          <RealGiftPage />
        ) : (
          <>
            <HeroSection />
            <ShowcaseImageSection />
          </>
        )}
      </main>
    </>
  );
}

export default App;

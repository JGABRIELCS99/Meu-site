import React, { Suspense, lazy, useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import CalculatorBanner from './components/CalculatorBanner';
import About from './components/About';
import CoverageArea from './components/CoverageArea';
import FAQ from './components/FAQ';
import LatestArticles from './components/LatestArticles';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AdminMetrics from './components/AdminMetrics';
import { trackPageView } from './analytics';

// Leitor de artigos usado na pré-visualização do AI Studio. No site publicado, os
// artigos são páginas estáticas (scripts/build-articles.mjs); por isso ele é
// carregado à parte, sem pesar na página inicial.
const ArticlesPortal = lazy(() => import('./components/ArticlesPortal'));

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });
  const [currentSearch, setCurrentSearch] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return window.location.search || '';
  });

  const [showMetrics, setShowMetrics] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.location.hash === '#metricas' ||
      window.location.pathname === '/metricas' ||
      window.location.search.includes('metricas')
    );
  });

  const navigate = (path: string, hash?: string) => {
    if (typeof window === 'undefined') return;
    const targetUrl = hash ? `${path}${hash}` : path;
    const [pathOnly, searchPart] = path.split('#')[0].split('?');
    const cleanPath = pathOnly || '/';
    window.history.pushState(null, '', targetUrl);
    setCurrentPath(cleanPath);
    setCurrentSearch(searchPart ? `?${searchPart}` : '');

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash.replace(/^#/, ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Registra visualização da página inicial se não estiver na rota de artigos
    if (!window.location.pathname.startsWith('/artigos')) {
      trackPageView('Página Inicial (Home)', window.location.pathname);
    }

    // Monitora rota/hash para abrir o painel de métricas ou navegar entre páginas
    const checkRoute = () => {
      setCurrentPath(window.location.pathname || '/');
      setCurrentSearch(window.location.search || '');

      const isMetricas = (
        window.location.hash === '#metricas' ||
        window.location.pathname === '/metricas' ||
        window.location.search.includes('metricas')
      );
      if (isMetricas) {
        setShowMetrics(true);
      }

      // Rastrear navegação de âncoras
      const hash = window.location.hash;
      if (hash && hash !== '#metricas') {
        const sectionMap: Record<string, string> = {
          '#about': 'Sobre Mim (Biografia)',
          '#services': 'Áreas de Atuação',
          '#coverage': 'Onde Atendo',
          '#faq': 'Dúvidas Frequentes',
          '#contact': 'Contato / Endereço',
          '#hero': 'Página Inicial (Topo)',
        };
        const title = sectionMap[hash] || `Seção ${hash}`;
        trackPageView(title, hash);
      }
    };

    window.addEventListener('hashchange', checkRoute);
    window.addEventListener('popstate', checkRoute);

    // Atalho de teclado secreto para o Dr. Gabriel Costa: Ctrl + Shift + M
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'M' || e.key === 'm')) {
        e.preventDefault();
        setShowMetrics(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', checkRoute);
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCloseMetrics = () => {
    setShowMetrics(false);
    if (window.location.hash === '#metricas') {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const isArticlesRoute = currentPath.startsWith('/artigos');

  return (
    <div className="font-sans text-forest-900 bg-cream-50 overflow-x-hidden">
      <Header currentPath={currentPath} onNavigate={navigate} />
      {isArticlesRoute ? (
        <Suspense fallback={null}>
          <ArticlesPortal pathname={currentPath} search={currentSearch} onNavigate={navigate} />
        </Suspense>
      ) : (
        <>
          <main>
            <Hero />
            <Services />
            <CalculatorBanner />
            <About />
            <CoverageArea />
            <LatestArticles onNavigate={navigate} />
            <FAQ />
          </main>
          <Contact onOpenMetrics={() => setShowMetrics(true)} />
        </>
      )}
      <FloatingWhatsApp />

      {/* Painel de Métricas Privado (Alternativa 2) */}
      {showMetrics && (
        <AdminMetrics onClose={handleCloseMetrics} />
      )}
    </div>
  );
};

export default App;
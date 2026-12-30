import { useState, useEffect, useCallback } from 'react';
import { type PageRoute, HOSPITAL_INFO } from './data/hospitalData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SatelliteMapSection } from './components/SatelliteMapSection';
import { HomePage } from './pages/HomePage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { PharmacyPage } from './pages/PharmacyPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/departments',
  '/doctors',
  '/pharmacy',
  '/contact',
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': `${HOSPITAL_INFO.name} – Chirki, Giridih, Jharkhand`,
  '/departments': `Departments & Facilities | ${HOSPITAL_INFO.name}`,
  '/doctors': `Doctors & Team | ${HOSPITAL_INFO.name}`,
  '/pharmacy': `Sanjeev Pharma (24/7 Pharmacy) | ${HOSPITAL_INFO.name}`,
  '/contact': `Contact & Directions | ${HOSPITAL_INFO.name}`,
};

function parseRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(cleaned as PageRoute)
    ? (cleaned as PageRoute)
    : '/';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    parseRoute(window.location.pathname)
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('sanjeev-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Fallback to light mode
    }
    return document.documentElement.classList.contains('dark');
  });

  const [preselect, setPreselect] = useState<{
    department?: string;
    doctor?: string;
  }>({});

  // Sync dark class and localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sanjeev-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
    const timer = setTimeout(() => {
      root.classList.remove('theme-transition');
    }, 220);
    return () => clearTimeout(timer);
  }, [isDark]);

  // Sync browser document title
  useEffect(() => {
    document.title = ROUTE_TITLES[activeRoute];
  }, [activeRoute]);

  // Handle back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (
      route: PageRoute,
      hash?: string,
      nextPreselect?: { department?: string; doctor?: string }
    ) => {
      if (nextPreselect) {
        setPreselect(nextPreselect);
      } else if (route !== '/contact') {
        setPreselect({});
      }

      const targetUrl = hash ? `${route}#${hash}` : route;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
      setActiveRoute(route);

      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F9F9] dark:bg-[#0B1215] text-slate-900 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal-700 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeRoute={activeRoute}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        {activeRoute === '/' && <HomePage onNavigate={navigate} />}
        {activeRoute === '/departments' && (
          <DepartmentsPage onNavigate={navigate} />
        )}
        {activeRoute === '/doctors' && <DoctorsPage onNavigate={navigate} />}
        {activeRoute === '/pharmacy' && <PharmacyPage />}
        {activeRoute === '/contact' && (
          <ContactPage
            preselectedDepartment={preselect.department}
            preselectedDoctor={preselect.doctor}
          />
        )}
      </main>

      {/* Satellite View Map visible on every page (Contact displays its full-width centerpiece above) */}
      {activeRoute !== '/contact' && <SatelliteMapSection variant="strip" />}

      <Footer onNavigate={navigate} />
    </div>
  );
}

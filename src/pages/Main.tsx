import { MainInfo, Pricing, Docs } from '../components';
import { PageShell } from '../shared/ui/layout/PageShell';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function MainPage() {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash?.trim();
    if (!hash || !hash.startsWith('#')) return;

    const id = hash.slice(1);
    if (!id) return;

    const scroll = () => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // Wait a tick so the target section is in the DOM.
    const raf = window.requestAnimationFrame(scroll);
    return () => window.cancelAnimationFrame(raf);
  }, [location.hash]);

  return (
    <PageShell>
      <MainInfo />
      <Pricing />
      <Docs />
    </PageShell>
  );
}

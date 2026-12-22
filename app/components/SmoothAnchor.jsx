'use client';

import { useEffect } from 'react';

export default function SmoothAnchor() {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a');

      if (!target || !target.hash || target.hash === '#') return;

      const isInternalAnchor =
        target.hostname === window.location.hostname &&
        target.pathname === window.location.pathname;

      if (!isInternalAnchor) return;

      const targetElement = document.querySelector(target.hash);
      if (!targetElement) return;

      e.preventDefault();

      const completeHeroEvent = new CustomEvent('completeHeroAnimation');
      window.dispatchEvent(completeHeroEvent);

      const body = document.body;

      body.style.transition = 'opacity 0.2s ease-out';
      body.style.opacity = '0';

      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });

        setTimeout(() => {
          body.style.transition = 'opacity 0.3s ease-in';
          body.style.opacity = '1';

          window.history.pushState(null, '', target.hash);

          setTimeout(() => {
            body.style.transition = '';
          }, 300);
        }, 50);
      }, 200);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return null;
}

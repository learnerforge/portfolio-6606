/**
 * Unified single-rAF scroll-linked experience:
 *  1. Dark-to-light background transition on hero exit (opacity-driven, reversible).
 *  2. Three-layer depth parallax (background slow, content normal, foreground faster).
 *  3. Pinned About section stage advancing through principles 01 -> 02 -> 03.
 *
 * Strictly animates `transform` and `opacity` only. Never hijacks native scrolling.
 * Disabled cleanly under `prefers-reduced-motion: reduce`.
 */

function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

export function initScrollExperience(): () => void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  const darkBackdrop = document.getElementById('scroll-dark-bg');
  const topProgressBar = document.getElementById('scroll-progress-bar');
  const hero = document.getElementById('hero');
  const bgLayer = document.querySelector<HTMLElement>('.master-road-layer');
  const fgLayer = document.querySelector<HTMLElement>('.hero-visual');
  const pinRunway = document.getElementById('about-pin-runway');
  const pinProgressBar = document.getElementById('about-pin-progress');
  const principleItems = Array.from(document.querySelectorAll<HTMLElement>('.principle-item'));
  const revealTargets = Array.from(
    document.querySelectorAll<HTMLElement>('.reveal-on-scroll, .project-card, .cap-card, .contact-item')
  );

  if (prefersReduced) {
    root.classList.remove('scroll-dark-active');
    if (darkBackdrop) darkBackdrop.style.opacity = '0';
    if (topProgressBar) topProgressBar.style.transform = 'scaleX(0)';
    if (bgLayer) bgLayer.style.transform = '';
    if (fgLayer) fgLayer.style.transform = '';
    if (pinProgressBar) pinProgressBar.style.transform = 'scaleX(1)';
    principleItems.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    revealTargets.forEach((el) => el.classList.add('is-revealed'));
    return () => {};
  }

  // Reveal cards/rows gracefully as they enter the viewport
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

  let rafId = 0;
  let dirty = true;
  let lastY = -1;

  const update = () => {
    const y = window.scrollY || 0;
    if (Math.abs(y - lastY) < 0.25 && !dirty) {
      rafId = requestAnimationFrame(update);
      return;
    }
    lastY = y;
    dirty = false;

    const vh = Math.max(window.innerHeight || 900, 1);
    const maxDocScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
    if (topProgressBar) {
      topProgressBar.style.transform = `scaleX(${clamp(y / maxDocScroll).toFixed(4)})`;
    }

    // 1. Dark -> Light transition driven strictly by hero exit scroll progress.
    // Smooth dark fade (1.0 -> 0.65) and smooth light settle (0.35 -> 0.0) with a
    // crisp midpoint polarity swap so text stays >= 5.2:1 contrast at every point.
    const heroH = hero ? Math.max(hero.offsetHeight, vh * 0.7) : vh;
    const exitP = clamp(y / (heroH * 0.85));
    let darkOpacity: number;
    if (exitP < 0.48) {
      darkOpacity = 1 - (exitP / 0.48) * 0.35;
    } else if (exitP > 0.52) {
      darkOpacity = 0.35 * (1 - (exitP - 0.52) / 0.48);
    } else {
      const mid = (exitP - 0.48) / 0.04;
      darkOpacity = 0.65 - mid * 0.30;
    }

    if (darkBackdrop) {
      darkBackdrop.style.opacity = darkOpacity.toFixed(3);
    }

    if (darkOpacity >= 0.50) {
      root.classList.add('scroll-dark-active');
    } else {
      root.classList.remove('scroll-dark-active');
    }

    // 2. Three-layer parallax (background slow, content normal, foreground faster)
    if (bgLayer) {
      const bgShift = Math.min(y * 0.14, 180);
      bgLayer.style.transform = `translate3d(0, ${bgShift.toFixed(1)}px, 0)`;
    }
    if (fgLayer && y < heroH * 1.4) {
      const fgShift = -y * 0.18;
      fgLayer.style.transform = `translate3d(0, ${fgShift.toFixed(1)}px, 0)`;
    }

    // 3. Pinned About section progress (0 -> 1 over 1 viewport height of scrolling)
    if (pinRunway && principleItems.length > 0) {
      const rect = pinRunway.getBoundingClientRect();
      const totalScroll = Math.max(pinRunway.offsetHeight - vh, 1);
      const pinP = clamp(-rect.top / totalScroll);

      if (pinProgressBar) {
        pinProgressBar.style.transform = `scaleX(${Math.max(0.08, pinP).toFixed(3)})`;
      }

      const count = principleItems.length;
      for (let i = 0; i < count; i++) {
        const start = i / count;
        const local = clamp((pinP - start * 0.85) / 0.28);
        // Minimum opacity 0.85 keeps h3 >= 10.3:1 and body/meta text >= 4.9:1 (WCAG AA)
        const opacity = 0.85 + local * 0.15;
        const ty = (1 - local) * 16;
        principleItems[i].style.opacity = opacity.toFixed(3);
        principleItems[i].style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      }
    }

    rafId = requestAnimationFrame(update);
  };

  const onScrollOrResize = () => {
    dirty = true;
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });

  // Apply initial state immediately on mount before first scroll
  root.classList.add('scroll-dark-active');
  update();

  return () => {
    cancelAnimationFrame(rafId);
    revealObserver.disconnect();
    window.removeEventListener('scroll', onScrollOrResize);
    window.removeEventListener('resize', onScrollOrResize);
    root.classList.remove('scroll-dark-active');
    if (bgLayer) bgLayer.style.transform = '';
    if (fgLayer) fgLayer.style.transform = '';
  };
}

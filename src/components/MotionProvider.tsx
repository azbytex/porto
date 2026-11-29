import { createContext, MouseEvent, ReactNode, useContext, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';

export type MotionLevel = 'full' | 'lite' | 'none';
export type ThemeMode = 'light' | 'dark';

interface MotionContextValue {
  motionLevel: MotionLevel;
  setMotionLevel: (level: MotionLevel) => void;
  theme: ThemeMode;
  toggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
  supportsFinePointer: boolean;
}

const MotionContext = createContext<MotionContextValue | null>(null);

function readInitialMotion(): MotionLevel {
  if (typeof document === 'undefined') return 'full';
  const attr = document.documentElement.getAttribute('data-motion');
  if (attr === 'full' || attr === 'lite' || attr === 'none') return attr;
  return 'full';
}

function readInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motionLevel, setMotionLevelState] = useState<MotionLevel>(readInitialMotion);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [supportsFinePointer, setSupportsFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setSupportsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSupportsFinePointer(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionLevel);
  }, [motionLevel]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaLight = document.querySelector('meta[name="theme-color"][media*="light"]');
    const metaDark = document.querySelector('meta[name="theme-color"][media*="dark"]');
    if (metaLight && metaDark) {
      metaLight.setAttribute('content', '#F5F8F2');
      metaDark.setAttribute('content', '#191C16');
    }
  }, [theme]);

  // Frame-rate test (20 rAF frames after paint; avg > 24ms -> lite) & LoAF downgrade
  useEffect(() => {
    if (motionLevel !== 'full') return;
    try {
      if (localStorage.getItem('azka-motion')) return;
    } catch {
      // ignore storage failure
    }

    let frameCount = 0;
    let lastTime = performance.now();
    let totalDelta = 0;
    let rafId = 0;

    const tick = (now: number) => {
      if (frameCount > 0) {
        totalDelta += now - lastTime;
      }
      lastTime = now;
      frameCount += 1;
      if (frameCount <= 20) {
        rafId = requestAnimationFrame(tick);
      } else {
        const avg = totalDelta / 20;
        if (avg > 24) {
          setMotionLevelState('lite');
        }
      }
    };
    rafId = requestAnimationFrame(tick);

    let observer: PerformanceObserver | undefined;
    let slowEvents: number[] = [];
    if (typeof PerformanceObserver !== 'undefined') {
      try {
        observer = new PerformanceObserver((list) => {
          const now = performance.now();
          for (const entry of list.getEntries()) {
            if (entry.duration > 100) {
              slowEvents.push(now);
            }
          }
          slowEvents = slowEvents.filter((t) => now - t <= 5000);
          if (slowEvents.length > 3) {
            setMotionLevelState((prev) => (prev === 'full' ? 'lite' : prev));
            observer?.disconnect();
          }
        });
        observer.observe({ type: 'long-animation-frame', buffered: false });
      } catch {
        // long-animation-frame not supported in this browser
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [motionLevel]);

  function setMotionLevel(level: MotionLevel) {
    setMotionLevelState(level);
    try {
      localStorage.setItem('azka-motion', level);
    } catch {
      // ignore storage errors
    }
  }

  // M8: Circular View Transition theme toggle from button origin
  function toggleTheme(e: MouseEvent<HTMLButtonElement>) {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    const apply = () => {
      setTheme(nextTheme);
      try {
        localStorage.setItem('azka-theme', nextTheme);
      } catch {
        // ignore
      }
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (motionLevel === 'full' && typeof doc.startViewTransition === 'function') {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 420,
              easing: 'cubic-bezier(0.2, 0, 0, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});
    } else {
      apply();
    }
  }

  const reducedMotion = motionLevel === 'none' ? 'always' : 'user';

  return (
    <MotionContext.Provider
      value={{ motionLevel, setMotionLevel, theme, toggleTheme, supportsFinePointer }}
    >
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>
      </LazyMotion>
    </MotionContext.Provider>
  );
}

export function useMotionPrefs() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotionPrefs must be used within MotionProvider');
  return ctx;
}


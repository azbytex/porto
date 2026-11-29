import { createContext, MouseEvent, ReactNode, useContext, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';

export type MotionLevel = 'full' | 'lite' | 'none';
export type ThemeMode = 'mix' | 'light' | 'dark';

interface MotionContextValue {
  motionLevel: MotionLevel;
  setMotionLevel: (level: MotionLevel) => void;
  theme: ThemeMode;
  setThemeMode: (mode: ThemeMode, e?: MouseEvent<HTMLButtonElement>) => void;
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
  if (typeof document === 'undefined') return 'mix';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark' || attr === 'mix') return attr;
  return 'mix';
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
  }, [theme]);

  useEffect(() => {
    if (motionLevel !== 'full') return;
    try {
      if (localStorage.getItem('azka-motion')) return;
    } catch {
      // ignore storage errors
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
      } else if (totalDelta / 20 > 24) {
        setMotionLevelState('lite');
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
            if (entry.duration > 100) slowEvents.push(now);
          }
          slowEvents = slowEvents.filter((t) => now - t <= 5000);
          if (slowEvents.length > 3) {
            setMotionLevelState((prev) => (prev === 'full' ? 'lite' : prev));
            observer?.disconnect();
          }
        });
        observer.observe({ type: 'long-animation-frame', buffered: false });
      } catch {
        // ignore unsupported observer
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

  // M12: Circular View Transition theme switch across Mix / Terang / Gelap
  function setThemeMode(nextTheme: ThemeMode, e?: MouseEvent<HTMLButtonElement>) {
    if (nextTheme === theme) return;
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

    if (e && motionLevel !== 'none' && typeof doc.startViewTransition === 'function') {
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
              duration: 360,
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

  return (
    <MotionContext.Provider
      value={{ motionLevel, setMotionLevel, theme, setThemeMode, supportsFinePointer }}
    >
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion={motionLevel === 'none' ? 'always' : 'user'}>
          {children}
        </MotionConfig>
      </LazyMotion>
    </MotionContext.Provider>
  );
}

export function useMotionPrefs() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotionPrefs must be used within MotionProvider');
  return ctx;
}

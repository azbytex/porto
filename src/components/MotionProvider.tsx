import { createContext, MouseEvent, ReactNode, useContext, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';

export type MotionLevel = 'full';
export type ThemeMode = 'mix' | 'light' | 'dark';

interface MotionContextValue {
  motionLevel: MotionLevel;
  theme: ThemeMode;
  setThemeMode: (mode: ThemeMode, e?: MouseEvent<HTMLButtonElement>) => void;
  supportsFinePointer: boolean;
}

const MotionContext = createContext<MotionContextValue | null>(null);

function readInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'mix';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark' || attr === 'mix') return attr;
  return 'mix';
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [supportsFinePointer, setSupportsFinePointer] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', 'full');
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setSupportsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSupportsFinePointer(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Smooth circular View Transition theme switch across Mix / Terang / Gelap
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

    if (e && typeof doc.startViewTransition === 'function') {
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
              duration: 520,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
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
      value={{ motionLevel: 'full', theme, setThemeMode, supportsFinePointer }}
    >
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </MotionContext.Provider>
  );
}

export function useMotionPrefs() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error('useMotionPrefs must be used within MotionProvider');
  return ctx;
}

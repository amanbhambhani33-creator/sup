import { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface TypewriterTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  startDelayMs?: number;
  active?: boolean;
  triggerOnView?: boolean;
  showCursor?: boolean;
  hideCursorOnComplete?: boolean;
  cursorColorClass?: string;
  onComplete?: () => void;
}

export default function TypewriterText({
  text,
  className = '',
  speedMs = 28,
  startDelayMs = 0,
  active = true,
  triggerOnView = false,
  showCursor = true,
  hideCursorOnComplete = true,
  cursorColorClass = 'bg-[#168DDA]',
  onComplete,
}: TypewriterTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(!triggerOnView);
  const [count, setCount] = useState(() => (prefersReducedMotion ? text.length : 0));
  const [done, setDone] = useState(() => Boolean(prefersReducedMotion));
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(text.length);
      setDone(true);
    }
  }, [prefersReducedMotion, text.length]);

  useEffect(() => {
    if (!triggerOnView || inView || prefersReducedMotion) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [triggerOnView, inView, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !active || !inView || done) return;

    let intervalId: number | undefined;
    const delayTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => (prev + 1 >= text.length ? text.length : prev + 1));
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(delayTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [active, inView, done, prefersReducedMotion, speedMs, startDelayMs, text.length]);

  useEffect(() => {
    if (count >= text.length && !done) {
      setDone(true);
    }
  }, [count, text.length, done]);

  useEffect(() => {
    if (done && !completedRef.current) {
      completedRef.current = true;
      onCompleteRef.current?.();
    }
  }, [done]);

  const visibleText = text.slice(0, count);
  const cursorVisible = showCursor && active && inView && (!done || !hideCursorOnComplete);

  return (
    <span
      ref={containerRef}
      aria-label={text}
      className={`relative inline-grid align-top ${className}`}
    >
      {/* Invisible layout lock prevents CLS while letters type in */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 select-none">
        {text}
      </span>

      {/* Live letter-by-letter typing layer */}
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {visibleText}
        {cursorVisible && (
          <span
            className={`ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] align-baseline ${cursorColorClass} animate-pulse`}
          />
        )}
      </span>
    </span>
  );
}

"use client";

// Focus — fancy-ui (https://github.com/RamaHerbin/fancy-ui, react 0.8.0). MIT License, Copyright (c) 2025 RamaHerbin.
// Adaptado para o portfólio: herda a fonte do texto, aceita `loop={false}` e
// `onComplete` (passa uma vez por todas as palavras e avisa ao terminar), e o
// CSS fica em globals.css em vez de ser injetado no <head>.
import { useEffect, useInsertionEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Ref somente leitura que espelha `value` (sempre o valor do último render). */
export function useLiveRef<T>(value: T): { readonly current: T } {
  const ref = useRef<T>(value);
  useInsertionEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
}

/** `useLayoutEffect` no navegador, `useEffect` no servidor. */
export const useIsomorphicLayoutEffect: typeof useLayoutEffect = typeof document !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Focus: frase com uma moldura de foco que percorre as palavras.
 * Desfoca todas as palavras menos a atual e move a moldura com cantos até ela.
 */
export interface FocusProps {
  /** Frase dividida em palavras */
  sentence?: string;
  /** Segue a palavra sob o mouse em vez de avançar sozinho */
  manualMode?: boolean;
  /** Desfoque das palavras fora de foco, em px */
  blurAmount?: number;
  /** Cor dos cantos da moldura */
  borderColor?: string;
  /** Duração da transição de foco, em segundos */
  animationDuration?: number;
  /** Pausa entre um passo e outro, em segundos */
  pauseBetweenAnimations?: number;
  /** Repete o ciclo; com `false`, para na última palavra */
  loop?: boolean;
  /** Chamado quando o ciclo (sem loop) termina na última palavra */
  onComplete?: () => void;
  /** Classes extras */
  className?: string;
}

export function Focus({
  sentence = "Fancy Focus",
  manualMode = false,
  blurAmount = 5,
  borderColor = "green",
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  loop = true,
  onComplete,
  className = "",
}: FocusProps) {
  const words = sentence.split(" ");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wordElements = useRef<(HTMLSpanElement | null)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Ao terminar (sem loop), todas as palavras ficam nítidas e a moldura abraça a frase.
  const [revealed, setRevealed] = useState(false);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const wordCount = useLiveRef(words.length);
  const onCompleteRef = useLiveRef(onComplete);

  function handleMouseEnter(index: number) {
    if (manualMode) setCurrentIndex(index);
  }

  function handleMouseLeave() {
    if (manualMode) setCurrentIndex(0);
  }

  // Mede a palavra atual antes da pintura, para a moldura não "nascer" em (0,0).
  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      const wordEl = wordElements.current[currentIndex];
      const container = containerRef.current;
      if (!wordEl || !container) return;
      const parentRect = container.getBoundingClientRect();
      let wordRect: { left: number; top: number; width: number; height: number } = wordEl.getBoundingClientRect();
      if (revealed) {
        const rects = wordElements.current.filter(Boolean).map((el) => el!.getBoundingClientRect());
        const left = Math.min(...rects.map((r) => r.left));
        const top = Math.min(...rects.map((r) => r.top));
        const right = Math.max(...rects.map((r) => r.right));
        const bottom = Math.max(...rects.map((r) => r.bottom));
        wordRect = { left, top, width: right - left, height: bottom - top };
      }
      setFocusRect({
        x: wordRect.left - parentRect.left,
        y: wordRect.top - parentRect.top,
        width: wordRect.width,
        height: wordRect.height,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [currentIndex, revealed]);

  // Os tempos são lidos uma vez, na montagem (como no original).
  const startupRef = useRef({ manualMode, animationDuration, pauseBetweenAnimations, loop });
  useEffect(() => {
    const { manualMode, animationDuration, pauseBetweenAnimations, loop } = startupRef.current;
    if (manualMode) return;
    const intervalMs = animationDuration * 1000 + pauseBetweenAnimations * 1000;
    let index = 0;
    const id = setInterval(() => {
      if (!loop && index >= wordCount.current - 1) {
        clearInterval(id);
        setRevealed(true);
        onCompleteRef.current?.();
        return;
      }
      index = (index + 1) % wordCount.current;
      setCurrentIndex(index);
    }, intervalMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={containerRef} className={cn("focus-container", className)}>
      {words.map((word, index) => (
        <span
          key={index}
          ref={(node) => {
            wordElements.current[index] = node;
          }}
          className={cn("focus-word", manualMode && "manual", (revealed || index === currentIndex) && !manualMode && "active")}
          style={
            {
              filter: revealed || index === currentIndex ? "blur(0px)" : `blur(${blurAmount}px)`,
              "--focus-duration": `${animationDuration}s`,
              "--border-color": borderColor,
            } as CSSProperties
          }
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
        >
          {word}
        </span>
      ))}

      <div
        aria-hidden
        className="focus-frame"
        style={
          {
            transform: `translate(${focusRect.x}px, ${focusRect.y}px)`,
            width: `${focusRect.width}px`,
            height: `${focusRect.height}px`,
            opacity: focusRect.width ? 1 : 0,
            "--focus-duration": `${animationDuration}s`,
            "--border-color": borderColor,
          } as CSSProperties
        }
      >
        <span className="corner top-left" />
        <span className="corner top-right" />
        <span className="corner bottom-left" />
        <span className="corner bottom-right" />
      </div>
    </div>
  );
}

export default Focus;

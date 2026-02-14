'use client';

import { useEffect, useRef, useState } from 'react';

type Heart = {
  id: number;
  left: number;
  delay: number;
  size: number;
  duration: number;
};

const HEART_COUNT = 36;
const SAFE_MARGIN = 16;
const THRESHOLD_DISTANCE = 95;

export default function Home() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const noButtonRef = useRef<HTMLButtonElement | null>(null);

  const [answeredYes, setAnsweredYes] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const createHearts = () => {
      const nextHearts = Array.from({ length: HEART_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        size: 16 + Math.random() * 26,
        duration: 1.8 + Math.random() * 1.5
      }));
      setHearts(nextHearts);

      window.setTimeout(() => {
        setHearts([]);
      }, 3700);
    };

    if (answeredYes) {
      createHearts();
    }
  }, [answeredYes]);

  const dodgeNoButton = (cursorX: number, cursorY: number) => {
    const wrapper = wrapperRef.current;
    const noButton = noButtonRef.current;

    if (!wrapper || !noButton || answeredYes) return;

    const wrapperRect = wrapper.getBoundingClientRect();
    const buttonRect = noButton.getBoundingClientRect();

    const buttonCenterX = buttonRect.left + buttonRect.width / 2;
    const buttonCenterY = buttonRect.top + buttonRect.height / 2;

    const deltaX = buttonCenterX - cursorX;
    const deltaY = buttonCenterY - cursorY;
    const distance = Math.hypot(deltaX, deltaY);

    if (distance > THRESHOLD_DISTANCE) return;

    const awayX = distance === 0 ? Math.random() - 0.5 : deltaX / distance;
    const awayY = distance === 0 ? Math.random() - 0.5 : deltaY / distance;
    const boost = 80 + Math.random() * 80;

    const maxX = wrapperRect.width - buttonRect.width - SAFE_MARGIN;
    const maxY = wrapperRect.height - buttonRect.height - SAFE_MARGIN;

    const currentX = buttonRect.left - wrapperRect.left;
    const currentY = buttonRect.top - wrapperRect.top;

    const targetX = Math.min(Math.max(currentX + awayX * boost, SAFE_MARGIN), maxX);
    const targetY = Math.min(Math.max(currentY + awayY * boost, SAFE_MARGIN), maxY);

    setNoPosition({ x: targetX, y: targetY });
  };

  return (
    <main className="page">
      <section className="card" ref={wrapperRef}>
        <h1>¿Quieres ser mi San Valentín? 💖</h1>
        <p>
          Eres mi persona favorita 🥰✨<br />
          Prometo muchas sonrisas, abrazos y emojis de amor 💕🌷
        </p>

        <div className="actions">
          <button
            className="btn yes"
            onClick={() => setAnsweredYes(true)}
            aria-label="Responder que sí"
          >
            Sí 💘
          </button>

          <button
            ref={noButtonRef}
            className="btn no"
            aria-label="Responder que no"
            onPointerMove={(event) => dodgeNoButton(event.clientX, event.clientY)}
            onMouseEnter={(event) => dodgeNoButton(event.clientX, event.clientY)}
            onClick={(event) => {
              event.preventDefault();
              dodgeNoButton(event.clientX, event.clientY);
            }}
            style={{ transform: `translate(${noPosition.x}px, ${noPosition.y}px)` }}
          >
            No 🙈
          </button>
        </div>

        <p className={`message ${answeredYes ? 'show' : ''}`}>
          La mejor decisión de todas. Te amo 💞 Te amo 💞 Prepárate para el desayuno del 14 de febrero.
        </p>

        {hearts.length > 0 && (
          <div className="heart-burst" aria-hidden="true">
            {hearts.map((heart) => (
              <span
                key={heart.id}
                className="heart"
                style={{
                  left: `${heart.left}%`,
                  animationDelay: `${heart.delay}s`,
                  fontSize: `${heart.size}px`,
                  animationDuration: `${heart.duration}s`
                }}
              >
                💖
              </span>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

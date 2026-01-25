'use client';

import { useEffect, useRef, useState } from 'react';
import * as fbq from '../lib/fpixel';

export default function Step4Client({ isSecondary = false }) {
  const [timeLeft, setTimeLeft] = useState(10 * 60);
  const leadSent = useRef(false);

  // TIMER
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // ATUALIZA TIMER VISUAL
  useEffect(() => {
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (minutesEl && secondsEl) {
      minutesEl.textContent = String(Math.floor(timeLeft / 60)).padStart(2, '0');
      secondsEl.textContent = String(timeLeft % 60).padStart(2, '0');
    }
  }, [timeLeft]);

  // CLICK COM LEAD
  const handleClick = (e) => {
    e.preventDefault();

    // evita lead duplicado
    if (leadSent.current) return;
    leadSent.current = true;

    // 🔥 LEAD REAL
    fbq.event('Lead');

    // pequeno delay para garantir envio
    setTimeout(() => {
      window.location.href = 'https://plum-oyster-854808.hostingersite.com/';
    }, 150);
  };

  return (
    <div className="step4-cta-container">
      <a
        href="https://plum-oyster-854808.hostingersite.com/"
        onClick={handleClick}
        className={`step4-cta-button ${isSecondary ? 'step4-secondary' : ''}`}
      >
        {isSecondary
          ? 'SIM, QUERO ACESSO AGORA - R$ 19,90'
          : 'LIBERAR ACESSO COMPLETO - R$ 19,90'}
      </a>

      <p className="step4-cta-subtext">
        <span>✓</span> Acesso imediato após pagamento
        <span> • </span>
        <span>✓</span> Garantia de satisfação
      </p>
    </div>
  );
}

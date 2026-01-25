'use client';

import { useEffect, useState } from 'react';

export default function Step4Client({ isSecondary = false }) {
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  useEffect(() => {
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (minutesEl && secondsEl) {
      minutesEl.textContent = minutes.toString().padStart(2, '0');
      secondsEl.textContent = seconds.toString().padStart(2, '0');
    }
  }, [minutes, seconds]);

  return (
    <div className="step4-cta-container">
      <a 
        href="https://plum-oyster-854808.hostingersite.com/" 
        className={`step4-cta-button ${isSecondary ? 'step4-secondary' : ''}`}
      >
        {isSecondary ? 'SIM, QUERO ACESSO AGORA - R$ 19,90' : 'LIBERAR ACESSO COMPLETO - R$ 19,90'}
      </a>
      <p className="step4-cta-subtext">
        <span>✓</span> Acesso imediato após pagamento
        <span> • </span>
        <span>✓</span> Garantia de satisfação
      </p>
    </div>
  );
}
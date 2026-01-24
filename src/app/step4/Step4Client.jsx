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
    // Atualizar timer do header
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (minutesEl && secondsEl) {
      minutesEl.textContent = minutes.toString().padStart(2, '0');
      secondsEl.textContent = seconds.toString().padStart(2, '0');
    }
  }, [minutes, seconds]);

  const handleClick = (e) => {
    e.preventDefault();
    // Adicione sua lógica de redirecionamento aqui
    window.location.href = 'https://seu-link-de-pagamento.com';
  };

  return (
    <div className="cta-container">
      <a 
        href="https://seu-link-de-pagamento.com" 
        className={`cta-button ${isSecondary ? 'secondary' : ''}`}
        onClick={handleClick}
      >
        {isSecondary ? 'SIM, QUERO ACESSO AGORA - US$ 5,00' : '✅ LIBERAR ACESSO COMPLETO'}
      </a>
      <p className="cta-subtext">
        <span>✓</span> Acesso imediato após pagamento
        <span> • </span>
        <span>✓</span> Garantia de satisfação
      </p>
    </div>
  );
}
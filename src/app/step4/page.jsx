'use client'; // ADICIONE ESTA LINHA PARA RESOLVER O BUG
import { useEffect } from 'react';
import { useRef } from 'react';
import * as fbq from '../lib/fpixel';
import Step4Client from './Step4Client';
import './step4.css';



// Remova o export const metadata se estiver usando 'use client'
// export const metadata = {
//   title: 'Acesso Completo Liberado - 50% OFF',
//   description: 'Descubra a verdade com total segurança e garantia',
// };

export default function Step4() {
  useEffect(() => {
  fbq.event('ViewContent');
}, []);

const earlyLeadSent = useRef(false);

const handleEarlyCTA = (e) => {
  e.preventDefault();

  // evita duplicar lead
  if (earlyLeadSent.current) return;
  earlyLeadSent.current = true;

  // 🔥 LEAD
  fbq.event('Lead');

  // garante envio antes do redirect
  setTimeout(() => {
    window.location.href = 'https://plum-oyster-854808.hostingersite.com/';
  }, 150);
};

  return (
    <div className="step4-page-root"> {/* Mudei a classe principal */}
      <div className="step4-page-wrapper">
        {/* Header Section */}
        <header className="step4-page-header">
          <div className="step4-badge">Oferta Exclusiva</div>
          <h1 className="step4-title">Acesso Completo Liberado</h1>
          <p className="step4-subtitle">
            Você está a um passo de descobrir toda a verdade e ter controle total sobre suas dúvidas
          </p>
        </header>

        {/* Garantia de Confiança */}
        <div className="step4-trust-section">
          <div className="step4-trust-icon">🛡️</div>
          <h3 className="step4-trust-title">Compra 100% Segura</h3>
          <p className="step4-trust-text">
            <strong>Garantia de 7 Dias</strong> - Se não encontrar o que procura ou se arrepender, 
            devolvemos <strong>100% do seu dinheiro</strong> sem questionamentos.
          </p>
          <div className="step4-trust-points">
            <div className="step4-trust-point">
              <span className="step4-trust-check">✓</span>
              <span>Sem risco para você</span>
            </div>
            <div className="step4-trust-point">
              <span className="step4-trust-check">✓</span>
              <span>Processo totalmente seguro</span>
            </div>
            <div className="step4-trust-point">
              <span className="step4-trust-check">✓</span>
              <span>Sem burocracia na devolução</span>
            </div>
          </div>

{/* CTA IMEDIATO */}
<div className="step4-early-cta-container">
  <a 
    href="https://plum-oyster-854808.hostingersite.com/"
    className="step4-early-cta-button"
    onClick={handleEarlyCTA}
  >
    🔓 Ver Acesso Completo
  </a>

  <p className="step4-early-cta-subtext">
    Clique para visualizar todas as funcionalidades disponíveis
  </p>
</div>

        </div>

        {/* Main Offer Card */}
        <div className="step4-offer-card">
          <div className="step4-offer-tag">
            <span>🔥</span> Última Chance com 50% OFF
          </div>
          
          <div className="step4-price-section">
            <div className="step4-price-comparison">
              <span className="step4-old-price">De: R$ 49,90</span>
              <span className="step4-discount">-50%</span>
            </div>
            <div className="step4-current-price">
              <span className="step4-currency">R$</span>
              <span className="step4-amount">19,90</span>
            </div>
            <p className="step4-price-note">Pagamento único • Acesso vitalício</p>
          </div>

          {/* Timer */}
          <div className="step4-timer-section">
            <div className="step4-timer-label">
              <span>⏰</span> Oferta expira em:
            </div>
            <div className="step4-timer">
              <div className="step4-timer-block">
                <div className="step4-timer-number" id="minutes">09</div>
                <div className="step4-timer-label-text">Minutos</div>
              </div>
              <div className="step4-timer-block">
                <div className="step4-timer-number" id="seconds">37</div>
                <div className="step4-timer-label-text">Segundos</div>
              </div>
            </div>
          </div>

          {/* Benefícios Psicológicos */}
          <div className="step4-benefits-section">
            <h4 className="step4-benefits-title">O que você ganha ao adquirir:</h4>
            <div className="step4-benefits-list">
              <div className="step4-benefit">
                <span className="step4-benefit-icon">😌</span>
                <div>
                  <strong>Paz de espírito</strong>
                  <p>Acabe com as suspeitas de uma vez por todas</p>
                </div>
              </div>
              <div className="step4-benefit">
                <span className="step4-benefit-icon">🕵️</span>
                <div>
                  <strong>Certeza absoluta</strong>
                  <p>Tenha provas concretas, não apenas palpites</p>
                </div>
              </div>
              <div className="step4-benefit">
                <span className="step4-benefit-icon">💪</span>
                <div>
                  <strong>Controle total</strong>
                  <p>Tome decisões baseadas em fatos, não em suposições</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="step4-features-grid">
            <div className="step4-feature">
              <div className="step4-feature-icon">💬</div>
              <span>WhatsApp & Mensagens</span>
            </div>
            <div className="step4-feature">
              <div className="step4-feature-icon">📸</div>
              <span>Instagram & Redes Sociais</span>
            </div>
            <div className="step4-feature">
              <div className="step4-feature-icon">🗑️</div>
              <span>Conteúdo Apagado</span>
            </div>
            <div className="step4-feature">
              <div className="step4-feature-icon">📍</div>
              <span>Localização em Tempo Real</span>
            </div>
            <div className="step4-feature">
              <div className="step4-feature-icon">📞</div>
              <span>Registro de Chamadas</span>
            </div>
            <div className="step4-feature">
              <div className="step4-feature-icon">📷</div>
              <span>Fotos e Vídeos</span>
            </div>
          </div>
          
          {/* CTA Button */}
          <Step4Client/>
        </div>

        {/* Garantia Original */}
        <div className="step4-guarantee-section">
          <div className="step4-guarantee-icon">💰</div>
          <h3 className="step4-guarantee-title">Sem Risco - Garantia de 7 Dias</h3>
          <p className="step4-guarantee-text">
            Se não gostar do resultado ou acontecer algum erro, <strong>devolvemos o valor completo, 
            sem conversa e nem enrolação.</strong> Teste sem medo!
          </p>
        </div>

        {/* Como Funciona */}
        <div className="step4-steps-section">
          <h3 className="step4-steps-title">Como Funciona em 3 Passos Simples:</h3>
          <div className="step4-steps">
            <div className="step4-step">
              <div className="step4-step-number">1</div>
              <div className="step4-step-content">
                <h4>Insira o Número</h4>
                <p>Digite o número do celular alvo. Não precisa de acesso físico nem instalar nada no aparelho.</p>
              </div>
            </div>
            <div className="step4-step">
              <div className="step4-step-number">2</div>
              <div className="step4-step-content">
                <h4>Sincronização Automática</h4>
                <p>Nosso sistema coleta os dados de forma segura e discreta em poucos minutos.</p>
              </div>
            </div>
            <div className="step4-step">
              <div className="step4-step-number">3</div>
              <div className="step4-step-content">
                <h4>Acesso Imediato</h4>
                <p>Visualize todas as informações através do painel de controle, de qualquer dispositivo.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="step4-testimonial">
          <div className="step4-stars">⭐⭐⭐⭐⭐</div>
          <blockquote className="step4-testimonial-text">
            "Após meses de suspeitas e noites sem dormir, finalmente consegui esclarecer minha situação. 
            O sistema encontrou conversas que eu nunca imaginaria existirem. A paz que sinto agora não tem preço!"
          </blockquote>
          <div className="step4-author">
            <div className="step4-avatar">A</div>
            <div>
              <div className="step4-name">Ana C.</div>
              <div className="step4-verified">Cliente Verificada</div>
            </div>
          </div>
        </div>

        {/* CTA Final com Urgência */}
        <div className="step4-bottom-cta">
          <h3 className="step4-bottom-title">Pare de sofrer com a dúvida!</h3>
          <p className="step4-bottom-text">A incerteza dói mais do que a verdade. Descubra de uma vez por todas e tenha paz.</p>
          <div className="step4-urgency-note">
            <span>⚠️</span> A oferta especial termina em poucos minutos
          </div>
          <Step4Client isSecondary={true} />
        </div>

        {/* Footer */}
        <footer className="step4-footer">
          <div className="step4-security-badges">
            <div className="step4-badge-item">
              <span>🔒</span> Pagamento Seguro
            </div>
            <div className="step4-badge-item">
              <span>✓</span> SSL Criptografado
            </div>
            <div className="step4-badge-item">
              <span>🛡️</span> Garantia de 7 Dias
            </div>
          </div>
          <div className="step4-footer-links">
            <a href="https://plum-oyster-854808.hostingersite.com/">Termos de Uso</a>
            <a href="https://plum-oyster-854808.hostingersite.com/">Política de Privacidade</a>
            <a href="https://plum-oyster-854808.hostingersite.com/">Política de Reembolso</a>
            <a href="https://plum-oyster-854808.hostingersite.com/">Suporte</a>
          </div>
          <p className="step4-copyright">
            © {new Date().getFullYear()} Segurança Digital. Todos os direitos reservados.
          </p>
          <p className="step4-footer-note">
            Este serviço deve ser usado apenas para monitoramento de dispositivos de sua propriedade ou com consentimento.
          </p>
        </footer>
      </div>
    </div>
  );
}
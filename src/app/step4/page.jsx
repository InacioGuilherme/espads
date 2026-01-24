import Step4Client from './Step4Client';
import './step4.css';

export const metadata = {
  title: 'Finalize seu Acesso - 50% OFF',
  description: 'Acesso vitalício ao monitoramento com garantia de satisfação',
};

export default function Step4() {
  return (
    <div className="step4-container">
      <div className="step4-wrapper">
        {/* Header Section */}
        <header className="step4-header">
          <div className="badge">Oferta Especial</div>
          <h1>Acesso Completo Liberado</h1>
          <p className="subtitle">
            Você está a um passo de descubrir toda a verdade e ter controle total
          </p>
        </header>

        {/* Main Offer Card */}
        <div className="offer-card">
          <div className="offer-tag">
            <span>⭐</span> Última Chance com 50% OFF
          </div>
          
          <div className="price-section">
            <div className="price-comparison">
              <span className="old-price">De: R$$ 49,90</span>
              <span className="discount">-50%</span>
            </div>
            <div className="current-price">
              <span className="currency">R$</span>
              <span className="amount">19,90</span>
            </div>
            <p className="price-note">Pagamento único • Acesso vitalício</p>
          </div>

          {/* Timer */}
          <div className="timer-section">
            <div className="timer-label">
              <span>⏰</span> Oferta expira em:
            </div>
            <div className="timer">
              <div className="timer-block">
                <span className="number" id="minutes">09</span>
                <span className="label">Minutos</span>
              </div>
              <div className="timer-block">
                <span className="number" id="seconds">47</span>
                <span className="label">Segundos</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>WhatsApp & Mensagens</span>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Instagram & Redes Sociais</span>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Conteúdo Apagado</span>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Localização em Tempo Real</span>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Registro de Chamadas</span>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Fotos e Vídeos</span>
            </div>
          </div>

          {/* CTA Button */}
          <Step4Client />
        </div>

        {/* Guarantee Section */}
        <div className="guarantee-section">
          <div className="guarantee-icon">🛡️</div>
          <h3>Garantia de 7 Dias</h3>
          <p className="guarantee-text">
            Se não gostar do resultado ou acontecer algum erro, <strong>devolvemos o valor completo, sem conversa e nem enrolação.</strong>
          </p>
        </div>

        {/* How It Works */}
        <div className="steps-section">
          <h3>Como Funciona em 3 Passos:</h3>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Insira o Número</h4>
                <p>Digite o número do celular alvo. Não precisa de acesso físico.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Sincronização Automática</h4>
                <p>Nosso sistema coleta os dados de forma segura em minutos.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Acesso Imediato</h4>
                <p>Visualize todas as informações através do painel de controle.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="testimonial">
          <div className="stars">★★★★★</div>
          <blockquote>
            "Após meses de suspeitas, finalmente consegui esclarecer minha situação. O sistema encontrou conversas que eu nunca imaginaria existirem. Recomendo para quem busca a verdade."
          </blockquote>
          <div className="author">
            <div className="avatar">A</div>
            <div>
              <div className="name">Ana C.</div>
              <div className="verified">Cliente Verificada</div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bottom-cta">
          <h3>Não Deixe para Depois</h3>
          <p>A oferta especial termina em poucos minutos. Garanta seu acesso agora.</p>
          <Step4Client isSecondary={true} />
        </div>

        {/* Footer */}
        <footer className="step4-footer">
          <div className="security-badges">
            <div className="badge-item">
              <span>🔒</span> Pagamento Seguro
            </div>
            <div className="badge-item">
              <span>✓</span> SSL Criptografado
            </div>
            <div className="badge-item">
              <span>🛡️</span> Garantia de 30 Dias
            </div>
          </div>
          <div className="footer-links">
            <a href="/termos">Termos de Uso</a>
            <a href="/privacidade">Política de Privacidade</a>
            <a href="/reembolso">Política de Reembolso</a>
            <a href="/suporte">Suporte</a>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Monitor Seguro. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import "./videostage.css";

const WISTIA_ID = "pvnmrbn5a5";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const steps = [
    "Verificando servidores privados...",
    "Estabelecendo conexão segura...",
    "Analisando dados encontrados...",
    "Sincronizando informações do WhatsApp...",
    "Processando teste",
  ];

  // 🇧🇷 WhatsApp fixo
  const whatsappURL =
    "https://wa.me/5527981091800?text=Quero%20realizar%20o%20teste%20do%20software";

  // Simulação de progresso
  useEffect(() => {
    let current = 0;
    const totalTime = 100_000; // 100s
    const tick = Math.max(20, Math.floor(totalTime / 100));
    let mounted = true;

    const timer = setInterval(() => {
      if (!mounted) return;

      current = Math.min(100, current + 1);
      setProgress(current);

      const newIndex = Math.floor((current / 100) * steps.length);
      setStepIndex((prev) =>
        newIndex < steps.length ? newIndex : prev
      );

      if (current >= 100) {
        clearInterval(timer);
        setFinished(true);
      }
    }, tick);

    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, [steps.length]);

  // Player Wistia
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (!document.getElementById("wistia-player-lib")) {
      const s1 = document.createElement("script");
      s1.src = "https://fast.wistia.com/player.js";
      s1.async = true;
      s1.id = "wistia-player-lib";
      document.body.appendChild(s1);

      const s2 = document.createElement("script");
      s2.src = `https://fast.wistia.com/embed/${WISTIA_ID}.js`;
      s2.async = true;
      s2.type = "module";
      s2.id = "wistia-embed-lib";
      document.body.appendChild(s2);
    }
  }, []);

  return (
    <div className="vs-container-lg">
      <div className="vs-card-lg">
        <h2 className="vs-title-lg">
          TESTE SOFTWARE ESPIÃO EM ANDAMENTO
        </h2>

        <div className="vs-video-wrap-lg">
          <style>{`
            wistia-player[media-id='${WISTIA_ID}']:not(:defined) {
              background: center / cover no-repeat
                url('https://fast.wistia.com/embed/medias/${WISTIA_ID}/swatch');
              display: block;
              padding-top: 125%;
              border-radius: 14px;
            }
          `}</style>

          <wistia-player
            media-id={WISTIA_ID}
            aspect="1.7777777777777777"
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        <div className="vs-profile-card-lg">
          <div className="vs-profile-phone">
            Gerando seu teste do software...
          </div>
          <div className="vs-profile-status">
            <span className="vs-green-dot" />
            {progress < 100
              ? "Gerando..."
              : "Teste disponível!"}
          </div>
        </div>

        <div className="vs-progress-area-lg">
          <div className="vs-progress-bar-lg">
            <div
              className="vs-progress-fill-lg"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="vs-progress-text-lg">
            {Math.round(progress)}%
          </div>
        </div>

        {finished && (
          <div className="vs-actions-lg">
            <a
              className="vs-access-btn-big pulse"
              href={whatsappURL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Liberar teste agora
            </a>
          </div>
        )}

        <div className="vs-status-box-lg">
          {steps.map((text, i) => (
            <div
              key={i}
              className={`vs-step-lg ${
                i < stepIndex
                  ? "done"
                  : i === stepIndex
                  ? "active"
                  : "pending"
              }`}
            >
              <span className="vs-step-icon-lg">
                {i < stepIndex ? "✅" : i === stepIndex ? "🔄" : "⏳"}
              </span>
              <div className="vs-step-text-lg">{text}</div>
            </div>
          ))}
        </div>

        <footer className="vs-footer">
          <div className="vs-footer-email">
            📧 Suporte técnico por e-mail
          </div>
          <div className="vs-footer-copy">
            © 2025 Proteja Sua Relação. Todos os direitos reservados.
          </div>
        </footer>
      </div>
    </div>
  );
}

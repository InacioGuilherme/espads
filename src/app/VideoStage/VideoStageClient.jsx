"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import "./videostage.css";

const WISTIA_ID = "pvnmrbn5a5";

export default function VideoStageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const numero = searchParams.get("numero") || "";
  const commentsRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  const steps = [
    "Conectando aos servidores",
    "Indexando eventos",
    "Reconstruindo registros",
    "Compilando relatório",
  ];

  const comments = [
    {
      name: "Camila.",
      time: "há 3 min",
      text: "não poder confiar na pessoa ao seu lado é tão triste...",
      avatar: "/pessoa1.jpg",
    },
    {
      name: "Fernanda S.",
      time: "há 7 min",
      text: "Finalmente consegui provas o suficiente para mostrar",
      avatar: "/pessoa2.jpg",
    },
    {
      name: "Rodrigo cardoso",
      time: "há 12 min",
      text: "Testado e aprovado",
      avatar: "/pessoa3.jpg",
    },
  ];

  const formatPhone = (num = "") =>
    num.replace(/\D/g, "").replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");

  useEffect(() => {
    let p = 0;
    const timer = setInterval(() => {
      p += Math.floor(Math.random() * 3) + 1;
      if (p > 100) p = 100;
      setProgress(p);
      setStage(Math.min(steps.length - 1, Math.floor(p / 25)));
      if (p === 100) clearInterval(timer);
    }, 900);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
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
      document.body.appendChild(s2);
    }
  }, []);

  const goToReport = () => {
    router.push(`/step3?numero=${numero}`);
  };

  return (
    <div className="vs-wrap">
      <div className="vs-card">

        {/* HEADER */}
        <header className="vs-header">
          <span className="vs-badge">ANÁLISE EM TEMPO REAL</span>
          <span className="vs-online">● 24 online</span>
        </header>

        {/* VIDEO */}
        <section className="vs-video">
          <style>{`
            wistia-player[media-id='${WISTIA_ID}']:not(:defined){
              background:center/cover no-repeat url('https://fast.wistia.com/embed/medias/${WISTIA_ID}/swatch');
              display:block;
              padding-top:155%;
              border-radius:22px;
            }
          `}</style>
          <wistia-player media-id={WISTIA_ID}></wistia-player>
        </section>

        {/* SESSION */}
        <section className="vs-session">
          <div className="session-top">
            <span className="dot" /> Sessão ativa
          </div>

          <div className="session-number">{formatPhone(numero)}</div>
          <div className="session-sub">
            Conexão criptografada • túnel privado dedicado
          </div>

          <div className="progress-bar">
            <div style={{ width: `${progress}%` }} />
          </div>

          <div className="progress-label">
            {progress}% — {steps[stage]}
          </div>
        </section>

        {/* STEPS */}
        <section className="vs-steps">
          {steps.map((s, i) => (
            <div key={i} className={`step ${i <= stage ? "done" : ""}`}>
              ✔ {s}
            </div>
          ))}
        </section>

        {/* BOTÃO DO MEIO — CLONE DO FINAL */}
        <button
          className={`cta-primary ${progress === 100 ? "active" : ""}`}
          disabled={progress !== 100}
          onClick={goToReport}
        >
          🔓 Acessar relatório completo
        </button>

        {/* COMMENTS */}
        <section className="vs-comments" ref={commentsRef}>
          <h4>Atividade recente verificada</h4>

          {comments.map((c, i) => (
            <div key={i} className="comment-row">
              <img src={c.avatar} alt={c.name} />
              <div className="comment-box">
                <div className="comment-top">
                  <strong>{c.name}</strong>
                  <span>{c.time}</span>
                </div>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </section>

        {/* BOTÃO FINAL — MESMO COMPONENTE */}
        <button
          className={`cta-primary ${progress === 100 ? "active" : ""}`}
          disabled={progress !== 100}
          onClick={goToReport}
        >
          🔓 Acessar relatório completo
        </button>

      </div>
    </div>
  );
}

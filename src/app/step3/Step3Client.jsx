"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import "./step3.css";

import f1 from "../assets/f1.png";
import f2 from "../assets/f2.png";
import f3 from "../assets/f3.png";
import f4 from "../assets/f4.png";

export default function Step3Client() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [city, setCity] = useState("");

  const searchParams = useSearchParams();
  const numero = searchParams.get("numero") || "";

  const digits = numero.replace(/\D/g, "");
  const finalDDD = digits.length >= 2 ? digits.slice(0, 2) : "11";

  const maskPhone = (ddd) => `+55 (${ddd}) 9 ****-****`;

  // 🔹 garante que só renderiza depois do mount (resolve bug visual)
  useEffect(() => {
    setMounted(true);
  }, []);

  const router = useRouter();

const CHECKOUT_URL =
  "https://plum-oyster-854808.hostingersite.com";

const goToCheckout = () => {
  const params = new URLSearchParams();
  if (numero) params.set("numero", numero);

  window.location.href = `${CHECKOUT_URL}?${params.toString()}`;
};


  // 🔹 busca localização (client only)
  useEffect(() => {
    async function fetchLocation() {
      try {
        const res = await fetch("https://wtfismyip.com/json");
        if (!res.ok) return;

        const data = await res.json();

        if (data?.YourFuckingLocation) {
          const parts = data.YourFuckingLocation.split(",");
          setCity((parts[0] || "").trim());
        }
      } catch {}
    }

    fetchLocation();
  }, []);

  // 🔒 evita render quebrado na navegação Step2 → Step3
  if (!mounted) {
    return (
      <>
        <header className="header">
          <h1>RELATÓRIO PRIVADO • ACESSO RESTRITO</h1>
        </header>

        <main className="step3-root">
          <div style={{ height: 500 }} />
        </main>
      </>
    );
  }

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <h1>RELATÓRIO PRIVADO • ACESSO RESTRITO</h1>
      </header>

      <main className="container">
        {/* ANÁLISE */}
        <section className="card">
          <h2>📩 Análise de Conversas</h2>

          <p className="text">
            <strong className="alert">148 conversas suspeitas</strong> foram
            encontradas durante a análise.
          </p>

          <small>Toque em uma conversa para visualizar os detalhes</small>

          <div className="conversation-list">
            {[
              "Mensagem apagada recuperada",
              "Áudio suspeito detectado",
              "Fotos suspeitas encontradas",
            ].map((label, i) => (
              <button key={i} onClick={() => setPopupOpen(true)}>
                <div className="conversation-left">
                  <strong>{maskPhone(finalDDD)}</strong>
                  <span>{label}</span>
                </div>
                <em>{i === 0 ? "Ontem" : i === 1 ? "3 dias" : "1 semana"}</em>
              </button>
            ))}
          </div>
        </section>

        {/* LOCALIZAÇÃO */}
        <section className="card">
          <h2>📍 Localização Suspeita</h2>

          <p className="location-text">
            Atividade recente identificada em ponto de hospedagem em{" "}
            <strong>{city || "sua região"}</strong>.
          </p>

          <div className="map-wrapper">
            {city && (
              <iframe
                className="map-iframe"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyAZnW7kz1R4UiARrZLtiiS7dHE9M2VmJBE&q=${encodeURIComponent(
                  `Motel ${city}`
                )}`}
              />
            )}
          </div>

          <button className="cta secondary" onClick={goToCheckout}>
  🔒 Ver histórico completo
</button>
        </section>

        {/* MÍDIA */}
        <section className="card">
          <h2>🖼️ Mídia Recuperada</h2>

          <p className="text">
            <strong className="alert">3 áudios comprometores</strong> e{" "}
            <strong className="alert">267 fotos apagadas</strong>.
          </p>

          <button className="cta" onClick={goToCheckout}>
  🔒 Desbloquear fotos completas
</button>


          <div className="media-grid">
            {[f1, f2, f3, f4].map((img, i) => (
              <div className="media-item" key={i}>
                <img src={img.src} alt="Mídia protegida" />
                <div className="media-overlay">
                  <span>🔒</span>
                  <small>Bloqueado</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* POPUP */}
      {popupOpen && (
        <div className="overlay" onClick={() => setPopupOpen(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <header className="popup-header">
              <strong>Conversa protegida</strong>
              <button onClick={() => setPopupOpen(false)}>✕</button>
            </header>

            <div className="chat blurred">
              <div className="msg received">Chegou?</div>
              <div className="msg sent">Cheguei… depois te explico</div>
              <div className="msg received">Mensagem apagada</div>
            </div>

            <footer className="popup-footer">
<button className="cta big" onClick={goToCheckout}>
  🔓 Desbloquear conversa completa
</button>

            </footer>
          </div>
        </div>
      )}
    </>
  );
}

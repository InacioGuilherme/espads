"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import "./home.css";

export default function Home() {
  const router = useRouter();
  const [numero, setNumero] = useState("");
  const [touched, setTouched] = useState(false);

  const handleChange = (e) => {
    // Apenas números – celular BR (11 dígitos)
    const soNumeros = e.target.value.replace(/\D/g, "").slice(0, 11);
    setNumero(soNumeros);
  };

const formatTelefone = (value) => {
  const nums = value.replace(/\D/g, "");
  
  if (nums.length <= 2) return nums; // só DDD parcial
  
  const ddd = nums.slice(0, 2);
  const resto = nums.slice(2);
  
  if (resto.length <= 4) {
    // até os primeiros 4 dígitos
    return `(${ddd}) ${resto}`;
  }
  
  if (resto.length <= 8) {
    // padrão fixo (8 dígitos no total)
    const part1 = resto.slice(0, 4);
    const part2 = resto.slice(4);
    return `(${ddd}) ${part1}-${part2}`;
  }
  
  // móvel (9 dígitos)
  const part1 = resto.slice(0, 5);
  const part2 = resto.slice(5, 9);
  return `(${ddd}) ${part1}-${part2}`;
};


  const formatComTraco = (value) => {
  if (value.length <= 4) return value;

  const prefixo = value.slice(0, value.length - 4);
  const sufixo = value.slice(-4);

  return `${prefixo}-${sufixo}`;
};


  const isValid = numero.length === 11;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;

    router.push(`/VideoStage?numero=${numero}`);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="alert-limited">
          ⚠️ Restam apenas 6 acessos disponíveis hoje
        </div>

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="logo"
        />

        <h1>Sistema de Análise Privada</h1>

        <div className="step">
          <h3>Passo 1</h3>
          <p>Informe o número que deseja analisar.</p>
        </div>

        <div className="step">
          <h3>Passo 2</h3>
          <p>Realizamos a análise das informações vinculadas.</p>
        </div>

        <div className="step">
          <h3>Passo 3</h3>
          <p>Acesse o resultado de forma confidencial e segura.</p>
        </div>

        <form className="input-box" onSubmit={handleSubmit}>
          <label htmlFor="numero">
            Informe o número do seu parceiro(a)
          </label>

          <div className="input-group">
            <span className="ddi">+55</span>
<input
  type="text"
  id="numero"
  inputMode="numeric"
  placeholder="(11) 91234-5678"
  value={formatTelefone(numero)}
  onChange={handleChange}
/>

          </div>

          {touched && !isValid && (
            <div className="error">
              ⚠️ Informe um número válido com DDD (11 dígitos).
            </div>
          )}

          <button
            type="submit"
            className={`reveal-btn ${isValid ? "active" : ""}`}
            disabled={!isValid}
          >
            Iniciar análise
          </button>
        </form>

        <footer>
          <p>© 2025 WhatsApp Monitoramento — Todos os direitos reservados</p>
          <p className="mini-footer">
            Política de Privacidade · Termos de Uso · Suporte Técnico
          </p>
        </footer>
      </div>
    </div>
  );
}
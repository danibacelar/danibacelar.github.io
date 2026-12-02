"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import VoltarInicio from "../../components/VoltarInicio";
import { redefinirSenha } from "../../lib/auth";

export default function RedefinirSenhaPage() {
  const router = useRouter();
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (senha.length < 6) {
      setErro("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    if (senha !== confirmarSenha) {
      setErro("As senhas não são iguais.");
      return;
    }
    setCarregando(true);
    const resultado = await redefinirSenha(senha);
    setCarregando(false);
    if (resultado.ok) {
      router.push("/pais");
    } else {
      setErro(
        resultado.erro ??
          "Não foi possível redefinir a senha. Peça um novo link de redefinição."
      );
    }
  }

  return (
    <>
      <Nav variant="login" />
      <VoltarInicio />

      <section style={{ paddingTop: "clamp(20px, 3vw, 32px)", paddingBottom: "clamp(28px, 4vw, 48px)" }}>
        <div className="wrap">
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: 8 }} className="center">
              Criar nova senha
            </h1>
            <p className="center" style={{ marginBottom: 20 }}>
              Digite sua nova senha para a conta.
            </p>
          </div>

          <div
            style={{
              marginTop: 24,
              maxWidth: 480,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            <div className="callout">
              <form onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="senha">Nova senha</label>
                  <input
                    id="senha"
                    type="password"
                    placeholder="••••••••"
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="confirmarSenha">Confirmar nova senha</label>
                  <input
                    id="confirmarSenha"
                    type="password"
                    placeholder="••••••••"
                    value={confirmarSenha}
                    onChange={(event) => setConfirmarSenha(event.target.value)}
                  />
                </div>
                {erro && <p style={{ color: "var(--amber-dark)", marginBottom: 14 }}>{erro}</p>}
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                  disabled={carregando}
                >
                  {carregando ? "Salvando..." : "Salvar nova senha"}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import VoltarInicio from "../components/VoltarInicio";
import { cadastrar, login, loginComGoogle, pedirRedefinicaoSenha } from "../lib/auth";

function AvisoOutroAparelho() {
  const searchParams = useSearchParams();
  if (searchParams.get("motivo") !== "outro-aparelho") return null;

  return (
    <div className="prototype-note payment" style={{ marginBottom: 16 }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v5M12 16h.01" />
      </svg>
      <span>
        Você foi desconectado porque esta conta foi usada em outro aparelho —
        cada conta só pode estar ativa em 1 aparelho por vez.
      </span>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [modo, setModo] = useState<"entrar" | "criar" | "esqueci">("entrar");
  const [nomeResponsavel, setNomeResponsavel] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [linkEnviado, setLinkEnviado] = useState(false);
  const [cadastroPendente, setCadastroPendente] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("modo") === "criar") {
      setModo("criar");
    }
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (modo === "criar" && !aceitouTermos) {
      setErro("Você precisa concordar com os Termos de Uso para criar sua conta.");
      return;
    }
    setCarregando(true);
    const resultado =
      modo === "entrar" ? await login(email, senha) : await cadastrar(nomeResponsavel, email, senha);
    setCarregando(false);
    if (resultado.ok) {
      setErro(null);
      if ("precisaConfirmarEmail" in resultado && resultado.precisaConfirmarEmail) {
        setCadastroPendente(true);
      } else {
        router.push("/pais");
      }
    } else {
      setErro(resultado.erro ?? "Não foi possível entrar.");
    }
  }

  async function handleGoogle() {
    setErro(null);
    setCarregando(true);
    const resultado = await loginComGoogle();
    if (!resultado.ok) {
      setCarregando(false);
      setErro(resultado.erro ?? "Não foi possível continuar com o Google.");
    }
  }

  async function handleEsqueciSenha(event: React.FormEvent) {
    event.preventDefault();
    setCarregando(true);
    const resultado = await pedirRedefinicaoSenha(email);
    setCarregando(false);
    if (resultado.ok) {
      setErro(null);
      setLinkEnviado(true);
    } else {
      setErro(resultado.erro ?? "Não foi possível enviar o link.");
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
              {modo === "criar" ? "Criar conta" : modo === "esqueci" ? "Esqueci minha senha" : "Entrar"}
            </h1>
            {modo === "criar" && (
              <p className="center" style={{ marginBottom: 20 }}>
                Crie sua conta de responsável em menos de um minuto.
              </p>
            )}

            <Suspense fallback={null}>
              <AvisoOutroAparelho />
            </Suspense>

            <div className="prototype-note">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v5M12 16h.01" />
              </svg>
              <span>
                A conta, a senha e o pagamento por Pix já são reais. Não
                pedimos nome nem nenhum dado de criança — só o e-mail e a
                senha do responsável.
              </span>
            </div>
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
              {modo === "esqueci" ? (
                linkEnviado ? (
                  <p style={{ margin: 0 }}>
                    Se esse e-mail tiver uma conta, enviamos um link para
                    redefinir a senha. Confira sua caixa de entrada (e o spam).
                  </p>
                ) : (
                  <>
                    <h3 style={{ marginBottom: 8 }}>Redefinir senha</h3>
                    <p style={{ marginBottom: 16 }}>
                      Digite seu e-mail e enviaremos um link para você criar
                      uma senha nova.
                    </p>
                    <form onSubmit={handleEsqueciSenha}>
                      <div className="field">
                        <label htmlFor="emailEsqueci">E-mail</label>
                        <input
                          id="emailEsqueci"
                          type="email"
                          placeholder="voce@exemplo.com"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                        />
                      </div>
                      {erro && <p style={{ color: "var(--amber-dark)", marginBottom: 14 }}>{erro}</p>}
                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: "100%", justifyContent: "center" }}
                        disabled={carregando}
                      >
                        {carregando ? "Enviando..." : "Enviar link"}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </button>
                    </form>
                  </>
                )
              ) : cadastroPendente ? (
                <p style={{ margin: 0 }}>
                  Conta criada! Enviamos um link de confirmação para o seu
                  e-mail — clique nele para começar a usar sua conta.
                </p>
              ) : (
                <>
                  <h3 style={{ marginBottom: 16 }}>
                    {modo === "entrar" ? "Entrar" : "Criar minha conta"}
                  </h3>
                  <button
                    type="button"
                    onClick={handleGoogle}
                    disabled={carregando}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      padding: "11px 16px",
                      marginBottom: 18,
                      borderRadius: "var(--radius-sm, 10px)",
                      border: "1px solid #d8dde1",
                      background: "#fff",
                      color: "#3c4043",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      cursor: carregando ? "default" : "pointer",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
                      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                      <path fill="#4CAF50" d="M24 44c5.5 0 10.5-2.1 14.2-5.6l-6.6-5.6C29.6 34.7 27 35.6 24 35.6c-5.3 0-9.7-3.1-11.3-7.7l-6.6 5.1C9.6 39.7 16.3 44 24 44z" />
                      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.6l6.6 5.6C40.4 36.8 44 31 44 24c0-1.3-.1-2.7-.4-3.5z" />
                    </svg>
                    Continuar com o Google
                  </button>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 18,
                      color: "var(--ink-light, #7a8788)",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span style={{ flex: 1, height: 1, background: "#e3e7e8" }} />
                    ou
                    <span style={{ flex: 1, height: 1, background: "#e3e7e8" }} />
                  </div>
                  <form onSubmit={handleSubmit}>
                    {modo === "criar" && (
                      <div className="field">
                        <label htmlFor="nomeResponsavel">Seu nome</label>
                        <input
                          id="nomeResponsavel"
                          type="text"
                          placeholder="Ex: Ana Almeida"
                          value={nomeResponsavel}
                          onChange={(event) => setNomeResponsavel(event.target.value)}
                        />
                      </div>
                    )}
                    <div className="field">
                      <label htmlFor="email">E-mail</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="voce@exemplo.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="senha">Senha</label>
                      <input
                        id="senha"
                        type="password"
                        placeholder="••••••••"
                        value={senha}
                        onChange={(event) => setSenha(event.target.value)}
                      />
                    </div>
                    {modo === "entrar" && (
                      <p style={{ marginTop: -10, marginBottom: 16 }}>
                        <button
                          type="button"
                          className="link-inline"
                          style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "inline", fontSize: "0.85rem" }}
                          onClick={() => {
                            setModo("esqueci");
                            setErro(null);
                            setLinkEnviado(false);
                            setCadastroPendente(false);
                          }}
                        >
                          Esqueci minha senha
                        </button>
                      </p>
                    )}
                    {modo === "criar" && (
                      <div style={{ marginBottom: 18 }}>
                        <label
                          htmlFor="aceitouTermos"
                          style={{ display: "flex", alignItems: "flex-start", gap: 8, fontWeight: 400 }}
                        >
                          <input
                            id="aceitouTermos"
                            type="checkbox"
                            checked={aceitouTermos}
                            onChange={(event) => setAceitouTermos(event.target.checked)}
                            style={{ width: "auto", padding: 0, marginTop: 3, flexShrink: 0 }}
                          />
                          <span>
                            Li e concordo com os{" "}
                            <a href="/termos" target="_blank" rel="noopener" className="link-inline" style={{ display: "inline" }}>
                              Termos de Uso
                            </a>
                            .
                          </span>
                        </label>
                      </div>
                    )}
                    {erro && <p style={{ color: "var(--amber-dark)", marginBottom: 14 }}>{erro}</p>}
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: "100%", justifyContent: "center" }}
                      disabled={carregando || (modo === "criar" && !aceitouTermos)}
                    >
                      {carregando ? "Enviando..." : modo === "entrar" ? "Entrar" : "Criar conta"}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                  </form>
                </>
              )}
              <p className="form-note">
                {modo === "esqueci" ? (
                  <>
                    Lembrou a senha?{" "}
                    <button
                      type="button"
                      className="link-inline"
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "inline" }}
                      onClick={() => {
                        setModo("entrar");
                        setErro(null);
                        setLinkEnviado(false);
                        setCadastroPendente(false);
                      }}
                    >
                      Entrar
                    </button>
                  </>
                ) : modo === "entrar" ? (
                  <>
                    Ainda não tem uma conta?{" "}
                    <button
                      type="button"
                      className="link-inline"
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "inline" }}
                      onClick={() => {
                        setModo("criar");
                        setErro(null);
                        setCadastroPendente(false);
                      }}
                    >
                      Criar conta
                    </button>
                  </>
                ) : (
                  <>
                    Já tem uma conta?{" "}
                    <button
                      type="button"
                      className="link-inline"
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "inline" }}
                      onClick={() => {
                        setModo("entrar");
                        setErro(null);
                        setCadastroPendente(false);
                      }}
                    >
                      Entrar
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

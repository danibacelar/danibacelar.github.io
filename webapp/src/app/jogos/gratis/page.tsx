"use client";

import { useMemo, useState } from "react";
import { useEffect } from "react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import VoltarInicio from "../../components/VoltarInicio";
import GameCard from "../../components/GameCard";
import WaveDivider from "../../components/WaveDivider";
import { GAMES } from "../../data/games";
import { getSession, type Session } from "../../lib/auth";

const SUBJECTS = [
  { value: "ingles", label: "Inglês" },
  { value: "matematica", label: "Matemática" },
] as const;

export default function JogosGratisPage() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [materia, setMateria] = useState<(typeof SUBJECTS)[number]["value"]>("ingles");

  useEffect(() => {
    getSession().then(setSession);
  }, []);

  function refresh() {
    getSession().then(setSession);
  }

  const jogosGratis = useMemo(() => GAMES.filter((g) => g.free), []);

  const filtrados = useMemo(
    () => jogosGratis.filter((g) => (g.subject ?? "ingles") === materia),
    [jogosGratis, materia]
  );

  return (
    <>
      <Nav active="/jogos" />
      <VoltarInicio />

      <header className="section" style={{ paddingTop: "clamp(8px, 2vw, 20px)", paddingBottom: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Jogos</p>
            <h1 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)" }}>Jogos grátis</h1>
            <p className="lede">
              Experimente de graça — sem precisar criar conta. Quando quiser
              mais, é só se cadastrar.
            </p>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 16, paddingBottom: "clamp(24px, 4vw, 48px)" }}>
        <div className="wrap">
          <div className="subject-tabs">
            {SUBJECTS.map((s) => (
              <button
                key={s.value}
                type="button"
                className={`subject-tab${materia === s.value ? " active" : ""}`}
                onClick={() => setMateria(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="game-grid" style={{ marginTop: 28 }}>
            {session === undefined
              ? null
              : filtrados.map((game) => (
                  <GameCard game={game} session={session} onChange={refresh} key={game.slug} />
                ))}
          </div>

          {session !== undefined && filtrados.length === 0 && (
            <p style={{ marginTop: 24 }}>
              Jogos grátis de {materia === "ingles" ? "inglês" : "matemática"} em breve!
            </p>
          )}
        </div>
      </section>

      <div className="band band-amber">
        <WaveDivider fill="#E67B32" position="top" />
        <div className="band-body">
          <div className="wrap final-cta">
            <h2 style={{ fontSize: "clamp(var(--fs-xl), 2.8vw, var(--fs-2xl))" }}>
              Quer mais jogos? Cadastre-se gratuitamente.
            </h2>
            <a
              href="/login?modo=criar"
              className="btn hero-cta-primary"
              style={{ background: "#fff", color: "var(--amber-dark)" }}
            >
              Criar conta grátis
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import VoltarInicio from "../components/VoltarInicio";
import GameCard from "../components/GameCard";
import SearchAndFilters from "../components/SearchAndFilters";
import { GAMES, type Game } from "../data/games";
import { getSession, type Session } from "../lib/auth";

export default function TodosOsJogosPage() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [jogosFiltrados, setJogosFiltrados] = useState<Game[]>(GAMES);

  useEffect(() => {
    getSession().then(setSession);
  }, []);

  function refresh() {
    getSession().then(setSession);
  }

  return (
    <>
      <Nav active="/jogos" />
      <VoltarInicio />

      <header className="section" style={{ paddingBottom: 0, paddingTop: 36 }}>
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 20 }}>
            <p className="eyebrow">Jogos</p>
            <h1 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)" }}>Todos os jogos</h1>
            <p className="lede">
              Encontre a atividade certa pelo ano escolar, pela habilidade ou
              pela dificuldade.
            </p>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <SearchAndFilters games={GAMES} onResult={setJogosFiltrados} />

          <div className="prototype-note" style={{ marginTop: 24 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v5M12 16h.01" />
            </svg>
            <span>
              Teste — com créditos suficientes, &quot;Comprar&quot; desconta
              do saldo da conta (já salvo de verdade) e libera o jogo por 30
              dias.
            </span>
          </div>

          <div className="game-grid" style={{ marginTop: 24 }}>
            {session === undefined
              ? null
              : jogosFiltrados.map((game) => (
                  <GameCard game={game} session={session} onChange={refresh} key={game.slug} />
                ))}
          </div>
          {session !== undefined && jogosFiltrados.length === 0 && (
            <p style={{ marginTop: 24 }}>Nenhum jogo encontrado com esses filtros.</p>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

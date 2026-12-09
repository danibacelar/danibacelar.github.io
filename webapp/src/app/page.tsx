"use client";

import { useEffect, useState } from "react";
import { GAMES } from "./data/games";
import Nav from "./components/Nav";
import GameCard from "./components/GameCard";
import Reveal from "./components/Reveal";
import WaveDivider from "./components/WaveDivider";
import { getSession, type Session } from "./lib/auth";

export default function HomePage() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    getSession().then(setSession);
  }, []);

  function refresh() {
    getSession().then(setSession);
  }

  const gratuitos = GAMES.filter((g) => g.free);
  const outros = GAMES.filter((g) => !g.free);
  const destaques = [...gratuitos, ...outros].slice(0, 3);

  return (
    <>
      <Nav />

      <header
        className="hero wrap"
        style={{ paddingTop: "clamp(14px, 1.6vw, 22px)", paddingBottom: "clamp(16px, 2vw, 24px)" }}
      >
        <div className="hero-text">
          <p className="hero-eyebrow hero-anim">Jogos de inglês escolar</p>
          <h1 className="hero-anim d2">
            Pratique o inglês que você aprende na escola — jogando.
          </h1>
          <p className="lede hero-anim d3">
            Jogos interativos criados a partir dos conteúdos escolares e das
            dificuldades reais de crianças e adolescentes.
          </p>
          <div className="hero-actions hero-anim d3">
            <a href="/login?modo=criar" className="btn btn-primary hero-cta-primary">
              Criar conta grátis
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <p className="hero-secondary hero-anim d3">
            <a href="#como-funciona">Como funciona</a> — leva menos de 1 minuto para criar a conta.
          </p>
        </div>
        <div className="hero-photo-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero-photo"
            src="/assets/hero/mae-filho-tablet.jpg"
            alt="Mãe e filho sentados juntos no sofá, sorrindo enquanto o filho pratica inglês no tablet"
          />
        </div>
      </header>

      <section className="section" style={{ paddingTop: 4 }}>
        <div className="wrap">
          <Reveal>
            <div
              className="section-head center"
              style={{ marginLeft: "auto", marginRight: "auto", marginBottom: 20 }}
            >
              <p className="eyebrow" style={{ margin: "0 auto 10px" }}>A diferença</p>
              <h2 style={{ fontSize: "clamp(1.5rem,2.6vw,2.1rem)" }}>
                Não são jogos genéricos de inglês.
              </h2>
              <p style={{ margin: "0 auto" }}>
                Cada atividade é criada a partir dos conteúdos que os alunos
                estudam na escola e pensada para reforçar dificuldades
                específicas.
              </p>
            </div>
          </Reveal>
          <div className="pillars">
            <Reveal delay={0}>
              <div className="pillar">
                <div className="pillar-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.05rem" }}>Conteúdo escolar</h3>
                <p style={{ maxWidth: "none" }}>
                  Baseado no que seu filho está estudando em sala de aula agora.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="pillar">
                <div className="pillar-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v4l2.5 2.5" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.05rem" }}>Dificuldades reais</h3>
                <p style={{ maxWidth: "none" }}>
                  Criado a partir das dúvidas que alunos de verdade apresentam.
                </p>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="pillar">
                <div className="pillar-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="14" rx="2" />
                    <path d="M8 21h8M12 18v3" />
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.05rem" }}>Prática interativa</h3>
                <p style={{ maxWidth: "none" }}>
                  Aprender jogando, não decorando listas de palavras.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="band band-teal" id="como-funciona">
        <WaveDivider fill="#305D60" position="top" />
        <div className="band-body">
          <div className="wrap">
            <Reveal>
              <div className="section-head center" style={{ marginLeft: "auto", marginRight: "auto" }}>
                <p className="eyebrow">Como funciona</p>
                <h2 style={{ fontSize: "clamp(1.5rem,2.6vw,2.1rem)" }}>
                  Simples para os pais, simples para as crianças.
                </h2>
              </div>
            </Reveal>

            <Reveal>
              <div className="how-it-works-video">
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/assets/mascot/intro-site-poster.jpg"
                >
                  <source src="/assets/mascot/intro-site.mp4" type="video/mp4" />
                </video>
              </div>
            </Reveal>

            <div className="steps">
              <Reveal delay={0}>
                <div className="step">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="step-icon" src="/assets/mascot/poses/interaction-welcoming-student-1.png" alt="" />
                  <div className="step-num">1</div>
                  <h3>Crie sua conta gratuitamente</h3>
                  <p>
                    Leva menos de um minuto, sem cartão de crédito. Você só paga
                    quando decidir começar a jogar.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="step">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="step-icon" src="/assets/mascot/poses/expressions-thumbs-up.png" alt="" />
                  <div className="step-num">2</div>
                  <h3>Compre seus créditos</h3>
                  <p>
                    Quer testar com um jogo só? Compre ele avulso. Quer aproveitar
                    mais? Compre um pacote de créditos e use em quantos jogos
                    quiser.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="step">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="step-icon" src="/assets/mascot/poses/mood-very-happy.png" alt="" />
                  <div className="step-num">3</div>
                  <h3>Seu filho pratica sozinho</h3>
                  <p>
                    Com um acesso simples, seu filho entra e já vê as atividades
                    dele.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
        <WaveDivider fill="#305D60" position="bottom" />
      </div>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mascot/poses/expressions-pointing.png"
                alt=""
                style={{ width: 44, height: 44, objectFit: "contain" }}
              />
              <h2 style={{ fontSize: "clamp(1.5rem,2.6vw,2.1rem)" }}>Conheça os jogos.</h2>
            </div>
          </Reveal>
          <div className="game-grid">
            {session === undefined
              ? null
              : destaques.map((game) => (
                  <GameCard game={game} session={session} onChange={refresh} key={game.slug} />
                ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <a className="link-inline" href="/jogos">
              Ver todos os jogos
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </p>
        </div>
      </section>

      <div className="band band-amber">
        <WaveDivider fill="#E67B32" position="top" />
        <div className="band-body">
          <div className="wrap final-cta">
            <Reveal>
              <h2 style={{ fontSize: "clamp(1.5rem,2.6vw,2.1rem)" }}>Pronta para começar?</h2>
              <a href="/login?modo=criar" className="btn hero-cta-primary" style={{ background: "#fff", color: "var(--amber-dark)" }}>
                Criar conta grátis
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>Mrs. Dani</h4>
              <a href="/sobre">Sobre</a>
              <a href="/jogos">Jogos</a>
            </div>
            <div className="footer-col">
              <h4>Jogos</h4>
              <a href="/jogos">Todos os jogos</a>
              <a href="#como-funciona">Por ano escolar</a>
            </div>
            <div className="footer-col">
              <h4>Ajuda</h4>
              <a href="#como-funciona">Como funciona</a>
              <a href="/school-support">School Support</a>
              <a href="/termos">Termos de Uso</a>
            </div>
            <div className="footer-col">
              <h4>Conta</h4>
              <a href="/login">Entrar</a>
              <a href="/pais">Meus jogos</a>
            </div>
            <div className="footer-col">
              <h4>Contato</h4>
              <a href="#">[INFORMAÇÕES DE CONTATO]</a>
            </div>
          </div>
          <hr className="rule" />
          <div className="footer-bottom" style={{ marginTop: 20 }}>
            <span>© 2026 Mrs. Dani. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

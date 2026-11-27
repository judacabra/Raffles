import { useEffect, useState, type ReactNode } from "react";

import { Language } from "../../store/slices/uiSlice";

import { useAppSelector } from "../../store/hooks";

import { Carousel } from "../../components/Carousel";
import { CompanyCard } from "../../components/CompanyCard";
import { CompanyRow } from "../../interfaces/company.interfaces";
import { GetCompanies } from "../../api/companiesAPI";

import { tr } from "../../i18n/translations";

import "../../styles/CompanyLanding.css";

const CompanyLandingPage = ({ company }: any) => {
  const Navbar = () => (
    <nav className="navbar">
      <div className="container navbar__inner">
        <span className="navbar__logo">{company.name}</span>
        <ul className="navbar__links">
          <li><a href="#rifas">Rifas</a></li>
          <li><a href="#como-funciona">Cómo funciona</a></li>
          <li><a href="#ganadores">Ganadores</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <a href="#rifas" className="btn btn--accent">Comprar boleta</a>
      </div>
    </nav>
  );

  const Hero = () => (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <span className="hero__badge">🎟️ Sorteo #248 — En curso</span>
          <h1 className="hero__title">
            Gana premios reales con <span>rifas 100% transparentes</span>
          </h1>
          <p className="hero__subtitle">
            Compra tu boleta en segundos, sigue el sorteo en vivo y recibe tu premio
            sin complicaciones. Miles de ganadores ya lo hicieron.
          </p>
          <div className="hero__actions">
            <a href="#rifas" className="btn btn--primary">Ver rifas activas</a>
            <a href="#como-funciona" className="btn btn--ghost">Cómo funciona</a>
          </div>
        </div>

        <aside className="hero__card">
          <h3>Rifa destacada</h3>
          <div className="prize">🏍️ Moto 0 km</div>
          <p className="meta">Boleta: $5.000 · Sorteo: 30 Nov</p>
          <div className="hero__countdown">
            <div><strong>12</strong><small>Días</small></div>
            <div><strong>08</strong><small>Horas</small></div>
            <div><strong>45</strong><small>Min</small></div>
            <div><strong>10</strong><small>Seg</small></div>
          </div>
          <button className="btn btn--accent" style={{ width: "100%" }}>
            Comprar boleta
          </button>
        </aside>
      </div>
    </section>
  );

  type Raffle = {
    id: number;
    tag: string;
    title: string;
    description: string;
    price: number;
    date: string;
  };

  const raffles: Raffle[] = [
    { id: 1, tag: "Más vendida", title: "Moto 0 km", description: "Yamaha FZ 2024 · Sorteo 30 Nov", price: 5000, date: "30 Nov" },
    { id: 2, tag: "Nueva", title: "iPhone 15 Pro", description: "256GB · Sorteo 15 Dic", price: 3000, date: "15 Dic" },
    { id: 3, tag: "Últimos cupos", title: "$5.000.000 en efectivo", description: "Pago directo · Sorteo 20 Dic", price: 8000, date: "20 Dic" },
  ];

  const RafflesSection = () => (
    <section id="rifas" className="section">
      <div className="container">
        <div className="section__head">
          <h2>Rifas activas</h2>
          <p>Elige tu rifa, compra tu boleta y participa en el próximo sorteo en vivo.</p>
        </div>
        <div className="raffles__grid">
          {raffles.map((r) => (
            <article key={r.id} className="raffle-card">
              <span className="raffle-card__tag">{r.tag}</span>
              <h3>{r.title}</h3>
              <p className="raffle-card__desc">{r.description}</p>
              <div className="raffle-card__price">
                <strong>${r.price.toLocaleString("es-CO")}</strong>
                <button className="btn btn--primary">Comprar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const steps = [
    { n: 1, title: "Elige tu rifa", text: "Explora las rifas activas y selecciona la que más te guste." },
    { n: 2, title: "Compra tu boleta", text: "Paga seguro con tarjeta, PSE o efectivo. Recibes tu número al instante." },
    { n: 3, title: "Espera el sorteo", text: "Sigue el sorteo en vivo por nuestras redes. Transparencia total." },
    { n: 4, title: "Recibe tu premio", text: "Si ganas, te contactamos y coordinamos la entrega sin costos extra." },
  ];

  const HowItWorks = () => (
    <section id="como-funciona" className="section">
      <div className="container">
        <div className="section__head">
          <h2>Cómo participar</h2>
          <p>Participar es muy fácil. En 4 pasos puedes estar dentro del sorteo.</p>
        </div>
        <div className="steps">
          {steps.map((s) => (
            <div key={s.n} className="step">
              <div className="step__num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const winners = [
    { name: "Carlos M.", prize: "Moto Yamaha FZ", initials: "CM" },
    { name: "Laura P.", prize: "iPhone 14", initials: "LP" },
    { name: "Andrés R.", prize: "$3.000.000", initials: "AR" },
  ];

  const Winners = () => (
    <section id="ganadores" className="section">
      <div className="container">
        <div className="section__head">
          <h2>Ganadores recientes</h2>
          <p>Premios entregados en los últimos 30 días.</p>
        </div>
        <div className="winners__grid">
          {winners.map((w) => (
            <div key={w.name} className="winner">
              <div className="winner__avatar">{w.initials}</div>
              <div>
                <h4>{w.name}</h4>
                <p>Ganó: {w.prize}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const testimonials = [
    { text: "Compré mi boleta en 2 minutos y gané. La entrega fue rapidísima.", name: "María G." },
    { text: "Me gusta que transmitan los sorteos en vivo. Todo es muy transparente.", name: "Jorge T." },
    { text: "Atención al cliente excelente, resolvieron mis dudas al instante.", name: "Sofía L." },
  ];

  const Testimonials = () => (
    <section id="testimonios" className="section">
      <div className="container">
        <div className="section__head">
          <h2>Lo que dicen nuestros participantes</h2>
        </div>
        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial">
              <p>"{t.text}"</p>
              <strong>— {t.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const faqs = [
    { q: "¿Es legal esta rifa?", a: "Sí. Operamos bajo licencia y regulación vigente. Los términos y condiciones están disponibles para consulta." },
    { q: "¿Cómo sé que el sorteo es transparente?", a: "Transmitimos todos los sorteos en vivo por nuestras redes y usamos plataformas certificadas de selección aleatoria." },
    { q: "¿Qué métodos de pago aceptan?", a: "Tarjetas de crédito/débito, PSE, Nequi y efectivo en puntos autorizados." },
    { q: "¿Cómo recibo mi premio si gano?", a: "Te contactamos por teléfono y correo. Coordinamos entrega física o transferencia, sin costos adicionales." },
    { q: "¿Puedo comprar varias boletas?", a: "Sí, sin límite. Cada boleta es una oportunidad independiente." },
  ];

  const FAQ = () => (
    <section id="faq" className="section">
      <div className="container">
        <div className="section__head">
          <h2>Preguntas frecuentes</h2>
        </div>
        <div className="faq__list">
          {faqs.map((f) => (
            <details key={f.q} className="faq__item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );

  const TrustSection = () => (
    <section className="trust">
      <div className="container" style={{ padding: "48px 20px" }}>
        <div className="trust__grid">
          <div className="trust__item"><strong>+12.000</strong><span>Boletas vendidas</span></div>
          <div className="trust__item"><strong>+450</strong><span>Ganadores</span></div>
          <div className="trust__item"><strong>100%</strong><span>Sorteos transmitidos</span></div>
          <div className="trust__item"><strong>24/7</strong><span>Soporte</span></div>
        </div>
      </div>
    </section>
  );

  const FinalCTA = () => (
    <section id="final-cta" className="final-cta">
      <div className="container">
        <h2>Tu próxima oportunidad está a un clic</h2>
        <p>Únete a miles de participantes y participa por premios reales.</p>
        <a href="#rifas" className="btn btn--accent">Ver rifas activas</a>
      </div>
    </section>
  );

  const Footer = () => (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h4>{company.name}</h4>
            <p>Rifas y loterías con transparencia total. Juega responsablemente. +18 años.</p>
          </div>
          <div>
            <h4>Producto</h4>
            <ul>
              <li><a href="#rifas">Rifas activas</a></li>
              <li><a href="#ganadores">Ganadores</a></li>
              <li><a href="#como-funciona">Cómo funciona</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Términos y condiciones</a></li>
              <li><a href="#">Política de privacidad</a></li>
              <li><a href="#">Juego responsable</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li><a href="mailto:hola@luckydraw.com">hola@luckydraw.com</a></li>
              <li><a href="tel:+570000000000">+57 000 000 0000</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          © {new Date().getFullYear()} {company.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );

  return (
    <div className="landing">
      <Navbar />
      <main>
        <Hero />
        <RafflesSection />
        <HowItWorks />
        <Winners />
        <Testimonials />
        <TrustSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default CompanyLandingPage;

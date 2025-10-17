// App.jsx
import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="site">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
            <path
              fill="currentColor"
              d="M5 3h14v2H5zM4 7h16v2H4zM6 11h12v8H6z"
            />
          </svg>
          <span className="brand">StyloCas</span>
        </div>

        <nav className="nav">
          <a href="#composer">Composer mon look</a>
          <a href="#boutiques">Boutiques partenaires</a>
          <a href="#about">À propos</a>
        </nav>

        <div className="cta">
          <button className="btn btn-ghost">Connexion</button>
          <button className="btn">Créer un profil</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-left">
        <h1 id="hero-title" className="title">
          Trouvez votre <span className="accent">style local</span> à Casablanca
        </h1>
        <p className="lead">
          Composez votre look, et découvrez où acheter chaque pièce dans les
          boutiques de votre ville.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#composer">
            Composer mon look
          </a>
          <a className="btn btn-outline" href="#boutiques">
            Découvrir les boutiques
          </a>
        </div>
      </div>

      <div className="hero-right" aria-hidden>
        {/* Illustration minimaliste */}
        <svg
          className="hero-illus"
          viewBox="0 0 260 360"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="g" x1="0" x2="1">
              <stop offset="0" stopColor="#F3EDE8" />
              <stop offset="1" stopColor="#EFE7DE" />
            </linearGradient>
          </defs>
          <rect rx="18" width="260" height="360" fill="url(#g)" />
          <g transform="translate(40,30)" fill="#B88C62">
            <rect x="30" y="80" rx="8" width="120" height="120" fill="#EDE3D8" />
            <path d="M90 0a30 30 0 1 0 0 60 30 30 0 0 0 0-60z" fill="#C49A76"/>
            <path d="M45 180c0-30 80-30 80 0v60H45z" fill="#C49A76"/>
          </g>
        </svg>
      </div>
    </section>
  );
}

function HowItWorks() {
  const cards = [
    {
      title: "Choisissez votre style",
      text: "Sélectionnez haut, bas, chaussures selon vos goûts.",
      icon: "🎨",
    },
    {
      title: "Laissez l'IA proposer",
      text: "Le site cherche les articles parfaits dans les boutiques locales.",
      icon: "🤖",
    },
    {
      title: "Commandez ou visitez",
      text: "Achetez directement ou découvrez la boutique près de chez vous.",
      icon: "🛍️",
    },
  ];

  return (
    <section className="how container" id="how">
      <h2 className="section-title">Comment ça marche</h2>

      <div className="cards">
        {cards.map((c, i) => (
          <article key={i} className="card">
            <div className="card-icon" aria-hidden>
              <span>{c.icon}</span>
            </div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Partners() {
  const stores = [
    { name: "Urban Street Casablanca", area: "Maarif", style: "Streetwear" },
    { name: "Urby", area: "Anfa", style: "Chic" },
    { name: "Marwa", area: "Ain Diab", style: "Casual" },
    { name: "Bul Bul", area: "Derb Ghallef", style: "Local" },
  ];

  return (
    <section className="partners container" id="boutiques">
      <h2 className="section-title">Nos boutiques partenaires</h2>

      <div className="partners-grid">
        {stores.map((s, idx) => (
          <div key={idx} className="partner-card">
            <div className="partner-logo" aria-hidden>
              <svg width="44" height="44" viewBox="0 0 24 24">
                <rect width="24" height="24" rx="6" fill="#efe6dd" />
                <path d="M6 12h12v2H6z" fill="#b88c62" />
              </svg>
            </div>
            <div>
              <h4>{s.name}</h4>
              <p className="muted">{s.area} • {s.style}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="partners-cta">
        <a className="btn btn-outline" href="#all-shops">
          Voir toutes les boutiques
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer container">
      <div>
        <strong>StyloCas</strong> — La mode locale à portée de clic.
      </div>
      <nav className="footer-nav">
        <a href="#about">À propos</a>
        <a href="#legal">Mentions légales</a>
        <a href="#contact">Contact</a>
      </nav>
    </footer>
  );
}

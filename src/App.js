import React from "react";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 7h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="brand">StyloCas</span>
        </div>

        <nav className="nav">
          <a href="#composer">Composer mon look</a>
          <a href="#boutiques">Boutiques partenaires</a>
          <a href="#about">À propos</a>
        </nav>

        <div className="auth">
          <button className="btn ghost">Créer un compte</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-left">
          <h1>Trouvez votre style local à Casablanca <span className="flag">🇲🇦</span></h1>
          <p className="subtitle">
            Composez votre look, et découvrez où acheter chaque pièce dans les boutiques de votre ville.
          </p>
          <div className="hero-cta">
            <a className="btn primary" href="#composer">Composer mon look</a>
            <a className="btn outline" href="#boutiques">Découvrir les boutiques</a>
          </div>
        </div>

        <div className="hero-right" aria-hidden>
          {/* simplified illustration (SVG) */}
          <svg className="illustr" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden>
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="#efe7df"/>
                <stop offset="1" stopColor="#f6efe7"/>
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="200" height="300" rx="20" fill="url(#g)"/>
            <g transform="translate(40,30)">
              <ellipse cx="60" cy="30" rx="28" ry="32" fill="#d6c6b4"/>
              <rect x="28" y="70" rx="10" ry="10" width="64" height="110" fill="#e9ddcf"/>
              <path d="M0 180 q60 30 120 0" fill="none" stroke="#e1d2c1" strokeWidth="6" strokeLinecap="round"/>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Choisissez votre style", text: "Sélectionnez haut, bas, chaussures selon vos goûts", icon: "🎨" },
    { title: "Laissez l'IA proposer", text: "Le site cherche les articles parfaits dans les boutiques locales", icon: "🤖" },
    { title: "Commandez ou visitez", text: "Achetez directement ou découvrez la boutique près de chez vous", icon: "🛍️" }
  ];

  return (
    <section className="how container" id="about">
      <h2 className="section-title">Comment ça marche</h2>
      <div className="steps">
        {steps.map((s, i) => (
          <div className="card step" key={i}>
            <div className="step-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Partners() {
  const shops = [
    { name: "Urban Street Casablanca", area: "Maarif", style: "Streetwear" },
    { name: "Urby", area: "Anfa", style: "Chic" },
    { name: "Marwa", area: "Hassan", style: "Casual" },
    { name: "Bul Bul", area: "Gauthier", style: "Local" },
  ];

  return (
    <section className="partners container" id="boutiques">
      <h2 className="section-title">Nos boutiques partenaires</h2>
      <div className="partners-grid">
        {shops.map((s, i) => (
          <article className="card shop" key={i}>
            <div className="shop-header">
              <div className="shop-logo" aria-hidden>🧾</div>
              <div>
                <h3>{s.name}</h3>
                <p className="muted">{s.area} • {s.style}</p>
              </div>
            </div>
            <div className="shop-actions">
              <a className="link" href="#">Voir catalogue</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>StyloCas</strong>
          <p className="muted">La mode locale à portée de clic • Casablanca</p>
        </div>

        <div className="footer-links">
          <a href="#about">À propos</a>
          <a href="#boutiques">Boutiques</a>
          <a href="#">Mentions légales</a>
        </div>

        <div className="socials">
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="TikTok">TikTok</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="page">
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

import { ShieldCheck, Users, Headphones, Wifi, Smartphone } from 'lucide-react';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <div className="hero-pill">
          ✦ TARJETA VISA INTERNACIONAL &amp; PAGOS 24/7
        </div>

        <h1>
          Tu plata rinde más. Tarjeta, pagos y rendimientos sin vueltas.
        </h1>

        <p className="hero-description">
          Pedí tu tarjeta Visa contactless gratis, pagá con QR interoperable en
          cualquier comercio y hacé rendir tus pesos cada día con tasa diaria.
          Todo desde una sola app.
        </p>

        <div className="hero-buttons">
          <button className="btn-accent">Pedir mi Tarjeta Gratis</button>
          <a href="#pagos" className="btn-outline">Ver métodos de pago</a>
        </div>

        <div className="hero-trust">
          <span><Users size={16} /> +3.2M de usuarios</span>
          <span><ShieldCheck size={16} /> Respaldado por Visa</span>
          <span><Headphones size={16} /> Atención 24/7</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="glow-effect"></div>

        <div className="finkett-card">
          <div className="card-top">
            <div className="card-chip"></div>
            <Wifi size={20} className="contactless-icon" />
          </div>
          <div className="card-middle">
            <span>•••• •••• •••• 4829</span>
          </div>
          <div className="card-bottom">
            <span className="card-brand">ATI</span>
            <span className="card-visa">VISA</span>
          </div>
        </div>

        <div className="phone-mockup">
          <div className="phone-header">
            <Smartphone size={14} color="#c4f82a" />
            <span>ATI App</span>
          </div>
          <div className="phone-balance">
            <small>Saldo disponible</small>
            <strong>$ 407.500,50</strong>
            <span className="balance-up">▲ +$ 3.420 hoy</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
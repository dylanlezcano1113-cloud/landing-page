import { CreditCard, Shield, Snowflake, Bell } from 'lucide-react';

function CardsSection() {
  return (
    <section id="tarjetas" className="section-block">
      <div className="section-header-split">
        <div>
          <span className="section-tag">TARJETA ATI VISA</span>
          <h2>Physical Black Contactless &amp; Virtual al instante</h2>
          <p className="section-subtitle">
            Usá tu tarjeta virtual ni bien te registrás y recibí la física sin
            costo. Control total de límites, pausas y alertas desde la app.
          </p>
        </div>
      </div>

      <div className="cards-showcase">
        <div className="showcase-card-box">
          <div className="mini-card-dark">
            <span className="mini-badge">VIRTUAL + FÍSICA</span>
            <div className="mini-card-footer">
              <span>ATI</span>
              <strong className="accent-text">VISA</strong>
            </div>
          </div>
          <p className="showcase-caption">
            Aceptada en millones de comercios físicos y online en todo el mundo.
          </p>
        </div>

        <div className="benefits-grid">
          <div className="feature-item">
            <CreditCard size={20} className="feature-icon" />
            <div>
              <h3>2% Cashback en compras</h3>
              <p>Recuperá un porcentaje en tus consumos diarios directo en tu cuenta.</p>
            </div>
          </div>

          <div className="feature-item">
            <Shield size={20} className="feature-icon" />
            <div>
              <h3>Cero costo de emisión ni mantenimiento</h3>
              <p>Sin cargos ocultos ni letra chica por pedir o usar tu tarjeta.</p>
            </div>
          </div>

          <div className="feature-item">
            <Snowflake size={20} className="feature-icon" />
            <div>
              <h3>Congelá tu tarjeta en 1 toque</h3>
              <p>Pausá o reactivá el uso cuando quieras desde la app sin llamar a nadie.</p>
            </div>
          </div>

          <div className="feature-item">
            <Bell size={20} className="feature-icon" />
            <div>
              <h3>Notificaciones en tiempo real</h3>
              <p>Enterate al instante de cada compra, débito o intento rechazado.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CardsSection;
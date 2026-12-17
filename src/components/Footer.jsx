import { Zap, Smartphone, QrCode } from 'lucide-react';

function Footer({ onOpenModal }) {
  return (
    <footer className="footer-block">
      <div className="footer-cta-box">
        <div>
          <span className="section-tag">EMPEZÁ HOY</span>
          <h2>Descargá ATI y pedí tu tarjeta gratis</h2>
          <p className="section-subtitle">
            Abrí tu cuenta en minutos, pagá con QR o tarjeta y hacé crecer tu saldo.
          </p>
        </div>

        <div className="footer-actions">
          <button type="button" className="btn-accent" onClick={onOpenModal}>
            Pedir mi Tarjeta Gratis
          </button>
          <div className="store-pills">
            <span><Smartphone size={16} /> App Store &amp; Google Play</span>
            <span><QrCode size={16} /> Descarga rápida</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="logo">
          <Zap size={20} color="#c4f82a" fill="#c4f82a" />
          <span>ATI</span>
        </div>

        <p className="footer-legal">
          Proyecto demostrativo de landing page fintech desarrollado con React y Vite. Los datos, tasas y saldos mostrados son ilustrativos.
        </p>

        <span className="footer-copy">© 2026 ATI. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}

export default Footer;
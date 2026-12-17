import { Zap } from 'lucide-react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Zap size={22} color="#c4f82a" fill="#c4f82a" />
        <span>ATI</span>
      </div>

      <ul className="nav-links">
        <li><a href="#tarjetas">Tarjetas</a></li>
        <li><a href="#pagos">Métodos de Pago</a></li>
        <li><a href="#inversiones">Inversiones</a></li>
        <li><a href="#seguridad">Seguridad</a></li>
      </ul>

      <div className="nav-actions">
        <button className="btn-login">Iniciar Sesión</button>
        <button className="btn-accent-sm">Abrir Cuenta Gratis</button>
      </div>
    </nav>
  );
}

export default Navbar;
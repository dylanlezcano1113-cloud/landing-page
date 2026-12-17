import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CardsSection from './components/CardsSection';
import PaymentMethods from './components/PaymentMethods';
import YieldAndSecurity from './components/YieldAndSecurity';
import Footer from './components/Footer';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  const openModal = () => {
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="app-wrapper"
      onClick={(e) => {
        if (e.target.closest('.btn-accent, .btn-accent-sm')) {
          openModal();
        }
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <CardsSection />
        <PaymentMethods />
        <YieldAndSecurity />
      </main>
      <Footer onOpenModal={openModal} />

      {/*solicitud de tarjeta / cuenta */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={closeModal}
              aria-label="Cerrar ventana"
            >
              <X size={20} />
            </button>

            {!submitted ? (
              <>
                <span className="section-tag">SOLICITUD RÁPIDA</span>
                <h3>Pedí tu tarjeta ATI gratis</h3>
                <p className="modal-desc">
                  Dejá tus datos para simular el alta de tu cuenta y tarjeta virtual/física.
                </p>

                <form onSubmit={handleSubmit} className="modal-form">
                  <label>
                    Nombre y apellido
                    <input
                      type="text"
                      placeholder="Ej. Usuario"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </label>

                  <label>
                    Correo electrónico
                    <input
                      type="email"
                      placeholder="Hola1234@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>

                  <button type="submit" className="btn-accent modal-submit">
                    Confirmar solicitud
                  </button>
                </form>
              </>
            ) : (
              <div className="modal-success">
                <CheckCircle2 size={44} color="#c4f82a" />
                <h3>¡Solicitud registrada!</h3>
                <p>
                  Listo, <strong>{fullName}</strong>. Preparamos tu solicitud de prueba para{' '}
                  <strong>{email}</strong>.
                </p>
                <button type="button" className="btn-accent" onClick={closeModal}>
                  Volver a la página
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
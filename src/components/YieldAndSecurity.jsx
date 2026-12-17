import { useState } from 'react';
import { ShieldAlert, Fingerprint, Landmark, Lock, TrendingUp } from 'lucide-react';

function YieldAndSecurity() {
  // Estado para el monto ingresado en el simulador (en pesos)
  const [amount, setAmount] = useState(500000);

  // Tasa nominal anual ilustrativa (19% TNA) 
  const annualRate = 0.19;
  const dailyRate = annualRate / 365;

  const estimatedDaily = Math.round(amount * dailyRate);
  const estimatedMonthly = Math.round(amount * (annualRate / 12));

  const formatMoney = (value) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(value);

  const securityItems = [
    {
      icon: <ShieldAlert size={20} />,
      title: 'Detección de fraude',
      desc: 'Monitoreo inteligente para alertar movimientos inusuales al instante.',
    },
    {
      icon: <Fingerprint size={20} />,
      title: 'Biometría',
      desc: 'Acceso y confirmación de operaciones con huella o reconocimiento facial.',
    },
    {
      icon: <Landmark size={20} />,
      title: 'Marco regulatorio',
      desc: 'Operativa alineada con normativa financiera vigente y resguardo de fondos.',
    },
    {
      icon: <Lock size={20} />,
      title: 'Operaciones encriptadas',
      desc: 'Conexiones seguras y protección de datos sensibles en cada transacción.',
    },
  ];

  return (
    <section id="inversiones" className="section-block">
      <div className="split-two-cols">
        <div id="simulador" className="simulator-card">
          <span className="section-tag">CUENTA REMUNERADA &amp; RENDIMIENTOS</span>
          <h2>Tu plata rinde todos los días</h2>
          <p className="section-subtitle">
            Dejá tu saldo disponible y generá rendimientos diarios sin bloquear tu dinero.
          </p>

          <div className="simulator-box">
            <div className="simulator-top">
              <label htmlFor="monto-range">Monto a simular</label>
              <strong className="simulator-amount">{formatMoney(amount)}</strong>
            </div>

            <input
              id="monto-range"
              type="range"
              min="50000"
              max="5000000"
              step="50000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="range-slider"
            />

            <div className="quick-amounts">
              {[100000, 500000, 1500000, 3000000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`chip-btn ${amount === preset ? 'active' : ''}`}
                  onClick={() => setAmount(preset)}
                >
                  {formatMoney(preset)}
                </button>
              ))}
            </div>

            <div className="simulator-results">
              <div className="result-box">
                <span>Estimado por día</span>
                <strong className="accent-text-solid">+{formatMoney(estimatedDaily)}</strong>
              </div>
              <div className="result-box">
                <span>Estimado por mes</span>
                <strong>+{formatMoney(estimatedMonthly)}</strong>
              </div>
            </div>

            <p className="simulator-disclaimer">
              <TrendingUp size={14} /> Cálculo ilustrativo con TNA estimada del 36% (no constituye asesoramiento financiero).
            </p>
          </div>
        </div>

        <div id="seguridad" className="security-column">
          <span className="section-tag">TRUST &amp; SECURITY</span>
          <h2>Seguridad en cada movimiento</h2>
          <p className="section-subtitle">
            Diseñamos cada capa de protección para que operes con tranquilidad todos los días.
          </p>

          <div className="security-grid">
            {securityItems.map((item) => (
              <div key={item.title} className="security-card">
                <div className="payment-icon-box">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default YieldAndSecurity;
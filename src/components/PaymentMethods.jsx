import { QrCode, ArrowLeftRight, Receipt, Link2 } from 'lucide-react';

function PaymentMethods() {
  const methods = [
    {
      icon: <QrCode size={22} />,
      title: 'QR Interoperable',
      points: [
        'Escaneá cualquier QR al instante',
        'Pagos rápidos en comercios',
        'Acreditación inmediata',
      ],
    },
    {
      icon: <ArrowLeftRight size={22} />,
      title: 'Transferencias 24/7',
      points: [
        'CBU / CVU y alias propio',
        'Envíos sin comisión a cualquier banco',
        'Disponibles todos los días a toda hora',
      ],
    },
    {
      icon: <Receipt size={22} />,
      title: 'Pago de Servicios y Recargas',
      points: [
        'Luz, gas, internet y telefonía',
        'Recarga de transporte y celular',
        'Comprobantes guardados en la app',
      ],
    },
    {
      icon: <Link2 size={22} />,
      title: 'Link de Pago para Emprendedores',
      points: [
        'Cobrales a tus clientes por chat o redes',
        'Sin necesidad de posnet físico',
        'Disponibilidad rápida de tus cobros',
      ],
    },
  ];

  return (
    <section id="pagos" className="section-block section-alt">
      <div className="section-header-center">
        <span className="section-tag">MÉTODOS DE PAGO INTEROPERABLES</span>
        <h2>Pagá, transferí y cobrá al instante</h2>
        <p className="section-subtitle">
          Todo lo que necesitás para mover tu plata o cobrarle a tus clientes sin fricciones.
        </p>
      </div>

      <div className="payments-grid">
        {methods.map((item) => (
          <article key={item.title} className="payment-card">
            <div className="payment-icon-box">{item.icon}</div>
            <h3>{item.title}</h3>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PaymentMethods;
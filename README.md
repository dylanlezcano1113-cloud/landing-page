# ATI — Landing Page Fintech

Landing page moderna para una billetera virtual y tarjeta financiera (**ATI**), desarrollada con **React** y **Vite**. Pensada como proyecto de portafolio frontend con diseño oscuro responsivo, componentes modulares, simulador interactivo de rendimientos y modal de solicitud de cuenta/tarjeta.

**Demo en vivo (GitHub Pages):** [https://dylanlezcano1113-cloud.github.io/landing-page/](https://dylanlezcano1113-cloud.github.io/landing-page/)

## Funcionalidades

- **Barra de navegación fija (`Navbar`):** Enlaces internos suaves hacia cada sección y botones de acción.
- **Portada (`Hero`):** Propuesta de valor, tarjeta visual estilizada con CSS y vista previa del saldo en la app.
- **Sección de tarjetas (`CardsSection`):** Presentación de tarjeta virtual y física contactless junto a sus beneficios principales.
- **Métodos de pago (`PaymentMethods`):** Grilla responsiva con tarjetas informativas (QR interoperable, transferencias 24/7, pago de servicios y link de pago).
- **Simulador de rendimientos y seguridad (`YieldAndSecurity`):**
  - Simulador interactivo con control deslizante (`range`) y montos predefinidos para estimar rendimientos diarios y mensuales.
  - Grilla de pilares de seguridad (detección de fraude, biometría, marco regulatorio y encriptación).
- **Modal de solicitud rápida (`App`):** Formulario controlado para simular el alta de cuenta y tarjeta con pantalla de confirmación.

## Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/) 8
- [Lucide React](https://lucide.dev/) para iconografía
- CSS3 (Grid, Flexbox, variables CSS y diseño responsivo)
- [Oxlint](https://oxc.rs/) para linting
- [gh-pages](https://github.com/tschaub/gh-pages) para despliegue en GitHub Pages

## Estructura del proyecto

```text
├── public/
├── src/
│   ├── components/
│   │   ├── CardsSection.jsx      # Sección de tarjetas y beneficios
│   │   ├── Footer.jsx            # Llamado a la acción y pie de página
│   │   ├── Hero.jsx              # Portada principal con mockup visual
│   │   ├── Navbar.jsx            # Navegación superior
│   │   ├── PaymentMethods.jsx    # Métodos de pago interoperables
│   │   └── YieldAndSecurity.jsx  # Simulador de rendimientos y seguridad
│   ├── App.css                   # Estilos generales y responsivos
│   ├── App.jsx                   # Composición principal y modal de solicitud
│   ├── index.css                 # Variables CSS y estilos base
│   └── main.jsx                  # Punto de entrada de React
├── index.html
├── package.json
└── vite.config.js
```

## Cómo ejecutarlo localmente

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/dylanlezcano1113-cloud/landing-page.git
   cd landing-page
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Otros scripts disponibles:
   - `npm run build`: genera el build de producción en `dist/`.
   - `npm run lint`: ejecuta Oxlint sobre el código fuente.
   - `npm run preview`: previsualiza el build de producción localmente.
   - `npm run deploy`: compila el proyecto y lo publica en la rama `gh-pages` para GitHub Pages.

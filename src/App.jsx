const whatsappNumber = '543515439985'
const whatsappMessage = encodeURIComponent(
  'Hola Guadalupe, me gustaria recibir asesoramiento inmobiliario personalizado.',
)
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

const services = [
  {
    title: 'Compra de propiedades',
    description:
      'Busqueda estrategica de oportunidades y analisis de cada opcion para que tomes decisiones seguras.',
  },
  {
    title: 'Venta de inmuebles',
    description:
      'Plan comercial profesional, posicionamiento adecuado y negociacion enfocada en maximizar el valor.',
  },
  {
    title: 'Alquileres',
    description:
      'Gestion integral para propietarios e inquilinos, con procesos claros, agiles y ordenados.',
  },
  {
    title: 'Tasaciones',
    description:
      'Valoraciones basadas en mercado real y criterios tecnicos para definir precios competitivos.',
  },
  {
    title: 'Asesoramiento personalizado',
    description:
      'Acompanamiento uno a uno segun tus objetivos, etapa financiera y tiempos de operacion.',
  },
  {
    title: 'Publicacion y promocion',
    description:
      'Difusion con enfoque comercial en canales digitales para generar consultas calificadas.',
  },
]

const benefits = [
  'Atencion personalizada en cada etapa',
  'Acompanamiento de principio a fin',
  'Confianza, claridad y transparencia',
  'Respuesta rapida por WhatsApp',
  'Conocimiento actualizado del mercado',
  'Gestion profesional orientada a resultados',
]

function IconBuilding() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M4 21h16M6 21V7l6-4 6 4v14M9 11h.01M9 14h.01M9 17h.01M15 11h.01M15 14h.01M15 17h.01" />
    </svg>
  )
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon icon-check">
      <path d="M20 7 10 17l-5-5" />
    </svg>
  )
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M20.5 3.5A11.7 11.7 0 0 0 2.7 18.1L2 22l4-1a11.7 11.7 0 1 0 14.5-17.5Zm-8.8 17A9.4 9.4 0 0 1 7 19.3l-.3-.2-2.4.6.6-2.3-.2-.4a9.5 9.5 0 1 1 7 3.5Zm5.2-6.8c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.1-.4.2-.7 0a7.8 7.8 0 0 1-3.8-3.3c-.2-.3 0-.5.1-.7l.5-.6c.1-.2.2-.4 0-.6l-1-2.3c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.1 3.1a10.8 10.8 0 0 0 4.1 4.1c2.4 1.1 2.4.7 2.8.7.4 0 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.4-.2-.7-.4Z" />
    </svg>
  )
}

export default function App() {
  return (
    <div className="page" id="inicio">
      <header className="topbar">
        <div className="container nav-wrap">
          <a href="#inicio" className="brand">
            <span className="brand-line" />
            <span>Guadalupe Aybar</span>
          </a>
          <nav className="nav-links" aria-label="Navegacion principal">
            <a href="#sobre-mi">Sobre mi</a>
            <a href="#servicios">Servicios</a>
            <a href="#beneficios">Por que elegirme</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a href={whatsappUrl} className="btn btn-nav" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy reveal-up">
            <p className="kicker">SERVICIOS INMOBILIARIOS</p>
            <h1>Guadalupe Aybar</h1>
            <h2>
              Asesoramiento inmobiliario personalizado para comprar, vender y alquilar con
              confianza.
            </h2>
            <p>
              Te acompano con una mirada profesional y cercana para que cada decision sea clara,
              segura y alineada a tus objetivos.
            </p>
            <div className="hero-actions">
              <a href={whatsappUrl} className="btn btn-primary" target="_blank" rel="noreferrer">
                <IconWhatsApp />
                Contactar por WhatsApp
              </a>
              <a href="#servicios" className="btn btn-ghost">
                Ver servicios
              </a>
            </div>
          </div>
          <div className="hero-card reveal-up-delay">
            <div className="hero-image" role="img" aria-label="Arquitectura moderna residencial" />
            <div className="hero-card-content">
              <IconBuilding />
              <div>
                <h3>Gestion inmobiliaria premium</h3>
                <p>Compra, venta y alquiler con estrategia, respaldo y comunicacion constante.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main>
        <section className="section" id="sobre-mi">
          <div className="container split">
            <div>
              <p className="section-tag">SOBRE MI</p>
              <h3 className="section-title">Cercania humana con enfoque profesional</h3>
            </div>
            <p className="section-text">
              Soy Guadalupe Aybar y trabajo para que cada operacion inmobiliaria sea simple,
              transparente y bien acompanada. Mi compromiso es escuchar lo que necesitas,
              asesorarte con claridad y estar presente en cada paso, desde la primera consulta hasta
              el cierre final.
            </p>
          </div>
        </section>

        <section className="section section-soft" id="servicios">
          <div className="container">
            <p className="section-tag">SERVICIOS</p>
            <h3 className="section-title">Soluciones inmobiliarias a medida</h3>
            <div className="cards-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <IconBuilding />
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="beneficios">
          <div className="container">
            <p className="section-tag">POR QUE ELEGIRME</p>
            <h3 className="section-title">Una experiencia confiable y orientada a resultados</h3>
            <div className="benefits-grid">
              {benefits.map((item) => (
                <div className="benefit-item" key={item}>
                  <IconCheck />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta" id="contacto">
          <div className="container cta-wrap">
            <h3>Empecemos hoy tu proxima operacion inmobiliaria</h3>
            <p>
              Escribime para una consulta, una tasacion o para encontrar la propiedad ideal para vos.
            </p>
            <a href={whatsappUrl} className="btn btn-primary btn-cta" target="_blank" rel="noreferrer">
              <IconWhatsApp />
              Hablar por WhatsApp al 3515439985
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h4>Guadalupe Aybar</h4>
            <p>Asesora inmobiliaria</p>
          </div>
          <div>
            <a href={`tel:3515439985`} className="footer-link">
              Telefono: 3515439985
            </a>
            <a href={whatsappUrl} className="footer-link" target="_blank" rel="noreferrer">
              WhatsApp directo
            </a>
          </div>
          <p className="footer-copy">
            Atencion profesional, cercana y enfocada en que logres tus objetivos inmobiliarios con
            seguridad.
          </p>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');

        :root {
          --bg: #f6f6f4;
          --surface: #ffffff;
          --surface-alt: #f0f1f4;
          --text: #1a1c1f;
          --muted: #5f6670;
          --line: #d7dce2;
          --deep: #0f1f2f;
          --deep-2: #1c3146;
          --gold: #b9925a;
          --radius: 18px;
          --shadow: 0 14px 35px rgba(15, 31, 47, 0.15);
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: 'Manrope', sans-serif;
          background: radial-gradient(circle at 8% 0%, #ffffff 0%, var(--bg) 35%, #ebedf0 100%);
          color: var(--text);
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .page {
          min-height: 100vh;
        }

        .container {
          width: min(1120px, calc(100% - 2.4rem));
          margin: 0 auto;
        }

        .topbar {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(246, 246, 244, 0.86);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(215, 220, 226, 0.8);
        }

        .nav-wrap {
          min-height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.2rem;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .brand-line {
          width: 24px;
          height: 2px;
          background: var(--gold);
        }

        .nav-links {
          display: inline-flex;
          align-items: center;
          gap: 1.2rem;
          color: var(--muted);
          font-size: 0.95rem;
        }

        .nav-links a {
          position: relative;
          transition: color 0.2s ease;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 100%;
          height: 1px;
          background: var(--deep);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.24s ease;
        }

        .nav-links a:hover {
          color: var(--deep);
        }

        .nav-links a:hover::after {
          transform-origin: left;
          transform: scaleX(1);
        }

        .hero {
          position: relative;
          overflow: hidden;
          padding: 6rem 0 4.2rem;
        }

        .hero-backdrop {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 75% 20%, rgba(185, 146, 90, 0.2), transparent 36%),
            radial-gradient(circle at 20% 78%, rgba(28, 49, 70, 0.22), transparent 42%);
          pointer-events: none;
        }

        .hero-grid {
          position: relative;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2rem;
          align-items: center;
        }

        .kicker {
          color: var(--gold);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          margin-bottom: 0.9rem;
        }

        h1,
        h2,
        h3,
        h4 {
          margin: 0;
          font-family: 'Playfair Display', serif;
          line-height: 1.15;
        }

        h1 {
          font-size: clamp(2.2rem, 5.4vw, 4rem);
        }

        h2 {
          font-family: 'Manrope', sans-serif;
          font-size: clamp(1.15rem, 2.6vw, 1.72rem);
          max-width: 640px;
          margin-top: 1rem;
          color: #2b3036;
          line-height: 1.35;
          font-weight: 600;
        }

        .hero-copy p {
          margin-top: 1.15rem;
          color: var(--muted);
          line-height: 1.7;
          max-width: 620px;
        }

        .hero-actions {
          margin-top: 1.6rem;
          display: flex;
          gap: 0.9rem;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          border-radius: 999px;
          border: 1px solid transparent;
          padding: 0.78rem 1.35rem;
          font-weight: 700;
          font-size: 0.95rem;
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
          white-space: nowrap;
        }

        .btn:hover {
          transform: translateY(-2px);
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--deep) 0%, var(--deep-2) 100%);
          color: #ffffff;
          box-shadow: 0 10px 22px rgba(15, 31, 47, 0.28);
        }

        .btn-primary:hover {
          box-shadow: 0 14px 28px rgba(15, 31, 47, 0.34);
        }

        .btn-ghost {
          border-color: var(--line);
          color: var(--deep);
          background: rgba(255, 255, 255, 0.65);
        }

        .btn-ghost:hover {
          background: #ffffff;
        }

        .btn-nav {
          background: #ffffff;
          border-color: var(--line);
          color: var(--deep);
          padding-inline: 1rem;
        }

        .hero-card {
          background: linear-gradient(145deg, #ffffff 0%, #f4f6f9 100%);
          border: 1px solid var(--line);
          border-radius: var(--radius);
          overflow: hidden;
          box-shadow: var(--shadow);
        }

        .hero-image {
          min-height: 320px;
          background:
            linear-gradient(to bottom, rgba(15, 31, 47, 0.12), rgba(15, 31, 47, 0.42)),
            url('https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80') center/cover;
        }

        .hero-card-content {
          padding: 1.2rem 1.2rem 1.35rem;
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .hero-card-content h3 {
          font-size: 1.24rem;
        }

        .hero-card-content p {
          margin: 0.4rem 0 0;
          color: var(--muted);
          line-height: 1.55;
        }

        .section {
          padding: 4.5rem 0;
        }

        .section-soft {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.7) 0%, rgba(240, 241, 244, 0.82) 100%);
          border-top: 1px solid rgba(215, 220, 226, 0.6);
          border-bottom: 1px solid rgba(215, 220, 226, 0.6);
        }

        .split {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 2rem;
          align-items: center;
        }

        .section-tag {
          margin: 0;
          color: var(--gold);
          letter-spacing: 0.18em;
          font-size: 0.78rem;
          font-weight: 700;
        }

        .section-title {
          margin-top: 0.85rem;
          font-size: clamp(1.7rem, 4.1vw, 2.5rem);
          max-width: 760px;
        }

        .section-text {
          color: #424a54;
          line-height: 1.85;
          margin: 0;
          font-size: 1.02rem;
        }

        .cards-grid {
          margin-top: 1.9rem;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }

        .service-card {
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 1.15rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 22px rgba(15, 31, 47, 0.1);
        }

        .service-card h4 {
          margin-top: 0.85rem;
          font-size: 1.15rem;
        }

        .service-card p {
          margin-top: 0.55rem;
          color: var(--muted);
          line-height: 1.65;
        }

        .benefits-grid {
          margin-top: 1.7rem;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.9rem;
        }

        .benefit-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: 12px;
          padding: 0.95rem 1rem;
        }

        .benefit-item p {
          margin: 0;
          line-height: 1.5;
        }

        .cta {
          padding-top: 1rem;
        }

        .cta-wrap {
          border-radius: 20px;
          padding: clamp(1.5rem, 4vw, 2.6rem);
          background:
            linear-gradient(150deg, rgba(15, 31, 47, 0.98), rgba(28, 49, 70, 0.96)),
            radial-gradient(circle at 10% 10%, rgba(185, 146, 90, 0.3), transparent 40%);
          color: #ffffff;
          text-align: center;
          box-shadow: var(--shadow);
        }

        .cta-wrap h3 {
          font-size: clamp(1.6rem, 4vw, 2.4rem);
        }

        .cta-wrap p {
          margin: 0.9rem auto 0;
          line-height: 1.7;
          max-width: 670px;
          color: rgba(255, 255, 255, 0.82);
        }

        .btn-cta {
          margin-top: 1.4rem;
          background: #ffffff;
          color: var(--deep);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
        }

        .footer {
          margin-top: 4.5rem;
          padding: 2rem 0 2.4rem;
          border-top: 1px solid rgba(215, 220, 226, 0.9);
          background: #f8f8f6;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr auto 1.2fr;
          gap: 1rem;
          align-items: center;
        }

        .footer h4 {
          font-size: 1.4rem;
        }

        .footer p {
          margin: 0.35rem 0 0;
          color: var(--muted);
        }

        .footer-link {
          display: block;
          color: var(--deep);
          margin: 0.22rem 0;
          font-weight: 600;
        }

        .footer-copy {
          text-align: right;
          margin: 0;
          line-height: 1.6;
        }

        .icon {
          width: 1.1rem;
          height: 1.1rem;
          flex: 0 0 auto;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .icon-check {
          color: var(--gold);
        }

        .reveal-up,
        .reveal-up-delay {
          opacity: 0;
          transform: translateY(22px);
          animation: reveal-up 0.65s ease forwards;
        }

        .reveal-up-delay {
          animation-delay: 0.15s;
        }

        @keyframes reveal-up {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 1024px) {
          .hero-grid,
          .split,
          .footer-grid {
            grid-template-columns: 1fr;
          }

          .footer-copy {
            text-align: left;
          }

          .cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 760px) {
          .topbar {
            position: static;
          }

          .nav-wrap {
            min-height: auto;
            padding: 0.9rem 0;
            flex-wrap: wrap;
          }

          .nav-links {
            order: 3;
            width: 100%;
            justify-content: space-between;
            padding-top: 0.4rem;
            border-top: 1px solid rgba(215, 220, 226, 0.8);
          }

          .hero {
            padding-top: 3rem;
          }

          .hero-image {
            min-height: 250px;
          }

          .cards-grid,
          .benefits-grid {
            grid-template-columns: 1fr;
          }

          .btn,
          .btn-primary,
          .btn-ghost,
          .btn-cta {
            width: 100%;
          }

          .hero-actions {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}

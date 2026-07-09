const rooms = [
  {
    title: 'Hab. Deluxe',
    description: 'Amplias habitaciones con balcón privado, cama king size y vista al valle.',
    price: 'Desde $180 / noche',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Suite Familiar',
    description: 'Ideal para viajes con niños, con sala de estar y dos habitaciones separadas.',
    price: 'Desde $240 / noche',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=300&q=80',
  },
  {
    title: 'Suite Romance',
    description: 'Ambiente íntimo con jacuzzi, decoración elegante y cenas especiales.',
    price: 'Desde $260 / noche',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=300&q=80',
  },
];

const services = [
  {
    title: 'Restaurante',
    text: 'Platos tradicionales y opciones internacionales preparados con ingredientes locales.',
  },
  {
    title: 'Spa y relajación',
    text: 'Tratamientos, sauna y masajes para renovar cuerpo y mente.',
  },
  {
    title: 'Excursiones',
    text: 'Guías locales para senderismo, miradores y rutas culturales.',
  },
  {
    title: 'Eventos',
    text: 'Salones ideales para bodas, reuniones y celebraciones especiales.',
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="hero">
        <nav className="nav">
          <a className="brand" href="#">Hotel Andino</a>
          <div className="nav-links">
            <a href="#habitaciones">Habitaciones</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Escapa del estrés y conecta con la naturaleza</p>
          <h1>Una estancia acogedora con vistas que te dejan sin aliento.</h1>
          <p className="hero-text">
            Disfruta de habitaciones cuidadosamente diseñadas, gastronomía local y un entorno
            perfecto para relajarte o explorar.
          </p>
          <a className="btn btn-primary" href="#contacto">
            Reservar ahora
          </a>
        </div>
      </header>

      <section className="section intro">
        <div>
          <p className="eyebrow">Sobre nosotros</p>
          <h2>Un refugio de tranquilidad en medio de las montañas.</h2>
          <p>
            En Hotel Andino combinamos comodidad, hospitalidad y una ubicación estratégica para
            que cada visita sea memorable. Ya sea una escapada romántica o unas vacaciones en
            familia, nuestro equipo te recibirá con calidez.
          </p>
        </div>
        <div className="highlight-card">
          <h3>Incluido en tu estadía</h3>
          <ul>
            <li>Desayuno buffet diario</li>
            <li>Wi‑Fi gratuito</li>
            <li>Parqueo privado</li>
            <li>Servicio de lavandería</li>
          </ul>
        </div>
      </section>

      <section id="habitaciones" className="section">
        <div className="section-heading">
          <p className="eyebrow">Habitaciones</p>
          <h2>Espacios pensados para tu confort</h2>
        </div>
        <div className="cards">
          {rooms.map((room) => (
            <article key={room.title} className="card room-card">
              <img className="room-image" src={room.image} alt={room.title} />
              <div className="room-content">
                <h3>{room.title}</h3>
                <p>{room.description}</p>
                <span>{room.price}</span>
              </div>
              <a className="btn btn-primary room-btn" href="#contacto">
                Reservar
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="servicios" className="section services">
        <div className="section-heading">
          <p className="eyebrow">Servicios</p>
          <h2>Todo lo que necesitas para disfrutar al máximo</h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="section contact">
        <div>
          <p className="eyebrow">Reserva tu próxima escapada</p>
          <h2>¿Listo para vivir una experiencia única?</h2>
          <p>Escríbenos y te ayudaremos a encontrar la mejor opción para tus fechas.</p>
        </div>
        <a className="btn btn-secondary" href="mailto:reservas@hotelandino.com">
          reservas@hotelandino.com
        </a>
      </section>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>Hotel Andino</h3>
            <p>
              Un refugio de tranquilidad en plena naturaleza, diseñado para ofrecer comodidad,
              hospitalidad y experiencias memorables.
            </p>
          </div>

          <div className="footer-column">
            <h4>Navegación</h4>
            <ul className="footer-list">
              <li><a href="#">Inicio</a></li>
              <li><a href="#habitaciones">Habitaciones</a></li>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Atención al cliente</h4>
            <ul className="footer-list">
              <li><a href="mailto:reclamaciones@hotelandino.com">Libro de reclamaciones</a></li>
              <li><a href="mailto:reservas@hotelandino.com">Reservas</a></li>
              <li><a href="tel:+51999999999">+51 999 999 999</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Información de la empresa</h4>
            <ul className="footer-list">
              <li>Av. Principal 123, Cusco</li>
              <li>Perú</li>
              <li>info@hotelandino.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Hotel Andino. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  );
}

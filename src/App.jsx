const menuItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'contacto', label: 'Contacto' }
]

const cards = [
  {
    title: 'Backend',
    text: 'Java, Spring Boot, APIs, integración, bases de datos y arquitectura.'
  },
  {
    title: 'Cloud & Infra',
    text: 'Docker, Kubernetes, despliegues sencillos y automatización.'
  },
  {
    title: 'Aprendiendo frontend',
    text: 'Landing mínima para presentar perfil, dominio y proyectos.'
  }
]

export default function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">Raurion</div>
        <div className="role">Backend developer</div>

        <nav className="nav">
          {menuItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <main className="content">
        <section id="inicio" className="hero section">
          <p className="eyebrow">Landing page</p>
          <h1>Raurion</h1>
          <p className="lead">
            Espacio personal para presentar mi perfil técnico, algunos proyectos y
            futuros experimentos.
          </p>

          <div className="cta-row">
            <a className="button primary" href="#proyectos">Ver placeholders</a>
            <a className="button" href="#contacto">Contacto</a>
          </div>
        </section>

        <section id="sobre-mi" className="section">
          <h2>Sobre mí</h2>
          <p>
            Desarrollador orientado a backend. Esta web está pensada como portada
            mínima para mi dominio y como base para ir ampliándola poco a poco.
          </p>
        </section>

        <section id="proyectos" className="section">
          <h2>Proyectos</h2>
          <div className="card-grid">
            {cards.map((card) => (
              <article key={card.title} className="card">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="section">
          <h2>Stack</h2>
          <div className="tag-list">
            <span>Java</span>
            <span>Spring Boot</span>
            <span>PostgreSQL</span>
            <span>Docker</span>
            <span>Kubernetes</span>
            <span>React</span>
          </div>
        </section>

        <section id="contacto" className="section">
          <h2>Contacto</h2>
          <p>
            Placeholder para GitHub, LinkedIn, correo o formulario simple más adelante.
          </p>
        </section>
      </main>
    </div>
  )
}

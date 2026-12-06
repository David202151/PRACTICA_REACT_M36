import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Home() {
  useEffect(() => {
    document.title = 'Encuentro Abierto | Conferencia de accesibilidad web'
  }, [])

  return (
    <main className="site-main" id="contenido-principal" tabIndex={-1}>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero__content">
          <p className="hero__eyebrow">Conferencia de accesibilidad web</p>
          <h1 className="hero__title" id="hero-title">Una web que funciona para todas las personas</h1>
          <p className="hero__description">Un día para compartir ideas, herramientas y experiencias que hacen de internet un espacio más inclusivo.</p>
          <a className="button" href="#programa">Descubre el programa</a>
        </div>
        <div className="hero__event-card" role="note" aria-label="Detalles del evento">
          <p className="hero__event-label">Próximo encuentro</p>
          <p className="hero__event-date"><time dateTime="2025-10-16">16 de octubre</time></p>
          <p className="hero__event-detail">10:00–17:00 · Presencial y en línea<br />Centro Cultural La Estación</p>
        </div>
      </section>

      <figure className="feature-media">
        <img src="/assets/hero-accesibilidad.svg" alt="Ilustración de tres personas reunidas: una usuaria de silla de ruedas, una intérprete de lengua de señas con los brazos en alto y una persona con bastón." width="640" height="480" />
        <figcaption className="media__caption">Diversas formas de participar y comunicarse en un mismo espacio.</figcaption>
      </figure>

      <div className="content-layout">
        <div className="content-layout__main">
          <section className="content-section" id="sobre" aria-labelledby="sobre-title">
            <h2 className="content-section__title" id="sobre-title">Diseñar sin barreras</h2>
            <p className="content-section__text">Encuentro Abierto reúne a profesionales del diseño, desarrollo y contenidos para explorar cómo crear experiencias digitales accesibles desde el inicio. La jornada combina charlas breves, ejemplos prácticos y conversación entre comunidades.</p>
          </section>

          <section className="content-section" role="region" aria-labelledby="temas-title">
            <h2 className="content-section__title" id="temas-title">Temas para construir una web inclusiva</h2>
            <ul className="topic-list">
              <li className="topic-list__item">Semántica y estructura HTML</li>
              <li className="topic-list__item">Contraste, color y legibilidad</li>
              <li className="topic-list__item">Navegación con teclado</li>
              <li className="topic-list__item">Pruebas con tecnologías de apoyo</li>
            </ul>
          </section>

          <section className="content-section" id="programa" aria-labelledby="programa-title">
            <h2 className="content-section__title" id="programa-title">Programa del día</h2>
            <ol className="schedule">
              <li className="schedule__item">
                <time className="schedule__time" dateTime="10:00">10:00</time>
                <p className="schedule__description"><strong>Bienvenida:</strong> accesibilidad como parte del proceso de diseño.</p>
              </li>
              <li className="schedule__item">
                <time className="schedule__time" dateTime="11:00">11:00</time>
                <p className="schedule__description"><strong>Charla:</strong> patrones accesibles para interfaces cotidianas.</p>
              </li>
              <li className="schedule__item">
                <time className="schedule__time" dateTime="13:00">13:00</time>
                <p className="schedule__description"><strong>Taller:</strong> auditoría práctica de una página web.</p>
              </li>
              <li className="schedule__item">
                <time className="schedule__time" dateTime="15:30">15:30</time>
                <p className="schedule__description"><strong>Conversatorio:</strong> experiencias y próximos pasos.</p>
              </li>
            </ol>
            <figure className="media">
              <img src="/assets/taller-auditoria.svg" alt="Ilustración de una computadora portátil con una lista de comprobación y una lupa, símbolo de una auditoría de accesibilidad." width="640" height="400" />
              <figcaption className="media__caption">En el taller revisaremos páginas reales con herramientas y pruebas manuales.</figcaption>
            </figure>
          </section>

          <section className="content-section" id="idiomas" aria-labelledby="idiomas-title">
            <h2 className="content-section__title" id="idiomas-title">Un mismo mensaje en varios idiomas</h2>
            <p className="content-section__text">La accesibilidad también es lingüística: cada fragmento de texto debe declarar su idioma para que los lectores de pantalla lo pronuncien correctamente. Este es el principio del W3C en su versión original:</p>
            <blockquote className="quote" lang="en" cite="https://www.w3.org/WAI/fundamentals/accessibility-intro/">
              <p>“The Web is fundamentally designed to work for all people, whatever their hardware, software, language, location, or ability.”</p>
              <footer>— <cite>W3C Web Accessibility Initiative</cite></footer>
            </blockquote>
            <p className="quote__translation" lang="es">Traducción al español: «La Web está diseñada fundamentalmente para funcionar para todas las personas, sea cual sea su hardware, software, idioma, ubicación o capacidad».</p>
          </section>
        </div>

        <aside className="info-aside" id="accesibilidad" aria-labelledby="accesibilidad-title">
          <h2 className="info-aside__title" id="accesibilidad-title">Tu participación importa</h2>
          <p className="content-section__text">Queremos que la experiencia sea accesible antes, durante y después del evento.</p>
          <ul className="info-aside__list">
            <li>Espacio con acceso para silla de ruedas.</li>
            <li>Interpretación en lengua de señas.</li>
            <li>Subtítulos en todas las sesiones en línea.</li>
            <li>Materiales disponibles en formato digital accesible.</li>
          </ul>
          <Link className="info-aside__contact" to="/contacto" aria-label="Solicita un ajuste de accesibilidad en la página de contacto">Solicita un ajuste de accesibilidad</Link>
        </aside>
      </div>
    </main>
  )
}

export default Home

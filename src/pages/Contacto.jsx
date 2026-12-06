import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Contacto() {
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    document.title = 'Contacto | Encuentro Abierto'
  }, [])

  function manejarEnvio(e) {
    e.preventDefault()
    setEnviado(true)
    e.currentTarget.reset()
  }

  return (
    <main className="site-main" id="contenido-principal" tabIndex={-1}>
      <section className="page-intro" aria-labelledby="contacto-title">
        <p className="hero__eyebrow">Contacto</p>
        <h1 className="page-intro__title" id="contacto-title">Hablemos de accesibilidad</h1>
        <p className="page-intro__text">Escríbenos para inscribirte, pedir un ajuste de accesibilidad o resolver cualquier duda sobre el evento. Respondemos en un plazo máximo de tres días hábiles.</p>
      </section>

      <div className="contact-layout">
        <section className="form-card" aria-labelledby="form-title">
          <h2 className="form-card__title" id="form-title">Formulario de contacto</h2>
          <p className="form-intro">Los campos marcados con <span className="required" aria-hidden="true">*</span> son obligatorios.</p>

          <form className="contact-form" action="#" method="post" aria-labelledby="form-title" onSubmit={manejarEnvio}>
            <div className="form-field">
              <label htmlFor="nombre">Nombre completo <span className="required" aria-hidden="true">*</span></label>
              <input id="nombre" name="nombre" type="text" autoComplete="name" required />
            </div>

            <div className="form-field">
              <label htmlFor="email">Correo electrónico <span className="required" aria-hidden="true">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" aria-describedby="email-ayuda" required />
              <p className="form-hint" id="email-ayuda">Te responderemos a esta dirección. No compartimos tu correo con terceros.</p>
            </div>

            <div className="form-field">
              <label htmlFor="telefono">Teléfono <span className="form-optional">(opcional)</span></label>
              <input id="telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" />
            </div>

            <fieldset className="form-fieldset">
              <legend>Cómo prefieres que te contactemos</legend>
              <div className="option">
                <input type="radio" id="pref-email" name="preferencia" value="correo" defaultChecked />
                <label htmlFor="pref-email">Por correo electrónico</label>
              </div>
              <div className="option">
                <input type="radio" id="pref-telefono" name="preferencia" value="telefono" />
                <label htmlFor="pref-telefono">Por teléfono</label>
              </div>
              <div className="option">
                <input type="radio" id="pref-senas" name="preferencia" value="videollamada" />
                <label htmlFor="pref-senas">Por videollamada con intérprete de lengua de señas</label>
              </div>
            </fieldset>

            <div className="form-field">
              <label htmlFor="motivo">Motivo del mensaje <span className="required" aria-hidden="true">*</span></label>
              <select id="motivo" name="motivo" required defaultValue="">
                <option value="">Selecciona una opción</option>
                <option value="inscripcion">Inscripción al evento</option>
                <option value="ajuste">Ajuste de accesibilidad</option>
                <option value="prensa">Prensa y colaboraciones</option>
                <option value="otra">Otra consulta</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="mensaje">Mensaje <span className="required" aria-hidden="true">*</span></label>
              <textarea id="mensaje" name="mensaje" rows="5" aria-describedby="mensaje-ayuda" required></textarea>
              <p className="form-hint" id="mensaje-ayuda">Cuéntanos qué necesitas y si requieres algún apoyo adicional para participar.</p>
            </div>

            <div className="form-field option">
              <input type="checkbox" id="material-accesible" name="material-accesible" />
              <label htmlFor="material-accesible">Necesito los materiales en un formato accesible, como lectura fácil o texto ampliado.</label>
            </div>

            <button className="button" type="submit">Enviar mensaje</button>
          </form>

          {enviado && (
            <p className="form-success" role="status">Gracias por escribirnos. Te responderemos en un máximo de tres días hábiles.</p>
          )}
        </section>

        <aside className="info-aside contact-aside" role="region" aria-labelledby="datos-title">
          <h2 className="info-aside__title" id="datos-title">Datos de contacto</h2>
          <address className="contact-address">
            <a href="mailto:hola@encuentroabierto.example">hola@encuentroabierto.example</a><br />
            <a href="tel:+5035512345678">+503 55 1234 5678</a>
          </address>
          <figure className="media">
            <img src="/assets/lengua-senas.svg" alt="Ilustración de dos manos comunicándose con gestos de lengua de señas frente a un globo de diálogo." width="640" height="360" />
            <figcaption className="media__caption">En todas las sesiones contamos con intérpretes de lengua de señas.</figcaption>
          </figure>
          <p className="notice" role="note">Usamos tus datos únicamente para gestionar tu mensaje y, si lo autorizas, para enviarte información del evento.</p>
          <Link className="info-aside__contact" to="/">Volver a la conferencia</Link>
        </aside>
      </div>
    </main>
  )
}

export default Contacto

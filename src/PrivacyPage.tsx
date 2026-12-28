import { formatDate } from './releases.ts'
import { PRIVACY_UPDATED, SITE_NAME } from './seo.ts'
import { CONTACT_EMAIL, ExternalLink } from './SiteFooter.tsx'

export function PrivacyPage() {
  const contactLink = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

  return (
    <main className="page privacy">
      <a className="back-link" href="/">
        {SITE_NAME}: índice alfabético
      </a>
      <h1 className="site-title">Privacidad</h1>
      <p className="site-intro">
        Actualizado el <time dateTime={PRIVACY_UPDATED}>{formatDate(PRIVACY_UPDATED)}</time>
      </p>

      <h2>En pocas palabras</h2>
      <ul>
        <li>El sitio no tiene cuentas ni publicidad, y no vende datos.</li>
        <li>Mide las visitas con Vercel Analytics, que no usa cookies, y con Google Analytics, que sí las usa.</li>
        <li>
          En el Espacio Económico Europeo, el Reino Unido y Suiza, Google Analytics solo se carga si usted lo permite.
        </li>
      </ul>

      <h2>Responsable</h2>
      <p>
        Adrián Steinsleger, creador de {SITE_NAME}. Para cualquier consulta sobre sus datos, escriba a {contactLink}.
      </p>

      <h2>Qué guarda su navegador</h2>
      <dl>
        <dt>El tono elegido</dt>
        <dd>
          El último que usted eligió para cada tema, para mostrarlo cuando vuelva. Queda hasta que usted borre los datos
          del sitio. No requiere permiso porque es parte de una función que usted usa.
        </dd>
        <dt>Su elección sobre las cookies</dt>
        <dd>Solo si se le preguntó. Dura 6 meses y después el sitio vuelve a preguntar.</dd>
        <dt>
          Las cookies <code>_ga</code> y <code>_ga_*</code>
        </dt>
        <dd>
          Las crea Google Analytics para distinguir visitantes y sesiones. Vencen 6 meses después de su última visita. Si
          usted retira el permiso, se borran en el momento.
        </dd>
      </dl>

      <h2>Cómo se miden las visitas</h2>
      <p>El fin es saber qué temas se consultan y mejorar el sitio. Los datos no se usan para publicidad.</p>
      <h3>Vercel Analytics</h3>
      <p>
        Registra la página visitada, el sitio desde el que usted llegó, su ubicación aproximada, el navegador, el sistema
        operativo y el tipo de dispositivo. Distingue las visitas con un código que calcula a partir de cada solicitud, y
        descarta la sesión a las 24 horas. La base legal es el interés legítimo en conocer el uso del sitio.
      </p>
      <h3>Google Analytics</h3>
      <p>
        Registra datos similares. También registra si usted ya visitó el sitio y algunas acciones, como desplazarse por la
        página o seguir un enlace externo. Conserva los datos de cada visitante 14 meses como máximo. Google declara que no guarda las
        direcciones IP de los usuarios de la Unión Europea, el Reino Unido y Suiza. Allí y en el resto del Espacio
        Económico Europeo, la base legal es su consentimiento. En los demás países se carga sin preguntar, y usted puede
        bloquearlo con el{' '}
        <ExternalLink href="https://tools.google.com/dlpage/gaoptout?hl=es">complemento de Google</ExternalLink>.
      </p>

      <h2>Quién recibe los datos</h2>
      <p>
        Vercel, que aloja el sitio y necesita su dirección IP para enviarle las páginas, y Google, cuando Google Analytics
        está activo. Ambas empresas pueden tratar los datos en Estados Unidos y declaran cumplir el Marco de Privacidad de
        Datos entre ese país y la Unión Europea, su extensión para el Reino Unido y el marco equivalente con Suiza. Puede
        consultar las políticas de{' '}
        <ExternalLink href="https://vercel.com/legal/privacy-policy">Vercel</ExternalLink> y de{' '}
        <ExternalLink href="https://policies.google.com/privacy?hl=es">Google</ExternalLink>.
      </p>
      <p>Si usted escribe por correo o por GitHub, sus datos se usan solo para responderle.</p>

      <h2>Sus derechos</h2>
      <p>
        Usted puede pedir el acceso a sus datos, su rectificación, supresión, limitación o portabilidad, y oponerse a que
        se usen. Escriba a {contactLink}: es gratuito.
      </p>
      <p>
        Si aceptó las cookies de Google Analytics, puede retirar el permiso cuando quiera, al pie de cualquier página. Eso
        no afecta la validez de lo hecho antes.
      </p>
      <p>
        También puede presentar un reclamo ante la autoridad de protección de datos de su país. En Argentina es la Agencia
        de Acceso a la Información Pública.
      </p>
    </main>
  )
}

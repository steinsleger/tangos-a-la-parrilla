import type { ConsentChoice } from './consent.ts'
import { PRIVACY_PATH } from './route.ts'

interface ConsentNoticeProps {
  onChoose: (choice: ConsentChoice) => void
}

export function ConsentNotice({ onChoose }: ConsentNoticeProps) {
  return (
    <section className="consent-notice" aria-label="Cookies">
      <div className="consent-notice-inner">
        <p>
          ¿Permite que el sitio use cookies de Google Analytics para medir las visitas? Puede cambiar su elección al pie
          de cualquier página. <a href={PRIVACY_PATH}>Más información</a>
        </p>
        <div className="consent-actions">
          <button type="button" className="action-button" onClick={() => onChoose('denied')}>
            Rechazar
          </button>
          <button type="button" className="action-button" onClick={() => onChoose('granted')}>
            Aceptar
          </button>
        </div>
      </div>
    </section>
  )
}

interface ConsentSettingsProps extends ConsentNoticeProps {
  choice: ConsentChoice
}

export function ConsentSettings({ choice, onChoose }: ConsentSettingsProps) {
  const isGranted = choice === 'granted'

  return (
    <p>
      <span role="status">Usted {isGranted ? 'aceptó' : 'rechazó'} las cookies de Google Analytics.</span>{' '}
      <button type="button" className="link-button" onClick={() => onChoose(isGranted ? 'denied' : 'granted')}>
        {isGranted ? 'Retirar el permiso' : 'Permitirlas'}
      </button>
    </p>
  )
}

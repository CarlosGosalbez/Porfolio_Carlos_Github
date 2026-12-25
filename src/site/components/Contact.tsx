import { useRef, useState, type FormEvent } from 'react'
import { contact, site } from '../../config/site'
import type { Content } from '../../content/es'
import { fill } from '../../lib/format'
import { Icon } from './Icon'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'tooMany'

// The GitHub Pages copy has no backend, so it posts to the Cloudflare one.
const endpoint = (import.meta.env.MODE === 'pages' ? site.url : '') + contact.endpoint

export function Contact({ t }: { t: Content }) {
  const [status, setStatus] = useState<Status>('idle')
  const copy = t.contact
  const { fields } = copy
  const sending = status === 'sending'
  const privacy = useRef<HTMLDialogElement>(null)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, consent: data.consent === 'on' }),
      })
      setStatus(response.ok ? 'sent' : response.status === 429 ? 'tooMany' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const input = (name: 'name' | 'email' | 'company' | 'role', autoComplete: string, type = 'text') => {
    const { min, max } = contact.limits[name]
    return <label>{fields[name].label}<input name={name} type={type} autoComplete={autoComplete} placeholder={fields[name].placeholder} required={min > 0} minLength={min || undefined} maxLength={max} disabled={sending} /></label>
  }

  return <section id="contacto" className="contact" aria-labelledby="contacto-title" data-glow>
    <div className="container contact__grid">
      <div data-reveal>
        <h2 id="contacto-title">{copy.title}</h2>
        <p>{copy.intro}</p>
        <div className="actions">
          <a className="button" href={site.linkedin} target="_blank" rel="noreferrer"><Icon name="work" />{t.actions.linkedin}</a>
        </div>
      </div>
      <div className="card contact__card" data-reveal>
        {status === 'sent' ? <div className="sent" role="status">
          <span className="tile"><Icon name="check_circle" /></span>
          <h3>{copy.sentTitle}</h3>
          <p>{copy.sentBody}</p>
          <button type="button" className="button" onClick={() => setStatus('idle')}>{copy.again}</button>
        </div> : <form className="form" onSubmit={submit}>
          {input('name', 'name')}
          {input('email', 'email', 'email')}
          {input('company', 'organization')}
          {input('role', 'off')}
          <label className="form__wide">{fields.description.label}<textarea name="description" rows={4} required minLength={contact.limits.description.min} maxLength={contact.limits.description.max} placeholder={fields.description.placeholder} disabled={sending} /></label>
          <label className="form__trap" aria-hidden="true">{fields.website.label}<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <label className="form__consent form__wide"><input name="consent" type="checkbox" required disabled={sending} /><span>{fill(copy.consent, { name: site.name })}</span></label>
          <button type="button" className="link form__privacy form__wide" onClick={() => privacy.current?.showModal()}>{copy.privacyLink}</button>
          {(status === 'error' || status === 'tooMany') && <p className="form__error form__wide" role="alert">{copy[status]}</p>}
          <button className="button button--primary form__wide" disabled={sending}><Icon name="send" />{sending ? copy.sending : copy.submit}</button>
        </form>}
      </div>
    </div>
    {/* Native modal: focus trap and Escape for free; a click outside the box closes it. */}
    <dialog ref={privacy} className="dialog" aria-labelledby="privacy-title" onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}>
      <div className="dialog__body">
        <h3 id="privacy-title">{copy.privacyTitle}</h3>
        <p>{fill(copy.privacy, { retention: contact.retentionDays, recovery: contact.recoveryDays })}</p>
        <form method="dialog"><button className="button button--primary">{copy.close}</button></form>
      </div>
    </dialog>
  </section>
}

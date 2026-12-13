import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
const isConfigured = Boolean(serviceId && templateId && publicKey)
const eventSubject = 'Événement ou privatisation'
const eventMessage = 'Bonjour, je souhaite organiser un événement privé avec le Camion Bellagio.\n\nDate de l’événement : \nLieu : \nType d’événement : \nNombre de personnes : '

export function prefillEventForm(form) {
  if (!form) return
  const { subject, message } = form.elements
  if (!subject.value) subject.value = eventSubject
  if (subject.value === eventSubject && !message.value.trim()) {
    message.value = eventMessage
    message.setCustomValidity('')
  }
}

export default function Contact({ brand, contact, formRef }) {
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const sendingRef = useRef(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sendingRef.current) return

    const form = event.currentTarget
    const message = form.elements.message
    message.setCustomValidity(!message.value.trim()
      ? 'Veuillez saisir un message.'
      : message.value.trim() === eventMessage.trim()
        ? 'Veuillez compléter votre demande avant de l’envoyer.'
        : '')
    if (!form.reportValidity()) return

    if (!isConfigured) {
      setFeedback({ type: 'error', text: 'Le formulaire n’est pas configuré et votre message n’a pas été envoyé.' })
      return
    }

    const data = new FormData(form)
    const params = {
      first_name: data.get('first_name').trim(),
      last_name: data.get('last_name').trim(),
      email: data.get('email').trim(),
      phone: data.get('phone').trim(),
      subject: data.get('subject'),
      message: data.get('message').trim(),
    }

    sendingRef.current = true
    setSending(true)
    setFeedback(null)
    try {
      await emailjs.send(serviceId, templateId, params, { publicKey })
      form.reset()
      setFeedback({ type: 'success', text: 'Merci ! Votre message a bien été envoyé.' })
    } catch (error) {
      console.error('Échec de l’envoi du formulaire de contact.', {
        status: typeof error?.status === 'number' ? error.status : 'inconnu',
      })
      setFeedback({ type: 'error', text: 'L’envoi a échoué. Votre message est conservé ; réessayez ou contactez-nous par téléphone.' })
    } finally {
      sendingRef.current = false
      setSending(false)
    }
  }

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="contact-heading">
        <div className="eyebrow">ON GARDE LE CONTACT</div>
        <h2 id="contact-title">UNE QUESTION ?<br /><span>ÉCRIVEZ-NOUS.</span></h2>
        <p>Une question sur le camion, nos pizzas ou un événement ? Nous serons ravis de vous répondre.</p>
      </div>
      <div className="contact-layout">
        <div className="contact-details">
          <h3>CONTACTEZ LE CAMION</h3>
          <p>Pour commander, le plus simple reste de nous appeler.</p>
          <dl>
            <div><dt>Téléphone</dt><dd><a href={brand.phoneLink}>{brand.phone}</a></dd></div>
            <div><dt>E-mail</dt><dd>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : 'Adresse e-mail à renseigner'}</dd></div>
          </dl>
        </div>
        <form className="contact-form" ref={formRef} onSubmit={handleSubmit} onChange={() => feedback && setFeedback(null)}>
          <h3>ENVOYEZ-NOUS UN MESSAGE</h3>
          <p className="contact-form-note">Les champs marqués d’un * sont obligatoires.</p>
          {!isConfigured && <p className="contact-feedback contact-error" role="alert">Le formulaire n’est pas encore configuré. Vous pouvez nous joindre au <a href={brand.phoneLink}>{brand.phone}</a>.</p>}
          <fieldset disabled={sending}>
            <div className="contact-fields">
              <div className="contact-field">
                <label htmlFor="contact-first-name">Prénom *</label>
                <input id="contact-first-name" name="first_name" autoComplete="given-name" maxLength={100} pattern=".*\S.*" title="Saisissez au moins un caractère autre qu’une espace." required />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-last-name">Nom *</label>
                <input id="contact-last-name" name="last_name" autoComplete="family-name" maxLength={100} pattern=".*\S.*" title="Saisissez au moins un caractère autre qu’une espace." required />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">E-mail *</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-phone">Téléphone (facultatif)</label>
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
              </div>
              <div className="contact-field contact-field-wide">
                <label htmlFor="contact-subject">Sujet *</label>
                <select id="contact-subject" name="subject" defaultValue="" required>
                  <option value="" disabled>Choisissez un sujet</option>
                  <option value="Commande de pizza">Commande de pizza</option>
                  <option value="Question sur la carte">Question sur la carte</option>
                  <option value={eventSubject}>{eventSubject}</option>
                  <option value="Emplacements et horaires">Emplacements et horaires</option>
                  <option value="Autre demande">Autre demande</option>
                </select>
              </div>
              <div className="contact-field contact-field-wide">
                <label htmlFor="contact-message">Message *</label>
                <textarea id="contact-message" name="message" rows={6} maxLength={5000} onInput={(event) => event.currentTarget.setCustomValidity('')} required />
              </div>
            </div>
            <p className="contact-privacy">Les informations saisies sont transmises via EmailJS pour répondre à votre demande. Consultez notre <a href="#confidentialite">politique de confidentialité</a>.</p>
            <button className="button button-green contact-submit" type="submit">{sending ? 'Envoi en cours…' : 'Envoyer le message'}</button>
          </fieldset>
          {feedback && <p className={`contact-feedback ${feedback.type === 'error' ? 'contact-error' : 'contact-success'}`} role={feedback.type === 'error' ? 'alert' : 'status'}>{feedback.text} {feedback.type === 'error' && <a href={brand.phoneLink}>{brand.phone}</a>}</p>}
        </form>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Page } from '../components/Page'
import { Reveal, SplitText } from '../components/motion'
import { useI18n } from '../i18n'
import { site } from '../data/site'

export function Contact() {
  const { dict } = useI18n()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: dict.contact.subjects[0], message: '' })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Page className="contact-page">
      <header className="page-head">
        <span className="eyebrow">{dict.contact.kicker}</span>
        <h1 className="display page-title">
          <SplitText text={dict.contact.title} />
        </h1>
        <p className="page-lead">{dict.contact.lead}</p>
      </header>

      <div className="contact-layout">
        <Reveal className="contact-form-wrap">
          {sent ? (
            <div className="contact-sent">
              <div className="success-mark" aria-hidden>
                ✓
              </div>
              <h2>{dict.contact.sentTitle}</h2>
              <p>{dict.contact.sentBody}</p>
              <a className="text-btn" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <h2>{dict.contact.formTitle}</h2>
              <div className="field-grid">
                <label className="field">
                  <span>{dict.contact.name}</span>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="field">
                  <span>{dict.contact.email}</span>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </label>
              </div>
              <div className="field-grid">
                <label className="field">
                  <span>{dict.contact.phone}</span>
                  <input inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </label>
                <label className="field">
                  <span>{dict.contact.subject}</span>
                  <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    {dict.contact.subjects.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="field">
                <span>{dict.contact.message}</span>
                <textarea rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              <p className="demo-note">{dict.ui.demoNote}</p>
              <button className="btn btn-solid" type="submit">
                {dict.contact.send}
              </button>
            </form>
          )}
        </Reveal>

        <div className="contact-side">
          <Reveal delay={0.05} className="contact-block">
            <span className="eyebrow">{dict.contact.callUs}</span>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
          </Reveal>
          <Reveal delay={0.1} className="contact-block">
            <span className="eyebrow">{dict.contact.writeUs}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </Reveal>
          <Reveal delay={0.15} className="contact-block">
            <span className="eyebrow">{dict.contact.visitUs}</span>
            {site.locations.map((l) => (
              <div key={l.id} className="contact-loc">
                <strong>{l.name.en}</strong>
                <span>{l.address.en}</span>
                <em>{l.hours.en}</em>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </Page>
  )
}

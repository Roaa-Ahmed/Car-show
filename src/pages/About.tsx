import { Page } from '../components/Page'
import { Reveal, SplitText } from '../components/motion'
import { useI18n } from '../i18n'
import { site } from '../data/site'

export function About() {
  const { dict } = useI18n()
  return (
    <Page className="about-page">
      <header className="page-head">
        <span className="eyebrow">{dict.about.kicker}</span>
        <h1 className="display page-title">
          <SplitText text={dict.about.title} />
        </h1>
        <p className="page-lead">{dict.about.lead}</p>
      </header>

      <section className="about-split">
        <div className="about-text">
          <Reveal>
            <p className="lead-para">{dict.about.body1}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>{dict.about.body2}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>{dict.about.body3}</p>
          </Reveal>
        </div>
        <Reveal className="about-media" delay={0.1}>
          <img src="/media/classic.jpg" alt="" loading="lazy" />
        </Reveal>
      </section>

      <section className="values">
        {dict.about.values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08} className="value-card">
            <span className="value-index">0{i + 1}</span>
            <h3>{v.title}</h3>
            <p>{v.body}</p>
          </Reveal>
        ))}
      </section>

      <section className="locations">
        <h2 className="display">{dict.about.locationsTitle}</h2>
        <div className="location-list">
          {site.locations.map((l, i) => (
            <Reveal key={l.id} delay={i * 0.05} className="location-row">
              <span className="location-index">0{i + 1}</span>
              <div>
                <h3>{l.name.en}</h3>
                <p>{l.address.en}</p>
              </div>
              <div className="location-meta">
                <span>{l.hours.en}</span>
                <em>{l.note.en}</em>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </Page>
  )
}

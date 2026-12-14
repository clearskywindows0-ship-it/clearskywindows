import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { PHOTOS, SITE } from '../site'

const SERVICES = [
  {
    title: 'Residential Window Cleaning',
    to: '/services/residential',
    photo: PHOTOS.residential,
    points: [
      'Interior and exterior glass',
      'Window frames and sills',
      'Houses and apartments',
      'One-off and recurring visits',
    ],
  },
  {
    title: 'Commercial Window Cleaning',
    to: '/services/commercial',
    photo: PHOTOS.commercial,
    points: [
      'Offices and commercial properties',
      'Regular maintenance schedules',
      // [PLACEHOLDER: rest of this list is in the full brief]
    ],
  },
]

const STEPS = [
  { n: '01', title: 'Tell us about the property', body: 'Number of windows, storeys and anything tricky to reach.' },
  { n: '02', title: 'Get your quote', body: '[PLACEHOLDER: how and when the quote arrives, from the client]' },
  { n: '03', title: 'We clean', body: 'Glass, frames and sills, cleaned to the job you booked.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero" style={{ backgroundImage: `url(${PHOTOS.hero})` }}>
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="hero__tags"><span>Locally operated</span><span>Residential &amp; Commercial</span><span>Flexible Scheduling</span></p>
          <h1 className="hero__title">See the Difference.<br />Enjoy the View.</h1>
          <p className="hero__lead">
            Professional window cleaning across Sydney's North Shore. Reliable service,
            attention to detail and crystal-clear results.
          </p>
          <div className="hero__actions">
            <Link to="/quote" className="btn btn--primary btn--lg">Get a Free Quote</Link>
            <Link to="/services" className="btn btn--ghost btn--lg">Explore Our Services</Link>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <p className="eyebrow">Our services</p>
            <h2>Homes, apartments and workplaces</h2>
          </Reveal>
          <div className="cards">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} className="card">
                <div className="card__img" style={{ backgroundImage: `url(${s.photo})` }} />
                <div className="card__body">
                  <h3>{s.title}</h3>
                  <ul className="ticks">
                    {s.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <Link to={s.to} className="link-arrow">More on {s.title.toLowerCase()}</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--grey">
        <div className="container">
          <Reveal className="section__head">
            <p className="eyebrow">How it works</p>
            <h2>From quote to clean glass</h2>
          </Reveal>
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 120} className="step">
                <span className="step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Service areas</p>
            <h2>Local to the North Shore</h2>
            <p className="muted">
              We clean in {SITE.suburbs.slice(0, -1).join(', ')} and {SITE.suburbs.at(-1)}, plus the
              suburbs around them. Not sure if you're covered? Ask when you request a quote.
            </p>
            <Link to="/service-areas" className="link-arrow">See all service areas</Link>
          </Reveal>
          <Reveal delay={120} className="chips">
            {SITE.suburbs.map((s) => <span key={s} className="chip">{s}</span>)}
          </Reveal>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2>Ready for clearer windows?</h2>
            <p>Tell us about your property and we'll get back to you with a quote.</p>
          </div>
          <Link to="/quote" className="btn btn--primary btn--lg">Get a Free Quote</Link>
        </div>
      </section>
    </>
  )
}

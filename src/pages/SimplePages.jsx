import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

// Temporary shell for pages not yet written, so every nav link lands somewhere real.
export function SimplePage({ eyebrow, title }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <section className="section">
        <div className="container narrow">
          <p className="muted">This page is being written.</p>
          <Link to="/quote" className="btn btn--primary">Get a Free Quote</Link>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="We couldn't find that page" />
      <section className="section">
        <div className="container narrow">
          <p className="muted">The link may be old or mistyped.</p>
          <Link to="/" className="btn btn--primary">Back to the homepage</Link>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import Logo from './Logo'
import { SITE } from '../site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__blurb">
            Residential and commercial window cleaning across {SITE.region}.
          </p>
        </div>
        <div>
          <h4>Services</h4>
          <Link to="/services/residential">Residential</Link>
          <Link to="/services/commercial">Commercial</Link>
          <Link to="/quote">Get a Free Quote</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/service-areas">Service Areas</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Areas we cover</h4>
          <p className="footer__areas">{SITE.suburbs.join(', ')} and surrounding suburbs.</p>
        </div>
      </div>
      <div className="container footer__base">
        <span>© {new Date().getFullYear()} Clear Sky Windows</span>
        <span>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms and Conditions</Link>
        </span>
      </div>
    </footer>
  )
}

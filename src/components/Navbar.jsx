
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="rtx-navbar">
      <div className="rtx-container">

        <div className="rtx-brand">
          <Link to="/" className="rtx-logo-link">

            <div className="rtx-logo-ring">

              <div className="rtx-rotating-ring"></div>

              <img
                src="/images/rtx-logo.png"
                alt="RTX GRAPHIC"
              />

            </div>

          </Link>
        </div>

        <div className="rtx-menu">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar

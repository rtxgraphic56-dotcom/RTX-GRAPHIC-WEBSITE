import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="rtx-navbar">
      <div className="rtx-container">

        <div className="rtx-brand">
          <Link to="/">
            <img
              src="/images/rtx-logo.png"
              alt="RTX GRAPHIC"
              style={{
                width: "160px",
                height: "55px",
                objectFit: "contain"
              }}
            />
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
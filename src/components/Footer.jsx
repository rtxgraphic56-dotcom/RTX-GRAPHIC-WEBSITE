import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaBehance, FaYoutube } from 'react-icons/fa'
function Footer() {
    return (
        <footer className="footer-section">

            <h2>RTX GRAPHIC</h2>

            <p>Creative Design. Powerful Identity.</p>

            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/services">Services</Link>
                <Link to="/portfolio">Portfolio</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>

            {/* SOCIAL MEDIA LINKS */}
            <div className="social-links">

                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                    <FaFacebookF />
                </a>

                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                    <FaInstagram />
                </a>

                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                    <FaLinkedinIn />
                </a>

                <a href="https://www.behance.net/rehbarali" target="_blank" rel="noreferrer">
                    <FaBehance />
                </a>
                <a href="https://www.youtube.com/@RTXGRAPHIC56" target="_blank" rel="noreferrer">
                    <FaYoutube />
                </a>

            </div>

            <div className="footer-bottom">
                <p>© 2026 RTX GRAPHIC. All Rights Reserved.</p>
            </div>

        </footer>
    )
}

export default Footer
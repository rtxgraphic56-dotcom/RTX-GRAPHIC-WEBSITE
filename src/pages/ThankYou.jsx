
import { Link } from 'react-router-dom'

function ThankYou() {
    return (
        <section className="thankyou-section">

            <h1>THANK YOU!</h1>

            <h2>MESSAGE SENT SUCCESSFULLY</h2>

            <p>
                Thank you for contacting RTX GRAPHIC.
                We have received your message and will
                get back to you soon.
            </p>

            <Link to="/" className="btn-primary">
                BACK TO HOME
            </Link>

        </section>
    )
}

export default ThankYou

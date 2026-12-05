function Contact() {
    return (
        <section className="contact-section">

            <p className="hero-tag">CONTACT US</p>

            <h2>LET'S WORK TOGETHER</h2>

            <p>
                Have a creative project in mind?
                Let's create something amazing together.
            </p>

            <div className="contact-content">

                <h3>GET IN TOUCH</h3>

                <p>Let's discuss your next creative project.</p>

                <div className="contact-info">
                    <p><strong>Brand:</strong> RTX GRAPHIC</p>
                    <p><strong>Experience:</strong> 6+ Years</p>
                    <p><strong>Portfolio:</strong> Behance</p>
                </div>

                <form
                    className="contact-form"
                    action="https://formsubmit.co/rtxgraphic56@gmail.com"
                    method="POST"
                >

                    <input
                        type="text"
                        name="Name"
                        placeholder="Your Name"
                        required
                    />

                    <input
                        type="email"
                        name="Email"
                        placeholder="Your Email"
                        required
                    />

                    <input
                        type="text"
                        name="Project Type"
                        placeholder="Project Type"
                        required
                    />

                    <textarea
                        name="Message"
                        placeholder="Tell us about your project"
                        rows="5"
                        required
                    ></textarea>

                    <input
                        type="hidden"
                        name="_subject"
                        value="New RTX GRAPHIC Project Inquiry"
                    />

                    <input
                        type="hidden"
                        name="_captcha"
                        value="false"
                    />
                    <input
                        type="hidden"
                        name="_next"
                        value="http://localhost:5173/thank-you"
                    />

                    <button type="submit">SEND MESSAGE</button>

                </form>

                <a
                    href="https://www.behance.net/rehbarali"
                    target="_blank"
                    rel="noreferrer"
                >
                    VIEW MY PORTFOLIO
                </a>

            </div>

        </section>
    )
}

export default Contact
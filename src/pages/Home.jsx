
function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">

          <p className="hero-tag">
            WELCOME TO RTX GRAPHIC
          </p>

          <h1>
            WE CREATE
            <br />
            <span>DIGITAL</span> EXPERIENCES
            <br />
            THAT INSPIRE.
          </h1>

          <p className="hero-description">
            We build powerful brands, stunning graphics,
            motion videos and creative digital experiences
            that make your business stand out.
          </p>

          <div className="hero-buttons">
            <a href="/portfolio" className="btn-primary">
              EXPLORE PORTFOLIO
            </a>

            <a href="/contact" className="btn-secondary">
              LET'S TALK
            </a>
          </div>

          <div className="hero-highlights">
            <div>
              <h3>6+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>7+</h3>
              <p>Creative Services</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Creative Focus</p>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>
          <div className="hero-circle">
            <img src="/images/rtx-logo.png" alt="RTX GRAPHIC Logo" />
          </div>
          <div className="hero-floating-text">
            DESIGN • CREATE • INSPIRE
          </div>
        </div>

      </section>
    </>
  )
}

export default Home

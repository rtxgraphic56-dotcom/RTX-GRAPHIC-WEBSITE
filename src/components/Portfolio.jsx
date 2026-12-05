
import { useState, useEffect } from "react";

function Portfolio() {
  const [activeLogo, setActiveLogo] = useState(0);
  const [activeSocial, setActiveSocial] = useState(0);

  const [isLogoHovering, setIsLogoHovering] = useState(false);
  const [isSocialHovering, setIsSocialHovering] = useState(false);

  // LOGO DESIGN SLIDER
  useEffect(() => {
    if (!isLogoHovering) return;

    const slider = setInterval(() => {
      setActiveLogo((current) => (current + 1) % 27);
    }, 1800);

    return () => clearInterval(slider);
  }, [isLogoHovering]);

  // SOCIAL MEDIA DESIGN SLIDER
  useEffect(() => {
    if (!isSocialHovering) return;

    const slider = setInterval(() => {
      setActiveSocial((current) => (current + 1) % 14);
    }, 1800);

    return () => clearInterval(slider);
  }, [isSocialHovering]);

  return (
    <section id="portfolio" className="portfolio-section">

      <h2>OUR PORTFOLIO</h2>
      <p>Some Of Our Creative Works</p>

      <div className="portfolio-container">

        {/* LOGO DESIGN */}

        <div
          className="portfolio-box logo-portfolio"
          onMouseEnter={() => setIsLogoHovering(true)}
          onMouseLeave={() => setIsLogoHovering(false)}
        >
          <img
            className="logo-image"
            src={`/portfolio/logo-design/logo-${activeLogo + 1}.jpg`}
            alt={`Logo Design ${activeLogo + 1}`}
          />

          <h3>Logo Design</h3>
        </div>

        {/* SOCIAL MEDIA DESIGN */}

        <div
          className="portfolio-box social-portfolio"
          onMouseEnter={() => setIsSocialHovering(true)}
          onMouseLeave={() => setIsSocialHovering(false)}
        >
          <img
            className="social-image"
            src={`/portfolio/social-media/social-${activeSocial + 1}.jpg`}
            alt={`Social Media Design ${activeSocial + 1}`}
          />

          <h3>Social Media Design</h3>
        </div>

        {/* OTHER SERVICES */}

        <div className="portfolio-box">
          <h3>Motion Graphics</h3>
        </div>

        <div className="portfolio-box">
          <h3>2D / 3D Animation</h3>
        </div>

        <div className="portfolio-box">
          <h3>AI Video Creation</h3>
        </div>

        <div className="portfolio-box">
          <h3>Advertisement Design</h3>
        </div>

      </div>
    </section>
  );
}

export default Portfolio;


import { useState, useEffect } from "react";

function Portfolio() {
  const [activeLogo, setActiveLogo] = useState(0);
  const [activeSocial, setActiveSocial] = useState(0);
  const [activePackaging, setActivePackaging] = useState(0);
  const [activeVideo, setActiveVideo] = useState(0);
  const [activeEcard, setActiveEcard] = useState(0);
  const [isEcardHovering, setIsEcardHovering] = useState(false);
  const [activeWedding, setActiveWedding] = useState(0);
  const [isWeddingHovering, setIsWeddingHovering] = useState(false);

  const [isLogoHovering, setIsLogoHovering] = useState(false);
  const [isSocialHovering, setIsSocialHovering] = useState(false);
  const [isPackagingHovering, setIsPackagingHovering] = useState(false);
  const [isVideoHovering, setIsVideoHovering] = useState(false);

  const videos = [
    "njP6WQRtcVc",
    "9YoxWJRiu60",
    "WdUjxg_j8I0",
    "q9G53kPPj8Q",
    "jG0ZpLj3h2g",
    "hu_oEoc7YSk",
    "I098H64ch90",
    "xS8HlGgLO2w",
    "9B_PRKLOPHA",
    "bH2h_YQ8rWU",
    "6w_QMYt6Ic4",
    "AEj1qbyb40k",
    "1sjSJD1KB_M",
  ];

  const ecardVideos = [
    "98vMagBx2YI",
    "GkNC63GtFYQ",
    "4Nn8YI7c4Ec",
    "wIcDIj1uOCc",
    "z_biULjzY2I",
    "0jrLybqckLs",
    "B0z6QieaJPM",
    "afGoGiGgLYo",
    "Uxk6sKQTRec",
    "-toJvCgg23I",
    "qDgz8runxks",
  ];

  const weddingVideos = [
    "icKSX6_lhRM",
    "SP1FpvvYtOc",
    "-uAX7E0-Ej8",
    "Bwd8EJHr_NE",
    "xJ50arLMh0g",
    "LE0qgfpkGWQ",
    "t4Q04lHEuFI",
    "W7K246nWgNI",
    "SqsxcVZ-_nE",
  ];

  // LOGO DESIGN SLIDER
  useEffect(() => {
    if (!isLogoHovering) return;

    const slider = setInterval(() => {
      setActiveLogo((current) => (current + 1) % 27);
    }, 1000);

    return () => clearInterval(slider);
  }, [isLogoHovering]);

  // SOCIAL MEDIA DESIGN SLIDER
  useEffect(() => {
    if (!isSocialHovering) return;

    const slider = setInterval(() => {
      setActiveSocial((current) => (current + 1) % 25);
    }, 1000);

    return () => clearInterval(slider);
  }, [isSocialHovering]);

  // PACKAGING DESIGN SLIDER
  useEffect(() => {
    if (!isPackagingHovering) return;

    const slider = setInterval(() => {
      setActivePackaging((current) => (current + 1) % 26);
    }, 1000);

    return () => clearInterval(slider);
  }, [isPackagingHovering]);

  // ANIMATION & AI VIDEO SLIDER
  useEffect(() => {
    if (!isVideoHovering) return;

    const slider = setInterval(() => {
      setActiveVideo((current) => (current + 1) % videos.length);
    }, 2000);

    return () => clearInterval(slider);
  }, [isVideoHovering]);

  // E-CARD VIDEO SLIDER
  useEffect(() => {
    if (!isEcardHovering) return;

    const slider = setInterval(() => {
      setActiveEcard((current) => (current + 1) % ecardVideos.length);
    }, 3000);

    return () => clearInterval(slider);
  }, [isEcardHovering]);

  // WEDDING INVITATION VIDEO SLIDER
  useEffect(() => {
    if (!isWeddingHovering) return;

    const slider = setInterval(() => {
      setActiveWedding((current) => (current + 1) % weddingVideos.length);
    }, 3000);

    return () => clearInterval(slider);
  }, [isWeddingHovering]);

  return (
    <section id="portfolio" className="portfolio-section">
      <h2>OUR PORTFOLIO</h2>
      <p>Some Of Our Creative Works</p>

      <div className="portfolio-container">

        {/* LOGO DESIGN */}
        <div className="portfolio-item">
          <h3 className="portfolio-title">Logo Design</h3>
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
          </div>
        </div>

        {/* SOCIAL MEDIA DESIGN */}
        <div className="portfolio-item">
          <h3 className="portfolio-title">Social Media Design</h3>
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
          </div>
        </div>

        {/* ANIMATION & AI VIDEO */}
        <div className="portfolio-item">
          <h3 className="portfolio-title">Animation & Ai Video</h3>
          <div
            className="portfolio-box video-portfolio"
            onMouseEnter={() => setIsVideoHovering(true)}
            onMouseLeave={() => setIsVideoHovering(false)}
            style={{ overflow: "hidden" }}
          >
            <iframe
              key={videos[activeVideo]}
              src={`https://www.youtube.com/embed/${videos[activeVideo]}`}
              title="RTX GRAPHIC Animation Video"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                display: "block",
              }}
            ></iframe>
          </div>
        </div>

        {/* PACKAGING DESIGN */}
        <div className="portfolio-item">
          <h3 className="portfolio-title">Packaging Design</h3>
          <div
            className="portfolio-box packaging-portfolio"
            onMouseEnter={() => setIsPackagingHovering(true)}
            onMouseLeave={() => setIsPackagingHovering(false)}
          >
            <img
              className="logo-image"
              src={`/portfolio/Packaging%20Design/packaging-${activePackaging + 1}.jpg`}
              alt={`Packaging Design ${activePackaging + 1}`}
            />
          </div>
        </div>

        {/* WEDDING INVITATION VIDEO */}
        <div className="portfolio-item">
          <h3 className="portfolio-title">Wedding Invitation Video</h3>
          <div
            className="portfolio-box video-portfolio"
            onMouseEnter={() => setIsWeddingHovering(true)}
            onMouseLeave={() => setIsWeddingHovering(false)}
            style={{ overflow: "hidden" }}
          >
            <iframe
              key={weddingVideos[activeWedding]}
              src={`https://www.youtube.com/embed/${weddingVideos[activeWedding]}`}
              title="RTX GRAPHIC Wedding Invitation Video"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                display: "block",
              }}
            ></iframe>
          </div>
        </div>

        {/* E-CARD */}
        <div className="portfolio-item">
          <h3 className="portfolio-title">E-Card</h3>
          <div
            className="portfolio-box video-portfolio"
            onMouseEnter={() => setIsEcardHovering(true)}
            onMouseLeave={() => setIsEcardHovering(false)}
            style={{ overflow: "hidden" }}
          >
            <iframe
              key={ecardVideos[activeEcard]}
              src={`https://www.youtube.com/embed/${ecardVideos[activeEcard]}`}
              title="RTX GRAPHIC E-Card Video"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{
                width: "100%",
                height: "100%",
                border: "none",
                display: "block",
              }}
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Portfolio;

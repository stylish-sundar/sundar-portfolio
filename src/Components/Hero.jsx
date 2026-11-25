function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span /> Available for new opportunities</p>
        <h1>
          Thoughtful code.
          <br />
          <span>Human-first</span> design.
        </h1>
        <p className="hero-description">
          Hey, I&apos;m Sundaresh — a frontend developer who enjoys turning
          ideas into simple, useful experiences on the web.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">
            Explore my work <span aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href="#about">
            A little about me <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <p>Currently learning, building, and making the web a little better.</p>
        </div>
      </div>

      <div className="hero-art" aria-label="A playful abstract code illustration">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="art-card">
          <div className="art-card-top">
            <span />
            <span />
            <span />
            <span className="art-card-label">a little about me</span>
          </div>
          <div className="art-card-content">
            <span className="code-line code-line-short" />
            <span className="code-line code-line-medium" />
            <span className="code-line code-line-long" />
            <span className="code-line code-line-medium code-line-indent" />
            <span className="code-line code-line-short code-line-indent" />
            <div className="art-stamp">S<span>.</span></div>
          </div>
        </div>
        <span className="art-label label-top">made with curiosity</span>
        <span className="art-label label-bottom">hello, world! <span aria-hidden="true">✳</span></span>
      </div>
    </section>
  );
}

export default Hero;

function Contact() {
  return (
    <section className="contact-section section-shell" id="contact">
      <p className="eyebrow">03 / Your turn</p>
      <div className="contact-content">
        <h2>Have something good <span>in mind?</span></h2>
        <p>
          I&apos;m always up for a thoughtful conversation, a new idea, or a
          chance to build something useful.
        </p>
        <a className="button button-light" href="mailto:sundaresh@example.com">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
        <span className="contact-email">stylishsundar17@gmail.com</span>
      </div>
      <span className="contact-spark contact-spark-one" aria-hidden="true">✳</span>
      <span className="contact-spark contact-spark-two" aria-hidden="true">✳</span>
    </section>
  );
}

export default Contact;

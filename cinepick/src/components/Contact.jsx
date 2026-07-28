function Contact() {
  return (
    <section className="contact">
      <div className="contact-info">
        <span>CONTACT</span>
        <h2>Get in touch</h2>
        <p>Questions, suggestions, or a movie we should add? Drop us a line.</p>

        <p>📧 hello@cinepick.app</p>
        <p>📞 +1 (555) 010-2210</p>
        <p>📍 Remote — Worldwide</p>
      </div>

      <form className="contact-form">
        <div className="form-row">
          <input type="text" placeholder="Your name" />
          <input type="email" placeholder="Email address" />
        </div>

        <input type="text" placeholder="Your message" />

        <button type="submit">Send message</button>
      </form>
    </section>
  );
}

export default Contact;

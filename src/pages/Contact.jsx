import React from 'react';

const Contact = () => (
  <section className="page contact-page">
    <h1>Contact</h1>
    <div className="contact-grid">
      <div className="contact-form-wrapper">
        <h2>Get in Touch</h2>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <label>
            Name
            <input type="text" name="name" placeholder="Your Name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="How can we help?" rows="5" required />
          </label>
          <button type="submit" className="button primary">Send Message</button>
        </form>
      </div>
      <div className="contact-info">
        <h2>Company Contact</h2>
        <p>Email: support@techiespathfinder.com</p>
        <p>Phone: +1 (555) 123-4567</p>
        <p>Address: 123 Tech Avenue, Innovation City, CA 94000</p>
      </div>
    </div>
  </section>
);

export default Contact;

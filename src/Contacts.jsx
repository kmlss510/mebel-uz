import React from "react";
import "./ContactUs.css";

export default function ContactUs() {
  return (
    <section className="contact-us">
      <div className="container">
        <div className="contact-content">
          <div className="contact-form">
            <h2>
              Get In <span>Touch</span>
            </h2>
            <p>
              Have a question about pricing, plan, or anything about us? Fill
              out the or call us, and our expert will give you a better
              suggestion.
            </p>

            <form>
              <div className="form-row">
                <input type="text" placeholder="First name" />
                <input type="text" placeholder="Last name" />
              </div>
              <input type="email" placeholder="Email address" />
              <input type="tel" placeholder="Phone number" />
              <textarea placeholder="Write your message.."></textarea>
              <button type="submit">Send Massage</button>
            </form>
          </div>

          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.38647234766!2d106.751404!3d-6.196497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4f0b7b8a2b5%3A0x20a9b7f165d7f5f3!2sKebon%20Kacang%2C%20Tanah%20Abang%2C%20Central%20Jakarta!5e0!3m2!1sen!2sid!4v1699630611234!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

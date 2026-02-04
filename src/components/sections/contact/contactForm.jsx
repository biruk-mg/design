import React, { useState } from "react";
import emailjs from "emailjs-com";
import { RiMailLine } from "@remixicon/react";

const ContactForm = () => {
  const [status, setStatus] = useState(""); // "", "success", "error"
  const [message, setMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus(""); // reset status on submit
    setMessage("");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("success");
          setMessage("✅ Your message was sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.error(error);
          setStatus("error");
          setMessage("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <div className="col-lg-8">
      <div className="contact-form contact-form-area wow fadeInUp delay-0-4s">
        <form
          id="contactForm"
          className="contactForm"
          name="contactForm"
          onSubmit={sendEmail}
        >
          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="Yared Abebe"
                  required
                />
                <div className="help-block with-errors"></div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="yourname@gmail.com"
                  required
                />
                <div className="help-block with-errors"></div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  name="message"
                  id="message"
                  className="form-control"
                  rows="4"
                  placeholder="Write your message"
                  required
                ></textarea>
                <div className="help-block with-errors"></div>
              </div>
            </div>

            <div className="col-md-12">
              <div className="form-group mb-0">
                <button type="submit" className="theme-btn">
                  Send Me Message <RiMailLine size={16} />
                </button>

                {/* Status message */}
                {status && (
                  <div
                    className={`mt-3 p-2 rounded ${
                      status === "success"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {message}
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;

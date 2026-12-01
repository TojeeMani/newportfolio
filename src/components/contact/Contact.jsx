import React, { useContext, useRef, useState, useEffect } from "react";
import "./contact.css";
import Phone from "../../img/phone.png";
import Email from "../../img/email.png";
import Address from "../../img/address.png";
import emailjs from "@emailjs/browser";
import { ThemeContext } from "../context";

const Contact = () => {
  const formRef = useRef();
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  useEffect(() => {
    // Initialize EmailJS with your public key
    emailjs.init(process.env.REACT_APP_PUBLIC_KEY);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(false);
    setError(false);
    
    emailjs
      .sendForm(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        formRef.current,
        process.env.REACT_APP_PUBLIC_KEY
      )
      .then(
        (result) => {
          console.log('Email sent successfully:', result);
          setDone(true);
          formRef.current.reset();
        },
        (error) => {
          console.error('Email sending failed:', error);
          setError(true);
        }
      );
  };

  return (
    <div className="c">
      <div className="c-bg"></div>
      <div className="c-wrapper">
        <div className="c-left">
          <h1 className="c-title">Contact Me</h1>
          <div className="c-info">
            <div className="c-info-item">
              <img src={Phone} alt="" className="c-icon" />
              +91 9497082600
            </div>
            <div className="c-info-item">
              <img className="c-icon" src={Email} alt="" />
              manitojee@gmail.com
            </div>
            <div className="c-info-item">
              <img className="c-icon" src={Address} alt="" />
              Kochi, Kerala, India
            </div>
            <div className="c-info-item">
              <a 
                href={process.env.PUBLIC_URL + "/resume_tojeee_mani.pdf"} 
                download="resume_tojeee_mani.pdf" 
                className="resume-download"
                onClick={(e) => {
                  // Prevent default behavior
                  e.preventDefault();
                  // Create a link element
                  const link = document.createElement('a');
                  link.href = process.env.PUBLIC_URL + "/resume_tojeee_mani.pdf";
                  link.download = "resume_tojeee_mani.pdf";
                  // Append to body, click, and remove
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
        <div className="c-right">
          <div>
            <b>What's your story?</b> Get in touch. Always available for
            freelancing if the right project comes along.
          </div>
          <form ref={formRef} onSubmit={handleSubmit}>
            <input
              style={{ backgroundColor: darkMode && "#333" }}
              type="text"
              placeholder="Name"
              name="user_name"
              required
            />
            <input
              style={{ backgroundColor: darkMode && "#333" }}
              type="text"
              placeholder="Subject"
              name="user_subject"
              required
            />
            <input
              style={{ backgroundColor: darkMode && "#333" }}
              type="email"
              placeholder="Email"
              name="user_email"
              required
            />
            <textarea
              style={{ backgroundColor: darkMode && "#333" }}
              placeholder="Message"
              rows="5"
              name="message"
              required
            ></textarea>
            <button type="submit">Submit</button>
            {done && (
              <div className="success-message">
                Thank you! Your message has been sent successfully.
              </div>
            )}
            {error && (
              <div className="error-message">
                Sorry, there was an error sending your message. Please try again.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

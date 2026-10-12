import React, { useState } from 'react';
import { 
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa';
import './Contact.scss';
import emailjs from 'emailjs-com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

    const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email",
      content: "msajeel065@gmail.com",
      link: "mailto:msajeel065@gmail.com"
    },
    {
      icon: FaPhone,
      title: "Phone",
      content: "+92 (301) 019-4545",
      link: "tel:+923010194545"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      content: "Faisalabad, Punjab, Pakistan.",
      link: "#"
    },
    {
      icon: FaLinkedin,
      title: "LinkedIn",
      content: "linkedin.com/in/muhammad-sajeel",
      link: "https://www.linkedin.com/in/muhammad-sajeel-34405b221/"
    }
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    emailjs.sendForm('service_6i82uqs', 'template_qzj4n45', e.target, 'B5AkgkirhyWeiDjaa')
      .then((result) => {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        e.target.reset();
      }, (error) => {
        setSubmitStatus('error');
      })
      .finally(() => {
        setIsSubmitting(false);
        setTimeout(() => setSubmitStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="contact-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <span className="section-label">05. Contact</span>
              <h2 className="section-title">Get In Touch</h2>
              <p className="section-subtitle">
                Have a project in mind or want to collaborate? I'd love to hear from you!
              </p>
            </div>
          </div>
        </div>

        <div className="row g-5">
          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="contact-info">
              <h3 className="contact-info-title mb-4">Let's Connect</h3>
              <p className="contact-info-text mb-4">
                I'm always interested in new opportunities, interesting projects, 
                and meeting new people. Whether you have a question or just want to say hi, 
                I'll try my best to get back to you!
              </p>

              <div className="contact-details">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="contact-item">
                      <div className="contact-icon">
                        <IconComponent />
                      </div>
                      <div className="contact-content">
                        <h5>{info.title}</h5>
                        <a href={info.link} target="_blank" rel="noopener noreferrer">
                          {info.content}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="social-links mt-4">
                <h5 className="mb-3">Follow Me</h5>
                <div className="social-icons">
                  <a href="https://github.com/sajeel45/" target='_blank' className="social-icon" title="GitHub">
                    <FaGithub />
                  </a>
                  <a href="https://www.linkedin.com/in/muhammad-sajeel-34405b221/" target='_blank' className="social-icon" title="LinkedIn">
                    <FaLinkedinIn />
                  </a>
                  
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={sendEmail}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your name"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="subject" className="form-label">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="form-control"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter the subject"
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="message" className="form-label">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-control"
                        rows="6"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your message"
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="me-2" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="alert alert-success mt-3" role="alert">
                    <FaCheckCircle className="me-2" />
                    Thank you! Your message has been sent successfully. I'll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="alert alert-danger mt-3" role="alert">
                    <FaExclamationTriangle className="me-2" />
                    Sorry, there was an error sending your message. Please try again later.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

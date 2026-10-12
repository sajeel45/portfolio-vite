import React, { useState, useEffect } from 'react';
import { 
  FaLinkedinIn,
  FaGithub,
  FaTwitter,
  FaEnvelope
} from 'react-icons/fa';
import './Hero.scss';

const Hero = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typeSpeed, setTypeSpeed] = useState(150);

  const texts = [
    'Web Developer',
    'MERN Stack Developer', 
    'Backend Developer',
    'Next.js Developer',
    'Full Stack Developer'
  ];

  useEffect(() => {
    const handleTyping = () => {
      const current = texts[currentIndex];
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1));
        setTypeSpeed(75);
      } else {
        setCurrentText(current.substring(0, currentText.length + 1));
        setTypeSpeed(150);
      }

      if (!isDeleting && currentText === current) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentIndex, typeSpeed, texts]);

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-8 mx-auto text-center">
            <div className="hero-content fade-in">
              <p className="hero-greeting mono-tag mb-3">$ whoami</p>
              <h1 className="hero-title mb-4">
                Hi, I'm <span className="text-primary">Muhammad Sajeel</span>
              </h1>
              <h2 className="hero-subtitle mb-4">
                <span className="typing-text">
                  {currentText}
                </span>
              </h2>
              <p className="hero-description lead mb-5">
                MERN stack developer building React/Next.js frontends and Node.js/Express/MongoDB
                backends for SaaS, e-commerce, and real-time messaging products. Experienced
                integrating Stripe, Twilio, OpenAI, and Clerk into production systems.
              </p>
              <div className="hero-buttons">
                <a
                  href="#projects"
                  className="btn btn-primary btn-lg me-3 mb-3"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="btn btn-outline-primary btn-lg me-3 mb-3"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get In Touch
                </a>
                <a
                  href="/Muhammad-Sajeel-Resume.pdf"
                  className="btn btn-ghost btn-lg mb-3"
                  download
                >
                  Download CV
                </a>
              </div>
              <div className="hero-social mt-5">
                <a href="https://www.linkedin.com/in/muhammad-sajeel-34405b221/" target='_blank' className="social-link me-4" title="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="https://github.com/sajeel45/" target='_blank' className="social-link me-4" title="GitHub">
                  <FaGithub />
                </a>
                <a href="mailto:msajeel065@gmail.com" className="social-link" title="Email">
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;

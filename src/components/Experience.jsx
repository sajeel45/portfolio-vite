import React from 'react';
import { 
  FaBriefcase, 
  FaMapMarkerAlt, 
  FaClock, 
  FaBuilding,
  FaCode,
  FaLaptopCode,
  FaServer
} from 'react-icons/fa';
import './Experience.scss';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      period: "2023 - Present",
      location: "Remote",
      type: "Full-time",
      description: "Lead development of enterprise web applications using React, Node.js, and cloud technologies. Mentor junior developers and contribute to technical architecture decisions.",
      responsibilities: [
        "Developed and maintained 5+ large-scale web applications",
        "Led a team of 4 developers in agile development process",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Optimized database queries improving performance by 40%"
      ],
      technologies: ["React", "Node.js", "MongoDB", "AWS", "Docker", "TypeScript"]
    },
    {
      id: 2,
      title: "Full Stack Developer",
      company: "Digital Innovations Inc.",
      period: "2022 - 2023",
      location: "New York, NY",
      type: "Full-time",
      description: "Developed responsive web applications and RESTful APIs. Collaborated with cross-functional teams to deliver high-quality software solutions.",
      responsibilities: [
        "Built responsive web applications using React and Redux",
        "Developed RESTful APIs with Express.js and MongoDB",
        "Implemented automated testing with Jest and Cypress",
        "Collaborated with UX/UI designers to implement pixel-perfect designs"
      ],
      technologies: ["React", "Express.js", "MySQL", "Redux", "Jest", "CSS3"]
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "StartupXYZ",
      period: "2021 - 2022",
      location: "San Francisco, CA",
      type: "Contract",
      description: "Focused on creating engaging user interfaces and improving user experience for B2B SaaS platform.",
      responsibilities: [
        "Redesigned user interface increasing user engagement by 25%",
        "Implemented responsive design for mobile and tablet devices",
        "Optimized application performance reducing load time by 30%",
        "Integrated third-party APIs and payment gateways"
      ],
      technologies: ["Vue.js", "JavaScript", "SCSS", "Bootstrap", "Figma"]
    },
    {
      id: 4,
      title: "Junior Web Developer",
      company: "Web Solutions Agency",
      period: "2020 - 2021",
      location: "Los Angeles, CA",
      type: "Full-time",
      description: "Started my professional journey developing websites and learning modern web technologies under senior developer mentorship.",
      responsibilities: [
        "Developed 10+ client websites using HTML, CSS, and JavaScript",
        "Assisted in WordPress theme development and customization",
        "Participated in code reviews and team meetings",
        "Learned version control with Git and team collaboration"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "WordPress", "PHP", "MySQL"]
    }
  ];

  return (
    <section id="experience" className="experience-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Work Experience</h2>
              <p className="section-subtitle">
                My professional journey and career progression
              </p>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="experience-timeline">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="experience-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                    <div className="timeline-line"></div>
                  </div>
                  
                  <div className="experience-content">
                    <div className="experience-card">
                      <div className="card-header">
                        <div className="job-info">
                          <h4 className="job-title">{exp.title}</h4>
                          <h5 className="company-name">{exp.company}</h5>
                          <div className="job-meta">
                            <span className="period">
                              <FaClock className="me-2" />
                              {exp.period}
                            </span>
                            <span className="location">
                              <FaMapMarkerAlt className="me-2" />
                              {exp.location}
                            </span>
                            <span className="type">
                              <FaBriefcase className="me-2" />
                              {exp.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="card-body">
                        <p className="job-description">{exp.description}</p>
                        
                        <div className="responsibilities mb-4">
                          <h6>Key Responsibilities:</h6>
                          <ul>
                            {exp.responsibilities.map((resp, idx) => (
                              <li key={idx}>{resp}</li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="technologies">
                          <h6>Technologies Used:</h6>
                          <div className="tech-tags">
                            {exp.technologies.map((tech, idx) => (
                              <span key={idx} className="tech-tag">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

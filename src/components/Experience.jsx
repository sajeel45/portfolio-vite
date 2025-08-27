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
      title: "MERN Stack Developer",
      company: "Genius Mind Zone",
      period: "August 2024 - Present",
      location: "On-site",
      type: "Full-time",
      description: "Currently working as a MERN stack developer, delivering scalable platforms and mobile applications.",
      responsibilities: [
        "Developed and maintained brandsmeetcreators.com platform",
        "Built and enhanced ilmiya educational platform",
        "Created and deployed React Native mobile applications"
      ],
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "React Native"]
    },
    {
      id: 2,
      title: "Personal Projects",
      company: "Freelance / Self-employed",
      period: "August 2024 - Present",
      location: "Remote",
      type: "Freelance",
      description: "Managed and delivered several personal projects, handling all aspects from design to deployment.",
      responsibilities: [
        "Developed and launched Musk Inventory System",
        "Built Speedy Influencer platform",
        "Created Iditech, Letscoinvest, and Allcarematch web applications",
        "Handled project management, client communication, and deployment"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express.js", "Next.js", "Tailwind CSS"]
    },
    {
      id: 3,
      title: "Next.js Developer",
      company: "New Look Designs",
      period: "January 2024 - July 2024",
      location: "On-site",
      type: "Full-time",
      description: "Developed web applications using Next.js, focusing on performance and SEO optimization.",
      responsibilities: [
        "Built server-side rendered and static websites with Next.js",
        "Integrated third-party services and APIs",
        "Optimized applications for SEO and performance"
      ],
      technologies: ["Next.js", "React", "JavaScript", "Tailwind CSS"]
    },
    {
      id: 4,
      title: "React Frontend Designer",
      company: "Opus Tech",
      period: "August 2023 - December 2023",
      location: "On-site",
      type: "Contract",
      description: "Worked as a React frontend designer, creating modern and responsive UI components for client projects.",
      responsibilities: [
        "Designed and implemented reusable React components",
        "Collaborated with backend developers for API integration",
        "Ensured pixel-perfect and responsive layouts"
      ],
      technologies: ["React", "JavaScript", "CSS3", "SCSS"]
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

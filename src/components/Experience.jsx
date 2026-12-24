import React from 'react';
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaClock
} from 'react-icons/fa';
import './Experience.scss';

const Experience = () => {
  const experiences = [
    {
      id: 3,
      title: "Software Engineer (Full-Stack & AI)",
      company: "Linchpin Global",
      period: "November 2026 - Present",
      location: "Remote",
      type: "Full-time",
      description: "Building full-stack and AI-powered features, including LLM agents, RAG pipelines and chatbot experiences.",
      responsibilities: [
        "Build AI agents that use LLM tool calling to complete tasks across connected services.",
        "Develop RAG pipelines and chatbot experiences that answer questions from relevant data.",
        "Ship full-stack features with React and Node.js, from APIs to user interface."
      ],
      technologies: ["Node.js", "React", "LangChain", "OpenAI / LLM APIs", "RAG"]
    },
    {
      id: 1,
      title: "Backend/ Full-Stack Developer",
      company: "Zysoftec",
      period: "September 2025 - September 2026",
      location: "Remote",
      type: "Full-time",
      description: "Backend/full-stack contributor across five internal products spanning SaaS collaboration, security training, e-commerce, real-time messaging, and marketing automation.",
      projects: [
        {
          name: "Clasy Copilot — SaaS workspace platform",
          points: [
            "Designed and built REST APIs for organizations, workspaces, permissions, and design-canvas collaboration, supporting multi-tenant access control.",
            "Tuned MongoDB queries and indexing on high-traffic workspace endpoints to keep response times low as concurrent usage grew.",
            "Contributed in the development of LLM integration features, including a custom prompt-engineering system and AI-assisted content generation."
          ]
        },
        {
          name: "Cybenty — cybersecurity awareness platform",
          points: [
            "Built assessment APIs covering security challenges, hashed-password leak monitoring, and solo/team training tracks.",
            "Implemented team management and activity-tracking endpoints that power admin progress reporting."
          ]
        },
        {
          name: "Noor Boutique — e-commerce platform",
          points: [
            "Built product, order, and account APIs (Express.js, Next.js) end-to-end for a live storefront.",
            "Refactored core database operations in the checkout and order-management flow to improve reliability under concurrent orders."
          ]
        },
        {
          name: "Real-Time Chat System",
          points: [
            "Built Socket.IO messaging infrastructure handling live chat, presence, and event-driven updates, with connection-pool management for scale."
          ]
        },
        {
          name: "Marketing Tool",
          points: [
            "Built campaign, mailbox, and template APIs supporting scheduled, automated multi-channel email campaigns."
          ]
        }
      ],
      technologies: ["Node.js", "Express.js", "Next.js", "MongoDB", "Socket.io", "REST APIs"]
    },
    {
      id: 2,
      title: "MERN Stack Developer",
      company: "Genius Mind Zone",
      period: "August 2024 - September 2025",
      location: "On-site",
      type: "Full-time",
      description: "Shipped full-stack features (React, Node.js, Express, MongoDB) for two production platforms, Ilmiya and BrandMeetsCreators.com.",
      responsibilities: [
        "Integrated Google Gemini, Twilio, and a custom TikTok scraper into product features spanning AI assistance and messaging.",
        "Implemented Clerk authentication with role-based access control for sign-up, sign-in, and admin permissions.",
        "Built admin dashboards giving non-technical staff real-time visibility into users and data.",
        "Worked directly with design and product to deliver responsive UI and resolve production issues across the stack."
      ],
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Clerk", "Twilio"]
    }
  ];

  return (
    <section id="experience" className="experience-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <span className="section-label">02. Experience</span>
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

                        {exp.projects ? (
                          <div className="sub-projects mb-4">
                            {exp.projects.map((proj, pIdx) => (
                              <div key={pIdx} className="sub-project">
                                <h6 className="sub-project-name">{proj.name}</h6>
                                <ul>
                                  {proj.points.map((point, idx) => (
                                    <li key={idx}>{point}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="responsibilities mb-4">
                            <h6>Key Responsibilities:</h6>
                            <ul>
                              {exp.responsibilities.map((resp, idx) => (
                                <li key={idx}>{resp}</li>
                              ))}
                            </ul>
                          </div>
                        )}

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

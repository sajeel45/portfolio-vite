import React from 'react';
import './Education.scss';

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      period: "2019 - 2023",
      description: "Specialized in Software Engineering with focus on web development, data structures, and algorithms.",
      gpa: "3.8/4.0",
      achievements: [
        "Dean's List for 6 semesters",
        "Best Final Year Project Award",
        "President of Computer Science Society"
      ]
    },
    {
      id: 2,
      degree: "Full Stack Web Development Bootcamp",
      institution: "Tech Academy",
      period: "2023",
      description: "Intensive 6-month program covering modern web technologies including React, Node.js, and MongoDB.",
      achievements: [
        "Top 5% of cohort",
        "Led team project development",
        "Completed 10+ real-world projects"
      ]
    },
    {
      id: 3,
      degree: "High School Diploma",
      institution: "Metropolitan High School",
      period: "2015 - 2019",
      description: "Graduated with honors, focused on Mathematics and Computer Science.",
      gpa: "3.9/4.0",
      achievements: [
        "Valedictorian",
        "Mathematics Olympiad Winner",
        "Computer Club Founder"
      ]
    }
  ];

  return (
    <section id="education" className="education-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Education</h2>
              <p className="section-subtitle">
                My academic journey and continuous learning path
              </p>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="education-timeline">
              {educationData.map((edu, index) => (
                <div key={edu.id} className={`education-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="education-content">
                    <div className="education-card">
                      <div className="card-header">
                        <h4 className="degree-title">{edu.degree}</h4>
                        <h5 className="institution-name">{edu.institution}</h5>
                        <span className="period-badge">{edu.period}</span>
                      </div>
                      <div className="card-body">
                        <p className="description">{edu.description}</p>
                        {edu.gpa && (
                          <div className="gpa-section mb-3">
                            <strong>GPA: {edu.gpa}</strong>
                          </div>
                        )}
                        <div className="achievements">
                          <h6>Key Achievements:</h6>
                          <ul>
                            {edu.achievements.map((achievement, idx) => (
                              <li key={idx}>{achievement}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="timeline-dot"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

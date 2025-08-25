import React from 'react';
import './Education.scss';

const Education = () => {
  const educationData = [
      {
        id: 1,
        degree: "Bachelors in Software Engineering",
        institution: "National Textile University, Faisalabad",
        period: "2020 - 2024",
        description: "Completed a comprehensive 4-year program in Software Engineering, focusing on modern software development practices, web technologies, and project-based learning. Developed strong analytical, teamwork, and problem-solving skills.",
        gpa: "3.59/4.0",
        achievements: [
          "Graduated with a strong academic record",
          "Final Year Project: YarnWise – A modern inventory solution for the yarn market, developed in Next.js, helping local businesses efficiently manage stock and sales",
          "Completed multiple software projects as part of coursework",
          "Active participant in university tech events and seminars"
        ]
      },
      {
        id: 2,
        degree: "Web Development Course (Opus Tech)",
        institution: "Opus Tech Software House",
        period: "Aug 2024 - Aug 2025",
        description: "Joined Opus Tech for a professional web development course. From August to December, learned the fundamentals of HTML, CSS, and PHP. From December to August, focused on advanced JavaScript, React.js, and Next.js, building real-world projects and gaining hands-on experience in modern web development.",
        achievements: [
          "Mastered HTML, CSS, and PHP basics (Aug - Dec 2024)",
          "Built several static and dynamic web pages",
          "Advanced to React.js and Next.js (Dec 2024 - Aug 2025)",
          "Developed modern web apps using React and Next.js",
          "Collaborated with team on real-world projects"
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

import React from 'react';
import { 
  FaLaptopCode,
  FaServer,
  FaTools,
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
  FaCode,
  FaDatabase,
  FaExchangeAlt,
  FaProjectDiagram,
  FaGitAlt,
  FaDocker,
  FaAws,
  FaCube,
  FaVial,
  FaFigma
} from 'react-icons/fa';
import './Skills.scss';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: FaLaptopCode,
      skills: [
        { name: "React", level: 90, icon: FaReact },
        { name: "JavaScript", level: 85, icon: FaJsSquare },
        { name: "TypeScript", level: 80, icon: FaJsSquare },
        { name: "HTML5", level: 95, icon: FaHtml5 },
        { name: "CSS3/SCSS", level: 90, icon: FaCss3Alt },
        { name: "Bootstrap", level: 85, icon: FaBootstrap }
      ]
    },
    {
      title: "Backend Development",
      icon: FaServer,
      skills: [
        { name: "Node.js", level: 85, icon: FaNodeJs },
        { name: "Express.js", level: 80, icon: FaCode },
        { name: "MongoDB", level: 75, icon: FaDatabase },
        { name: "MySQL", level: 70, icon: FaDatabase },
        { name: "RESTful APIs", level: 85, icon: FaExchangeAlt },
        { name: "GraphQL", level: 65, icon: FaProjectDiagram }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: FaTools,
      skills: [
        { name: "Git", level: 90, icon: FaGitAlt },
        { name: "Docker", level: 70, icon: FaDocker },
        { name: "AWS", level: 65, icon: FaAws },
        { name: "Webpack", level: 75, icon: FaCube },
        { name: "Jest", level: 80, icon: FaVial },
        { name: "Figma", level: 85, icon: FaFigma }
      ]
    }
  ];

  const SkillBar = ({ skill }) => {
    const IconComponent = skill.icon;
    return (
      <div className="skill-item mb-4">
        <div className="skill-header d-flex justify-content-between align-items-center mb-2">
          <div className="skill-name">
            <IconComponent className="me-2" />
            {skill.name}
          </div>
          <div className="skill-percentage">{skill.level}%</div>
        </div>
        <div className="skill-bar">
          <div 
            className="skill-progress" 
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="skills-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Skills & Technologies</h2>
              <p className="section-subtitle">
                Here are the technologies and tools I work with
              </p>
            </div>
          </div>
        </div>
        
        <div className="row g-4">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="skill-category">
                  <div className="category-header text-center mb-4">
                    <div className="category-icon mb-3">
                      <CategoryIcon />
                    </div>
                    <h4 className="category-title">{category.title}</h4>
                  </div>
                  <div className="skills-list">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar key={skillIndex} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="row mt-5">
          <div className="col-12">
            <div className="additional-skills text-center">
              <h4 className="mb-4">Other Technologies I've Worked With</h4>
              <div className="tech-badges">
                {[
                  'Vue.js', 'Angular', 'Python', 'Java', 'PHP', 'Laravel', 
                  'WordPress', 'Firebase', 'Heroku', 'Netlify', 'Redux', 'Next.js'
                ].map((tech, index) => (
                  <span key={index} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

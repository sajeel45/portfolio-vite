import React from 'react';
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaBrain,
  FaRobot,
  FaTools,
  FaPlug
} from 'react-icons/fa';
import './Skills.scss';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      icon: FaCode,
      skills: ["JavaScript", "TypeScript", "HTML", "CSS"]
    },
    {
      title: "Frontend",
      icon: FaLaptopCode,
      skills: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "Bootstrap"]
    },
    {
      title: "Backend",
      icon: FaServer,
      skills: ["Node.js", "Express.js", "Socket.io"]
    },
    {
      title: "Data",
      icon: FaDatabase,
      skills: ["MongoDB", "Redis"]
    },
    {
      title: "AI Engineering",
      icon: FaBrain,
      skills: ["RAG", "LangChain", "AI Agents", "Chatbots", "LLM Tool / Function Calling", "Prompt Engineering", "Conversational Memory", "Web Search Grounding", "Image Generation APIs", "OAuth Integrations (Gmail, Calendar, Drive, GitHub)"]
    },
    {
      title: "AI Tools",
      icon: FaRobot,
      skills: ["Claude", "GitHub Copilot", "Cursor", "Codex"]
    },
    {
      title: "Dev Tools",
      icon: FaTools,
      skills: ["Git/GitHub", "Bitbucket", "VS Code", "Postman", "Insomnia"]
    },
    {
      title: "Integrations",
      icon: FaPlug,
      skills: ["Twilio", "Beehiiv", "Ably", "Yusor Pay", "T-Link", "Clerk", "Stripe"]
    }
  ];

  return (
    <section id="skills" className="skills-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <span className="section-label">03. Skills</span>
              <h2 className="section-title">Skills & Technologies</h2>
              <p className="section-subtitle mono-tag">
                $ stack --list
              </p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="skill-category">
                  <div className="category-header mb-3">
                    <div className="category-icon">
                      <CategoryIcon />
                    </div>
                    <h4 className="category-title">{category.title}</h4>
                  </div>
                  <div className="skill-tags">
                    {category.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

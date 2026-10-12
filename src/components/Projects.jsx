import React, { useState, useEffect } from 'react';
import { 
  FaArrowLeft, 
  FaArrowRight, 
  FaPlay,
  FaCode,
  FaDesktop,
  FaServer,
  FaMobile
} from 'react-icons/fa';
import './Projects.scss';
import stake1 from "../assets/images/stake-1.png"
import stake2 from "../assets/images/stake-2.png"
import stake3 from "../assets/images/stake-3.png"
import speedy1 from "../assets/images/speedy-1.png"
import speedy2 from "../assets/images/speedy-2.png"
import iditech1 from "../assets/images/iditech-1.png"
import iditech2 from "../assets/images/iditech-2.png"
import iditech3 from "../assets/images/iditech-3.png"
import allcare1 from "../assets/images/allcare-1.png"
import allcare2 from "../assets/images/allcare-2.png"
import allcare3 from "../assets/images/allcare-3.png"
import musk1 from "../assets/images/musk-1.png"
import musk2 from "../assets/images/musk-2.png"
import musk3 from "../assets/images/musk-3.png"
import appico1 from "../assets/images/appico-1.png"
import appico2 from "../assets/images/appico-2.png"
import appico3 from "../assets/images/appico-3.png"
import appico4 from "../assets/images/appico-4.png"
import stakeApp1 from "../assets/images/stake-app-1.jpeg"
import stakeApp2 from "../assets/images/stake-app-2.jpeg"
import stakeApp3 from "../assets/images/stake-app-3.jpeg"
import stakeApp4 from "../assets/images/stake-app-4.jpeg"

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 7,
      title: "AllCareMatch",
      category: "fullstack",
      description: "Healthcare marketplace connecting patients and doctors: patients post care requests, doctors apply or get invited, with in-portal chat and specialty-based matching.",
      images: [allcare1, allcare2, allcare3],
      technologies: ["React.js", "Express.js", "MongoDB", "Socket.io"],
      features: [
        "Patient care-request posting",
        "Doctor application and invitation flow",
        "In-portal real-time chat",
        "Specialty-based doctor matching"
      ],
      highlights: {
        communication: "Direct doctor-patient contact"
      },
      status: "Production"
    },
    {
      id: 5,
      title: "Coinvest",
      category: "fullstack",
      description: "Real estate investment platform for buying and selling residential and commercial property, with a custom wallet system handling transactions, balances, and payments tied to listings and investments.",
      images: [stake1, stake2, stake3],
      technologies: ["Next.js", "Node.js", "MongoDB"],
      features: [
        "Property buying and selling",
        "Custom wallet (balances, transactions, payments)",
        "Admin portal"
      ],
      highlights: {
        wallet: "Custom wallet integration"
      },
      status: "Production"
    },
    {
      id: 6,
      title: "Coinvest Mobile App",
      category: "mobile",
      description: "Mobile companion app for Coinvest, built in React Native. Lets users invest in properties, manage their wallet, and access platform features on the go.",
      images: [stakeApp1, stakeApp2, stakeApp3, stakeApp4],
      technologies: ["React Native", "Node.js", "MongoDB"],
      features: [
        "Mobile property investment",
        "Wallet management",
        "Push notifications"
      ],
      highlights: {
        mobile: "React Native app"
      },
      status: "Production"
    },
    {
      id: 4,
      title: "Iditech Tracker",
      category: "fullstack",
      description: "Multi-tenant garage inventory system where each company owner manages an isolated inventory, hidden from other companies on the platform, with admin-level role and inventory permissions.",
      images: [iditech1, iditech2, iditech3],
      technologies: ["Next.js", "Node.js", "Express.js", "MongoDB"],
      features: [
        "Multi-tenant, isolated inventories",
        "Admin-level role and inventory permissions",
        "Graph-based analytics",
        "Multi-format data export"
      ],
      highlights: {
        export: "Multi-format export",
        visualization: "Graphical analytics"
      },
      status: "Production"
    },
    {
      id: 3,
      title: "Speedy Influencer",
      category: "fullstack",
      description: "SaaS tool that generates ready-to-use AI content (YouTube, TikTok, Instagram, blog, product reviews) for creators and affiliate marketers via the OpenAI API, with Stripe-powered subscriptions.",
      images: [speedy1, speedy2],
      technologies: ["Next.js", "Node.js", "MongoDB", "OpenAI API", "Stripe"],
      features: [
        "AI content generation (YouTube, TikTok, IG, blog)",
        "Stripe subscription management",
        "Creator dashboard",
        "Affiliate marketing tools"
      ],
      highlights: {
        ai: "GPT-powered content"
      },
      status: "Production"
    },
    {
      id: 1,
      title: "Musk Inventory System",
      category: "fullstack",
      description: "Inventory system for a fragrance business covering stock movement, purchases, sales, and analytical reporting dashboards. Maintained and managed on an ongoing basis.",
      images: [musk1, musk2, musk3],
      technologies: ["Next.js", "MongoDB"],
      features: [
        "Stock movement tracking",
        "Purchases and sales management",
        "Analytical reporting dashboards"
      ],
      highlights: {
        client: "Fragrance Business",
        status: "Ongoing maintenance"
      },
      status: "Production"
    },
    {
      id: 2,
      title: "Appico App",
      category: "frontend",
      description: "Frontend-only information business web application to showcase work and portfolio. Developed for presentation and marketing purposes.",
      images: [appico1, appico2, appico3, appico4],
      technologies: ["React", "SCSS", "HTML5"],
      features: [
        "Modern responsive UI",
        "Portfolio showcase",
        "Business information display"
      ],
      highlights: {
        type: "Frontend only"
      },
      status: "Production"
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects', icon: FaDesktop },
    { key: 'fullstack', label: 'Full Stack', icon: FaCode },
    { key: 'frontend', label: 'Frontend', icon: FaDesktop },
    { key: 'backend', label: 'Backend', icon: FaServer },
    { key: 'mobile', label: 'Mobile', icon: FaMobile }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="projects-section section">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-header text-center mb-5">
              <span className="section-label">04. Projects</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Showcase of my latest work and technical achievements
              </p>
            </div>
          </div>
        </div>

        {/* Project Filters */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="project-filters text-center">
              {filters.map((filter) => {
                const IconComponent = filter.icon;
                return (
                  <button
                    key={filter.key}
                    className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                    onClick={() => setActiveFilter(filter.key)}
                  >
                    <IconComponent className="me-2" />
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="row g-4">
          {filteredProjects.length === 0 ? (
            <div className="col-12">
              <div className="coming-soon-card text-center p-5 my-4">
                <div className="coming-soon-icon mb-3">
                  <span role="img" aria-label="sparkles">✨</span>
                </div>
                <h3 className="mb-2">Projects Coming Soon</h3>
                <p>Stay tuned! Exciting new projects for this category will be added soon.</p>
              </div>
            </div>
          ) : (
            filteredProjects.map((project, index) => (
              <div key={project.id} className="col-lg-6 col-xl-4">
                <ProjectCard 
                  project={project} 
                  index={index}
                  onSelect={() => setActiveProject(project)}
                />
              </div>
            ))
          )}
        </div>

        {/* Project Modal */}
        {activeProject && (
          <ProjectModal 
            project={activeProject} 
            onClose={() => setActiveProject(null)} 
          />
        )}
      </div>
    </section>
  );
};

// Project Card Component
const ProjectCard = ({ project, index, onSelect }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'fullstack': return <FaCode />;
      case 'frontend': return <FaDesktop />;
      case 'backend': return <FaServer />;
      case 'mobile': return <FaMobile />;
      default: return <FaCode />;
    }
  };

  return (
    <div 
      className={`project-card animate-card`}
      style={{ animationDelay: `${index * 0.1}s` }}
      onClick={onSelect}
    >
      <div className="project-image">
        <img
          src={project.images[currentImage]}
          alt={`${project.title} - View ${currentImage + 1}`}
          className="project-img active"
        />
        {project.images.length > 1 && (
          <>
            <button className="carousel-btn prev" onClick={prevImage}>
              <FaArrowLeft />
            </button>
            <button className="carousel-btn next" onClick={nextImage}>
              <FaArrowRight />
            </button>
          </>
        )}
        <div className="image-indicators">
          {project.images.map((_, idx) => (
            <span
              key={idx}
              className={`indicator ${idx === currentImage ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setCurrentImage(idx); }}
            />
          ))}
        </div>
  {/* Removed project-overlay and overlay-content for clean carousel */}
      </div>

      <div className="project-content improved-project-content">
        <div className="project-header d-flex align-items-center justify-content-between mb-2">
          <div className="d-flex align-items-center">
            <span className="category-icon me-2">{getCategoryIcon(project.category)}</span>
            <h3 className="project-title mb-0">{project.title}</h3>
          </div>
          <span className={`category-badge ${project.category}`}>{project.category.toUpperCase()}</span>
        </div>

        <p className="project-description mb-2" title={project.description}>
          {project.description.length > 120 ? project.description.substring(0, 120) + "..." : project.description}
        </p>

        <div className="project-highlights d-flex flex-wrap gap-2 mb-2">
          {Object.entries(project.highlights).map(([key, value]) => (
            <div key={key} className="highlight-item px-2 py-1 rounded bg-dark text-light">
              <span className="highlight-label fw-bold text-capitalize me-1">{key}:</span>
              <span className="highlight-value">{value}</span>
            </div>
          ))}
        </div>

        <div className="project-tech d-flex flex-wrap gap-2">
          {project.technologies.map((tech, idx) => (
            <span key={idx} className="tech-tag px-2 py-1 rounded bg-secondary text-light">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Project Modal Component
const ProjectModal = ({ project, onClose }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-content">
          <div className="modal-image-section">
            <div className="image-carousel">
              <img
                src={project.images[currentImage]}
                alt={`${project.title} - View ${currentImage + 1}`}
                className="modal-image"
              />
              
              {project.images.length > 1 && (
                <>
                  <button className="carousel-btn prev" onClick={prevImage}>
                    <FaArrowLeft />
                  </button>
                  <button className="carousel-btn next" onClick={nextImage}>
                    <FaArrowRight />
                  </button>
                </>
              )}
              
              <div className="carousel-indicators">
                {project.images.map((_, idx) => (
                  <button
                    key={idx}
                    className={`indicator ${idx === currentImage ? 'active' : ''}`}
                    onClick={() => setCurrentImage(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="modal-info-section">
            <div className="project-header">
              <h2 className="project-title">{project.title}</h2>
              <span className={`status-badge ${project.status.toLowerCase()}`}>
                {project.status}
              </span>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-highlights-grid">
              {Object.entries(project.highlights).map(([key, value]) => (
                <div key={key} className="highlight-card">
                  <div className="highlight-value">{value}</div>
                  <div className="highlight-label">{key}</div>
                </div>
              ))}
            </div>

            <div className="features-section">
              <h4>Key Features</h4>
              <div className="features-grid">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="technologies-section">
              <h4>Technologies Used</h4>
              <div className="tech-stack">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;

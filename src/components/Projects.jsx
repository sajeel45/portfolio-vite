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

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "fullstack",
      description: "A complete modern e-commerce solution with React frontend, Node.js backend, and advanced features like real-time inventory, AI-powered recommendations, and seamless payment integration.",
      images: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500", 
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redux", "Socket.io"],
      features: [
        "🔐 Advanced user authentication & authorization",
        "🛍️ AI-powered product recommendations",
        "💳 Multi-payment gateway integration",
        "📱 Progressive Web App (PWA)",
        "📊 Real-time analytics dashboard",
        "🚀 Microservices architecture"
      ],
      highlights: {
        performance: "99.9% uptime",
        users: "10K+ active users",
        revenue: "$500K+ processed"
      },
      status: "Production"
    },
    {
      id: 2,
      title: "AI Task Management Suite",
      category: "fullstack",
      description: "Revolutionary task management platform with AI-powered insights, team collaboration, and smart automation features that boost productivity by 40%.",
      images: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ],
      technologies: ["React", "TypeScript", "Python", "TensorFlow", "WebSocket", "PostgreSQL"],
      features: [
        "🤖 AI-powered task prioritization",
        "👥 Real-time team collaboration",
        "📈 Advanced analytics & insights",
        "🎯 Smart deadline predictions",
        "📱 Cross-platform synchronization",
        "🔔 Intelligent notifications"
      ],
      highlights: {
        efficiency: "40% productivity boost",
        teams: "500+ teams",
        tasks: "1M+ tasks managed"
      },
      status: "Beta"
    },
    {
      id: 3,
      title: "FinTech Dashboard",
      category: "frontend",
      description: "Sophisticated financial dashboard with real-time market data, portfolio management, and advanced charting capabilities for institutional investors.",
      images: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ],
      technologies: ["React", "D3.js", "WebSocket", "Chart.js", "Material-UI", "Redux"],
      features: [
        "📊 Real-time market data visualization",
        "💰 Portfolio performance tracking",
        "📈 Advanced technical analysis tools",
        "🔔 Smart trading alerts",
        "📱 Mobile-first responsive design",
        "🔒 Bank-level security"
      ],
      highlights: {
        data: "Real-time processing",
        assets: "$100M+ tracked",
        latency: "<50ms response"
      },
      status: "Production"
    },
    {
      id: 4,
      title: "Healthcare Mobile App",
      category: "mobile",
      description: "Comprehensive healthcare mobile application with telemedicine features, appointment scheduling, and health monitoring capabilities.",
      images: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ],
      technologies: ["React Native", "Node.js", "MongoDB", "WebRTC", "Firebase"],
      features: [
        "🏥 Telemedicine video consultations",
        "📅 Smart appointment scheduling",
        "💊 Medication reminders",
        "📊 Health metrics tracking",
        "🔔 Emergency contact system",
        "📱 Offline mode support"
      ],
      highlights: {
        patients: "50K+ patients",
        consultations: "100K+ consultations",
        rating: "4.8/5 rating"
      },
      status: "Production"
    },
    {
      id: 5,
      title: "Blockchain Analytics Platform",
      category: "backend",
      description: "Advanced blockchain analytics platform for cryptocurrency tracking, transaction analysis, and compliance monitoring with real-time insights.",
      images: [
        "/api/placeholder/800/500",
        "/api/placeholder/800/500"
      ],
      technologies: ["Python", "FastAPI", "Ethereum", "Web3.py", "Redis", "Kafka"],
      features: [
        "⛓️ Multi-blockchain support",
        "📊 Transaction flow analysis",
        "🔍 Compliance monitoring",
        "📈 Market sentiment analysis",
        "🔔 Real-time alerts",
        "🔒 Enterprise security"
      ],
      highlights: {
        transactions: "1B+ transactions",
        chains: "10+ blockchains",
        accuracy: "99.9% accuracy"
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
          {filteredProjects.map((project, index) => (
            <div key={project.id} className="col-lg-6 col-xl-4">
              <ProjectCard 
                project={project} 
                index={index}
                onSelect={() => setActiveProject(project)}
              />
            </div>
          ))}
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
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered && project.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % project.images.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [isHovered, project.images.length]);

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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="project-image">
        {project.images.map((image, idx) => (
          <img
            key={idx}
            src={image}
            alt={`${project.title} - View ${idx + 1}`}
            className={`project-img ${idx === currentImage ? 'active' : ''}`}
          />
        ))}
        
        <div className="project-overlay">
          <div className="overlay-content">
            <div className="project-status">{project.status}</div>
            <button className="view-btn" onClick={onSelect}>
              <FaPlay className="me-2" />
              View Details
            </button>
          </div>
        </div>

        <div className="image-indicators">
          {project.images.map((_, idx) => (
            <span
              key={idx}
              className={`indicator ${idx === currentImage ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="project-content">
        <div className="project-header">
          <h3 className="project-title">
            {getCategoryIcon(project.category)}
            {project.title}
          </h3>
          <span className={`category-badge ${project.category}`}>
            {project.category}
          </span>
        </div>

        <p className="project-description">
          {project.description.substring(0, 120)}...
        </p>

        <div className="project-highlights">
          {Object.entries(project.highlights).map(([key, value]) => (
            <div key={key} className="highlight-item">
              <span className="highlight-value">{value}</span>
              <span className="highlight-label">{key}</span>
            </div>
          ))}
        </div>

        <div className="project-tech">
          {project.technologies.slice(0, 3).map((tech, idx) => (
            <span key={idx} className="tech-tag">{tech}</span>
          ))}
          {project.technologies.length > 3 && (
            <span className="tech-more">+{project.technologies.length - 3}</span>
          )}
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

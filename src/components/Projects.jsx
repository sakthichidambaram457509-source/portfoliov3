export const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio website built using React showcasing my skills, projects, and learning journey.",
      tech: ["React", "CSS", "JavaScript"],
      github: "#",
      live: "#",
    },
    {
      title: "QR Code Generator",
      description:
        "Generate and download QR codes dynamically using React and QR Code API integration.",
      tech: ["React", "API", "JavaScript"],
      github: "https://github.com/sakthichidambaram457509-source/Qrcode-generator",
      live: "https://qrcode-gen-1.vercel.app/",
    },
    {
      title: "Student Management System",
      description:
        "A Spring Boot backend application for managing student records using REST APIs and MySQL.",
      tech: ["Java", "Spring Boot", "MySQL"],
      github: "https://github.com/sakthichidambaram457509-source/student-management-system",
      live: "https://studentms1.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github}>GitHub</a>
              <a href={project.live}>Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
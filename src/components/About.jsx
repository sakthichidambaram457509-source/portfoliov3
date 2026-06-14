export const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="section-title">About Me</h2>

      <div className="about-container">
        <div className="about-text">
          <p>
            I am a Computer Science student passionate about Full Stack
            Development and modern web technologies.
          </p>

          <p>
            I build responsive frontend applications using React and
            develop backend services using Java, Spring Boot, and MySQL.
          </p>

          <p>
            Currently, I am focusing on improving my React skills and
            learning backend development to become a complete Full Stack
            Developer.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <h3>3rd Year</h3>
            <p>Computer Science</p>
          </div>

          <div className="about-card">
            <h3>3+</h3>
            <p>Projects Built</p>
          </div>

          <div className="about-card">
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>

          <div className="about-card">
            <h3>Spring Boot</h3>
            <p>Backend Development</p>
          </div>
        </div>
      </div>
    </section>
  );
};
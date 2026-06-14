export const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">

        <div className="hero-text">
          <h1>
            Hi, I'm <span>Sakthi</span> 👋
          </h1>

          <h2>Aspiring Full Stack Developer</h2>

          <p>
            Passionate about building modern web applications using
            React, Java, Spring Boot, and MySQL.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/profile.jpg"
            alt="Sakthi"
          />
        </div>

      </div>
    </section>
  );
};
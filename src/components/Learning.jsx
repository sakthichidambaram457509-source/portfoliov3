export const Learning = () => {
  const learningSkills = [
    "Context API",
    "React Router",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT Authentication"
  ];

  return (
    <section id="learning" className="learning">
      <h2 className="section-title">Currently Learning</h2>

      <p className="learning-text">
        I continuously improve my skills by learning modern technologies
        used in Full Stack Development.
      </p>

      <div className="learning-grid">
        {learningSkills.map((skill) => (
          <div className="learning-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};
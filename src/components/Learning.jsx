export const Learning = () => {
  const learningSkills = [
    "Linux",
    "AWS",
    "Docker",
    "Kubernetes"
  ];

  return (
    <section id="learning" className="learning">
      <h2 className="section-title">Currently Learning</h2>

      <p className="learning-text">
        I am currently learning Cloud Computing and DevOps technologies to build,
        deploy, and manage scalable applications using modern cloud platforms and tools.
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
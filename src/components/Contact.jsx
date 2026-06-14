import { FaEnvelope, FaGithub } from "react-icons/fa";

export const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact Me</h2>

      <div className="contact-links">
        <a href="mailto:sakthichidambaram457509@gmail.com">
          <FaEnvelope /> Email
        </a>

        <a
          href="https://github.com/sakthichidambaram457509-source"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub /> GitHub
        </a>
      </div>
    </section>
  );
};
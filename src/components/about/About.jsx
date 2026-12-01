import "./about.css";
import Me from "../../img/tojee.png";
import { ThemeContext } from "../context";
import { useContext } from "react";

const About = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  const skills = {
    languages: ["Python", "Java", "JavaScript", "C", "PHP"],
    web: ["HTML5", "CSS3", "REST APIs", "JSON"],
    frameworks: ["React.js", "Node.js", "Django", "Express.js"],
    ai: ["AI", "LLM", "Prompt Engineering", "NLP", "RAG", "LangChain", "Claude AI"],
    cloud: ["Docker", "Kubernetes", "SAP AI Core", "Cloud Platforms", "CI/CD"],
    devTools: ["GitHub", "Data Structures", "Algorithms", "OOP"],
    databases: ["MongoDB", "SQL", "PostgreSQL"]
  };

  const skillLabels = {
    languages: "Languages",
    web: "Web Development",
    frameworks: "Frameworks",
    ai: "AI / Machine Learning",
    cloud: "Cloud",
    devTools: "Dev Tools",
    databases: "Databases"
  };

  return (
    <div className="a">
      <div className="a-left">
        <div className="a-card bg"></div>
        <div className="a-card">
          <img src={Me} alt="" className="a-img" />
        </div>
      </div>
      <div className="a-right">
        <h1 className="a-title">About Me</h1>
        <p className="a-desc">
          MCA graduate from Amal Jyothi College of Engineering with hands-on experience
          in full-stack development, Python scripting, and database-driven applications.
          Certified Kubernetes Administrator and Oracle Generative AI Professional with
          practical experience in cloud platforms, AI tools, and containerized environments.
        </p>

        <div style={{ marginTop: "15px" }}>
          <h1 className="a-title">Skills</h1>
          <div className="a-desc">
            <ul style={{ color: darkMode ? "#9f8ed7" : "#333" }}>
              {Object.keys(skillLabels).map((key) => (
                <li key={key}>
                  <strong>{skillLabels[key]}:</strong> {skills[key].join(", ")}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

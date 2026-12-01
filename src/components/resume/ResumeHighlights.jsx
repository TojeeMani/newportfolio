import React, { useContext } from "react";
import "./resumeHighlights.css";
import { ThemeContext } from "../context";

const ResumeHighlights = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  return (
    <section className="resume" data-theme={darkMode ? "dark" : "light"}>
      <h1 className="resume-title">Experience &amp; Projects</h1>

      <div className="resume-grid">
        <div className="resume-column">
          <h2>Experience</h2>
          <article className="resume-card">
            <div className="resume-card-header">
              <h3>Python &amp; Django Intern</h3>
              <span>Jun 2024 – Jul 2024</span>
            </div>
            <p><strong>NESTSOFT Technologies, Kochi</strong></p>
            <p>Built Django web applications in an Agile team and reported sprint progress to supervisors.</p>
          </article>

          <article className="resume-card">
            <div className="resume-card-header">
              <h3>MERN Stack Intern</h3>
              <span>May 2023</span>
            </div>
            <p><strong>AinsOft Solutions, Trivandrum</strong></p>
            <p>Developed web applications and improved practical full-stack and problem-solving skills.</p>
          </article>

          <h2>Education</h2>
          <article className="resume-card">
            <div className="resume-card-header">
              <h3>Integrated MCA</h3>
              <span>2021 – 2026</span>
            </div>
            <p><strong>Amal Jyothi College of Engineering (Autonomous)</strong></p>
          </article>
        </div>

        <div className="resume-column">
          <h2>Featured Projects</h2>
          <article className="resume-card">
            <div className="resume-card-header">
              <h3>Chat with PDF</h3>
              <span>AI Project</span>
            </div>
            <p>
              An AI-powered PDF reader that lets users upload documents and ask
              questions about their content using RAG and LLM-based responses.
            </p>
            <p className="resume-tech">
              Python · Streamlit · LangChain · RAG · LLM · Vector Databases
            </p>
            <a
              className="resume-project-link"
              href="https://t-chatpdf.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Project
            </a>
          </article>

          <article className="resume-card">
            <div className="resume-card-header">
              <h3>TurfEase</h3>
              <span>Apr 2026</span>
            </div>
            <p>Sports complex management platform with booking, scheduling, authentication, and role-based access.</p>
            <p className="resume-tech">React.js · Node.js · Express.js · MongoDB · JWT · REST APIs</p>
          </article>

          <article className="resume-card">
            <div className="resume-card-header">
              <h3>Vege Store</h3>
              <span>Jan 2024 – Mar 2024</span>
            </div>
            <p>Full e-commerce experience for buying and selling fresh vegetables.</p>
            <p className="resume-tech">PHP · AJAX · JavaScript · HTML · CSS · Bootstrap · jQuery</p>
          </article>

          <h2>Certifications</h2>
          <article className="resume-card certification-card">
            <p><strong>Certified Kubernetes Administrator (CKA)</strong><span>Apr 2026</span></p>
            <p><strong>Oracle Cloud Data Science Professional</strong><span>Oct 2025</span></p>
            <p><strong>Oracle Generative AI Professional</strong><span>Apr 2025</span></p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ResumeHighlights;

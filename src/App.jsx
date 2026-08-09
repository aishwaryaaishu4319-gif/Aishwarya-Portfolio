import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="logo">
            Aishwarya <span>N V</span>
          </a>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

        </div>
      </header>


      {/* ================= HOME ================= */}
      <section id="home" className="hero">

        <div className="hero-container">

          <div className="hero-content">

            <p className="eyebrow">
              COMPUTER SCIENCE & ENGINEERING STUDENT
            </p>

            <h1>
              Aishwarya <span>N V</span>
            </h1>

            <h2>
              Software Developer
              <span className="separator">|</span>
              Full Stack Developer
            </h2>

            <p className="hero-description">
              I build practical web applications and explore Artificial
              Intelligence to create useful, reliable and user-friendly
              digital solutions.
            </p>

            <div className="hero-buttons">

              <a
                href="/Aishwarya_N_V_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View Resume
              </a>

              <a
                href="/Aishwarya_N_V_resume.pdf"
                download="Aishwarya_N_V_Resume.pdf"
                className="btn btn-outline"
              >
                Download Resume
              </a>

              <a
                href="#projects"
                className="btn btn-secondary"
              >
                View Projects
              </a>

            </div>

            <div className="hero-skills">
              <span>Python</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Node.js</span>
              <span>SQL</span>
              <span>AI</span>
            </div>

          </div>


          {/* ================= PROFILE ================= */}
          <div className="hero-profile">

            <div className="profile-wrapper">

              <div className="profile-blue-box"></div>

              <div className="profile-image-container">

                <img
                  src="/profile.jpg"
                  alt="Aishwarya N V"
                  className="profile-image"
                />

              </div>

            </div>

            <div className="profile-info">
              <strong>Aishwarya N V</strong>
              <span>Software Developer & AI Enthusiast</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}
      <section id="about" className="section">

        <div className="section-heading">
          <p>ABOUT ME</p>
          <h2>Building skills with purpose</h2>
        </div>

        <div className="about-grid">

          <div className="about-text">

            <h3>
              I enjoy turning ideas into practical solutions.
            </h3>

            <p>
              I am a Computer Science and Engineering student interested
              in software development, full-stack technologies and
              Artificial Intelligence.
            </p>

            <p>
              I enjoy learning through projects and understanding how
              modern technologies can be used to solve real-world
              problems.
            </p>

            <p>
              My current focus is strengthening my programming,
              frontend, backend and AI development skills while building
              practical projects.
            </p>

          </div>


          <div className="about-cards">

            <div className="about-card">
              <span>01</span>

              <div>
                <h3>Learn</h3>
                <p>
                  Continuously improving my technical knowledge.
                </p>
              </div>
            </div>

            <div className="about-card">
              <span>02</span>

              <div>
                <h3>Build</h3>
                <p>
                  Creating practical applications through projects.
                </p>
              </div>
            </div>

            <div className="about-card">
              <span>03</span>

              <div>
                <h3>Explore</h3>
                <p>
                  Exploring AI and modern software technologies.
                </p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}
      <section id="skills" className="section section-light">

        <div className="section-heading">
          <p>SKILLS</p>
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">PY</div>
            <h3>Python</h3>
            <p>
              Programming, problem solving and backend development.
            </p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">JS</div>
            <h3>JavaScript</h3>
            <p>
              Building interactive and dynamic web applications.
            </p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">RE</div>
            <h3>React.js</h3>
            <p>
              Component-based frontend development.
            </p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">ND</div>
            <h3>Node.js</h3>
            <p>
              Backend development and API concepts.
            </p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">SQL</div>
            <h3>SQL</h3>
            <p>
              Database queries, data management and MySQL.
            </p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">AI</div>
            <h3>Generative AI</h3>
            <p>
              Exploring LLMs and AI-powered applications.
            </p>
          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}
      <section id="projects" className="section">

        <div className="section-heading">
          <p>PROJECTS</p>
          <h2>Selected Work</h2>
        </div>

        <div className="projects-grid">

          {/* AI CODING ASSISTANT */}
          <article className="project-card">

            <div className="project-top">
              <span>01</span>
              <span>AI</span>
            </div>

            <h3>AI Coding Assistant</h3>

            <p>
              An AI-powered coding assistant that helps users understand
              programming problems, generate solutions and improve their
              coding workflow.
            </p>

            <div className="project-tags">
              <span>Python</span>
              <span>Streamlit</span>
              <span>AI</span>
              <span>LLM</span>
            </div>

            <a
              href="https://ai-coding-assistant-jjbre3mmjeqdudmwsyjpku.streamlit.app/"
              className="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo →
            </a>

          </article>


          {/* SPACE ESCAPE RUNNER */}
          <article className="project-card">

            <div className="project-top">
              <span>02</span>
              <span>MOBILE</span>
            </div>

            <h3>Space Escape Runner</h3>

            <p>
              A space-themed mobile game developed using React Native
              and Expo with obstacles, scoring and high-score storage.
            </p>

            <div className="project-tags">
              <span>React Native</span>
              <span>Expo</span>
              <span>JavaScript</span>
              <span>AsyncStorage</span>
            </div>

            <a
              href="https://github.com/aishwaryaaishu4319-gif/SpaceEscapeRunner"
              className="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub →
            </a>

          </article>


          {/* CAREER INTELLIGENCE PLATFORM */}
          <article className="project-card">

            <div className="project-top">
              <span>03</span>
              <span>FULL STACK</span>
            </div>

            <h3>Career Intelligence Platform</h3>

            <p>
              A career-focused platform for tracking learning,
              analysing skills and providing intelligent career guidance.
            </p>

            <div className="project-tags">
              <span>React</span>
              <span>Python</span>
              <span>AI</span>
              <span>SQL</span>
            </div>

            <span className="project-link project-coming">
              In Development
            </span>

          </article>

        </div>

      </section>


      {/* ================= EDUCATION ================= */}
      <section id="education" className="section section-light">

        <div className="section-heading">
          <p>EDUCATION</p>
          <h2>Academic Background</h2>
        </div>

        <div className="education-card">

          <div className="education-number">
            B.Tech
          </div>

          <div>

            <h3>
              Computer Science & Engineering
            </h3>

            <h4>
              Sampoorna Group of Institutions and Technology
            </h4>

            <p>
              Visvesvaraya Technological University (VTU)
            </p>

            <span>
              Computer Science & Engineering
            </span>

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}
      <section id="contact" className="section">

        <div className="contact-box">

          <div className="contact-intro">

            <p>CONTACT</p>

            <h2>
              Let's connect and
              <br />
              build something useful.
            </h2>

            <p>
              I am open to internships, software development
              opportunities, collaborations and interesting projects.
            </p>

          </div>


          <div className="contact-list">

            {/* Replace with your actual email */}
            <a href="mailto:your-email@example.com">
              <span>Email</span>
              <strong>→</strong>
            </a>


            {/* GitHub */}
            <a
              href="https://github.com/aishwaryaaishu4319-gif"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <strong>→</strong>
            </a>


            {/* Replace with your actual LinkedIn URL */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LinkedIn</span>
              <strong>→</strong>
            </a>


            {/* Resume */}
            <a
              href="/Aishwarya_N_V_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View Resume</span>
              <strong>→</strong>
            </a>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer>

        <div className="footer-content">

          <p>
            © 2026 Aishwarya N V
          </p>

          <p>
            Built with React
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;
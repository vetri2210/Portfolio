import React from 'react'

function Avatar({ src, initials }: { src: string; initials: string }) {
  const [error, setError] = React.useState(false)
  return (
    <div className="avatar">
      {!error ? (
        <img src={src} alt="Profile" onError={() => setError(true)} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`section ${className ?? ''}`}>
      <div className="section-header">
        <h2>{title}</h2>
      </div>
      <div className="section-card gradient">
        {children}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="name">VETRI J</div>
        <div className="contact">
          <a className="email" href="mailto:vetri.j2005@gmail.com">vetri.j2005@gmail.com</a>
          <span>·</span>
          <a href="tel:+918610522122">8610522122</a>
          <span>·</span>
          <span>CHENNAI, TN</span>
          <span>·</span>
          <a className="linkedin" href="https://www.linkedin.com/in/vetri-j-357339290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">linkedin.com</a>
        </div>
      </header>

      <div className="mosaic">
      <Section title="Objective" className="objective">
        <p>
          Pre-final year Information Technology student with a strong foundation in programming, problem-solving, and
          hands-on project work. Passionate about <b>Web Development</b> and <b>UI/UX Design</b>, seeking an internship
          to gain practical experience and contribute to real-world, user-focused solutions.
        </p>
      </Section>

      <Section title="Education" className="education">
        <ul className="list">
          <li>
            <div className="row">
              <b>B.Tech - INFORMATION TECHNOLOGY, Anna University, MIT campus</b>
            </div>
          </li>
          <li>
            <div className="row">
              <b>HSC, MCTM HS SCHOOL</b>
            </div>
          </li>
          <li>
            <div className="row">
              <b>SSLC, MCTM HS SCHOOL</b>
            </div>
          </li>
        </ul>
      </Section>

      <Section title="Skills" className="skills">
        <div className="skill-icons">
          <img
            src="/c-logo.png"
            alt="C"
            title="C"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement
              target.onerror = null
              target.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-plain.svg'
            }}
          />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" />
        </div>
      </Section>

      <Section title="Projects" className="projects-tile">
        <div className="projects">
          <div className="project">
            <h3>ExpertEase</h3>
            <p>An easy-to-use platform where freelancers can register with their skills and experience, and clients can discover and hire them based on specific requirements.</p>
          </div>
          <div className="project">
            <h3>SNEAKZ</h3>
            <p>Created an E-commerce sneaker website with HTML5 and CSS.</p>
          </div>
          <div className="project">
            <h3>GYM FITNESS TRACKER DATABASE</h3>
            <p>
              Designed and implemented an OracleDB system with PL/SQL functions and triggers to manage the progress of
              gym members, integrating it with a Flask-based web interface for real-time profile updates and reporting.
            </p>
          </div>
          <div className="project">
            <h3>STUDENT ENROLLMENT SYSTEM</h3>
            <p>
              Built a student course enrollment system in C that allows students to add or drop courses and uses a
              priority-based waiting list to ensure fair and efficient enrollment.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Courses" className="courses">
        <ul className="list">
          <li>
            <div className="row">
              <b>BS Programming and DATA SCIENCE, IIT MADRAS</b>
            </div>
          </li>
          <li>
            <div className="row">
              <b>Python for data science, NPTEL</b>
            </div>
          </li>
          <li>
            <div className="row">
              <b>Introduction to app development, IITM SHAASTRA</b>
            </div>
          </li>
          <li>
            <div className="row">
              <b>UI/UX DESIGN, IITM SHAASTRA</b>
            </div>
          </li>
        </ul>
      </Section>
      </div>

      <footer className="footer">© {new Date().getFullYear()} Vetri J</footer>
    </div>
  )
}



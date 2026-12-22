import { Link } from 'react-router-dom';
import profileImage from '../assets/profile.jpg';
import {
  SiDotnet,
  SiSqlite,
  SiHtml5,
} from "react-icons/si";
import {
  FaJava,
  FaCss3Alt,
  FaMicrosoft,
  FaHashtag,
  FaGraduationCap,
  FaUsers,
} from "react-icons/fa";
import resumePdf from '../assets/Navya_Sharma_Resume_.pdf';
import {
  FaBrain,
  FaLaptopCode,
} from "react-icons/fa";
import Skills from "../components/Skills";
import "./Home.css";
import JourneyTimeline from "../components/JourneyTimeline";

export default function Home() {
  const techItems = [
    { icon: <FaJava />, label: "Java" },
    { icon: <FaHashtag />, label: "C#" },
    { icon: <SiDotnet />, label: ".NET" },
    { icon: <SiHtml5 />, label: "HTML" },
    { icon: <FaCss3Alt />, label: "CSS" },
    { icon: <SiSqlite />, label: "SQL" },
    { icon: <FaMicrosoft />, label: "Azure" }
  ];
  return (
    <main className="portfolio-home">
      <section className="home-hero page-entrance" aria-labelledby="home-heading">
        <div className="home-hero-content">
          <h1 id="home-heading" className="text-white-gradient" style={styles.heading}>
            Navya Sharma
          </h1>

          <h2 style={styles.kicker}>
            Full-Stack Software Engineer · AI Enthusiast · Serial Leader 
          </h2>

          <p className="hero-tagline">
            Turning <span className="hero-tagline-question">&ldquo;what if?&rdquo;</span> into{' '}
            <span className="hero-tagline-next">&ldquo;what&apos;s next?&rdquo;</span>
          </p>

          <p style={styles.description}>
            <span style={styles.descriptionHighlight}> 
              Give me an interesting problem and a blank editor, and I&apos;ll build a solution from scratch. 
              
              <p></p>I love creating full-stack applications, experimenting with AI, and transforming ambitious ideas into software people actually use. </span>
          </p>

          <div className="hero-metrics" role="group" aria-label="Impact and expertise">

        <div className="hero-metric">
          <FaLaptopCode className="hero-metric-icon" aria-hidden="true" />
          <h3 className="hero-metric-value">Full-Stack</h3>
          <p className="hero-metric-label">Product Development</p>
        </div>

        <div className="hero-metric">
          <FaBrain className="hero-metric-icon" aria-hidden="true" />
          <h3 className="hero-metric-value">AI Powered</h3>
          <p className="hero-metric-label">Software Solutions</p>
        </div>

        <div className="hero-metric">
          <FaUsers className="hero-metric-icon" aria-hidden="true" />
          <h3 className="hero-metric-value">User-Centric</h3>
          <p className="hero-metric-label">Design</p>
        </div>

      </div>

          <div style={styles.buttonRow}>
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" style={styles.button}>
              View Resume
            </a>
            <Link to="/contact" style={styles.button}>
              Contact Me
            </Link>
          </div>
        </div>

        {/*
        <div style={styles.center}>
          <div className="tech-slider">
            <div className="tech-track">
              {techItems.concat(techItems).map((item, index) => (
                <div key={index} style={styles.techItem}>
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        */}

        <div className="home-portrait">
          <img
            src={profileImage}
            alt="Navya Sharma"
            style={styles.image}
          />
        </div>
      </section>

      <section className="skills-section education-section" aria-labelledby="education-heading">
        <div className="skills-container">
          <p className="skills-eyebrow">01 / ACADEMIC FOUNDATION</p>
          <h2 className="skills-heading" id="education-heading">Education<span>.</span></h2>
        <div className="education-card">
          <div className="education-emblem" aria-hidden="true">
            <FaGraduationCap />
          </div>
          <div className="education-content">
            <div className="education-header">
              <p className="education-eyebrow">Rutgers University</p>
              <span className="education-dates">2021 &ndash; 2025</span>
            </div>
            <p className="education-location">New Brunswick, New Jersey</p>
            <h3 className="education-degree">Bachelor of Science in Computer Science</h3>
            <p className="education-minors-label">Minors</p>
            <div className="education-subjects" aria-label="Minors">
              <span>Data Science</span>
              <span>Creative Writing</span>
            </div>
          </div>
        </div>
        </div>
      </section>
      <Skills />
      
      {/* Your new interactive timeline */}
      <JourneyTimeline />
    </main>
  );
}

const styles = {
  techSlider: {
    gridArea: "slider",
    width: "100%",
  },

  kicker: {
    marginTop: "14px",
    textTransform: "uppercase",
    fontSize: "14px",
    letterSpacing: "2px",
    background: "linear-gradient(90deg, #60a5fa, #a78bfa)", // blue to purple
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "#60a5fa",
    fontWeight: "600",
    marginBottom: "15px",
  },

  heading: {
    fontFamily: "JetBrains Mono, IBM Plex Mono, monospace",
    fontSize: "clamp(36px, 6vw, 72px)",
    lineHeight: "1",
    marginBottom: "10px",
    letterSpacing: "-1px",
  },

  subheading: {
    fontSize: "20px",
    color: "#38bdf8", // cyan accent
    marginBottom: "20px",
    fontWeight: "500",
  },

  description: {
    fontSize: "16px",
    color: "#94a3b8",
    marginBottom: "30px",
    lineHeight: "1.7",
    maxWidth: "520px",
    borderLeft: "2px solid rgba(56,189,248,0.4)",
    paddingLeft: "16px",
},

  descriptionAccent: {
    color: "#e2e8f0",
    fontWeight: "500",
  },

  button: {
    padding: "10px 18px",
    fontSize: "16px",
    textDecoration: "none",
    background: "linear-gradient(90deg, #60a5fa, #a78bfa)",
    color: "white",
    borderRadius: "6px",
  },

  buttonRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    justifyContent: "flex-start",
    marginTop: "24px",
  },

  primaryButton: {
    padding: "14px 24px",
    backgroundColor: "#111",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: "500",
    transition: "all 0.25s ease",
  },

  secondaryButton: {
    padding: "14px 24px",
    border: "1px solid #111",
    color: "#111",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: "500",
    transition: "all 0.25s ease",
  },

  image: {
    display: "block",
    width: "100%",
    borderRadius: "16px",
    objectFit: "cover",
    boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
    transition: "transform 0.3s ease",
  },

  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "30px",
    marginTop: "0px",
    marginBottom: "0",
  },

  metricNumber: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#e2e8f0",
    marginBottom: "8px",
  },

  metricLabel: {
    fontSize: "13px",
    color: "#94a3b8",
    lineHeight: "1.5",
  },

  badge: {
    padding: "6px 12px",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "20px",
    backgroundColor: "rgba(255,255,255,0.05)",
    fontSize: "14px",
  },

  iconItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 12px",
    borderRadius: "20px",
    backgroundColor: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.15)",
    fontSize: "13px",
  },

  techStack: {
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
    marginBottom: "30px",
  },

  techItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 14px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.15)",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },

  center: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginTop: "-100px",
  },

  educationSection: {
    maxWidth: "800px",
    margin: "60px auto",
    padding: "80px 20px",
  },

  sectionTitle: {
    fontFamily: "JetBrains Mono, IBM Plex Mono, monospace",
    fontSize: "14px",
    letterSpacing: "2px",
    color: "#38bdf8",
    textTransform: "uppercase",
    marginBottom: "30px",
  },

  educationCard: {
    padding: "24px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(8px)",
  },

  educationHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },

  schoolName: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#e2e8f0",
  },

  educationDates: {
    fontSize: "13px",
    color: "#94a3b8",
    fontFamily: "JetBrains Mono, monospace",
  },

  degree: {
    fontSize: "16px",
    color: "#cbd5f5",
    marginBottom: "6px",
  },

  minors: {
    fontSize: "14px",
    color: "#94a3b8",
  },
  
};

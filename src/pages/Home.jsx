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
} from "react-icons/fa";
import resumePdf from '../assets/Navya_Sharma_Resume_.pdf';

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
        <section className="hero-background grid-overlay animate" style={styles.hero}>
            <div style={styles.left}>

                <h1 style={styles.heading}>
                    Navya Sharma
                </h1>

                <br />

                <h2 style={styles.kicker}>
                    Software Engineer • Systems Builder • Problem Solver   
                </h2>

                <p style={styles.description}>
                    <span style={styles.descriptionHighlight}>Building full-stack systems and production-scale applications. </span>
                    <br />
                    Enhancing user experience and optimizing performance. 
                    <br />
                    Creating real-world impact and innovating solutions.
                </p>

                <div style={styles.metrics}>
                    <div>
                        <h3 style={styles.metricNumber}>100+</h3>
                        <p style={styles.metricLabel}>Users Supported</p>
                    </div>
                    <div>
                        <h3 style={styles.metricNumber}>25%</h3>
                        <p style={styles.metricLabel}>Performance Improvements</p>
                    </div>
                    <div>
                        <h3 style={styles.metricNumber}>1,500+</h3>
                        <p style={styles.metricLabel}>Students Impacted</p>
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

            <div style={styles.right}>
                <img
                    src={profileImage}
                    alt="Navya Sharma"
                    style={styles.image}
                />
            </div>
        </section>
    );
}

const styles = {
  hero: {
    display: "grid",
    gridTemplateAreas: `
      "left right"
      "slider slider"
      "button button"
    `,
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "120px 20px",
    rowGap: "20px",
    columnGap: "80px",  
  },

  left: {
    gridArea: "left",
  },

  right: {
    gridArea: "right",
    display: "flex",
    justifyContent: "center",
  },

  techSlider: {
    gridArea: "slider",
    width: "100%",
  },

  kicker: {
    textTransform: "uppercase",
    fontSize: "14px",
    letterSpacing: "2px",
    color: "#82a5f0ff",
    fontWeight: "600",
    marginBottom: "15px",
  },

  heading: {
    fontFamily: "JetBrains Mono, IBM Plex Mono, monospace",
    fontSize: "72px",
    lineHeight: "1",
    marginBottom: "10px",
    letterSpacing: "-1px",
    background: "linear-gradient(90deg, #60a5fa, #a78bfa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "#ffffffff"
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
    width: "340px",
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
    fontSize: "28px",
    fontWeight: "600",
  },

  metricLabel: {
    fontSize: "13px",
    color: "#94a3b8",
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
};
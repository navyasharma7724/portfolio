import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  FaCode,
  FaTrophy,
  FaArrowDown,
  FaArrowUp,
  FaArrowRight,
  FaExternalLinkAlt,
  FaDatabase,
  FaJava,
  FaGlobeAmericas,
  FaAward,
  FaNewspaper,
  FaUniversity,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

import "./Projects.css";

const assignmentUrl =
  "https://ds.cs.rutgers.edu/assignment-climate-and-economic-justice/";

const awardUrl =
  "https://sci.rutgers.edu/news/navya-sharma-2024-2025-co-president-rutgers-public-speaking-organization-awarded-chancellors-leadership-award";

/* =========================================
   SCROLL REVEAL
   ========================================= */

function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("pa-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.05 }
    );

    element.classList.add("pa-reveal-ready");
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`pa-reveal ${className}`}
    >
      {children}
    </div>
  );
}

/* =========================================
   EXTERNAL LINK
   ========================================= */

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="pa-external-link"
    >
      {children}
      <FaExternalLinkAlt aria-hidden="true" />
    </a>
  );
}

/* =========================================
   INTERACTIVE DATA STRUCTURE
   ========================================= */

const structureLevels = [
  {
    name: "States",
    className: "state",
    description:
      "The first layer contains state nodes. Each state maintains a reference to the next state and to its first county.",
  },
  {
    name: "Counties",
    className: "county",
    description:
      "The second layer organizes counties within their respective states. Each county links to the next county and to its first community.",
  },
  {
    name: "Communities",
    className: "community",
    description:
      "The third layer contains community nodes storing environmental, demographic, and socioeconomic attributes for analysis.",
  },
];

function LinkedStructure() {
  const [activeLevel, setActiveLevel] = useState(0);

  return (
    <div className="pa-structure">
      <div className="pa-structure-header">
        <div className="pa-window-dots">
          <span />
          <span />
          <span />
        </div>

        <span>ClimateEconJustice.java</span>
      </div>

      <div className="pa-structure-body">
        <p className="pa-code-comment">
          // Interactive linked structure
        </p>

        <div className="pa-structure-diagram">
          {structureLevels.map((level, index) => (
            <div
              key={level.name}
              className="pa-diagram-layer"
            >
              {index > 0 && (
                <div
                  className="pa-vertical-connector"
                  aria-hidden="true"
                >
                  <span />
                  <span />
                </div>
              )}

              <button
                type="button"
                className={[
                  "pa-node-row",
                  `pa-node-${level.className}`,
                  activeLevel === index
                    ? "pa-node-active"
                    : "",
                ].join(" ")}
                aria-pressed={activeLevel === index}
                onClick={() => setActiveLevel(index)}
              >
                <span className="pa-node">
                  {level.name === "Communities"
                    ? "Community"
                    : level.name.slice(0, -1)} A
                </span>

                <span
                  className="pa-horizontal-connector"
                  aria-hidden="true"
                >
                  →
                </span>

                <span className="pa-node">
                  {level.name === "Communities"
                    ? "Community"
                    : level.name.slice(0, -1)} B
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="pa-layer-controls">
          {structureLevels.map((level, index) => (
            <button
              type="button"
              key={level.name}
              className={
                activeLevel === index
                  ? "pa-layer-active"
                  : ""
              }
              aria-pressed={activeLevel === index}
              onClick={() => setActiveLevel(index)}
            >
              {level.name}
            </button>
          ))}
        </div>

        <div
          className="pa-layer-description"
          aria-live="polite"
        >
          <span className="pa-code-comment">
            // Layer {activeLevel + 1}
          </span>

          <p>
            {structureLevels[activeLevel].description}
          </p>
        </div>

        <p className="pa-diagram-caption">
          Simplified illustration of the assignment's
          three-layer architecture.
        </p>
      </div>
    </div>
  );
}

/* =========================================
   AWARD VISUALIZATION
   ========================================= */

function AwardDisplay() {
  return (
    <div className="pa-award-display">
      <div
        className="pa-award-orbit"
        aria-hidden="true"
      >
        <div className="pa-orbit pa-orbit-outer" />
        <div className="pa-orbit pa-orbit-inner" />

        <div className="pa-award-center">
          <FaTrophy />
        </div>

        <span className="pa-orbit-dot pa-dot-one" />
        <span className="pa-orbit-dot pa-dot-two" />
        <span className="pa-orbit-dot pa-dot-three" />
        <span className="pa-orbit-dot pa-dot-four" />
      </div>

      <span className="pa-award-year">2025</span>

      <h3>The Revolutionary Award</h3>

      <p>Rutgers University–New Brunswick</p>

      <div className="pa-award-divider" />

      <span className="pa-award-distinction">
        <FaAward aria-hidden="true" />
        Chancellor's Leadership Award
      </span>
    </div>
  );
}

/* =========================================
   MAIN PAGE
   ========================================= */

export default function Projects() {
  const [activeSection, setActiveSection] =
    useState("projects");

  useEffect(() => {
    let frame = null;

    function updateSection() {
      frame = null;

      const awards = document.getElementById("awards");

      if (!awards) return;

      setActiveSection(
        awards.getBoundingClientRect().top <=
          window.innerHeight * 0.4
          ? "awards"
          : "projects"
      );
    }

    function onScroll() {
      if (frame === null) {
        frame = window.requestAnimationFrame(
          updateSection
        );
      }
    }

    updateSection();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  function jumpTo(event, id) {
    event.preventDefault();

    const element = document.getElementById(id);

    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });

    element.focus({ preventScroll: true });
  }

  return (
    <main
      className="pa-page"
      id="projects-top"
      tabIndex={-1}
    >
      {/* =====================================
          HERO
          ===================================== */}

      <header className="pa-hero page-entrance">
        <div className="pa-container">
          <div>
            <p className="pa-eyebrow">
              CREATION & RECOGNITION
            </p>

            <h1 className="text-white-gradient">
              Projects & Awards.
            </h1>

            <p className="pa-hero-tagline">
              Ideas into impact.
              <span> Effort into purpose.</span>
            </p>

            <p className="pa-hero-description">
              A collection of work that reflects my
              curiosity, creativity, and commitment
              to making a meaningful impact through
              technology, education, and leadership.
            </p>

            <div
              className="pa-hero-signal"
              aria-hidden="true"
            >
              {Array.from({ length: 8 }, (_, i) => (
                <span
                  key={i}
                  style={{
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* =====================================
          SECTION NAVIGATION
          ===================================== */}

      <nav
        className="pa-navigation"
        aria-label="Projects and awards sections"
      >
        <div className="pa-container pa-nav-inner">
          <a
            href="#projects"
            className={`pa-nav-link ${
              activeSection === "projects"
                ? "pa-nav-active"
                : ""
            }`}
            aria-current={
              activeSection === "projects"
                ? "location"
                : undefined
            }
            onClick={(event) =>
              jumpTo(event, "projects")
            }
          >
            <FaCode aria-hidden="true" />
            Featured Projects
            <FaArrowDown
              className="pa-nav-arrow"
              aria-hidden="true"
            />
          </a>

          <a
            href="#awards"
            className={`pa-nav-link ${
              activeSection === "awards"
                ? "pa-nav-active"
                : ""
            }`}
            aria-current={
              activeSection === "awards"
                ? "location"
                : undefined
            }
            onClick={(event) =>
              jumpTo(event, "awards")
            }
          >
            <FaTrophy aria-hidden="true" />
            Awards & Recognition
            <FaArrowDown
              className="pa-nav-arrow"
              aria-hidden="true"
            />
          </a>
        </div>
      </nav>

      {/* =====================================
          FEATURED PROJECT
          ===================================== */}

      <section
        id="projects"
        className="pa-section pa-project-section"
        aria-labelledby="pa-project-heading"
        tabIndex={-1}
      >
        <div className="pa-container">
          <Reveal>
            <div className="pa-section-heading">
              <p className="pa-eyebrow">
                01 / FROM CONCEPT TO CREATION
              </p>

              <h2 id="pa-project-heading">
                Featured Projects<span>.</span>
              </h2>

              <p>
                Exploring how software engineering
                can make complex ideas accessible
                and meaningful.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <article className="pa-feature">
              <div className="pa-feature-copy">
                <div className="pa-feature-meta">
                  <span className="pa-feature-icon">
                    <FaCode aria-hidden="true" />
                  </span>

                  <span>January 2024</span>

                  <span className="pa-meta-divider" />

                  <span>Academic Project</span>
                </div>

                <p className="pa-organization">
                  Rutgers Department of Computer Science
                </p>

                <h3>Climate and Economic Justice</h3>

                <p className="pa-feature-tagline">
                  Exploring social impact through
                  data structures.
                </p>

                <div className="pa-narrative">
                  <p>
                    As a Course Assignment Developer
                    for Rutgers' Data Structures course,
                    I designed Climate and Economic
                    Justice, a Java programming
                    assignment that brings together
                    computer science, data analysis,
                    and social awareness. My goal was
                    to create an educational experience
                    that would allow students to apply
                    fundamental programming concepts
                    to meaningful, real-world problems.
                  </p>

                  <p>
                    I developed an assignment centered
                    around a three-layered linked list
                    architecture, organizing community
                    data across states, counties, and
                    communities. Through linked
                    structure traversal and data
                    processing, students explore
                    relationships between demographic
                    characteristics, economic
                    disadvantage, pollution exposure,
                    and flood risk.
                  </p>

                  <p>
                    This project represents my interest
                    in using technology as a tool for
                    understanding complex societal
                    challenges. It allowed me to combine
                    technical problem-solving with
                    educational design, encouraging
                    students to look beyond the code
                    and consider the broader implications
                    of the data they work with.
                  </p>
                </div>

                <div className="pa-tags">
                  {[
                    "Java",
                    "Linked Lists",
                    "Data Structures",
                    "Algorithms",
                    "Data Analysis",
                    "Curriculum Development",
                  ].map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="pa-recognition">
                  <FaAward aria-hidden="true" />

                  <div>
                    <strong>NIFTY Award Nomination</strong>
                    <p>
                      Recognized through nomination
                      for its educational approach.
                    </p>
                  </div>
                </div>

                <ExternalLink href={assignmentUrl}>
                  View Published Assignment
                </ExternalLink>

                <p className="pa-link-caption">
                  Published on the official Rutgers
                  Data Structures course website.
                </p>
              </div>

              <div className="pa-feature-visual">
                <LinkedStructure />

                <div className="pa-project-metrics">
                  <div className="pa-metric">
                    <FaDatabase aria-hidden="true" />
                    <strong>74,000</strong>
                    <span>U.S. communities</span>
                  </div>

                  <div className="pa-metric">
                    <FaCode aria-hidden="true" />
                    <strong>3</strong>
                    <span>Linked structure layers</span>
                  </div>

                  <div className="pa-metric">
                    <FaJava aria-hidden="true" />
                    <strong>Java</strong>
                    <span>Programming language</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Additional project context */}

          <Reveal>
            <div className="pa-project-context">
              <div>
                <FaGlobeAmericas aria-hidden="true" />

                <h4>Real-World Relevance</h4>

                <p>
                  I wanted students to engage with
                  authentic environmental and
                  socioeconomic data while developing
                  their programming abilities.
                </p>
              </div>

              <div>
                <FaCode aria-hidden="true" />

                <h4>Technical Learning</h4>

                <p>
                  I structured the assignment around
                  linked lists, hierarchical data,
                  traversal algorithms, and
                  object-oriented programming.
                </p>
              </div>

              <div>
                <FaUsers aria-hidden="true" />

                <h4>Educational Purpose</h4>

                <p>
                  I aimed to make abstract computer
                  science concepts approachable through
                  a problem with tangible social
                  relevance.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          AWARDS & RECOGNITION
          ===================================== */}

      <section
        id="awards"
        className="pa-section pa-award-section"
        aria-labelledby="pa-awards-heading"
        tabIndex={-1}
      >
        <div className="pa-container">
          <Reveal>
            <div className="pa-section-heading">
              <p className="pa-eyebrow">
                02 / MILESTONES THAT MATTER
              </p>

              <h2 id="pa-awards-heading">
                Awards & Recognition<span>.</span>
              </h2>

              <p>
                Meaningful milestones that reflect
                my commitment to leadership,
                mentorship, and community.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <article className="pa-feature pa-feature-reversed">
              <div className="pa-feature-copy">
                <div className="pa-feature-meta">
                  <span className="pa-feature-icon">
                    <FaTrophy aria-hidden="true" />
                  </span>

                  <span>2025</span>

                  <span className="pa-meta-divider" />

                  <span>University Recognition</span>
                </div>

                <p className="pa-organization">
                  Rutgers University–New Brunswick
                </p>

                <h3>Chancellor's Leadership Award</h3>

                <p className="pa-feature-tagline">
                  The Revolutionary Award
                </p>

                <div className="pa-narrative">
                  <p>
                    In 2025, I received the Revolutionary
                    Award, a Chancellor's Leadership
                    Award recognizing my sustained
                    contributions to the Rutgers
                    Public Speaking Organization.
                    This distinction celebrates student
                    leaders whose dedication to peer
                    mentorship and learning opportunities
                    creates a lasting impact within
                    their organizations.
                  </p>

                  <p>
                    My journey with RPSO began during
                    my freshman year and evolved into
                    several leadership positions,
                    ultimately leading to my role as
                    Co-President. Throughout this
                    journey, I worked to expand
                    organizational engagement, mentor
                    competitive speakers, and create
                    an environment where students
                    could develop their confidence
                    and communication skills.
                  </p>

                  <p>
                    Receiving this award was particularly
                    meaningful because RPSO played
                    such an instrumental role in my
                    own personal and professional
                    development. The experience
                    strengthened my belief that
                    leadership is not simply about
                    directing a team, but about
                    creating opportunities for others
                    to discover their potential.
                  </p>
                </div>

                <div className="pa-tags">
                  {[
                    "Leadership",
                    "Peer Mentorship",
                    "Public Speaking",
                    "Community Impact",
                  ].map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="pa-feature-visual">
                <AwardDisplay />
              </div>
            </article>
          </Reveal>

          {/* =================================
              FEATURED UNIVERSITY INTERVIEW
              ================================= */}

          <Reveal>
            <div className="pa-press-feature">
              <div className="pa-press-icon">
                <FaNewspaper aria-hidden="true" />
              </div>

              <div className="pa-press-copy">
                <p className="pa-eyebrow">
                  FEATURED IN UNIVERSITY NEWS
                </p>

                <div className="pa-press-meta">
                  <FaUniversity aria-hidden="true" />
                  Rutgers School of Communication
                  and Information
                </div>

                <h3>
                  Reflecting on my leadership journey.
                </h3>

                <p>
                  Following my receipt of the
                  Chancellor's Leadership Award,
                  I was interviewed by Rutgers'
                  School of Communication and
                  Information about my involvement
                  in RPSO, my growth as a leader,
                  the importance of mentorship,
                  and the ways in which public
                  speaking has shaped my personal
                  and professional aspirations.
                </p>

                <span className="pa-publication-date">
                  <FaCheckCircle aria-hidden="true" />
                  Published July 14, 2025
                </span>

                <ExternalLink href={awardUrl}>
                  Read My Featured Interview
                </ExternalLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          CLOSING SECTION
          ===================================== */}

      <section className="pa-closing">
        <div className="pa-container">
          <Reveal>
            <p className="pa-eyebrow">
              03 / LOOKING FORWARD
            </p>

            <h2>
              Curiosity drives creation.
              <br />
              <span>Purpose drives impact.</span>
            </h2>

            <p className="pa-closing-description">
              I hope to continue building meaningful
              software, exploring new ideas, and
              contributing to communities where
              technology, education, and human
              connection intersect.
            </p>

            <div className="pa-closing-actions">
              <Link
                to="/experience"
                className="pa-primary-button"
              >
                Explore My Experience
                <FaArrowRight aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="pa-secondary-button"
              >
                Get in Touch
              </Link>
            </div>

            <a
              href="#projects-top"
              className="pa-back-top"
              onClick={(event) =>
                jumpTo(event, "projects-top")
              }
            >
              <FaArrowUp aria-hidden="true" />
              Back to top
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
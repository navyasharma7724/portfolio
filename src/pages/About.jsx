
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUp,
  FaBrain,
  FaCode,
  FaLightbulb,
  FaPenFancy,
  FaUsers,
  FaMicrophone,
  FaGraduationCap,
  FaRocket,
} from "react-icons/fa";
import profileImage from "../assets/profile.jpg";
import "./About.css";
import gradPhotoImage from '../assets/navya_grad_photo_1.jpg';

const principles = [
  {
    id: "purpose",
    number: "01",
    icon: FaCode,
    title: "Build with purpose",
    summary: "Useful software over unnecessary complexity.",
    detail:
      "I enjoy understanding the problem behind a request, then designing software that makes someone's work easier. Building an application is rewarding, but seeing it become useful is what makes the work meaningful.",
  },
  {
    id: "curiosity",
    number: "02",
    icon: FaBrain,
    title: "Stay curious",
    summary: "Keep asking what technology could do next.",
    detail:
      "My interest in AI comes from its potential to change how we interact with software. I'm especially curious about combining intelligent capabilities with dependable, well-designed applications.",
  },
  {
    id: "creativity",
    number: "03",
    icon: FaLightbulb,
    title: "Think beyond the obvious",
    summary: "A different perspective can change the solution.",
    detail:
      "I like exploring different approaches instead of assuming the first idea is the best one. My interests in both computer science and creative writing encourage me to think technically and imaginatively.",
  },
  {
    id: "people",
    number: "04",
    icon: FaUsers,
    title: "Build with people",
    summary: "Good engineering is a collaborative process.",
    detail:
      "Working across engineering teams and leading student organizations has shown me how much communication, listening, and shared ownership matter when bringing an idea to life.",
  },
];

const interests = [
  {
    icon: FaBrain,
    title: "Applied AI",
    text:
      "Exploring how AI can support people, automate repetitive work, and enable new kinds of software experiences.",
  },
  {
    icon: FaRocket,
    title: "Full-stack engineering",
    text:
      "Turning an idea into a complete application, from architecture and implementation to testing and delivery.",
  },
  {
    icon: FaUsers,
    title: "Human-centered technology",
    text:
      "Understanding the people behind a problem and building tools that are genuinely useful to them.",
  },
];

function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      element.classList.add("about-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("about-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`about-reveal ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="about-section-heading">
      <p className="about-eyebrow">
        {number} / {label}
      </p>
      <h2>{title}<span>.</span></h2>
      {description && (
        <p className="about-section-description">
          {description}
        </p>
      )}
    </div>
  );
}

export default function About() {
  const [selectedPrinciple, setSelectedPrinciple] =
    useState("purpose");

  const activePrinciple = principles.find(
    (item) => item.id === selectedPrinciple
  );

  return (
    <main className="about-page" id="about-top">
      {/* INTRODUCTION */}
      <section className="about-hero page-entrance" aria-labelledby="about-title">
        <div className="about-container about-hero-layout">
          <div className="about-hero-copy">
            <p className="about-eyebrow">
              01 / BEYOND THE CODE
            </p>

            <h1 id="about-title">
              A little more
              <br />
              <span>about me.</span>
            </h1>

            <p className="about-hero-lead">
              Engineer by profession.
              <br />
              Curious by nature.
            </p>

            <p className="about-body">
              I'm a software engineer who loves the process of
              turning interesting problems into real solutions.
              My interests sit at the intersection of software
              engineering, artificial intelligence, creativity,
              and human connection.
            </p>

            <div className="about-keywords">
              <span>Software Engineering</span>
              <span>Applied AI</span>
              <span>Creative Thinking</span>
            </div>

            <a className="about-text-link" href="#my-story">
              Get to know me
              <FaArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="about-photo-area">
            <div className="about-photo-frame">
              <div className="about-photo-crop">
                <img
                  src={gradPhotoImage}
                  alt="Portrait of Navya Sharma"
                  className="about-photo"
                />
              </div>
              <span className="about-photo-corner about-photo-tl" />
              <span className="about-photo-corner about-photo-br" />
            </div>
            <p className="about-photo-caption">
              // Always curious about what's next
            </p>
          </div>
        </div>
      </section>

      {/* PERSONAL STORY */}
      <section
        className="about-section"
        id="my-story"
        aria-labelledby="about-story-heading"
      >
        <div className="about-container">
          <Reveal>
            <SectionHeading
              number="02"
              label="MY STORY"
              title="Where curiosity meets creation"
              description="The experiences that shaped the way I approach technology."
            />
          </Reveal>

          <div className="about-story-layout">
            <Reveal className="about-story-aside">
              <span className="about-oversized-quote" aria-hidden="true">
                “
              </span>
              <p>
                The best part of building something is
                discovering what it makes possible.
              </p>
            </Reveal>

            <Reveal className="about-story-copy">
              <h3>Finding my place in computer science</h3>

              <p>
                My journey into computer science grew from
                discovering how much I enjoyed solving problems
                and creating things. At Rutgers University,
                studying computer science gave me a technical
                foundation, while my minors in Data Science and
                Creative Writing encouraged me to explore
                different ways of thinking.
              </p>

              <p>
                One of my most meaningful experiences was
                developing data structures assignments for
                Rutgers students. Designing programming
                challenges used by more than 1,500 students
                taught me to think carefully about how people
                learn, reason through problems, and interact
                with the systems we create.
              </p>

              <h3>From ideas to applications</h3>

              <p>
                At Fiserv, I've had opportunities to work across
                the software development lifecycle. Building
                Remit Change Form from the ground up was a
                particularly important milestone: I helped
                transform an outdated application into a modern
                tool used by an internal business team.
              </p>

              <p>
                That experience reinforced what I enjoy most
                about engineering: understanding a real need,
                making technical decisions, and delivering
                something people can actually use.
              </p>

              <h3>Exploring what's possible with AI</h3>

              <p>
                More recently, working on AI-assisted developer
                tooling has deepened my interest in intelligent
                software systems. I'm fascinated by how AI can
                be integrated into practical applications to
                simplify complex workflows and support better
                experiences.
              </p>

              <p>
                I don't see AI as limited to any single
                industry or use case. What excites me is the
                possibility of combining it with strong software
                engineering to solve many different kinds of
                problems.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ENGINEERING PRINCIPLES */}
      <section
        className="about-section"
        id="my-approach"
        aria-labelledby="about-approach-heading"
      >
        <div className="about-container">
          <Reveal>
            <SectionHeading
              number="03"
              label="HOW I THINK"
              title="My approach to building"
              description="Four ideas that influence how I approach problems, projects, and collaboration."
            />
          </Reveal>

          <Reveal>
            <div className="about-principles">
              <div
                className="about-principle-options"
                role="group"
                aria-label="Explore engineering principles"
              >
                {principles.map((item) => {
                  const Icon = item.icon;
                  const active =
                    selectedPrinciple === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`about-principle-button ${
                        active ? "is-active" : ""
                      }`}
                      aria-pressed={active}
                      onClick={() =>
                        setSelectedPrinciple(item.id)
                      }
                    >
                      <span className="about-principle-number">
                        {item.number}
                      </span>
                      <Icon aria-hidden="true" />
                      <span>{item.title}</span>
                      <FaArrowRight
                        className="about-principle-arrow"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div
                className="about-principle-detail"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="about-detail-label">
                  SELECTED PRINCIPLE / {activePrinciple.number}
                </p>

                <h3>{activePrinciple.title}</h3>

                <p className="about-detail-summary">
                  {activePrinciple.summary}
                </p>

                <p className="about-body">
                  {activePrinciple.detail}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP AND OTHER INTERESTS */}
      <section
        className="about-section"
        id="beyond-engineering"
        aria-labelledby="about-beyond-heading"
      >
        <div className="about-container">
          <Reveal>
            <SectionHeading
              number="04"
              label="BEYOND ENGINEERING"
              title="More than one dimension"
              description="Some of my most valuable experiences have happened outside the code editor."
            />
          </Reveal>

          <div className="about-beyond-list">
            <Reveal>
              <article className="about-beyond-item">
                <div className="about-beyond-icon">
                  <FaMicrophone aria-hidden="true" />
                </div>

                <div>
                  <p className="about-item-label">
                    LEADERSHIP & COMMUNICATION
                  </p>
                  <h3>Finding my voice</h3>
                  <p>
                    As President of the Rutgers Public Speaking
                    Organization, I coached students, supported
                    competitions, and helped expand participation.
                    Public speaking has taught me to communicate
                    ideas clearly and connect with different
                    audiences.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="about-beyond-item">
                <div className="about-beyond-icon">
                  <FaUsers aria-hidden="true" />
                </div>

                <div>
                  <p className="about-item-label">
                    COMMUNITY & MENTORSHIP
                  </p>
                  <h3>Creating opportunities for others</h3>
                  <p>
                    As Director of Outreach for Women in
                    Computer Science, I worked to expand
                    mentorship, professional connections, and
                    community opportunities for women pursuing
                    computer science.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="about-beyond-item">
                <div className="about-beyond-icon">
                  <FaRocket aria-hidden="true" />
                </div>

                <div>
                  <p className="about-item-label">
                    EVENT OPERATIONS
                  </p>
                  <h3>Bringing big ideas together</h3>
                  <p>
                    As Logistics Director of TEDxRutgers, I
                    coordinated conference operations,
                    cross-functional communication, budgeting,
                    event pacing, and catering. It gave me
                    another perspective on the planning and
                    collaboration needed to bring an ambitious
                    project to life.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="about-beyond-item">
                <div className="about-beyond-icon">
                  <FaPenFancy aria-hidden="true" />
                </div>

                <div>
                  <p className="about-item-label">
                    CREATIVITY
                  </p>
                  <h3>A creative side to technical thinking</h3>
                  <p>
                    Creative Writing was one of my undergraduate
                    minors. I value the balance between
                    structured problem-solving and creative
                    exploration, and I bring both perspectives
                    to the way I approach new ideas.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CURRENT INTERESTS */}
      <section
        className="about-section"
        id="looking-ahead"
        aria-labelledby="about-future-heading"
      >
        <div className="about-container">
          <Reveal>
            <SectionHeading
              number="05"
              label="LOOKING AHEAD"
              title="Still learning. Still building"
              description="A few areas I'm especially interested in exploring further."
            />
          </Reveal>

          <div className="about-interests">
            {interests.map((interest) => {
              const Icon = interest.icon;

              return (
                <Reveal key={interest.title}>
                  <article className="about-interest">
                    <Icon aria-hidden="true" />
                    <h3>{interest.title}</h3>
                    <p>{interest.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section
        className="about-section about-closing"
        aria-labelledby="about-closing-heading"
      >
        <div className="about-container">
          <Reveal>
            <p className="about-eyebrow">
              06 / KEEP EXPLORING
            </p>

            <h2 id="about-closing-heading">
              The next idea is
              <br />
              <span>always worth exploring.</span>
            </h2>

            <p>
              Whether it's a new technology, a challenging
              engineering problem, or an opportunity to
              collaborate, I'm always interested in what
              we can build next.
            </p>

            <div className="about-actions">
              <Link to="/experience" className="about-action-primary">
                Explore my experience
                <FaArrowRight aria-hidden="true" />
              </Link>

              <Link to="/contact" className="about-action-secondary">
                Get in touch
              </Link>
            </div>

            <a className="about-back-top" href="#about-top">
              <FaArrowUp aria-hidden="true" />
              Back to top
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

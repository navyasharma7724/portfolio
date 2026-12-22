
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaUsers,
  FaBriefcase,
  FaGraduationCap,
  FaMicrophone,
  FaCode,
  FaChartLine,
  FaArrowDown,
  FaArrowUp,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaTimes,
  FaImage,
  FaTrophy,
} from "react-icons/fa";

import "./Experience.css";

/* =========================================
   IMAGE ASSETS
   ========================================= */

const imageAssets = import.meta.glob(
  "../assets/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getImage(filename) {
  const match = Object.entries(imageAssets).find(([path]) => {
    const basename = path
      .split("/")
      .pop()
      .replace(/\.[^.]+$/, "");

    return basename.toLowerCase() === filename.toLowerCase();
  });

  return match ? match[1] : null;
}

/* =========================================
   LEADERSHIP EXPERIENCE
   ========================================= */

const leadership = [
  {
    id: "tedx",
    organization: "TEDxRutgers",
    role: "Director of Logistics",
    period: "September 2024 – June 2025",
    icon: FaMicrophone,

    headline: "Bringing big ideas to life.",

    paragraphs: [
      "As Director of Logistics for TEDxRutgers, I oversaw the logistical and operational planning behind Rutgers' annual TEDx conference. I facilitated communication between cross-functional teams, volunteers, and staff, ensuring that the many moving parts of the conference came together to create a cohesive experience for students and other attendees.",

      "From managing event budgets and catering to determining event pacing and coordinating resources, I balanced strategic decision-making with the practical demands of event execution. This experience strengthened my ability to navigate complex projects, collaborate with diverse teams, and transform ambitious ideas into tangible outcomes.",
    ],

    tags: [
      "Event Operations",
      "Cross-Functional Leadership",
      "Strategic Planning",
      "Project Management",
    ],

    photos: [
      {
        filename: "navya_tedx_1",
        caption: "TEDxRutgers",
      },
    ],
  },

  {
    id: "wics",
    organization: "Women in Computer Science",
    role: "Director of Outreach",
    period: "May 2023 – May 2024",
    icon: FaUsers,

    headline: "Creating opportunities for women in technology.",

    paragraphs: [
      "As Director of Outreach, I dedicated my efforts to creating meaningful opportunities for women pursuing computer science. I spearheaded mentorship initiatives connecting students with alumni and established partnerships with four computer science organizations, helping students build professional relationships, access resources, and find a stronger sense of belonging within the technology community.",

      "Through these initiatives, I helped increase student engagement by 30% and expand our reach to more than 200 students. I also served as a Percentage Project ambassador, advocating for diversity and inclusion in technology. This experience reinforced my belief that building an inclusive technical community requires not only representation, but also access to opportunities, mentorship, and meaningful connections.",
    ],

    metrics: [
      {
        value: "30%",
        label: "Engagement growth",
      },
      {
        value: "200+",
        label: "Students reached",
      },
      {
        value: "4",
        label: "Organizational partnerships",
      },
    ],

    tags: [
      "Community Building",
      "Mentorship",
      "Outreach",
      "Inclusion in Technology",
    ],

    photos: [
      {
        filename: "navya_wics_1",
        caption: "Women in Computer Science / 01",
      },
      {
        filename: "navya_wics_2",
        caption: "Women in Computer Science / 02",
      },
    ],
  },

  {
    id: "rpso",
    organization: "Rutgers Public Speaking Organization",
    role: "President",
    period: "September 2023 – May 2025",
    icon: FaMicrophone,

    headline: "Helping others find their voice.",

    paragraphs: [
      "As President of the Rutgers Public Speaking Organization, I led a community dedicated to developing confident and effective communicators. I coached more than 20 members in preparation for local, state, and national speech and debate competitions, helping them refine their delivery, strengthen their arguments, and communicate their ideas with greater clarity.",

      "I introduced training initiatives that increased organizational participation by 25% and contributed to a 10% improvement in competition rankings and awards. Leading this organization allowed me to combine my passion for public speaking with mentorship, while developing a deeper appreciation for the role communication plays in leadership, collaboration, and problem-solving.",
    ],

    metrics: [
      {
        value: "20+",
        label: "Members coached",
      },
      {
        value: "25%",
        label: "Participation growth",
      },
      {
        value: "10%",
        label: "Competition improvement",
      },
    ],

    tags: [
      "Public Speaking",
      "Team Leadership",
      "Coaching",
      "Communication",
    ],

    photos: [
      {
        filename: "navya_public_speaking_1",
        caption: "Public Speaking Organization / 01",
      },
      {
        filename: "navya_public_speaking_2",
        caption: "Public Speaking Organization / 02",
      },
    ],
  },

  {
    id: "positive-impact",
    organization: "Positive Impact",
    role: "Field Marketing Manager",
    period: "April 2023 – May 2025",
    icon: FaChartLine,

    headline: "Where leadership meets analytical thinking.",

    paragraphs: [
      "As a Field Marketing Manager at Positive Impact, I directed promotional events and coordinated teams to execute marketing initiatives for clients. My responsibilities involved balancing team management, strategic planning, and on-the-ground execution while ensuring that campaigns aligned with client objectives.",

      "By incorporating data analytics and performance reporting into my decision-making, I helped increase brand engagement by 25% and improve campaign efficiency by 15%. This role taught me how to combine analytical thinking with interpersonal skills, adapt to evolving circumstances, and translate insights into actionable strategies.",
    ],

    metrics: [
      {
        value: "25%",
        label: "Brand engagement growth",
      },
      {
        value: "15%",
        label: "Campaign efficiency growth",
      },
    ],

    tags: [
      "Team Management",
      "Data Analytics",
      "Strategic Planning",
      "Client Engagement",
    ],

    photos: [],
  },
];

/* =========================================
   PROFESSIONAL EXPERIENCE
   ========================================= */

const professional = [
  {
    id: "fiserv-engineer",
    organization: "Fiserv",
    role: "Software Engineer",
    period: "June 2025 – Present",
    icon: FaBriefcase,
    current: true,

    headline: "Engineering practical and intelligent software solutions.",

    paragraphs: [
      "As a Software Engineer at Fiserv, I develop enterprise applications and intelligent developer tools that address real-world business and engineering challenges. My work spans full-stack development, application modernization, applied artificial intelligence, and cross-functional collaboration throughout the software development lifecycle.",

      "One of my early projects involved modernizing a legacy remittance management application into a full-stack ASP.NET solution supporting more than 100 users. I worked with business stakeholders to understand their requirements, redesigned application functionality, optimized database interactions, and contributed to testing and deployment. I also worked on a transaction monitoring application, where I led live client testing and improved application reliability through refactoring and debugging.",

      "More recently, I have been exploring the intersection of artificial intelligence and software engineering through the development of a Java-based command-line tool that integrates AI into structured security remediation workflows. In addition to contributing to its design, implementation, testing, and deployment, I independently developed functionality for remediating open-source dependency vulnerabilities. These experiences have deepened my interest in building reliable, intelligent software that simplifies complex processes for its users.",
    ],

    metrics: [
      {
        value: "100+",
        label: "Application users supported",
      },
    ],

    tags: [
      "Java",
      "C#",
      "ASP.NET",
      "Entity Framework",
      "SQL",
      "Applied AI",
      "Full-Stack Development",
      "CI/CD",
    ],

    photos: [
      {
        filename: "navya_fiserv_2",
        caption: "Fiserv / Software Engineer",
      },
    ],
  },

  {
    id: "fiserv-intern",
    organization: "Fiserv",
    role: "Software Engineer Intern",
    period: "June 2024 – August 2024",
    icon: FaCode,

    headline: "Turning classroom knowledge into industry experience.",

    paragraphs: [
      "During my software engineering internship at Fiserv, I gained hands-on experience developing backend solutions focused on data security, performance, and reliable communication between systems. I designed an ASP.NET Core application to anonymize sensitive credit card information in API responses, gaining practical exposure to secure application development and API integration.",

      "I implemented a Redis caching layer that improved application performance by 25% and incorporated RabbitMQ into a message-handling workflow to enhance reliability. This internship introduced me to the considerations behind enterprise software development and strengthened my interest in building applications that balance functionality, performance, and maintainability.",
    ],

    metrics: [
      {
        value: "25%",
        label: "Performance improvement",
      },
    ],

    tags: [
      "ASP.NET Core",
      "C#",
      "Redis",
      "RabbitMQ",
      "API Integration",
      "Backend Development",
    ],

    photos: [
      {
        filename: "navya_fiserv_1",
        caption: "Fiserv / Software Engineer Internship",
      },
    ],
  },
];

/* =========================================
   ACADEMIC EXPERIENCE
   ========================================= */

const academic = [
  {
    id: "assignment-developer",
    organization: "Rutgers Department of Computer Science",
    role: "Course Assignment Developer",
    period: "May 2023 – August 2024",
    icon: FaGraduationCap,

    headline: "Engineering better ways to learn computer science.",

    paragraphs: [
      "As a Course Assignment Developer for Rutgers' introductory computer science curriculum, I combined my interests in software engineering, problem-solving, and education to design programming assignments for the Data Structures course. I developed and launched five comprehensive Java assignments reaching more than 1,500 students and 20 tutors, translating fundamental computer science concepts into engaging, practical programming challenges.",

      "My responsibilities extended beyond writing code. I applied object-oriented programming principles, designed algorithms, developed assignment solutions, and conducted rigorous testing and debugging to ensure the quality of the educational material. I approached each assignment with the goal of making abstract technical concepts more accessible while encouraging students to think critically and develop their problem-solving abilities.",

      "One notable project, Climate and Economic Justice, involved designing a three-layered linked-list architecture to analyze demographic and environmental data across 74,000 U.S. communities. Through custom searching and sorting algorithms, I improved processing efficiency and accuracy by 20%. The project received a nomination for the NIFTY Award, reflecting the potential of combining meaningful real-world applications with computer science education.",

      "This remains one of my most meaningful academic experiences because it allowed me to contribute to the learning journeys of other computer science students while strengthening my own technical foundation. It also showed me that effective software development and effective teaching share a common challenge: making complexity approachable.",
    ],

    metrics: [
      {
        value: "1,500+",
        label: "Students reached",
      },
      {
        value: "5",
        label: "Assignments developed",
      },
      {
        value: "20+",
        label: "Tutors supported",
      },
    ],

    tags: [
      "Java",
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
      "Curriculum Development",
      "Testing & Debugging",
    ],

    photos: [],
  },
];

/* =========================================
   SECTION CONFIGURATION
   ========================================= */

const sections = [
  {
    id: "leadership",
    number: "01",
    eyebrow: "PEOPLE & IMPACT",
    title: "Leadership Experience",
    shortTitle: "Leadership",
    icon: FaUsers,

    description:
      "Creating opportunities, bringing people together, and turning shared ideas into meaningful experiences.",

    items: leadership,
  },

  {
    id: "professional",
    number: "02",
    eyebrow: "BUILDING REAL-WORLD SOFTWARE",
    title: "Professional Experience",
    shortTitle: "Professional",
    icon: FaBriefcase,

    description:
      "Bringing technical ideas to life through software engineering, intelligent automation, and collaborative problem-solving.",

    items: professional,
  },

  {
    id: "academic",
    number: "03",
    eyebrow: "EDUCATION THROUGH ENGINEERING",
    title: "Academic Experience",
    shortTitle: "Academic",
    icon: FaGraduationCap,

    description:
      "Exploring the intersection of computer science, creativity, and education.",

    items: academic,
  },
];

/* =========================================
   SCROLL REVEAL
   ========================================= */

function Reveal({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("exp-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -25px 0px",
      }
    );

    element.classList.add("exp-reveal-ready");
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`exp-reveal ${className}`}>
      {children}
    </div>
  );
}

/* =========================================
   IMPACT METRICS
   ========================================= */

function Metrics({ metrics }) {
  if (!metrics?.length) return null;

  return (
    <div className="exp-metrics">
      {metrics.map((metric) => (
        <div className="exp-metric" key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================
   PHOTO GALLERY
   ========================================= */

function PhotoGallery({ photos, onOpen }) {
  if (!photos?.length) return null;

  return (
    <div
      className={`exp-gallery ${
        photos.length === 1
          ? "exp-gallery-single"
          : "exp-gallery-double"
      }`}
    >
      {photos.map((photo, index) => {
        const src = getImage(photo.filename);

        return (
          <figure
            className="exp-photo"
            key={photo.filename}
          >
            {src ? (
              <button
                type="button"
                className="exp-photo-frame"
                aria-label={`Enlarge ${photo.caption}`}
                onClick={() =>
                  onOpen(photos, photo.filename)
                }
              >
                <img
                  src={src}
                  alt={photo.caption}
                  loading="lazy"
                  decoding="async"
                />

                <span className="exp-photo-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="exp-photo-expand">
                  <FaExpand aria-hidden="true" />
                </span>
              </button>
            ) : (
              <div className="exp-photo-frame exp-photo-placeholder">
                <FaImage aria-hidden="true" />
                <span>Photo coming soon</span>
              </div>
            )}

          </figure>
        );
      })}
    </div>
  );
}

/* =========================================
   PHOTO LIGHTBOX
   ========================================= */

function PhotoLightbox({ gallery, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  const [index, setIndex] = useState(gallery.index);

  const photos = gallery.photos;
  const photo = photos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      previousFocus?.focus?.({
        preventScroll: true,
      });
    };
  }, []);

  function navigate(direction) {
    setIndex(
      (current) =>
        (current + direction + photos.length) %
        photos.length
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="exp-lightbox"
      aria-label="Experience photograph gallery"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          navigate(-1);
        }

        if (event.key === "ArrowRight") {
          navigate(1);
        }
      }}
    >
      <div className="exp-lightbox-content">
        <button
          ref={closeRef}
          type="button"
          className="exp-lightbox-close"
          onClick={onClose}
          aria-label="Close photograph gallery"
        >
          <FaTimes aria-hidden="true" />
        </button>

        <img
          src={photo.src}
          alt={photo.caption}
          className="exp-lightbox-image"
        />

        <div className="exp-lightbox-footer">
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Previous photograph"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
          )}

          <div aria-live="polite">
            <span>
              {index + 1} / {photos.length}
            </span>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="Next photograph"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

/* =========================================
   INDIVIDUAL EXPERIENCE
   ========================================= */

function ExperienceEntry({ item, index, onOpen }) {
  const Icon = item.icon;
  const hasPhotos = item.photos?.length > 0;

  return (
    <Reveal>
      <article
        className={[
          "exp-entry",
          hasPhotos ? "exp-entry-with-photos" : "",
          hasPhotos && index % 2 !== 0
            ? "exp-entry-reversed"
            : "",
        ].join(" ")}
      >
        <div className="exp-entry-copy">
          <div className="exp-entry-meta">
            <span className="exp-role-icon">
              <Icon aria-hidden="true" />
            </span>

            <span className="exp-period">
              {item.period}
            </span>

            {item.current && (
              <span className="exp-current">
                <span />
                Current role
              </span>
            )}
          </div>

          <p className="exp-organization">
            {item.organization}
          </p>

          <h3>{item.role}</h3>

          <p className="exp-headline">
            {item.headline}
          </p>

          {/* All narrative content remains visible. */}

          <div className="exp-narrative">
            {item.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <Metrics metrics={item.metrics} />

          <div className="exp-tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        {hasPhotos && (
          <PhotoGallery
            photos={item.photos}
            onOpen={onOpen}
          />
        )}
      </article>
    </Reveal>
  );
}

/* =========================================
   ADDITIONAL LEADERSHIP MILESTONES
   ========================================= */

function LeadershipMilestones() {
  return (
    <Reveal>
      <div className="exp-milestones">
        <p className="exp-small-label">
          MOMENTS OF RECOGNITION
        </p>

        <div className="exp-milestone-grid">
          <article className="exp-milestone">
            <FaTrophy aria-hidden="true" />

            <span className="exp-milestone-year">
              2025
            </span>

            <h3>Chancellor's Leadership Award</h3>

            <p>
              I received the Chancellor's Leadership
              Award in recognition of my leadership
              and contributions to the Rutgers
              community.
            </p>
          </article>

          <article className="exp-milestone">
            <FaTrophy aria-hidden="true" />

            <span className="exp-milestone-year">
              2024
            </span>

            <h3>
              Scholarship Award for Outstanding Contribution
            </h3>

            <p>
              I was recognized by the Rutgers School
              of Arts and Sciences for my contributions
              to the university community.
            </p>
          </article>

          <article className="exp-milestone">
            <FaMicrophone aria-hidden="true" />

            <span className="exp-milestone-year">
              2018
            </span>

            <h3>TEDx Speaker</h3>

            <p>
              I delivered a TEDx talk exploring
              advancements in medical technology,
              combining my interests in technological
              innovation and public speaking.
            </p>
          </article>
        </div>
      </div>
    </Reveal>
  );
}

/* =========================================
   MAIN EXPERIENCE PAGE
   ========================================= */

export default function Experience() {
  const [activeSection, setActiveSection] =
    useState("leadership");

  const [gallery, setGallery] = useState(null);

  /* Highlight the section currently in view. */

  useEffect(() => {
    let frame = null;

    function updateActiveSection() {
      frame = null;

      const marker = window.innerHeight * 0.35;
      let current = sections[0].id;

      for (const section of sections) {
        const element = document.getElementById(
          section.id
        );

        if (
          element &&
          element.getBoundingClientRect().top <= marker
        ) {
          current = section.id;
        }
      }

      setActiveSection(current);
    }

    function onScroll() {
      if (frame === null) {
        frame = window.requestAnimationFrame(
          updateActiveSection
        );
      }
    }

    updateActiveSection();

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

  function openGallery(photos, filename) {
    const availablePhotos = photos
      .map((photo) => ({
        ...photo,
        src: getImage(photo.filename),
      }))
      .filter((photo) => photo.src);

    const index = availablePhotos.findIndex(
      (photo) => photo.filename === filename
    );

    if (index >= 0) {
      setGallery({
        photos: availablePhotos,
        index,
      });
    }
  }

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

    element.focus({
      preventScroll: true,
    });

    if (id !== "experience-top") {
      setActiveSection(id);
    }
  }

  return (
    <main
      className="experience-page"
      id="experience-top"
      tabIndex={-1}
    >
      {/* =====================================
          HERO
          ===================================== */}

      <header className="exp-hero page-entrance">
        <div className="exp-container">
          <div>
            <p className="exp-eyebrow">
              THE WORK BEHIND THE JOURNEY
            </p>

            <h1 className="text-white-gradient">
              Experience.
            </h1>

            <p className="exp-hero-tagline">
              Building software.
              <span> Leading people.</span>
              <span> Creating opportunities.</span>
            </p>

            <p className="exp-hero-description">
              My journey extends beyond writing code.
              From developing enterprise applications
              and exploring artificial intelligence
              to leading organizations and creating
              educational opportunities, each experience
              has shaped the way I think, collaborate,
              and build.
            </p>

            <div
              className="exp-hero-decoration"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </header>

      {/* =====================================
          STICKY SECTION NAVIGATION
          ===================================== */}

      <nav
        className="exp-section-nav"
        aria-label="Experience sections"
      >
        <div className="exp-container exp-nav-inner">
          {sections.map((section) => {
            const Icon = section.icon;
            const active = activeSection === section.id;

            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`exp-nav-link ${
                  active ? "is-active" : ""
                }`}
                aria-current={
                  active ? "location" : undefined
                }
                aria-label={section.title}
                onClick={(event) =>
                  jumpTo(event, section.id)
                }
              >
                <Icon aria-hidden="true" />

                <span className="exp-nav-full">
                  {section.title}
                </span>

                <span className="exp-nav-short">
                  {section.shortTitle}
                </span>

                <FaArrowDown
                  className="exp-nav-arrow"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </nav>

      {/* =====================================
          EXPERIENCE SECTIONS
          ===================================== */}

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className={`exp-section exp-section-${section.id}`}
          aria-labelledby={`${section.id}-heading`}
          tabIndex={-1}
        >
          <div className="exp-container">
            <Reveal>
              <div className="exp-section-heading">
                <p className="exp-eyebrow">
                  {section.number} / {section.eyebrow}
                </p>

                <h2 id={`${section.id}-heading`}>
                  {section.title}<span>.</span>
                </h2>

                <p className="exp-section-description">
                  {section.description}
                </p>
              </div>
            </Reveal>

            <div className="exp-entries">
              {section.items.map((item, index) => (
                <ExperienceEntry
                  key={item.id}
                  item={item}
                  index={index}
                  onOpen={openGallery}
                />
              ))}
            </div>

            {section.id === "leadership" && (
              <LeadershipMilestones />
            )}
          </div>
        </section>
      ))}

      {/* =====================================
          CLOSING SECTION
          ===================================== */}

      <section className="exp-closing">
        <div className="exp-container">
          <Reveal>
            <p className="exp-eyebrow">
              04 / THE JOURNEY CONTINUES
            </p>

            <h2>
              Always building.
              <br />
              <span>Always growing.</span>
            </h2>

            <p className="exp-closing-description">
              Whether I am engineering a new application,
              leading a team, or helping others learn,
              I am driven by the opportunity to create
              something meaningful. I look forward to
              continuing to explore the possibilities
              at the intersection of technology,
              creativity, and human connection.
            </p>

            <div className="exp-closing-actions">
              <Link
                to="/about"
                className="exp-primary-button"
              >
                More about me
                <FaArrowRight aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="exp-secondary-button"
              >
                Get in touch
              </Link>
            </div>

            <a
              href="#experience-top"
              className="exp-back-top"
              onClick={(event) =>
                jumpTo(event, "experience-top")
              }
            >
              <FaArrowUp aria-hidden="true" />
              Back to top
            </a>
          </Reveal>
        </div>
      </section>

      {/* =====================================
          IMAGE LIGHTBOX
          ===================================== */}

      {gallery && (
        <PhotoLightbox
          gallery={gallery}
          onClose={() => setGallery(null)}
        />
      )}
    </main>
  );
}

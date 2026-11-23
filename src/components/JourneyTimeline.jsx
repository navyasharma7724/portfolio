
import { useEffect, useRef, useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaGraduationCap,
  FaTrophy,
  FaUsers,
  FaMicrophone,
  FaChevronDown,
  FaBrain,
  FaArrowUp,
} from "react-icons/fa";
import "./JourneyTimeline.css";

/*
 * Add new milestones here.
 * Use the actual dates for each accomplishment when known.
 * Entries without a precise date are grouped under their role.
 */

const milestones = [
  {
    id: "ai-work",
    period: "Recent work · Fiserv",
    sort: 2026.5,
    category: "Experience",
    icon: FaBrain,
    title: "Building Intelligent Developer Tools",
    organization: "Fiserv",
    description:
      "Exploring how AI can simplify complex engineering workflows and make software development more efficient.",
    highlights: [
      "Co-developed a Java command-line tool that integrates AI into a structured security remediation workflow.",
      "Implemented support for open-source dependency vulnerability remediation.",
      "Contributed to design, implementation, testing, CI/CD, and deployment.",
    ],
    tags: ["Java", "AI Integration", "Automation", "CI/CD"],
    note: "Additional recent experience",
  },
  {
    id: "fiserv-fulltime",
    period: "June 2025 – Present",
    sort: 2025.5,
    category: "Experience",
    icon: FaBriefcase,
    title: "Software Engineer",
    organization: "Fiserv",
    description:
      "Developing production-ready financial technology and delivering applications across the software development lifecycle.",
    highlights: [
      "Built and launched Remit Change Form, a full-stack ASP.NET application using C#, HTML/CSS, and SQL, supporting 100+ users.",
      "Modernized an outdated legacy application to improve form creation, searching, and management.",
      "Deployed BillPay Volume Alerter to monitor transaction volumes and alert client banks.",
      "Led live client testing, refactored code, and debugged production workflows.",
      "Collaborated with architects, QA, and infrastructure teams to define requirements and deliver applications.",
      "Performed security scans and remediated critical vulnerabilities.",
    ],
    tags: [
      "C#", "ASP.NET", "SQL", "Full-Stack",
      "Client Testing", "Application Security"
    ],
  },
  {
    id: "chancellors-award",
    period: "2025",
    sort: 2025.2,
    category: "Awards",
    icon: FaTrophy,
    title: "Chancellor's Leadership Award",
    organization: "Rutgers University",
    description:
      "Received the Chancellor's Leadership Award for my contributions to the Rutgers community and leadership in student organizations.",
    highlights: [
      "Recognized with a university leadership award in 2025.",
    ],
    tags: ["Leadership", "Recognition"],
  },
  {
    id: "positive-impact",
    period: "April 2023 – May 2025",
    sort: 2025.1,
    category: "Leadership",
    icon: FaUsers,
    title: "Field Marketing Manager",
    organization: "Positive Impact",
    description:
      "Directed promotional events and campaigns for clientele while using data to improve campaign performance.",
    highlights: [
      "Increased brand engagement by 25%.",
      "Improved campaign efficiency by 15% through data analytics and reporting.",
      "Managed promotional activities and coordinated teams.",
    ],
    tags: ["Team Leadership", "Data Analytics", "Marketing"],
  },
  {
    id: "tedx-rutgers",
    period: "September 2024 – June 2025",
    sort: 2025.05,
    category: "Leadership",
    icon: FaMicrophone,
    title: "Director of Logistics",
    organization: "TEDxRutgers",
    description:
        "Led logistical planning and event operations for Rutgers' annual TEDx conference, coordinating teams and resources to deliver an engaging experience for attendees.",
    highlights: [
        "Oversaw logistical and operational responsibilities for Rutgers' annual TEDx conference.",
        "Streamlined communication and coordination among cross-functional teams, volunteers, and staff.",
        "Managed event planning decisions involving budgeting, scheduling, event pacing, and catering.",
        "Coordinated operational details to support a smooth conference experience for students and other attendees.",
    ],
    tags: [
        "Event Operations",
        "Cross-Functional Leadership",
        "Project Coordination",
        "Budget Planning",
        "Communication",
    ],
},
  {
    id: "rpso",
    period: "September 2023 – May 2025",
    sort: 2025.0,
    category: "Leadership",
    icon: FaMicrophone,
    title: "President",
    organization: "Rutgers Public Speaking Organization",
    description:
      "Led a public speaking organization and supported members in developing their competitive speaking skills.",
    highlights: [
      "Coached more than 20 members for local, state, and national speech and debate competitions.",
      "Helped improve competition rankings and awards by 10%.",
      "Launched training initiatives that increased participation by 25%.",
    ],
    tags: ["Leadership", "Public Speaking", "Mentorship"],
  },
  {
    id: "rutgers-degree",
    period: "September 2021 – May 2025",
    sort: 2024.95,
    category: "Education",
    icon: FaGraduationCap,
    title: "B.S. in Computer Science",
    organization: "Rutgers University – New Brunswick",
    description:
      "Built my foundation in computer science while pursuing interests across technical and creative disciplines.",
    highlights: [
      "Bachelor of Science in Computer Science.",
      "Minor in Data Science.",
      "Minor in Creative Writing.",
    ],
    tags: ["Computer Science", "Data Science", "Creative Writing"],
  },
  {
    id: "fiserv-intern",
    period: "June – August 2024",
    sort: 2024.7,
    category: "Experience",
    icon: FaBriefcase,
    title: "Software Engineer Intern",
    organization: "Fiserv",
    description:
      "Developed backend solutions focused on security, performance, and reliable messaging.",
    highlights: [
      "Designed an ASP.NET Core tool to anonymize credit-card data in API responses.",
      "Improved application performance by 25% using a Redis caching layer.",
      "Improved reliability with a RabbitMQ message-handling process.",
    ],
    tags: ["ASP.NET Core", "Redis", "RabbitMQ", "API Security"],
  },
  {
    id: "scholarship",
    period: "2024",
    sort: 2024.5,
    category: "Awards",
    icon: FaTrophy,
    title: "Scholarship Award for Outstanding Contribution",
    organization: "Rutgers School of Arts and Sciences",
    description:
      "Received the Scholarship Award for Outstanding Contribution for my leadership and academic achievements.",
    highlights: [
      "Recognized by the Rutgers School of Arts and Sciences in 2024.",
    ],
    tags: ["Scholarship", "Recognition"],
  },
  {
    id: "wics",
    period: "May 2023 – May 2024",
    sort: 2024.4,
    category: "Leadership",
    icon: FaUsers,
    title: "Director of Outreach",
    organization: "Women in Computer Science",
    description:
      "Expanded student connections, mentorship opportunities, and engagement within the computer science community.",
    highlights: [
      "Spearheaded mentorship programs connecting students with alumni.",
      "Increased engagement by 30%.",
      "Built partnerships with four computer science organizations.",
      "Helped expand the network and attract more than 200 students.",
      "Served as a Percentage Project ambassador, promoting diversity and inclusion in tech.",
    ],
    tags: ["Outreach", "Mentorship", "Community Building"],
  },
  {
    id: "climate-project",
    period: "January 2024",
    sort: 2024.1,
    category: "Projects",
    icon: FaCode,
    title: "Climate and Economic Justice",
    organization: "Java & Linked Lists · NIFTY Award Nominee",
    description:
      "Developed a data-analysis project exploring demographic and environmental information across U.S. communities.",
    highlights: [
      "Analyzed data for 74,000 U.S. communities.",
      "Designed a three-layered linked-list architecture in Java.",
      "Implemented custom searching and sorting algorithms.",
      "Improved processing efficiency and accuracy by 20%.",
      "Received a nomination for the NIFTY Award.",
    ],
    tags: ["Java", "Data Structures", "Algorithms", "Data Analysis"],
  },
  {
    id: "assignment-developer",
    period: "May 2023 – August 2024",
    sort: 2023.8,
    category: "Experience",
    icon: FaCode,
    title: "Data Structures Assignment Developer",
    organization: "Rutgers Department of Computer Science",
    description:
      "Designed programming assignments that helped students in the computer science department at Rutgers University learn data structures through real-world applications.",
    highlights: [
      "Created and launched five comprehensive programming assignments in Java.",
      "Reached more than 1,500 students and 20 tutors.",
      "Applied object-oriented programming and algorithms to build assignment solutions.",
      "Conducted rigorous testing and debugging to improve code quality.",
    ],
    tags: ["Java", "OOP", "Algorithms", "Education"],
  },
  {
    id: "ted-talk",
    period: "2018",
    sort: 2018,
    category: "Leadership",
    icon: FaMicrophone,
    title: "Advancements in Medical Technology",
    organization: "TED Talk",
    description:
      "Delivered a TED Talk on advancements in medical technology.",
    highlights: [
      "Explored advancements in medical technology through history in a TED Talk that is posted on the official TEDx Youtube channel.",
    ],
    tags: ["Public Speaking", "Technology", "Communication"],
  },
];

const filters = [
  "All",
  "Experience",
  "Projects",
  "Leadership",
  "Education",
  "Awards",
];

export default function JourneyTimeline() {
  const [isTimelineOpen, setTimelineOpen] = useState(true);
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(["fiserv-fulltime"]);
  const [progress, setProgress] = useState(0);

  const timelineRef = useRef(null);

  const visibleMilestones = milestones
    .filter(
      (item) => filter === "All" || item.category === filter
    )
    .sort((a, b) => b.sort - a.sort);

  // Reveal cards as they enter the viewport.
  useEffect(() => {
    if (!isTimelineOpen) return;

    const cards = timelineRef.current?.querySelectorAll(
      ".journey-item"
    );

    if (!cards) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [filter, isTimelineOpen]);

  // Illuminate the timeline as the user scrolls.
  useEffect(() => {
    if (!isTimelineOpen) return;

    let frame = null;

    const updateProgress = () => {
      const element = timelineRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const viewportMarker = window.innerHeight * 0.55;
      const traveled = viewportMarker - rect.top;

      const percentage = Math.min(
        100,
        Math.max(0, (traveled / rect.height) * 100)
      );

      setProgress(percentage);
    };

    const onScroll = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        updateProgress();
        frame = null;
      });
    };

    updateProgress();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [filter, expanded, isTimelineOpen]);

  const toggleExpanded = (id) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const changeFilter = (nextFilter) => {
    setFilter(nextFilter);
    setExpanded([]);
  };

  return (
    <section
      className="journey-section"
      id="journey"
      aria-labelledby="journey-heading"
    >
      <div className="journey-container">
        <div className="journey-header">
          <p className="journey-eyebrow">
            03 / EXPERIENCE & MILESTONES
          </p>

          <h2 id="journey-heading" className="journey-heading">
            My Journey<span>.</span>
          </h2>

          <p className="journey-intro">
            From early curiosity to building real-world software,
            here's a look at the experiences, projects, and
            milestones that have shaped my journey.
          </p>
          <button
            type="button"
            className="journey-filter active journey-section-toggle"
            aria-expanded={isTimelineOpen}
            aria-controls="journey-timeline-panel"
            onClick={() => setTimelineOpen((open) => !open)}
          >
            {isTimelineOpen ? "Hide timeline" : "Show timeline"}
            <FaChevronDown
              className={`journey-chevron ${isTimelineOpen ? "rotated" : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div id="journey-timeline-panel" hidden={!isTimelineOpen}>
          <div
            className="journey-filters"
            role="group"
            aria-label="Filter timeline milestones"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={`journey-filter ${
                  filter === item ? "active" : ""
                }`}
                onClick={() => changeFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="journey-timeline" ref={timelineRef}>
            <div className="journey-line" aria-hidden="true">
              <div
                className="journey-line-progress"
                style={{ height: `${progress}%` }}
              />
            </div>

            {visibleMilestones.map((item, index) => {
              const Icon = item.icon;
              const isExpanded = expanded.includes(item.id);
              const isLeft = index % 2 === 0;

              return (
                <div
                  className={`journey-item ${
                    isLeft ? "journey-left" : "journey-right"
                  }`}
                  key={item.id}
                >
                  <div
                    className="journey-node"
                    aria-hidden="true"
                  >
                    <Icon />
                  </div>

                  <article className="journey-card">
                    <div className="journey-card-top">
                      <span className="journey-date">
                        {item.period}
                      </span>

                      <span className="journey-category">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="journey-title">
                      {item.title}
                    </h3>

                    <p className="journey-organization">
                      {item.organization}
                    </p>

                    <p className="journey-description">
                      {item.description}
                    </p>

                    <div className="journey-tags">
                      {item.tags.map((tag) => (
                        <span className="journey-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {item.note && (
                      <p className="journey-note">
                        {item.note}
                      </p>
                    )}

                    <button
                      type="button"
                      className="journey-expand"
                      aria-expanded={isExpanded}
                      aria-controls={`journey-details-${item.id}`}
                      onClick={() => toggleExpanded(item.id)}
                    >
                      <span>
                        {isExpanded
                          ? "Show less"
                          : "Explore milestone"}
                      </span>

                      <FaChevronDown
                        className={`journey-chevron ${
                          isExpanded ? "rotated" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`journey-details-${item.id}`}
                      className={`journey-details ${
                        isExpanded ? "expanded" : ""
                      }`}
                      inert={!isExpanded}
                    >
                      <div className="journey-details-inner">
                        <ul>
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          <div className="journey-footer">
            <a href="#journey" className="journey-back">
              <FaArrowUp aria-hidden="true" />
              Back to timeline
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

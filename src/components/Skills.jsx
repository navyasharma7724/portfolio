
import React from "react";
import {
  FaCode,
  FaLayerGroup,
  FaBrain,
  FaCloud,
  FaDatabase,
  FaCogs,
  FaBolt,
  FaBug,
  FaChartBar,
  FaCheckCircle,
  FaExchangeAlt,
  FaLink,
  FaProjectDiagram,
  FaRobot,
  FaShieldAlt,
  FaSyncAlt,
  FaTachometerAlt,
  FaTools,
} from "react-icons/fa";
import javaLogo from "../assets/skill-logos/java.svg";
import csharpLogo from "../assets/skill-logos/csharp.svg";
import pythonLogo from "../assets/skill-logos/python.svg";
import rLogo from "../assets/skill-logos/r.svg";
import html5Logo from "../assets/skill-logos/html5.svg";
import css3Logo from "../assets/skill-logos/css3.svg";
import dotnetcoreLogo from "../assets/skill-logos/dotnetcore.svg";
import azureLogo from "../assets/skill-logos/azure.svg";
import gitLogo from "../assets/skill-logos/git.svg";
import mavenLogo from "../assets/skill-logos/maven.svg";
import visualstudioLogo from "../assets/skill-logos/visualstudio.svg";
import postmanLogo from "../assets/skill-logos/postman.svg";
import swaggerLogo from "../assets/skill-logos/swagger.svg";
import redisLogo from "../assets/skill-logos/redis.svg";
import rabbitmqLogo from "../assets/skill-logos/rabbitmq.svg";
import jupyterLogo from "../assets/skill-logos/jupyter.svg";
import "./Skills.css";

const skillGroups = [
  {
    title: "Languages",
    icon: FaCode,
    skills: [
      ["Java", javaLogo, "#e76f51"],
      ["C#", csharpLogo, "#ae7cf6"],
      ["Python", pythonLogo, "#ffd343"],
      ["SQL", FaDatabase, "#6fcbff"],
      ["R", rLogo, "#73aaff"],
      ["HTML", html5Logo, "#f47751"],
      ["CSS", css3Logo, "#5bb7fa"],
    ],
  },
  {
    title: "Frameworks & Backend",
    icon: FaLayerGroup,
    skills: [
      ["ASP.NET Core", dotnetcoreLogo, "#a88bff"],
      ["Entity Framework Core", FaDatabase, "#bc8bfb"],
      ["REST APIs", FaExchangeAlt, "#57d9c3"],
      ["API Integration", FaLink, "#83baff"],
    ],
  },
  {
    title: "AI & Security",
    icon: FaBrain,
    skills: [
      ["LLM Integration", FaBrain, "#c0a0ff"],
      ["AI Automation", FaRobot, "#6bdfd7"],
      ["Fortify", FaShieldAlt, "#7bc5fc"],
      ["Application Security", FaShieldAlt, "#6bdfad"],
      ["Vulnerability Remediation", FaTools, "#f9bc78"],
    ],
  },
  {
    title: "Cloud & Developer Tools",
    icon: FaCloud,
    skills: [
      ["Azure", azureLogo, "#59c4ff"],
      ["Git", gitLogo, "#f67459"],
      ["CI/CD", FaBolt, "#fbd66e"],
      ["Maven", mavenLogo, "#ec6da1"],
      ["Visual Studio", visualstudioLogo, "#bc8bfb"],
      ["Postman", postmanLogo, "#ff845b"],
      ["Swagger UI", swaggerLogo, "#a2df57"],
    ],
  },
  {
    title: "Data & Messaging",
    icon: FaDatabase,
    skills: [
      ["Redis", redisLogo, "#fa777a"],
      ["RabbitMQ", rabbitmqLogo, "#ff8d42"],
      ["SQL Databases", FaDatabase, "#6fcbff"],
      ["Data Analysis", FaChartBar, "#79ddc0"],
      ["Jupyter Notebook", jupyterLogo, "#f69457"],
    ],
  },
  {
    title: "Engineering Practices",
    icon: FaCogs,
    skills: [
      ["System Design", FaProjectDiagram, "#8fafff"],
      ["Agile / SDLC", FaSyncAlt, "#ccabff"],
      ["Unit Testing", FaCheckCircle, "#78d99b"],
      ["Debugging", FaBug, "#ff9a90"],
      ["Performance Optimization", FaTachometerAlt, "#ffd27f"],
    ],
  },
];

export default function Skills() {
  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-container">
        <p className="skills-eyebrow">
          02 / TECHNICAL TOOLKIT
        </p>

        <h2 className="skills-heading" id="skills-heading">
          Skills & Technologies<span>.</span>
        </h2>

        <p className="skills-intro">
          The languages, frameworks, and tools I use
          to turn ideas into working software.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                className="skills-card"
                key={group.title}
              >
                <div className="skills-card-header">
                  <Icon
                    className="skills-card-icon"
                    aria-hidden="true"
                  />
                  <h3>{group.title}</h3>
                </div>

                <ul className="skills-tags">
                  {group.skills.map(([skill, SkillIcon, color]) => (
                    <li className="skills-tag" key={skill}>
                      <span
                        className="skills-tag-icon"
                        style={{ "--skill-icon-color": color }}
                        aria-hidden="true"
                      >
                        {typeof SkillIcon === "string" ? (
                          <img src={SkillIcon} alt="" />
                        ) : (
                          <SkillIcon />
                        )}
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

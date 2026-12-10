import Reveal from './Reveal';
import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown, Dices, Globe2, Server } from "lucide-react";
import { FaCloud, FaPython, FaReact } from "react-icons/fa";
import {
  SiFastapi,
  SiJavascript,
  SiPostgresql,
  SiRazorpay,
  SiSqlalchemy,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import "./Projects.css";

const technology = {
  React: [FaReact, "#67e8f9"],
  JavaScript: [SiJavascript, "#f7df1e"],
  Python: [FaPython, "#82bbf7"],
  FastAPI: [SiFastapi, "#53e5cd"],
  PostgreSQL: [SiPostgresql, "#85bafa"],
  SQLAlchemy: [SiSqlalchemy, "#f3a69d"],
  "Tailwind CSS": [SiTailwindcss, "#38d9ef"],
  Razorpay: [SiRazorpay, "#80baff"],
  Cloudinary: [FaCloud, "#a4aaff"],
  Vercel: [SiVercel, "#f2f0ff"],
  Alembic: [null, "#d9adff", "Al"],
  "REST APIs": [null, "#a6bcff", "API"],
  TypeScript: [SiTypescript, "#7bb9ff"],
  Vite: [SiVite, "#b1a0ff"],
};

const projects = [
  {
    title: "StayLuxe",
    date: "Sep – Dec 2026",
    category: "Hotel booking & property management",
    url: "https://property-booking-frontend.vercel.app/",
    screenshot: "/stayluxe.png",
    description:
      "Property discovery, booking workflows, customer and admin interfaces, secure authentication and integrated payments.",
    stack: [
      "React",
      "JavaScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Tailwind CSS",
      "Razorpay",
      "Cloudinary",
      "SQLAlchemy",
      "Vercel",
    ],
    details: [
      "Built searchable listings for resorts, farmhouses and function halls alongside role-based admin dashboards.",
      "Implemented dynamic pricing, add-ons, Razorpay payments, and automated email and SMS notifications.",
      "Built FastAPI services backed by PostgreSQL with JWT authentication, role-based access, and Cloudinary media management.",
    ],
  },
  {
    title: "Freelancing Project",
    date: "Aug 2026",
    category: "Event booking backend",
    previewIcon: Server,
    screenshot:"/dashboard.webp",
    description:
      "Backend services for event booking, order processing, and customer and vendor management.",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "REST APIs",
    ],
    details: [
      "Designed REST APIs and database schemas for managing orders, customers, and vendors.",
      "Implemented data validation and order processing, managed database migrations, and tested API integrations.",
    ],
  },
  {
    title: "Snake & Ladders",
    date: "Jul 2026",
    category: "Interactive web game",
    url: "https://snake-ladder-ten.vercel.app/",
    screenshot:"/snakeladder.png" ,
    previewIcon: Dices,
    description:
      "Responsive multiplayer game for 2–5 players with turn-based dice rolls, animated tokens, and sound effects.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    details: [
      "Implemented turn-based gameplay, token positioning, snake and ladder rules, and win detection.",
      "Built reusable React components for the board and added animations and audio cues for gameplay events.",
    ],
  },
];

function ProjectCard({ project, from }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const {
    title,
    date,
    category,
    url,
    screenshot,
    previewIcon: PreviewIcon,
    description,
    stack,
    details,
  } = project;

  return (
    <Reveal as="article" className="project-card" from={from}>
      <div className="project-browser">
        <div className="project-browser-bar">
          <span className="project-browser-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <Globe2 size={15} aria-hidden="true" />
          <span>{url ? new URL(url).hostname : "Backend service"}</span>
        </div>
        {screenshot ? (
          <img
            className="project-preview"
            src={screenshot}
            alt="StayLuxe property search, booking filters, and offers"
            width="608"
            height="289"
            loading="lazy"
          />
        ) : (
          <div className="project-preview project-preview-empty">
            <PreviewIcon size={42} strokeWidth={1.25} aria-hidden="true" />
            <span>Screenshot unavailable</span>
          </div>
        )}
      </div>
      <div className="project-content">
        <p className="project-meta">
          {date} · {category}
        </p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <ul className="project-stack" aria-label="Technology stack">
          {stack.map((name) => {
            const [Icon, color, initials] = technology[name];
            return (
              <li key={name}>
                <span
                  className="project-tech"
                  tabIndex={0}
                  style={{ "--tech-color": color }}
                >
                  <span aria-hidden="true">{Icon ? <Icon /> : initials}</span>
                  <span className="project-tooltip">{name}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="project-actions">
          {url && (
            <a
              className="project-live"
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} live site (opens in a new tab)`}
            >
              Live site <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            className="project-details-toggle"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded(!expanded)}
          >
            Project details <ChevronDown size={17} aria-hidden="true" />
          </button>
        </div>
        <ul id={detailsId} className="project-details" hidden={!expanded}>
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <Reveal as="h2" id="projects-heading" from="right">Projects</Reveal>
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} from={index % 2 === 0 ? 'right' : 'left'} />
        ))}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CodeXml, Database, KeyRound, MessageSquare, Network, Pause, Play, ShieldCheck, X } from 'lucide-react';
import {
  SiAmazonwebservices, SiCss3, SiDocker, SiExpress, SiFastapi, SiFirebase,
  SiGit, SiGithub, SiHtml5, SiJavascript, SiLinux, SiMongodb, SiMui, SiMysql,
  SiNetlify, SiNodedotjs, SiPm2, SiPostgresql, SiPostman, SiPython,
  SiRazorpay, SiReact, SiRender, SiTailwindcss, SiVercel,
} from 'react-icons/si';
import './Circular.css';

const skills = [
  ['HTML5', SiHtml5, '#ffa98f'], ['CSS3', SiCss3, '#a0bbff'],
  ['JavaScript', SiJavascript, '#f8df76'], ['React', SiReact, '#87e6ff'],
  ['Tailwind CSS', SiTailwindcss, '#78e2f3'], ['Material UI', SiMui, '#a2c6ff'],
  ['Node.js', SiNodedotjs, '#a5df87'], ['Express.js', SiExpress],
  ['Python', SiPython, '#a9d0ff'], ['FastAPI', SiFastapi, '#73e7cc'],
  ['REST APIs', Network], ['MongoDB', SiMongodb, '#91df91'],
  ['PostgreSQL', SiPostgresql, '#a3c9ff'], ['MySQL', SiMysql, '#a5c8e6'],
  ['JWT', KeyRound], ['OTP authentication', KeyRound], ['Role-based access control', ShieldCheck],
  ['Razorpay', SiRazorpay, '#91bdff'], ['Webhooks', Network], ['SMS APIs', MessageSquare],
  ['Git', SiGit, '#fea996'], ['GitHub', SiGithub], ['Firebase', SiFirebase, '#ffcf8a'],
  ['Postman', SiPostman, '#ffae8c'], ['pgAdmin', Database], ['VS Code', CodeXml, '#a3c5ff'],
  ['Linux', SiLinux, '#ffe2a7'], ['AWS (EC2, S3, IAM, VPC, EBS)', SiAmazonwebservices, '#ffd19b'],
  ['Docker', SiDocker, '#91caff'], ['PM2', SiPm2], ['Vercel', SiVercel],
  ['Netlify', SiNetlify, '#7ce4dc'], ['Render', SiRender],
];

const skillDetails = {
  HTML5: 'Semantic page structure and accessible forms.',
  CSS3: 'Responsive layouts, typography, and animation.',
  JavaScript: 'Interactive web interfaces and client-side logic.',
  React: 'Reusable UI components, responsive pages, and dashboards.',
  'Tailwind CSS': 'Consistent styling and responsive layouts.',
  'Material UI': 'Accessible components for React applications.',
  'Node.js': 'Server-side JavaScript for web applications and APIs.',
  'Express.js': 'API routes and middleware for Node.js services.',
  Python: 'Backend logic, data validation, and automation.',
  FastAPI: 'Typed REST endpoints with request validation.',
  'REST APIs': 'Connecting web interfaces with backend services.',
  MongoDB: 'Document storage for application data.',
  PostgreSQL: 'Relational schemas, queries, and application data.',
  MySQL: 'Relational data storage and SQL queries.',
  JWT: 'Token-based authentication for web applications.',
  'OTP authentication': 'One-time codes for account verification.',
  'Role-based access control': 'Permissions tailored to each user role.',
  Razorpay: 'Online payments for booking workflows.',
  Webhooks: 'Event notifications between online services.',
  'SMS APIs': 'Verification messages and automated notifications.',
  Git: 'Version control and change tracking.',
  GitHub: 'Repository hosting and code collaboration.',
  Firebase: 'Managed services for web applications.',
  Postman: 'Exploring, testing, and debugging API requests.',
  pgAdmin: 'Administering PostgreSQL databases.',
  'VS Code': 'Editing, debugging, and navigating application code.',
  Linux: 'Command-line development and server environments.',
  'AWS (EC2, S3, IAM, VPC, EBS)': 'Cloud compute, storage, networking, and access management.',
  Docker: 'Consistent application environments in containers.',
  PM2: 'Running and monitoring Node.js processes.',
  Vercel: 'Deploying and hosting web applications.',
  Netlify: 'Frontend hosting and deployment.',
  Render: 'Cloud hosting for web services.',
};

const points = skills.map((skill, index) => {
  const y = 1 - (2 * (index + 0.5)) / skills.length;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  return { skill, x: radius * Math.cos(angle), y, z: radius * Math.sin(angle) };
});

export default function Circular() {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState('');
  const [selected, setSelected] = useState('');
  const [rotation, setRotation] = useState({ yaw: 0.4, pitch: -0.15 });
  const drag = useRef(null);
  const selectedButton = useRef(null);
  const activeSkill = skills.find(([label]) => label === selected);

  function closeDetails() {
    setSelected('');
    selectedButton.current?.focus();
  }

  useEffect(() => {
    if (reducedMotion || paused || dragging || focused || hovered) return;
    let frame;
    let previous;
    function tick(now) {
      if (previous !== undefined) {
        const step = Math.min(now - previous, 32) * 0.00022;
        setRotation((current) => ({ ...current, yaw: (current.yaw + step) % (2 * Math.PI) }));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [dragging, focused, hovered, paused, reducedMotion]);

  function startDrag(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    setDragging(true);
  }

  function moveDrag(event) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;
    if (!current.moved && Math.hypot(dx, dy) < 5) return;
    if (!current.moved) {
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setHovered('');
    }
    current.x = event.clientX;
    current.y = event.clientY;
    setRotation(({ yaw, pitch }) => ({
      yaw: yaw + dx * 0.009,
      pitch: Math.max(-Math.PI / 2, Math.min(Math.PI / 2, pitch + dy * 0.009)),
    }));
  }

  function endDrag(event) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  const cosYaw = Math.cos(rotation.yaw);
  const sinYaw = Math.sin(rotation.yaw);
  const cosPitch = Math.cos(rotation.pitch);
  const sinPitch = Math.sin(rotation.pitch);

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Technical Skills</h2>
      <div
        className="skills-globe-layout"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && activeSkill) closeDetails();
        }}
      >
        <div className="skills-globe-main">
          <div
            className="skills-globe"
            data-dragging={dragging}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={(event) => {
              if (!drag.current?.moved) endDrag(event);
            }}
            onLostPointerCapture={endDrag}
          >
            <div className="skills-globe-grid" aria-hidden="true">
              <i/><i/><i/><i/><i/>
            </div>
            <ul className="skills-globe-points" aria-label="Résumé technologies">
              {points.map(({ skill: [label, Icon, color], x, y, z }) => {
                const horizontal = x * cosYaw - z * sinYaw;
                const turnedZ = x * sinYaw + z * cosYaw;
                const vertical = y * cosPitch - turnedZ * sinPitch;
                const depth = (y * sinPitch + turnedZ * cosPitch + 1) / 2;
                return (
                  <li key={label} style={{
                    left: `${50 + horizontal * 43}%`,
                    top: `${50 - vertical * 43}%`,
                    zIndex: Math.round(depth * 100),
                    '--skill-scale': 0.68 + depth * 0.44,
                    '--skill-opacity': 0.55 + depth * 0.45,
                    '--skill-color': color,
                  }}>
                    <button
                      type="button"
                      className="skills-globe-badge"
                      aria-label={label}
                      aria-pressed={selected === label}
                      onPointerEnter={(event) => { if (event.pointerType === 'mouse' && !dragging) setHovered(label); }}
                      onPointerLeave={() => setHovered('')}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      onClick={(event) => {
                        selectedButton.current = event.currentTarget;
                        setSelected(label);
                      }}
                    >
                      <Icon aria-hidden="true"/>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="skills-globe-controls">
            <span className="skills-globe-hint">{hovered || 'Drag to rotate · Select a skill'}</span>
            {!reducedMotion && (
              <button type="button" className="skills-orbit-toggle" onClick={() => setPaused(!paused)}>
                {paused ? <Play size={15} aria-hidden="true"/> : <Pause size={15} aria-hidden="true"/>}
                {paused ? 'Play globe' : 'Pause globe'}
              </button>
            )}
          </div>
        </div>
        <div className="skills-detail-slot">
          {activeSkill && (
            <SkillDetail key={selected} skill={activeSkill} onClose={closeDetails}/>
          )}
        </div>
      </div>
    </section>
  );
}

function SkillDetail({ skill: [label, Icon, color], onClose }) {
  return (
    <article className="skills-detail-card" aria-labelledby="selected-skill-title">
      <button type="button" className="skills-detail-close" aria-label="Close skill details" onClick={onClose}>
        <X size={18} aria-hidden="true"/>
      </button>
      <div aria-live="polite">
        <span className="skills-detail-icon" style={{ color }}><Icon aria-hidden="true"/></span>
        <h3 id="selected-skill-title">{label}</h3>
        <p>{skillDetails[label]}</p>
      </div>
    </article>
  );
}

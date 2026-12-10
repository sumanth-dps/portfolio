import { CodeXml, Layers3, Rocket, UserRound } from 'lucide-react';
import Reveal from './Reveal';
import './About.css';

const capabilities = [
  { label: 'Full-Stack Development', Icon: CodeXml },
  { label: 'APIs & Integrations', Icon: Layers3 },
  { label: 'Application Deployment', Icon: Rocket },
];

export default function About() {
  return (
    <Reveal className="about-card">
      <div className="about-content">
        <p className="about-label"><UserRound size={20} aria-hidden="true"/> About Me</p>
        <h2>A Little <strong>About Me</strong></h2>
        <p>
          I’m a Full Stack Developer with a B.Tech in Electronics and Communication Engineering.
          I build, maintain, and deploy web applications with React, Node.js, and Python.
        </p>
        <p className="about-focus">
          I build <strong>responsive interfaces</strong> and <strong>REST APIs</strong>,
          and integrate <strong>secure sign-in and payments</strong> for booking platforms.
        </p>
        <ul className="about-capabilities" aria-label="Capabilities">
          {capabilities.map(({ label, Icon }) => (
            <li key={label}><Icon size={20} aria-hidden="true"/> {label}</li>
          ))}
        </ul>
      </div>
      <div className="about-visual" aria-hidden="true">
        <img src="/about-laptop.webp" alt="" loading="lazy" width="760" height="760"/>
      </div>
    </Reveal>
  );
}

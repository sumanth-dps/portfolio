import { useState } from 'react';
import { ArrowUpRight, Copy, Download, Mail, Phone } from 'lucide-react';
import Reveal from './Reveal';
import './Contact.css';

const email = 'dondamurisumanth@gmail.com';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');

  function moveHighlight(event) {
    const card = event.currentTarget;
    if (event.pointerType === 'touch') return;

    const { left, top } = card.getBoundingClientRect();
    card.style.setProperty('--contact-pointer-x', (event.clientX - left) + 'px');
    card.style.setProperty('--contact-pointer-y', (event.clientY - top) + 'px');
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Couldn’t copy the email address');
    }
  }

  return (
    <section id="contact" className="contact-panel" aria-labelledby="contact-heading">
      <Reveal className="contact-intro" from="left">
        <p className="contact-kicker">Let’s Connect</p>
        <h2 id="contact-heading">Great ideas.<br/>Better <em>together.</em></h2>
        <p className="contact-line">Let’s talk about your next web project.</p>
      </Reveal>

      <Reveal className="contact-card-wrap" from="right">
        <article className="contact-card" aria-label="Sumanth’s contact card" onPointerMove={moveHighlight}>
          <header>
            <h3>Sumanth.</h3>
            <p>Full Stack Developer</p>
          </header>
          <div className="contact-row">
            <a href={'mailto:' + email}><Mail size={16} aria-hidden="true"/>{email}</a>
            <button type="button" className="contact-copy" aria-label="Copy email address" onClick={copyEmail}>
              <Copy size={16} aria-hidden="true"/>
            </button>
          </div>
          {copyStatus && <p className="contact-copy-status" role="status">{copyStatus}</p>}
          <div className="contact-row">
            <a href="tel:+919848508925"><Phone size={16} aria-hidden="true"/>+91 98485 08925</a>
          </div>
          <a className="contact-resume" href="/sumanth_resume.pdf" download>
            Download resume <Download size={17} aria-hidden="true"/>
          </a>
          <ul className="contact-socials" aria-label="Social profiles">
            <li><a href="https://github.com/sumanth-dps" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true"/></a></li>
            <li><a href="https://linkedin.com/in/sumanth-dondamuri" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden="true"/></a></li>
          </ul>
        </article>
      </Reveal>
    </section>
  );
}

import { useRef } from 'react';
import { motion as Motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import './Experience.css';

const milestones = [
  {
    year: '2025',
    category: 'Experience',
    date: 'Oct 2025 – Present',
    title: 'Software Engineer',
    organization: 'CLIQFULLY Online Pvt. Ltd',
    description: 'Build and maintain full-stack applications for hotel booking, event ticketing, and property management.',
    responsibilities: [
      'Develop responsive interfaces, reusable components, and role-based dashboards.',
      'Build REST APIs and implement authentication, access controls, database schemas, and migrations.',
      'Integrate booking workflows, payments, webhooks, and notifications, and support production deployments.',
    ],
  },
  {
    year: '2026',
    category: 'Freelance',
    date: 'Aug 2026',
    title: 'Freelance Backend Developer',
    organization: 'Event Booking Backend',
    description: 'Built backend services for event booking, order processing, and customer and vendor management.',
    responsibilities: [
      'Designed and tested FastAPI endpoints and PostgreSQL models for orders, customers, and vendors.',
      'Managed database migrations and data validation, and worked with frontend developers to integrate the APIs.',
    ],
  },
  {
    year: '2024',
    category: 'Education',
    date: 'Aug 2020 – Apr 2024',
    title: 'B.Tech in Electronics and Communication Engineering',
    organization: 'Sasi Institute of Technology and Engineering',
    description: 'Graduated with a CGPA of 7.42.',
  },
];

export default function Experience() {
  const road = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: road, offset: ['start 72%', 'end 72%'] });
  const lightPosition = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="career-timeline" aria-labelledby="career-timeline-heading">
      <h2 id="career-timeline-heading">Experience &amp; Education</h2>
      <div className="career-track" ref={road}>
        {!reducedMotion && (
          <div className="career-road-illumination" aria-hidden="true">
            <Motion.span className="career-road-trail" style={{ scaleY: scrollYProgress }}/>
            <Motion.span className="career-road-light" style={{ top: lightPosition }}/>
          </div>
        )}
        <ol className="career-road">
          {milestones.map(({ year, category, date, title, organization, description, responsibilities }) => (
            <li key={title} className="career-milestone">
              <span className="career-year" aria-hidden="true">{year}</span>
              <article className="career-story">
                <p className="career-date">{category} / {date}</p>
                <h3>{title}</h3>
                <p className="career-organization">{organization}</p>
                <p className="career-description">{description}</p>
                {responsibilities && (
                  <details className="career-details">
                    <summary>View responsibilities</summary>
                    <ul>
                      {responsibilities.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </details>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

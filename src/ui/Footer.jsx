import { ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Sumanth. All rights reserved.</p>
      <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true"/></a>
    </footer>
  );
}

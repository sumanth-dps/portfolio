import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <nav aria-label="Main navigation" onKeyDown={handleEscape} className="fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center px-4 py-3 bg-[#05050d]/65 backdrop-blur-md md:px-12 md:py-4">
      <a href="#home" aria-label="Home" onClick={() => setOpen(false)} className="col-start-1 row-start-1 justify-self-start font-bold text-xl tracking-tighter">SD.</a>
      <div className="col-start-2 row-start-1 hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm sm:flex">
        {links.map(([label, id]) => (
          <a key={id} href={'#' + id} className="whitespace-nowrap rounded-full px-3 py-2 transition-colors hover:bg-white/10">{label}</a>
        ))}
      </div>
      <div className="col-start-3 row-start-1 hidden items-center gap-4 justify-self-end text-sm sm:flex">
        <a className="hidden items-center gap-1 lg:flex" href="https://linkedin.com/in/sumanth-dondamuri" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
        <a href="/sumanth_resume.pdf" download className="flex items-center gap-1">Resume <ArrowUpRight size={14}/></a>
      </div>
      <button
        ref={menuButton}
        type="button"
        className="mobile-menu-toggle col-start-3 row-start-1 justify-self-end sm:hidden"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} aria-hidden="true"/> : <Menu size={22} aria-hidden="true"/>}
      </button>
      <div id="mobile-navigation" className="mobile-menu sm:hidden" data-open={open} aria-hidden={!open} inert={!open}>
        <div className="mobile-menu-clip">
          <ul className="mobile-menu-links">
            {links.map(([label, id]) => (
              <li key={id}><a href={'#' + id} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
            <li><a href="/sumanth_resume.pdf" download onClick={() => setOpen(false)}>Resume <ArrowUpRight size={14} aria-hidden="true"/></a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

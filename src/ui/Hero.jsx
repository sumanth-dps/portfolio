import { useState } from 'react';
import { ArrowUpRight, CodeXml, Copy, Check } from 'lucide-react';
import '@fontsource/poppins/latin-600.css';
import './Hero.css';
const stars = Array.from({length: 90}, (_, i) => ({left: `${(i*137.53)%100}%`, top: `${(i*73.17)%100}%`, animationDelay: `${i%7}s`, opacity: .2+(i%5)*.12}));
export default function Hero(){
 const [copied,setCopied]=useState(false);
 async function copyEmail(){try{await navigator.clipboard.writeText('dondamurisumanth@gmail.com');setCopied(true);setTimeout(()=>setCopied(false),2200);}catch{window.location.href='mailto:dondamurisumanth@gmail.com';}}
 return <section id="home" tabIndex={-1} className="cinema-hero">
 <div className="hero-aurora" aria-hidden="true"/><div className="hero-stars" aria-hidden="true">{stars.map((s,i)=><i key={i} style={s}/>)}</div>
 <div className="hero-ribbons" aria-hidden="true"><i/><i/></div>
 <div className="hero-center">
 <h1 className="hero-reveal">Hi, I’m <span>Sumanth.</span></h1>
 <p className="hero-role hero-reveal"><CodeXml size={20} aria-hidden="true"/> Full Stack Developer</p>
 <p className="hero-summary hero-reveal">Building scalable applications, seamless interfaces<br/>and reliable backend systems.</p>
 <div className="hero-actions hero-reveal"><a className="hero-connect" href="#contact">Let's Connect <span><ArrowUpRight size={20}/></span></a><button className="hero-copy" onClick={copyEmail}>{copied?<Check size={18}/>:<Copy size={18}/>}<span aria-live="polite">{copied?'Email copied':'Copy Email'}</span></button></div>
 </div><div className="hero-horizon" aria-hidden="true"/>
 </section>;
}

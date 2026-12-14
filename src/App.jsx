import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useMotionValue } from 'framer-motion';
import Lenis from 'lenis';
import Hero3D from './Hero3D.jsx';
import { profile, projects, featured, enterprise, experience, services, industries, tools } from './data.js';
import { coverURL } from './covers.js';

const ease = [0.22, 1, 0.36, 1];

/* ---------- small pieces ---------- */

function Img({ p, className, eager = false }) {
  const [src, setSrc] = useState(p.img || coverURL(p));
  const tries = useRef(0);
  // a failed request is retried before we give up and show the generated cover
  const onError = () => {
    if (p.img && tries.current < 3) {
      const n = ++tries.current;
      setTimeout(() => setSrc(`${p.img}?r=${n}`), n * 700);
    } else setSrc(coverURL(p));
  };
  return <img className={className} src={src} alt={`${p.t} — ${p.s}`} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={onError} />;
}

function Reveal({ children, delay = 0, y = 40, className, as = 'div' }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }} transition={{ duration: 0.9, ease, delay }}>
      {children}
    </M>
  );
}

function SplitTitle({ text, className, delay = 0 }) {
  return (
    <motion.h2 className={className} aria-label={text} initial="h" whileInView="s" viewport={{ once: true, amount: 0.2 }}>
      {text.split(' ').map((w, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span variants={{ h: { y: '110%' }, s: { y: 0, transition: { duration: 1, ease, delay: delay + i * 0.07 } } }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.div ref={ref} style={{ x, y, display: 'inline-block' }}
      onPointerMove={(e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [label, setLabel] = useState('');
  const [hot, setHot] = useState(false);
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return;
    const mv = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target.closest?.('[data-cursor], a, button');
      setHot(!!t); setLabel(t?.dataset?.cursor || '');
    };
    addEventListener('pointermove', mv);
    document.documentElement.classList.add('has-cursor');
    return () => removeEventListener('pointermove', mv);
  }, []);
  return (
    <motion.div className={`cursor ${hot ? 'hot' : ''} ${label ? 'lab' : ''}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <span>{label}</span>
    </motion.div>
  );
}

function Preloader({ done }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => { v = Math.min(100, v + Math.ceil(Math.random() * 9)); setN(v); if (v >= 100) { clearInterval(id); setTimeout(done, 350); } }, 45);
    return () => clearInterval(id);
  }, []);
  return (
    <motion.div className="pre" exit={{ y: '-100%' }} transition={{ duration: 0.9, ease }}>
      <div className="pre-name">Kuldeep Jiyani<sup>™</sup></div>
      <div className="pre-n">{n}</div>
      <div className="pre-bar"><i style={{ width: n + '%' }} /></div>
    </motion.div>
  );
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+/<>=_';
function Scramble({ text, delay = 0, hover = true }) {
  const [out, setOut] = useState(text.replace(/[^ ]/g, '\u00A0'));
  const timer = useRef(null);
  const run = () => {
    clearInterval(timer.current);
    let f = 0;
    const total = text.length * 2.2 + 8;
    timer.current = setInterval(() => {
      f++;
      setOut(text.split('').map((ch, i) => {
        if (ch === ' ') return ' ';
        const reveal = i * 2.2 + 6;
        if (f >= reveal) return ch;
        return f > i * 1.1 ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : '\u00A0';
      }).join(''));
      if (f > total) clearInterval(timer.current);
    }, 28);
  };
  useEffect(() => { const id = setTimeout(run, delay * 1000); return () => { clearTimeout(id); clearInterval(timer.current); }; }, []);
  return <span className="scr" aria-label={text} onPointerEnter={hover ? run : undefined}><span aria-hidden="true">{out}</span></span>;
}

/* ---------- sections ---------- */

function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 60); addEventListener('scroll', f); return () => removeEventListener('scroll', f); }, []);
  return (
    <motion.header className={`nav ${solid ? 'solid' : ''}`} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
      <a href="#top" className="brand"><Scramble text="KULDEEP JIYANI™" delay={0.2} /></a>
      <nav>
        <a href="#work"><Scramble text={`WORK (${projects.length})`} delay={0.45} /></a>
        <a href="#about"><Scramble text="ABOUT" delay={0.6} /></a>
        <a href="#experience"><Scramble text="EXPERIENCE" delay={0.75} /></a>
      </nav>
      <a href="#contact" className="talk"><Scramble text="LET'S TALK" delay={0.9} /></a>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef(null);
  const progress = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useEffect(() => scrollYProgress.on('change', (v) => { progress.current = v; }), []);
  // springy copy of the scroll progress so the text glides instead of snapping
  const sp = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.6, restDelta: 0.0005 });
  const y = useTransform(sp, [0, 0.45], ['0vh', '-42vh']);
  const subY = useTransform(sp, [0, 0.55], ['0vh', '-30vh']);
  const o = useTransform(sp, [0.08, 0.3], [1, 0]);
  const subO = useTransform(sp, [0.3, 0.6], [1, 0]);
  return (
    <section className="hero" id="top" ref={ref}>
      <div className="stage">
        <Hero3D progressRef={progress} />
        <div className="fade-edges" />
        <motion.div className="hero-in" style={{ y, opacity: o }}>
          <motion.h1 initial={{ opacity: 0, filter: 'blur(24px)', scale: 1.06 }} animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.5 }}>
            Kuldeep Jiyani.
          </motion.h1>
        </motion.div>
        <motion.p className="hero-sub" style={{ y: subY, opacity: subO }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }}>
          <b>Senior UI/UX Designer</b> at <b>Adani Green Energy</b>, based in <b>Ahmedabad</b>.<br />
          I turn complex business problems into products people find easy to use.
        </motion.p>
      </div>
    </section>
  );
}

function Word({ w, range, prog }) {
  const o = useTransform(prog, range, [0.15, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}

function Statement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const text = 'I design enterprise platforms, analytics dashboards and mobile products for renewable energy, aviation, healthcare and finance. Six years in, my job is still the same: take something complicated and make it feel obvious.';
  const words = text.split(' ');
  return (
    <section className="statement" id="about">
      <p ref={ref} className="big">
        {words.map((w, i) => <Word key={i} w={w} prog={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
      </p>
      <div className="rings">
        {['Product', 'UX Strategy', 'Design Systems'].map((t, i) => (
          <motion.div key={t} className="ring" initial={{ opacity: 0, scale: 0.6, x: (1 - i) * 80 }} whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: i * 0.12 }}>{t}</motion.div>
        ))}
      </div>
    </section>
  );
}

function TiltCard({ p, i }) {
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 150, damping: 18 }), ry = useSpring(0, { stiffness: 150, damping: 18 });
  return (
    <Reveal className="card" delay={(i % 2) * 0.1}>
      <motion.a href={p.url} target="_blank" rel="noreferrer" ref={ref} data-cursor="View" style={{ rotateX: rx, rotateY: ry, aspectRatio: p.ar }}
        onPointerMove={(e) => { const r = ref.current.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 6); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6); }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}>
        <div className="card-img"><Img p={p} eager /></div>
        <div className="card-top"><h3>{p.t}</h3><span className="arrow">↗</span></div>
        <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </motion.a>
      <p className="card-sub">{p.s}</p>
    </Reveal>
  );
}

function Work() {
  return (
    <section className="work" id="work">
      <div className="sec-head">
        <SplitTitle text="Selected Work" className="h-xl" />
        <Reveal className="sec-note"><p>Product, dashboards and mobile work, 2020—2026</p><a href="#index" className="pill">View all works</a></Reveal>
      </div>
      <div className="grid">{featured.map((p, i) => <TiltCard key={p.t} p={p} i={i} />)}</div>
    </section>
  );
}

function Enterprise() {
  return (
    <section className="ent">
      <div className="sec-head">
        <SplitTitle text="Enterprise products" className="h-lg" />
        <Reveal className="sec-note"><p>Recent work for large organisations. Shared on request — details under NDA.</p></Reveal>
      </div>
      <div className="ent-list">
        {enterprise.map((e, i) => (
          <Reveal key={e.t} className="ent-row" delay={i * 0.08}>
            <span className="ent-n">{e.tag}</span>
            <h3>{e.t}</h3>
            <p>{e.d}</p>
            <span className="ent-w">{e.where}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Index() {
  const [hover, setHover] = useState(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 28 }), sy = useSpring(y, { stiffness: 250, damping: 28 });
  return (
    <section className="index" id="index" onPointerMove={(e) => { x.set(e.clientX); y.set(e.clientY); }}>
      <div className="sec-head">
        <SplitTitle text="All projects" className="h-lg" />
        <Reveal className="sec-note"><p>{projects.length} shots and case studies from Behance, Dribbble and Notion.</p></Reveal>
      </div>
      <ul className="rows" onPointerLeave={() => setHover(null)}>
        {projects.map((p, i) => (
          <motion.li key={p.t} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 6) * 0.04 }}>
            <a href={p.url} target="_blank" rel="noreferrer" data-cursor="Open" onPointerEnter={() => setHover(p)}>
              <span className="r-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="r-t">{p.t}</span>
              <span className="r-s">{p.s}</span>
              <span className="r-g">{p.tags.join(' · ')}</span>
            </a>
          </motion.li>
        ))}
      </ul>
      <AnimatePresence>
        {hover && (
          <motion.div className="peek" key="peek" style={{ x: sx, y: sy }} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.25 }}>
            <Img p={hover} key={hover.t} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Experience() {
  return (
    <section className="exp" id="experience">
      <div className="sec-head"><SplitTitle text="Experience" className="h-xl" /></div>
      {experience.map((e, i) => (
        <Reveal key={e.co} className="exp-row" delay={i * 0.06}>
          <span className="exp-when">{e.when}</span>
          <div><h3>{e.co}</h3><span className="exp-role">{e.role}</span></div>
          <p>{e.d}</p>
        </Reveal>
      ))}
      <Reveal className="edu">
        <span className="exp-when">Education</span>
        <div><h3>M.Sc. (IT) · B.Sc. (IT)</h3><span className="exp-role">K S School of Business Management, 2016 — 2021</span></div>
        <p>Speaks English, Hindi and Gujarati.</p>
      </Reveal>
    </section>
  );
}

function Count({ to, suffix = '' }) {
  const [v, setV] = useState(0);
  return (
    <motion.span onViewportEnter={() => {
      const t0 = performance.now();
      const f = (t) => { const k = Math.min((t - t0) / 1400, 1); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }} viewport={{ once: true }}>{v}{suffix}</motion.span>
  );
}

function Stats() {
  const items = [
    { n: <Count to={6} />, t: 'Years designing products' },
    { n: <><Count to={13} /><em>/17</em></>, t: 'Times Dribbbler of the Month, 2022–23' },
    { n: <Count to={projects.length} suffix="+" />, t: 'Published shots and case studies' },
    { n: <Count to={2} />, t: 'EUREKA awards at MindInventory' },
  ];
  return (
    <section className="stats">
      {items.map((s, i) => (
        <Reveal key={i} className="stat" delay={i * 0.08}><div className="stat-n">{s.n}</div><p>{s.t}</p></Reveal>
      ))}
      <Reveal className="awards">
        <p><b>Contributor of the Year</b> — EUREKA 2023</p>
        <p><b>Best Design Mind</b> — EUREKA 2022</p>
      </Reveal>
    </section>
  );
}

function Services() {
  return (
    <section className="svc">
      <div className="svc-col">
        <h4>Services</h4>
        {services.map((s, i) => <Reveal key={s} as="p" delay={i * 0.05} y={20}>{s}</Reveal>)}
      </div>
      <div className="svc-col">
        <h4>Industries</h4>
        {industries.map((s, i) => <Reveal key={s} as="p" delay={i * 0.05} y={20}>{s}</Reveal>)}
      </div>
      <div className="svc-col svc-about">
        <h4>Approach</h4>
        <Reveal as="p" y={20}>Lean and close to the problem: sit with stakeholders, research, design, test, iterate. I build full-product prototypes people can click through as if the product already shipped, then stay with engineering until it does.</Reveal>
        <a className="pill" href={profile.links.linkedin} target="_blank" rel="noreferrer">Read more on LinkedIn ↗</a>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...tools, ...tools, ...tools];
  return (
    <div className="marquee" aria-label={`Tools: ${tools.join(', ')}`}>
      <div className="track">{row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
    </div>
  );
}

function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {} };
  return (
    <footer className="foot" id="contact">
      <Reveal className="foot-kick"><p>Have a product that needs to make sense?</p></Reveal>
      <Magnetic strength={0.15}>
        <a className="mega" href={`mailto:${profile.email}`} data-cursor="Say hi">
          <SplitTitle text="Let's talk" className="mega-t" />
        </a>
      </Magnetic>
      <div className="foot-mail">
        <span>{profile.email}</span>
        <button onClick={copy} className="pill">{copied ? 'Copied' : 'Copy email'}</button>
        <a className="pill solid" href={profile.links.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
      </div>
      <div className="foot-cols">
        <div><h4>Social</h4>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.links.dribbble} target="_blank" rel="noreferrer">Dribbble</a>
          <a href={profile.links.figma} target="_blank" rel="noreferrer">Figma</a>
          <a href={profile.links.notion} target="_blank" rel="noreferrer">Notion portfolio</a>
        </div>
        <div><h4>Menu</h4><a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a></div>
        <div><h4>Contact</h4><span>{profile.email}</span><span>{profile.phone}</span><span>{profile.place}</span></div>
      </div>
      <div className="foot-name" aria-hidden="true">Kuldeep Jiyani</div>
      <div className="foot-bar"><span>©2026</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, smoothWheel: true, anchors: true });
    let id; const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <>
      <AnimatePresence>{loading && <Preloader done={() => setLoading(false)} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Work />
        <Enterprise />
        <Index />
        <Marquee />
        <Experience />
        <Stats />
        <Services />
      </main>
      <Footer />
    </>
  );
}

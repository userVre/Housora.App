"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  ChevronRight,
  Play,
  Pause,
  Heart,
  House,
  Compass,
  Bell,
  PersonStanding,
  Sparkles,
} from "lucide-react";
import "./apple.css";

export default function AppleDemoHome() {
  const [compact, setCompact] = useState(false);
  const [tab, setTab] = useState("home");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="apple-demo">
      <header className={`anav ${compact ? "is-compact" : ""}`}>
        <Link href="/apple-demo" className="alogo" aria-label="Apple demo home">
          <Sparkles size={18} /> Demo
        </Link>
        <nav aria-label="Primary">
          <Link href="/apple-demo" className="active">Overview</Link>
          <Link href="/apple-demo/components">Components</Link>
          <a href="#grid">Products</a>
          <a href="#footer">Support</a>
        </nav>
        <span className="aspacer" />
        <button className="abtn abtn-gray abtn-sm" aria-label="Search"><Search size={16} /></button>
        <button className="abtn abtn-filled abtn-sm"><ShoppingBag size={15} /> Buy</button>
      </header>

      <section className="ahero">
        <div className="aeyebrow">Liquid Glass Preview</div>
        <h1>Delightful. Familiar.<br />Magical in every tap.</h1>
        <p>An Apple HIG translation for the web — floating glass chrome, SF typography, spring motion, and controls that recede so content shines.</p>
        <div className="arow">
          <Link href="/apple-demo/components" className="abtn abtn-filled abtn-lg">See all components <ChevronRight size={17} /></Link>
          <button className="abtn abtn-tinted abtn-lg" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }} onClick={() => setPlaying((v) => !v)}>
            {playing ? <Pause size={17} /> : <Play size={17} />} {playing ? "Pause motion" : "Play motion"}
          </button>
        </div>
        <div className="ahero-visual" aria-hidden="true">
          <div className="aglass-chip">
            <span><Heart size={18} /></span>
            <span><Play size={18} /></span>
            <span><Bell size={18} /></span>
          </div>
        </div>
      </section>

      <section className="agrid" id="grid">
        <article className="acard">
          <div className="aeyebrow" style={{ color: "#6e6e73", fontSize: 13, fontWeight: 700 }}>LIGHT · GROUPED</div>
          <h2>Clarity above chrome</h2>
          <p>Content first. Controls float in glass and morph when you need them.</p>
          <div className="arow-wrap" style={{ justifyContent: "center" }}>
            <button className="abtn abtn-filled">Get started</button>
            <a className="alink" href="/apple-demo/components">Learn more <ChevronRight size={15} /></a>
          </div>
        </article>
        <article className="acard dark">
          <div className="aeyebrow" style={{ color: "#86868b", fontSize: 13, fontWeight: 700 }}>DARK · CINEMATIC</div>
          <h2>Depth, light, motion</h2>
          <p>Specular highlights, refraction, concentric curves that match hardware.</p>
          <div className="arow-wrap" style={{ justifyContent: "center" }}>
            <button className="abtn abtn-filled">Watch the film</button>
            <button className="abtn abtn-gray" style={{ background: "rgba(255,255,255,0.14)", color: "#fff" }}>Compare</button>
          </div>
        </article>
      </section>

      <div className="awrap">
        <section className="asection">
          <h2>Why this feels like Apple</h2>
          <p>SF stack, 44pt targets, grouped lists, tinted actions, floating tab bar that shrinks on scroll.</p>
          <div className="alist">
            <div className="alist-row">
              <span className="aicon" style={{ background: "#007aff" }}><Bell size={17} /></span>
              <div><b>Notifications</b><small>Glass floats above content, never inside it</small></div>
              <ChevronRight size={17} className="chev" />
            </div>
            <div className="alist-row">
              <span className="aicon" style={{ background: "#34c759" }}><Compass size={17} /></span>
              <div><b>Discover</b><small>Spring curves, not linear fades</small></div>
              <ChevronRight size={17} className="chev" />
            </div>
            <div className="alist-row">
              <span className="aicon" style={{ background: "#ff9500" }}><Heart size={17} /></span>
              <div><b>Favorites</b><small>Color only where action matters</small></div>
              <ChevronRight size={17} className="chev" />
            </div>
          </div>
        </section>

        <nav className="atabbar" aria-label="Demo tab bar">
          {[
            { id: "home", label: "Home", Icon: House },
            { id: "discover", label: "Discover", Icon: Compass },
            { id: "saved", label: "Saved", Icon: Heart },
            { id: "profile", label: "Profile", Icon: PersonStanding },
          ].map(({ id, label, Icon }) => (
            <button key={id} className={tab === id ? "active" : ""} onClick={() => setTab(id)} aria-pressed={tab === id}>
              <Icon /> {label}
            </button>
          ))}
        </nav>

        <section className="asection">
          <div className="apanel">
            <h3>How I built this</h3>
            <p style={{ margin: "0 0 14px", color: "var(--asecond)", fontSize: 14 }}>
              Yes — Apple shares the system openly at developer.apple.com/design (HIG + SF fonts + SF Symbols + Figma kits + Liquid Glass guidance). There is no official web kit, so I translated it: -apple-system font stack, #0071E3 blue, backdrop-filter glass, 44px targets, grouped lists, spring cubic-bezier(0.32,0.72,0,1).
            </p>
            <div className="arow-wrap">
              <Link href="/apple-demo/components" className="abtn abtn-tinted">Open the button &amp; control gallery</Link>
              <button className="abtn abtn-gray" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
            </div>
          </div>
        </section>
      </div>

      <footer className="afooter" id="footer">
        Demo only — visual homage for evaluation, not affiliated with Apple Inc. Glass uses CSS backdrop-filter to approximate Liquid Glass.
        <nav><a href="/apple-demo">Overview</a><a href="/apple-demo/components">Components</a><a href="/">Back to Housora</a></nav>
      </footer>
    </div>
  );
}

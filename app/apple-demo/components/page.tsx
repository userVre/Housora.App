"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Search,
  Heart,
  Wifi,
  Moon,
  Bell,
  Minus,
  Plus,
  X,
  Check,
  Sparkles,
} from "lucide-react";
import "../apple-demo/apple.css";

export default function AppleComponentsPage() {
  const [dark, setDark] = useState(false);
  const [on, setOn] = useState(true);
  const [on2, setOn2] = useState(false);
  const [seg, setSeg] = useState("Day");
  const [count, setCount] = useState(2);
  const [vol, setVol] = useState(60);
  const [sheet, setSheet] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div className={`apple-demo ${dark ? "dark-demo" : ""}`}>
      <header className="anav">
        <Link href="/apple-demo" className="alogo"><Sparkles size={18} /> Demo</Link>
        <nav aria-label="Primary">
          <Link href="/apple-demo">Overview</Link>
          <Link href="/apple-demo/components" className="active">Components</Link>
        </nav>
        <span className="aspacer" />
        <button
          className="abtn abtn-gray abtn-sm"
          onClick={() => setDark((v) => !v)}
          aria-pressed={dark}
        >
          <Moon size={15} /> {dark ? "Light" : "Dark"}
        </button>
        <Link href="/apple-demo" className="abtn abtn-filled abtn-sm">Done</Link>
      </header>

      <div className="awrap">
        <section className="asection" style={{ marginTop: 12 }}>
          <h2 style={{ fontSize: 34 }}>Buttons &amp; everything</h2>
          <p>Filled · tinted · gray · bordered · destructive — 44pt targets, pill capsules, spring press. Toggle Dark to check contrast.</p>
        </section>

        <section className="asection">
          <div className="acomp-grid">
            <div className="apanel">
              <h3>Buttons</h3>
              <div className="arow-wrap">
                <button className="abtn abtn-filled">Continue</button>
                <button className="abtn abtn-tinted">Learn more</button>
                <button className="abtn abtn-gray">Cancel</button>
                <button className="abtn abtn-bordered">Customise</button>
                <button className="abtn abtn-destructive">Delete</button>
              </div>
              <div className="arow-wrap" style={{ marginTop: 12 }}>
                <button className="abtn abtn-filled abtn-sm">Small</button>
                <button className="abtn abtn-filled abtn-lg">Large 52px</button>
                <button className="abtn abtn-filled" disabled>Disabled</button>
              </div>
              <div className="arow-wrap" style={{ marginTop: 12 }}>
                <a className="alink" href="/apple-demo">Blue link <ChevronRight size={15} /></a>
                <button className="abtn abtn-gray abtn-sm" aria-label="Search"><Search size={16} /></button>
                <button
                  className={`abtn abtn-sm ${liked ? "abtn-filled" : "abtn-gray"}`}
                  onClick={() => setLiked((v) => !v)}
                  aria-pressed={liked}
                >
                  <Heart size={15} fill={liked ? "currentColor" : "none"} /> {liked ? "Saved" : "Save"}
                </button>
              </div>
            </div>

            <div className="apanel">
              <h3>Segmented · Stepper · Slider</h3>
              <div className="arow-wrap">
                <div className="asegmented" role="tablist" aria-label="Range">
                  {["Day", "Week", "Month"].map((s) => (
                    <button key={s} className={seg === s ? "active" : ""} onClick={() => setSeg(s)} role="tab" aria-selected={seg === s}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="arow-wrap" style={{ marginTop: 14 }}>
                <div className="astepper">
                  <button onClick={() => setCount((c) => Math.max(0, c - 1))} aria-label="Decrease"><Minus size={16} /></button>
                  <span>{count}</span>
                  <button onClick={() => setCount((c) => c + 1)} aria-label="Increase"><Plus size={16} /></button>
                </div>
                <span style={{ fontSize: 13, color: "var(--asecond)" }}>Selected: {seg} · ×{count}</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <label htmlFor="vol" style={{ fontSize: 13, color: "var(--asecond)" }}>Volume — {vol}% (44pt track)</label>
                <input id="vol" type="range" className="aslider" min={0} max={100} value={vol} onChange={(e) => setVol(Number(e.target.value))} />
              </div>
            </div>

            <div className="apanel">
              <h3>Toggles</h3>
              <div className="alist">
                <div className="alist-row">
                  <span className="aicon" style={{ background: "#5856d6" }}><Wifi size={16} /></span>
                  <div><b>Wi-Fi</b><small>Knob turns to glass on touch</small></div>
                  <span style={{ marginLeft: "auto" }}>
                    <button className="atoggle" role="switch" aria-checked={on} aria-label="Wi-Fi" onClick={() => setOn((v) => !v)} />
                  </span>
                </div>
                <div className="alist-row">
                  <span className="aicon" style={{ background: "#ff9f0a" }}><Bell size={16} /></span>
                  <div><b>Notifications</b><small>Spring 0.35s, green when on</small></div>
                  <span style={{ marginLeft: "auto" }}>
                    <button className="atoggle" role="switch" aria-checked={on2} aria-label="Notifications" onClick={() => setOn2((v) => !v)} />
                  </span>
                </div>
              </div>
            </div>

            <div className="apanel">
              <h3>List · Sheet · Alert</h3>
              <div className="alist">
                <div className="alist-row">
                  <span className="aicon" style={{ background: "#007aff" }}><Check size={16} /></span>
                  <div><b>Face ID</b><small>Inset grouped, 56px rows</small></div>
                  <ChevronRight size={17} className="chev" />
                </div>
                <div className="alist-row">
                  <span className="aicon" style={{ background: "#34c759" }}><Moon size={16} /></span>
                  <div><b>Appearance</b><small>Automatic · {dark ? "Dark" : "Light"}</small></div>
                  <ChevronRight size={17} className="chev" />
                </div>
              </div>
              <div className="arow-wrap" style={{ marginTop: 14 }}>
                <button className="abtn abtn-filled" onClick={() => setSheet(true)}>Present sheet</button>
                <button className="abtn abtn-gray" onClick={() => setSheet(true)}>Action sheet style</button>
              </div>
            </div>
          </div>
        </section>

        <section className="asection">
          <div className="apanel">
            <h3>Motion rules used here</h3>
            <p style={{ margin: "0 0 12px", color: "var(--asecond)", fontSize: 14 }}>
              Spring cubic-bezier(0.32,0.72,0,1) · press scale 0.96 · sheets slide+scale · tab morph · hero stagger · float loop on glass chip · reduced-motion respected.
            </p>
            <div className="arow-wrap">
              <Link href="/apple-demo" className="abtn abtn-tinted">Back to overview</Link>
              <a href="/" className="abtn abtn-gray">Exit to Housora</a>
            </div>
          </div>
        </section>
      </div>

      {sheet && (
        <div className="asheet-scrim" onClick={() => setSheet(false)}>
          <div className="asheet" role="dialog" aria-modal="true" aria-label="Demo sheet" onClick={(e) => e.stopPropagation()}>
            <div className="agrab" />
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <h3 style={{ margin: 0, fontSize: 19 }}>Half sheet</h3>
              <span style={{ marginLeft: "auto" }}>
                <button className="abtn abtn-gray abtn-sm" onClick={() => setSheet(false)} aria-label="Close"><X size={15} /></button>
              </span>
            </div>
            <p style={{ color: "var(--asecond)", fontSize: 14 }}>Inset from edges, 22px radius, glass scrim — content peeks from beneath like iOS 26.</p>
            <div className="arow-wrap" style={{ marginTop: 12 }}>
              <button className="abtn abtn-filled" onClick={() => setSheet(false)}>Done</button>
              <button className="abtn abtn-gray" onClick={() => setSheet(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <footer className="afooter">
        Type: -apple-system / SF · Blue #0071E3 · Gray rgba(120,120,128,.2–.32) · Radius 10/14/22/pill · Targets ≥44pt.
      </footer>
    </div>
  );
}

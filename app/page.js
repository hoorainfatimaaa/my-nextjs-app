"use client";

import { useState } from "react";

const features = [
  {
    icon: "⚡",
    title: "Fast by Default",
    text: "Next.js pre-renders pages and optimizes assets so your app loads quickly.",
  },
  {
    icon: "🧩",
    title: "Built on React",
    text: "Build the interface with reusable React components and simple state.",
  },
  {
    icon: "🚀",
    title: "One-Click Deploy",
    text: "Push to GitHub and Vercel builds and publishes your app automatically.",
  },
];

const steps = [
  "Create the Next.js app",
  "Install dependencies with npm",
  "Push the code to GitHub",
  "Import the repo in Vercel",
  "Deploy and get a live URL",
];

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <div className="glow glow-1" />
      <div className="glow glow-2" />

      <nav className="nav">
        <span className="logo">▲ MyNextApp</span>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#demo">Demo</a>
          <a href="#process">Process</a>
        </div>
      </nav>

      <header className="hero">
        <span className="badge">Assignment 3 · Next.js + Vercel</span>
        <h1>
          Build with <span className="gradient">Next.js</span>,<br />
          Deploy with <span className="gradient">Vercel</span>
        </h1>
        <p className="subtitle">
          A simple Next.js application, pushed to GitHub and deployed live on
          Vercel in a few easy steps.
        </p>
        <div className="hero-buttons">
          <a className="btn primary" href="#demo">
            Try the Demo
          </a>
          <a className="btn ghost" href="#process">
            See the Process
          </a>
        </div>
      </header>

      <section id="features" className="section">
        <h2>Why Next.js?</h2>
        <div className="grid">
          {features.map((f) => (
            <div className="card feature" key={f.title}>
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" className="section">
        <h2>Interactive Demo</h2>
        <div className="card counter">
          <p className="label">Button clicks</p>
          <p className="count">{count}</p>
          <div className="buttons">
            <button className="btn primary" onClick={() => setCount(count + 1)}>
              + Click me
            </button>
            <button className="btn ghost" onClick={() => setCount(0)}>
              Reset
            </button>
          </div>
        </div>
      </section>

      <section id="process" className="section">
        <h2>Deployment Process</h2>
        <ol className="timeline">
          {steps.map((s, i) => (
            <li key={s}>
              <span className="num">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <footer className="footer">
        <p>
          Made by <strong>Your Name Here</strong> · Roll No:{" "}
          <strong>Your Roll No</strong>
        </p>
        <p className="muted">Built with Next.js · Hosted on Vercel</p>
      </footer>
    </div>
  );
}

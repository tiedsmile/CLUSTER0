// frontend/src/screens/HomeScreen.jsx
import React from 'react';
import Footer from '../components/Footer';

const features = [
  { title: 'Personalized Plans', desc: 'Daily & weekly plans tailored to each student.' },
  { title: 'Progress Tracking', desc: 'Track completed topics, streaks and weak areas.' },
  { title: 'Smart Reminders', desc: 'Respect focus windows and healthy breaks.' },
  { title: 'Teacher Tools', desc: 'Share plans with students and monitor class progress.' }
];

export default function HomeScreen() {
  return (
    <div className="page">
      {/* Navbar is rendered at App level for consistent layout */}

      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-content">
          <h1 id="hero-heading">StudyBuddy — made by a small passionate school team</h1>
          <p className="lead">
            Built and led by Gurveer Singh with partners Vrinda Garg, Aadya Sharma, Vishakha Devi and Samiksha.
            A simple, free-first tool to help students, teachers and parents organise study time.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#/signup">Simple Sign up</a>
            <a className="btn btn-ghost" href="#features">Explore Features</a>
          </div>
        </div>

        <div className="hero-illustration" aria-hidden>
          <div className="card-mock">
            <h3>Sample Today</h3>
            <ul>
              <li>Math — Practice problems (40m)</li>
              <li>Break — Short walk (15m)</li>
              <li>Science — Concept review (30m)</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="features" className="features" aria-labelledby="features-heading">
        <h2 id="features-heading">What you get</h2>
        <div className="features-grid">
          {features.map((f) => (
            <article key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="how" aria-labelledby="how-heading">
        <h2 id="how-heading">How it works</h2>
        <ol className="steps">
          <li><strong>Tell us:</strong> what you need to study and when you’re available.</li>
          <li><strong>Get a plan:</strong> AI suggests a balanced schedule.</li>
          <li><strong>Adjust:</strong> Students or teachers tweak and save plans.</li>
          <li><strong>Track:</strong> Progress is visible to students, teachers and parents.</li>
        </ol>
      </section>

      <Footer />
    </div>
  );
}

// frontend/src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <strong>StudyBuddy AI</strong>
          <p>Built by a small school team — simple, free-first and student-focused.</p>
          <p style={{ marginTop: 10, fontSize: 13, color: 'var(--muted)' }}>
            (Team) Tech Titans: Gurveer Singh (Lead), Vrinda Garg, Aadya Sharma, Vishakha Devi, Samiksha
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick links</h4>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#signup">Sign up</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href="mailto:team@studybuddy.example">team@studybuddy.example</a>
          <a href="#about">About</a>
        </div>
      </div>
      <div className="footer-bottom">© 2025 StudyBuddy — made by students for students.</div>
    </footer>
  );
};

export default Footer;

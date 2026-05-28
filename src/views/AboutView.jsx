import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle, Users, Award, Shield } from 'lucide-react';

const TEAM = [
  {
    name: 'Marcus Aurelius',
    role: 'Editor-in-Chief & Lead Designer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Pioneering editorial design workflows for spatial applications.'
  },
  {
    name: 'David Heinemeier',
    role: 'Technical Editor & Architect',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Passionate about system architecture, API scalability, and compiled languages.'
  },
  {
    name: 'Sophia Martinez',
    role: 'Business Writer & Columnist',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80',
    bio: 'Ex-startup advisor detailing micro-SaaS blueprints and bootstrapped economics.'
  }
];

export default function AboutView() {
  // Contact Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="about-view container animate-fade-in">
      {/* Editorial Mission */}
      <section className="about-hero glassmorphism">
        <h1 className="about-title-main">Our Mission</h1>
        <p className="about-lead">
          Aether is an independent publication dedicated to clear thinking, detailed engineering reviews, 
          and the visual design systems that connect humans with machine networks.
        </p>
        
        <div className="value-props-grid">
          <div className="value-card">
            <Award className="value-icon" />
            <h3>Editorial Quality</h3>
            <p>Every story is curated, edited, and formatted for maximum technical clarity and visual readability.</p>
          </div>
          <div className="value-card">
            <Shield className="value-icon" />
            <h3>Zero Clutter</h3>
            <p>No paywalls, cookie prompts, or popups. We believe reading is a sacred, uninterrupted space.</p>
          </div>
          <div className="value-card">
            <Users className="value-icon" />
            <h3>Indie Growth</h3>
            <p>Supported solely by our subscribers and reader networks who value high-grade editorial standards.</p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="team-section">
        <h2 className="section-title">The Editorial Team</h2>
        <p className="section-subtitle-about">Meet the writers and curators shaping the direction of Aether.</p>
        
        <div className="grid-cols-1 grid-cols-3 team-grid">
          {TEAM.map((member) => (
            <div key={member.name} className="team-card glassmorphism">
              <img src={member.avatar} alt={member.name} className="team-avatar" />
              <h3 className="team-member-name">{member.name}</h3>
              <span className="team-member-role">{member.role}</span>
              <p className="team-member-bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Contact Info & Form */}
      <section className="contact-section-grid">
        {/* Contact Info */}
        <div className="contact-info-panel glassmorphism">
          <h2>Get in Touch</h2>
          <p className="contact-desc">
            Have a story proposal, feedback on our posts, or want to collaborate? Use the details below or send a message directly.
          </p>
          
          <div className="contact-details-list">
            <div className="contact-item">
              <Mail className="contact-icon" />
              <div>
                <h4>General Queries</h4>
                <span>hello@aether-editorial.com</span>
              </div>
            </div>
            <div className="contact-item">
              <MapPin className="contact-icon" />
              <div>
                <h4>Headquarters</h4>
                <span>124 Editorial Lane, San Francisco, CA 94103</span>
              </div>
            </div>
            <div className="contact-item">
              <Phone className="contact-icon" />
              <div>
                <h4>Direct Line</h4>
                <span>+1 (555) 390-4820</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-panel glassmorphism">
          {submitted ? (
            <div className="contact-success-card animate-fade-in">
              <CheckCircle size={48} className="success-check-icon" />
              <h3>Message Received!</h3>
              <p>Thank you for reaching out. An editorial coordinator will respond to your inquiry shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="contact-form-area">
              <h3>Send us a message</h3>
              
              <div className="input-group-vertical">
                <label className="input-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="input-group-vertical">
                <label className="input-label" htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="input-group-vertical">
                <label className="input-label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="input-group-vertical">
                <label className="input-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-input"
                  rows="4"
                  required
                />
              </div>

              <button type="submit" className="btn-primary contact-submit-btn">
                Send Message <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

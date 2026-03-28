import { useState, useEffect } from "react";
import VideoScrollSection from "@/components/VideoScrollSection";
import { init3DScrollEntries, gsap, ScrollTrigger } from "@/lib/gsapAnimations";

const CONTACT_VIDEO_PANELS = [
  { sub: "Your Concierge Team", title: "Every Journey Begins|with a Conversation|", body: "Tell us who inspires you, where you dream of going, and what you hope to feel." },
  { sub: "Response in 4 Hours", title: "We Handle|Everything|", body: "From first enquiry to farewell dinner — absolute precision at every step." },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      init3DScrollEntries(".section-3d");

      gsap.fromTo(".contact-info h2",
        { opacity: 0, y: 50, rotateX: -12 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: ".contact-info", start: "top 80%", once: true } }
      );

      gsap.fromTo(".contact-detail",
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, stagger: 0.12, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: ".contact-info", start: "top 75%", once: true } }
      );

      gsap.fromTo(".contact-form-wrap",
        { opacity: 0, y: 40, rotateX: -8 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: ".contact-form-wrap", start: "top 80%", once: true } }
      );
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <div className="page-hero">
        <img src="https://picsum.photos/seed/rcj-contact-hero/1600/400" alt="Contact" loading="lazy" />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Begin Your <em>Journey</em></h1>
          <p>Our concierge team is ready to craft your extraordinary experience</p>
        </div>
      </div>

      {/* ── VIDEO SCROLL ───────────────────────────── */}
      <VideoScrollSection
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
        poster="https://picsum.photos/seed/rcj-contact-video/1600/900"
        lines={CONTACT_VIDEO_PANELS}
        scrollHeight="220vh"
        accentColor="var(--red)"
      />

      <div className="contact-layout section-3d">
        <div className="contact-info">
          <h2>Let's Create Something <em>Extraordinary</em></h2>
          <p>Every Red Carpet Journey experience begins with a conversation. Tell us who inspires you, where you dream of going, and what you hope to feel — we'll take care of the rest.</p>
          <div>
            <div className="contact-detail">
              <div className="contact-detail-icon">📧</div>
              <div className="contact-detail-text"><strong>Email</strong><span>concierge@redcarpetjourney.com</span></div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">📞</div>
              <div className="contact-detail-text"><strong>Phone</strong><span>+1 (800) 555-0199</span></div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">🌍</div>
              <div className="contact-detail-text"><strong>Offices</strong><span>New York · London · Dubai · Singapore</span></div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">🕐</div>
              <div className="contact-detail-text"><strong>Availability</strong><span>24/7 Concierge · Response within 4 hours</span></div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrap">
          {submitted ? (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ fontSize: 48, color: "var(--red)", marginBottom: 20 }}>✓</div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 28, fontWeight: 300, marginBottom: 14, color: "var(--fg)" }}>Your Enquiry Has Been Received</h3>
              <p style={{ fontSize: 13, color: "var(--fg-muted)", lineHeight: 1.8 }}>Our concierge team will be in touch within 4 hours to begin crafting your extraordinary journey.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-title">Enquire About an Experience</div>
              <div className="form-sub">Our team responds within 4 hours, Monday–Sunday.</div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" name="name" type="text" required placeholder="Your name" value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" required placeholder="your@email.com" value={form.email} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone (Optional)</label>
                  <input id="phone" name="phone" type="tel" placeholder="+1 (000) 000-0000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="interest">Experience Interest</label>
                  <select id="interest" name="interest" value={form.interest} onChange={handleChange} required>
                    <option value="">Select a category</option>
                    <option>Music & Cultural Tours</option>
                    <option>Culinary Experiences</option>
                    <option>Fashion Week Access</option>
                    <option>Film & Arts Journeys</option>
                    <option>Adventure & Wellness</option>
                    <option>Custom / Bespoke</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="budget">Estimated Budget Per Person</label>
                <select id="budget" name="budget" value={form.budget} onChange={handleChange} required>
                  <option value="">Select a range</option>
                  <option>$5,000 – $10,000</option>
                  <option>$10,000 – $20,000</option>
                  <option>$20,000 – $50,000</option>
                  <option>$50,000+</option>
                  <option>Flexible / Let's discuss</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Tell Us Your Vision</label>
                <textarea id="message" name="message" rows={5} placeholder="Share your dream experience, dream destinations, or any specific requests..." value={form.message} onChange={handleChange} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%" }}>Send Enquiry</button>
              <p style={{ fontSize: 11, color: "var(--fg-muted)", marginTop: 14 }}>By submitting this form, you agree to our Privacy Policy. We never share your information.</p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

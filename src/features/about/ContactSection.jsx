import { Pill } from '../../components/ui';
import { CONTACT_TRUST } from '../../lib/aboutData.js';
import { SITE_EMAIL, SITE_LINKEDIN } from '../../lib/siteContact.js';
import { IconFeatureCheck } from '../services/ServiceIcons.jsx';
import { ContactForm } from './ContactForm.jsx';

export function ContactSection() {
  return (
    <section className="section-pad" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="section-head">
          <Pill variant="coral" dot className="reveal">
            Let’s talk
          </Pill>
          <h2 id="contact-title" className="display-head reveal" style={{ '--d': '.08s' }}>
            Ready to build something <span className="hl-indigo">real</span>?
          </h2>
          <p className="lead-sub reveal" style={{ '--d': '.16s' }}>
            Send a short description and we’ll reply with questions, a recommended next step, and a practical
            plan.
          </p>
        </div>

        <div className="contact-slab glass card-glow-c hover-lift reveal" style={{ '--d': '.2s' }}>
          <div className="contact-grid">
            <div className="contact-side">
              <h3>Contact details</h3>
              <p className="lead-sub" style={{ margin: '10px 0 18px' }}>
                You can reach AlkaraTech by email, or submit the form. We’ll reply as soon as possible.
              </p>
              <div className="contact-lines">
                <div className="cl">
                  <span className="k">Email</span>
                  <b>
                    <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
                  </b>
                </div>
                <div className="cl">
                  <span className="k">Location</span>
                  <b>Malmö, Sweden</b>
                </div>
                <div className="cl">
                  <span className="k">LinkedIn</span>
                  <b>
                    <a href={SITE_LINKEDIN} target="_blank" rel="noopener noreferrer">
                      Profile
                    </a>
                  </b>
                </div>
              </div>
              <div className="trust-mini" style={{ marginTop: 16 }}>
                {CONTACT_TRUST.map((label) => (
                  <span key={label}>
                    <IconFeatureCheck />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
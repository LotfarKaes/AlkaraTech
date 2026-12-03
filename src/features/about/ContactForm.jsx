import { useCallback, useState } from 'react';
import { Button, FieldError } from '../../components/ui';
import {
  CONTACT_EMPTY,
  contactFieldMessage,
  contactFormBannerMessage,
  validateContactForm,
} from '../../lib/contactForm.js';

/** Shown after the client-side check passes (backend still needs to be wired for production). */
const SUCCESS_MSG =
  'Thanks — we received your message. Connect this form before launch to deliver it.';

function fieldErrorId(name) {
  return `contact-${name}-error`;
}

export function ContactForm() {
  const [values, setValues] = useState(CONTACT_EMPTY);
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setBanner(null);
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const nextErrors = validateContactForm(values);
      setErrors(nextErrors);
      const msg = contactFormBannerMessage(nextErrors);
      if (msg) {
        setBanner({ type: 'error', text: msg });
        return;
      }
      setBanner({ type: 'success', text: SUCCESS_MSG });
      setValues(CONTACT_EMPTY);
      setErrors({});
    },
    [values],
  );

  return (
    <form className="m-form" id="contactFormEl" noValidate onSubmit={onSubmit}>
      {banner && (
        <div className={`contact-form-status ${banner.type}`} role={banner.type === 'error' ? 'alert' : 'status'}>
          {banner.text}
        </div>
      )}
      <div className="frow">
        <label>
          Name
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            value={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? fieldErrorId('name') : undefined}
            onChange={(ev) => setField('name', ev.target.value)}
          />
          <FieldError id={fieldErrorId('name')} message={contactFieldMessage('name', errors.name)} />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="you@company.com"
            required
            value={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? fieldErrorId('email') : undefined}
            onChange={(ev) => setField('email', ev.target.value)}
          />
          <FieldError id={fieldErrorId('email')} message={contactFieldMessage('email', errors.email)} />
        </label>
      </div>
      <div className="frow">
        <label>
          Company
          <input
            type="text"
            name="company"
            placeholder="Company name"
            value={values.company}
            onChange={(ev) => setField('company', ev.target.value)}
          />
        </label>
        <label>
          Phone
          <input
            type="tel"
            name="phone"
            placeholder="+46 …"
            value={values.phone}
            onChange={(ev) => setField('phone', ev.target.value)}
          />
        </label>
      </div>
      <label>
        Job title
        <input
          type="text"
          name="title"
          placeholder="Founder / CTO / Product"
          value={values.title}
          onChange={(ev) => setField('title', ev.target.value)}
        />
      </label>
      <label>
        Description
        <textarea
          name="desc"
          placeholder="Tell us what you want to build or improve…"
          required
          value={values.desc}
          aria-invalid={errors.desc ? true : undefined}
          aria-describedby={errors.desc ? fieldErrorId('desc') : undefined}
          onChange={(ev) => setField('desc', ev.target.value)}
        />
        <FieldError id={fieldErrorId('desc')} message={contactFieldMessage('desc', errors.desc)} />
      </label>
      <Button type="submit" block shine className="magnetic">
        Submit
      </Button>
    </form>
  );
}
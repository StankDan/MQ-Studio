import { ChangeEvent, FormEvent, useState } from 'react';
import { getServiceById, services } from '../data/services';
import { site } from '../data/site';
import TeamEmails from './TeamEmails';
import { ArrowRight } from './Icons';
import MultiSelect from './MultiSelect';
import Recaptcha from './Recaptcha';
import { Lang, useT } from '../i18n';
import '../styles/components/ContactForm.css';

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  services: string[];
  message: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s./-]{6,20}$/;

const MSG = {
  name: { sr: 'Unesite ime i prezime.', en: 'Please enter your first and last name.' },
  email: { sr: 'Unesite ispravnu email adresu.', en: 'Please enter a valid email address.' },
  phone: { sr: 'Unesite ispravan broj telefona.', en: 'Please enter a valid phone number.' },
  services: { sr: 'Izaberite bar jednu uslugu.', en: 'Please choose at least one service.' },
  message: { sr: 'Napišite nam nešto više (najmanje 10 karaktera).', en: 'Please tell us a little more (at least 10 characters).' },
};

/** Returns an error message per invalid field (empty object = form is valid). */
function validate(v: Fields, lang: Lang) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (v.name.trim().split(/\s+/).length < 2) e.name = MSG.name[lang];
  if (!EMAIL_RE.test(v.email.trim())) e.email = MSG.email[lang];
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = MSG.phone[lang];
  if (!v.services.length) e.services = MSG.services[lang];
  if (v.message.trim().length < 10) e.message = MSG.message[lang];
  return e;
}

/**
 * Contact form - submitted in the background to Netlify Forms (form "contact", declared for
 * detection in public/index.html). Netlify forwards each submission by email to the inbox set in
 * the Netlify UI (Forms > Form notifications).
 */
export default function ContactForm({ defaultService = '' }: { defaultService?: string }) {
  const { lang, t } = useT();
  const [values, setValues] = useState<Fields>({
    name: '', company: '', email: '', phone: '', services: defaultService ? [defaultService] : [], message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [honey, setHoney] = useState(''); // hidden anti-spam field

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);

  // Errors are computed live, but only shown for fields the user has already left (touched)
  const errors = validate(values, lang);
  // Send stays disabled until every required field is valid and the captcha is solved
  const canSubmit = !Object.keys(errors).length && Boolean(captchaToken) && status !== 'sending';
  const showError = (k: keyof Fields) => touched[k] && errors[k];

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };
  const onBlur = (e: { target: { name: string } }) => setTouched((tc) => ({ ...tc, [e.target.name]: true }));

  // Submit: validate -> focus first invalid field, or send the message to Netlify Forms
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, services: true, message: true });
    if (Object.keys(errors).length) {
      const first = document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"], .contact-form [data-invalid="true"]');
      first?.focus();
      return;
    }
    if (honey) return; // bot
    if (status === 'sending' || !captchaToken) return;
    const chosen = values.services
      .map((id) => getServiceById(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
    const dash = '-';
    const name = values.name.trim();

    // Field names must match the detection form in public/index.html; "subject" sets the notification email subject
    const data: Record<string, string> = {
      'form-name': site.formName,
      subject: `Novi upit / New inquiry: ${chosen.map((c) => c.title.sr).join(', ')} - ${name}`,
      name,
      company: values.company.trim() || dash,
      email: values.email.trim(),
      phone: values.phone.trim() || dash,
      services: chosen.map((c) => `${c.title.sr} / ${c.title.en}`).join(', '),
      language: lang.toUpperCase(),
      message: values.message.trim(),
      'bot-field': '',
      'g-recaptcha-response': captchaToken,
    };

    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setValues({ name: '', company: '', email: '', phone: '', services: [], message: '' });
      setTouched({});
    } catch {
      setStatus('error');
      setCaptchaKey((k) => k + 1); // tokens are single-use: a retry needs a fresh check
    }
  };

  // After a successful send the form is replaced by a thank-you message
  if (status === 'success') {
    return (
      <div className="contact-form__success" role="status">
        <p className="eyebrow">{t({ sr: 'Poruka je poslata', en: 'Message sent' })}</p>
        <h3>{t({ sr: 'Hvala vam što ste nam se javili.', en: 'Thank you for reaching out.' })}</h3>
        <p className="muted">
          {t({
            sr: 'Primili smo vašu poruku i javićemo vam se u najkraćem mogućem roku. Možete nam pisati i direktno na ',
            en: 'We have received your message and will get back to you as soon as possible. You can also email us directly at ',
          })}
          <TeamEmails />.
        </p>
        <button type="button" className="btn btn--outline" onClick={() => setStatus('idle')}>
          {t({ sr: 'Pošalji novu poruku', en: 'Send another message' })}
        </button>
      </div>
    );
  }

  // Shared props for each text input (value, handlers, accessibility attributes)
  const field = (k: Exclude<keyof Fields, 'services'>) => ({
    id: `cf-${k}`,
    name: k,
    value: values[k],
    onChange,
    onBlur,
    'aria-invalid': showError(k) ? true : undefined,
    'aria-describedby': showError(k) ? `cf-${k}-err` : undefined,
  });

  const err = (k: keyof Fields) =>
    showError(k) ? <span className="field__error" id={`cf-${k}-err`}>{errors[k]}</span> : null;

  const optional = <em>({t({ sr: 'opciono', en: 'optional' })})</em>;

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="contact-form__grid">
        <div className={`field ${showError('name') ? 'has-error' : ''}`}>
          <label htmlFor="cf-name">{t({ sr: 'Ime i prezime', en: 'First and last name' })} <span aria-hidden="true">*</span></label>
          <input type="text" autoComplete="name" required {...field('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="cf-company">{t({ sr: 'Kompanija', en: 'Company' })} {optional}</label>
          <input type="text" autoComplete="organization" {...field('company')} />
        </div>
        <div className={`field ${showError('email') ? 'has-error' : ''}`}>
          <label htmlFor="cf-email">Email <span aria-hidden="true">*</span></label>
          <input type="email" autoComplete="email" inputMode="email" required {...field('email')} />
          {err('email')}
        </div>
        <div className={`field ${showError('phone') ? 'has-error' : ''}`}>
          <label htmlFor="cf-phone">{t({ sr: 'Telefon', en: 'Phone' })} {optional}</label>
          <input type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
          {err('phone')}
        </div>
        <div className={`field field--full ${showError('services') ? 'has-error' : ''}`}>
          <label id="cf-services-label" htmlFor="cf-services">
            {t({ sr: 'Usluge', en: 'Services' })} <span aria-hidden="true">*</span>{' '}
            <em>({t({ sr: 'možete izabrati više', en: 'you can choose several' })})</em>
          </label>
          <MultiSelect
            id="cf-services"
            labelId="cf-services-label"
            options={services.map((s) => ({ value: s.id, label: s.title[lang], note: s.number }))}
            value={values.services}
            onChange={(v) => setValues((cur) => ({ ...cur, services: v }))}
            onClose={() => setTouched((tc) => ({ ...tc, services: true }))}
            placeholder={t({ sr: 'Izaberite jednu ili više usluga', en: 'Select one or more services' })}
            doneLabel={t({ sr: 'Gotovo', en: 'Done' })}
            selectedLabel={(n) => (lang === 'sr' ? `Izabrano: ${n}` : `${n} selected`)}
            invalid={Boolean(showError('services'))}
            describedBy={showError('services') ? 'cf-services-err' : undefined}
          />
          {err('services')}
        </div>
        <div className={`field field--full ${showError('message') ? 'has-error' : ''}`}>
          <label htmlFor="cf-message">{t({ sr: 'Poruka', en: 'Message' })} <span aria-hidden="true">*</span></label>
          <textarea
            rows={6}
            required
            {...field('message')}
            placeholder={t({ sr: 'Opišite nam projekat - lokacija, veličina, rokovi…', en: 'Tell us about your project - location, size, timeline…' })}
          />
          {err('message')}
        </div>
        {/* Honeypot: invisible to people; bots that fill it in are silently ignored */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="cf-honey">Leave this field empty</label>
          <input id="cf-honey" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
        </div>
      </div>

      <Recaptcha resetKey={captchaKey} onChange={setCaptchaToken} />

      {status === 'error' && (
        <p className="field__error contact-form__error" role="alert">
          {t({
            sr: 'Poruka nije poslata. Pokušajte ponovo ili nam pišite direktno na ',
            en: 'Your message could not be sent. Please try again or email us directly at ',
          })}
          <TeamEmails />.
        </p>
      )}
      <div className="contact-form__footer">
        <p className="contact-form__note" id="cf-submit-hint">
          {t({
            sr: 'Popunite polja označena sa * i potvrdite da niste robot.',
            en: 'Fill in the fields marked with * and confirm you are not a robot.',
          })}
        </p>
        <button type="submit" className="btn" disabled={!canSubmit} aria-describedby="cf-submit-hint" aria-busy={status === 'sending'}>
          {status === 'sending' ? t({ sr: 'Slanje…', en: 'Sending…' }) : <>{t({ sr: 'Pošalji poruku', en: 'Send message' })} <ArrowRight /></>}
        </button>
      </div>
    </form>
  );
}

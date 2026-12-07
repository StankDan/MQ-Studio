import { ReactNode } from 'react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import { site } from '../data/site';
import TeamEmails from '../components/TeamEmails';
import { L, useT } from '../i18n';
import { useConsent } from '../consent/Consent';
import '../styles/pages/pages.css';

/**
 * PRIVACY POLICY PAGE (/politika-privatnosti, /en/privacy-policy)
 * Legal text in 6 sections; each language has its own full text below.
 */

// "Last updated" date - change it whenever the policy text changes
const UPDATED: L = { sr: '7. decembar 2026.', en: '7 December 2026' };

export default function Privacy() {
  const { lang, t, to } = useT();
  const { openSettings } = useConsent();

  // Policy sections: heading + body. Serbian version first, English version after ":"
  const sections: { h: string; body: ReactNode }[] = lang === 'sr'
    ? [
        {
          h: '1. Ko smo mi',
          body: (
            <p>
              Rukovalac podacima je MQ Studio, {site.address.full.sr}. Za sva pitanja u vezi sa zaštitom podataka o ličnosti
              možete nam pisati na <TeamEmails />.
            </p>
          ),
        },
        {
          h: '2. Koje podatke prikupljamo i zašto',
          body: (
            <>
              <p>
                Kada nam pošaljete poruku preko kontakt forme, prikupljamo podatke koje unesete: ime i prezime, naziv kompanije
                (opciono), email adresu, broj telefona (opciono), izabranu uslugu i sadržaj poruke.
              </p>
              <p>
                Ove podatke koristimo isključivo da bismo odgovorili na vaš upit i, ako to želite, pripremili ponudu. Pravni osnov
                obrade je vaš pristanak i preduzimanje radnji pre zaključenja ugovora na vaš zahtev.
              </p>
              <p>
                Poruka iz forme se prenosi preko usluge Netlify (Netlify, Inc., SAD), koja hostuje ovaj sajt, i prosleđuje
                se na naš poslovni mejl. Poruke se čuvaju onoliko dugo koliko je potrebno za komunikaciju sa vama, a najduže
                dve godine, osim ako nas ne obavezuje ugovor ili zakon.
              </p>
            </>
          ),
        },
        {
          h: '3. Kolačići i lokalno skladištenje',
          body: (
            <>
              <p>
                <strong>Neophodni:</strong> u lokalnoj memoriji vašeg pretraživača (localStorage) čuvamo samo vaš izbor u vezi sa
                kolačićima, kako vas ne bismo pitali pri svakoj poseti.
              </p>
              <p>
                <strong>Eksterni sadržaj:</strong> Google mapa na stranici Kontakt učitava se sa Google servera. Google pri tome
                može da postavi sopstvene kolačiće i obrađuje podatke u skladu sa svojom{' '}
                <a className="text-link" href="https://policies.google.com/privacy?hl=sr" target="_blank" rel="noopener noreferrer">politikom privatnosti</a>.
              </p>
              <p>
                <strong>Zaštita od spama:</strong> kontakt formu štiti Google reCAPTCHA, koja se učitava samo na stranici Kontakt.
                Google pri tome obrađuje tehničke podatke, kao što su IP adresa, podaci o pretraživaču i uređaju i vaša
                interakcija sa poljem za potvrdu, i može da postavi kolačiće (na primer _GRECAPTCHA). Pravni osnov je naš
                legitimni interes da formu zaštitimo od zloupotrebe.
              </p>
              <p>Ne koristimo kolačiće za analitiku ni za marketing.</p>
              <p>
                Svoj izbor možete da promenite u bilo kom trenutku:{' '}
                <button type="button" className="text-link legal__button" onClick={openSettings}>Podešavanja kolačića</button>.
              </p>
            </>
          ),
        },
        {
          h: '4. Linkovi ka drugim sajtovima',
          body: (
            <p>
              Sajt sadrži linkove ka profilima na mrežama LinkedIn i Behance i ka Google mapama. Kada ih otvorite, primenjuju se
              pravila privatnosti tih servisa.
            </p>
          ),
        },
        {
          h: '5. Vaša prava',
          body: (
            <>
              <p>
                U skladu sa Zakonom o zaštiti podataka o ličnosti („Službeni glasnik RS“, br. 87/2018) i, za posetioce iz
                Evropske unije, Opštom uredbom o zaštiti podataka (GDPR), imate pravo na pristup svojim podacima, ispravku,
                brisanje, ograničenje obrade, prigovor i prenosivost podataka, kao i pravo da u svakom trenutku povučete pristanak.
              </p>
              <p>
                Zahtev možete poslati na <TeamEmails />. Takođe imate pravo da podnesete pritužbu Povereniku za informacije od
                javnog značaja i zaštitu podataka o ličnosti (
                <a className="text-link" href="https://www.poverenik.rs" target="_blank" rel="noopener noreferrer">www.poverenik.rs</a>).
              </p>
            </>
          ),
        },
        {
          h: '6. Izmene',
          body: <p>Ovu politiku možemo povremeno da ažuriramo. Poslednja izmena: {UPDATED.sr}</p>,
        },
      ]
    : [
        {
          h: '1. Who we are',
          body: (
            <p>
              The data controller is MQ Studio, {site.address.full.en}. For any questions about personal data you can write to
              us at <TeamEmails />.
            </p>
          ),
        },
        {
          h: '2. What data we collect and why',
          body: (
            <>
              <p>
                When you send us a message through the contact form, we collect the data you enter: your first and last name,
                company (optional), email address, phone number (optional), the selected service and your message.
              </p>
              <p>
                We use this data only to reply to your inquiry and, if you wish, to prepare a proposal. The legal basis is your
                consent and taking steps at your request before entering into a contract.
              </p>
              <p>
                Messages from the form are transmitted through Netlify (Netlify, Inc., USA), which hosts this website, and
                forwarded to our business inbox. Messages are kept for as long as needed to communicate with you, and no longer
                than two years, unless a contract or the law requires otherwise.
              </p>
            </>
          ),
        },
        {
          h: '3. Cookies and local storage',
          body: (
            <>
              <p>
                <strong>Necessary:</strong> we only store your cookie choice in your browser’s local storage, so that we don’t
                have to ask you on every visit.
              </p>
              <p>
                <strong>External content:</strong> the Google map on the Contact page is loaded from Google. Google may set its own cookies and process data according to its{' '}
                <a className="text-link" href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener noreferrer">privacy policy</a>.
              </p>
              <p>
                <strong>Spam protection:</strong> the contact form is protected by Google reCAPTCHA, which loads only on the
                Contact page. Google processes technical data such as your IP address, browser and device information and your
                interaction with the checkbox, and may set cookies (for example _GRECAPTCHA). The legal basis is our legitimate
                interest in protecting the form from abuse.
              </p>
              <p>We do not use analytics or marketing cookies.</p>
              <p>
                You can change your choice at any time:{' '}
                <button type="button" className="text-link legal__button" onClick={openSettings}>Cookie settings</button>.
              </p>
            </>
          ),
        },
        {
          h: '4. Links to other websites',
          body: (
            <p>
              The website links to profiles on LinkedIn and Behance and to Google Maps. When you open them, the privacy rules of
              those services apply.
            </p>
          ),
        },
        {
          h: '5. Your rights',
          body: (
            <>
              <p>
                Under the Serbian Law on Personal Data Protection and, for visitors from the European Union, the General Data
                Protection Regulation (GDPR), you have the right to access, rectify and erase your data, to restrict or object to
                its processing, to data portability, and to withdraw your consent at any time.
              </p>
              <p>
                You can send a request to <TeamEmails />. You also have the right to lodge a complaint with the Serbian
                Commissioner for Information of Public Importance and Personal Data Protection (
                <a className="text-link" href="https://www.poverenik.rs" target="_blank" rel="noopener noreferrer">www.poverenik.rs</a>).
              </p>
            </>
          ),
        },
        {
          h: '6. Changes',
          body: <p>We may update this policy from time to time. Last updated: {UPDATED.en}</p>,
        },
      ];

  return (
    <>
      <Seo
        title={t({ sr: 'Politika privatnosti', en: 'Privacy Policy' })}
        description={t({
          sr: 'Kako MQ Studio prikuplja i koristi podatke o ličnosti i kolačiće na ovom sajtu.',
          en: 'How MQ Studio collects and uses personal data and cookies on this website.',
        })}
        breadcrumbs={[{ name: t({ sr: 'Politika privatnosti', en: 'Privacy Policy' }), path: to('privacy') }]}
      />
      <PageHeader
        eyebrow={t({ sr: 'Pravne informacije', en: 'Legal' })}
        title={t({ sr: 'Politika privatnosti', en: 'Privacy Policy' })}
        lead={t({
          sr: 'Prikupljamo samo podatke koje nam sami pošaljete i koristimo ih isključivo da bismo vam odgovorili.',
          en: 'We only collect the data you send us yourself, and use it only to reply to you.',
        })}
        crumbs={[{ name: t({ sr: 'Politika privatnosti', en: 'Privacy Policy' }) }]}
        lines="grid"
      />
      <section className="section section--tight">
        <div className="container legal">
          {sections.map((s) => (
            <section key={s.h} className="legal__section">
              <h2>{s.h}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

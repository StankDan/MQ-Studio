import { Fragment } from 'react';
import { team } from '../data/team';
import { useT } from '../i18n';

/** The founders' email addresses as mailto links: "a ili b" / "a or b". The studio has no shared address. */
export default function TeamEmails() {
  const { t } = useT();
  return (
    <>
      {team.map((m, i) => (
        <Fragment key={m.slug}>
          {i > 0 && (i === team.length - 1 ? t({ sr: ' ili ', en: ' or ' }) : ', ')}
          <a className="text-link" href={`mailto:${m.email}`}>{m.email}</a>
        </Fragment>
      ))}
    </>
  );
}

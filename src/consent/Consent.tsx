import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Cookie / storage consent.
 * - necessary: always on (only stores this choice in localStorage)
 * - external: third-party content that sets its own cookies (Google Maps, reCAPTCHA)
 */
export interface ConsentState {
  necessary: true;
  external: boolean;
  date: string;
  version: 1;
}

const KEY = 'mq-consent';

/** Loads the saved choice from localStorage (null = not chosen yet or old format). */
function read(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    return parsed.version === 1 ? parsed : null;
  } catch {
    return null;
  }
}

interface ConsentApi {
  consent: ConsentState | null;
  /** Banner is visible when no choice has been made yet or the user reopened it. */
  bannerOpen: boolean;
  settingsOpen: boolean;
  save: (choice: { external: boolean }) => void;
  acceptAll: () => void;
  rejectAll: () => void;
  openSettings: () => void;
  closeSettings: () => void;
}

const Ctx = createContext<ConsentApi | null>(null);

/** Holds the consent state for the whole app (wrapped around everything in App.tsx). */
export function ConsentProvider({ children }: { children: ReactNode }) {
  // Read the stored choice only after mount, so the prerendered HTML and the first client render match.
  const [consent, setConsent] = useState<ConsentState | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    setConsent(read());
    setReady(true);
  }, []);

  // Stores the choice (with a timestamp) and closes the settings dialog
  const save = useCallback((choice: { external: boolean }) => {
    const value: ConsentState = { necessary: true, external: choice.external, date: new Date().toISOString(), version: 1 };
    try {
      window.localStorage.setItem(KEY, JSON.stringify(value));
    } catch {
      /* storage unavailable - keep the choice for this visit only */
    }
    setConsent(value);
    setSettingsOpen(false);
  }, []);

  const api = useMemo<ConsentApi>(
    () => ({
      consent,
      bannerOpen: ready && consent === null,
      settingsOpen,
      save,
      acceptAll: () => save({ external: true }),
      rejectAll: () => save({ external: false }),
      openSettings: () => setSettingsOpen(true),
      closeSettings: () => setSettingsOpen(false),
    }),
    [consent, ready, settingsOpen, save],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

/** Access consent state and actions from any component. */
export function useConsent() {
  const api = useContext(Ctx);
  if (!api) throw new Error('useConsent must be used inside <ConsentProvider>');
  return api;
}

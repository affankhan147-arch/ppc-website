"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";

export const COOKIE_CONSENT_STORAGE_KEY = "phg_cookie_consent";
export const COOKIE_CONSENT_EVENT = "phg-cookie-consent-reset";

type Consent = "accepted" | "declined" | null;

function readStoredConsent(): Consent {
  if (typeof window === "undefined") return null;
  const stored = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
  return stored === "accepted" || stored === "declined" ? stored : null;
}

export function CookieConsent({ gaId, isEEARegion = false }: { gaId: string; isEEARegion?: boolean }) {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsent(readStoredConsent());
    setReady(true);

    function handleReset() {
      setConsent(null);
    }
    window.addEventListener(COOKIE_CONSENT_EVENT, handleReset);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, handleReset);
  }, []);

  // Fix 4 (W1): visitors in the EEA / UK / Switzerland see Google's Funding
  // Choices message instead. The custom banner renders nothing for them —
  // no banner, no GA gating. Funding Choices + Consent Mode own the decision.
  // Non-EEA visitors (or a missing/unparseable region) get the banner as
  // today (fail-open).
  if (isEEARegion) return null;

  function choose(value: "accepted" | "declined") {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
    setConsent(value);
    // M-17: push the choice to Google Consent Mode v2. Accept grants the
    // advertising + analytics signals; Decline leaves the default-denied
    // signals from <ConsentModeDefaults /> in place (no update call).
    // This is a consent SIGNAL, not a CMP: it does not produce a TCF
    // string. EEA/UK/CH consent is owned by Funding Choices once live.
    if (value === "accepted" && typeof window !== "undefined") {
      const w = window as unknown as {
        gtag?: (...args: unknown[]) => void;
      };
      w.gtag?.("consent", "update", {
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
        analytics_storage: "granted",
      });
    }
  }

  return (
    <>
      {ready && consent === null ? (
        <div
          role="dialog"
          aria-label="Cookie consent"
          aria-live="polite"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-paper px-4 py-3 sm:px-6 sm:py-4"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <p className="text-sm leading-6 text-muted">
              This site uses cookies for basic analytics and for advertising (Google AdSense) to understand how visitors
              use it and to show ads. See our{" "}
              <a href="/privacy" className="underline hover:text-accent">
                Privacy Policy
              </a>{" "}
              for details, including how to opt out of personalised advertising.{" "}
              <span className="hidden sm:inline">
                You can accept or decline analytics cookies, and change your choice anytime from the footer. Declining
                analytics does not stop advertising cookies — opt out of those through Google Ads Settings.
              </span>
            </p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => choose("declined")}
                className="rounded-lg border border-rule px-4 py-2 text-sm font-semibold text-ink-2 transition hover:bg-paper-2"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="rounded-lg bg-accent px-4 py-2 text-sm font-black text-accent-ink transition hover:bg-[color-mix(in_oklab,var(--color-accent)_88%,black)]"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {consent === "accepted" ? <GoogleAnalytics gaId={gaId} /> : null}
    </>
  );
}

export function CookiePreferencesLink({
  className,
  isEEARegion = false,
}: {
  className?: string;
  isEEARegion?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window === "undefined") return;
        // Fix 4 (W2): EEA/UK/CH visitors re-open Google's Funding Choices
        // message instead of the custom banner. Falls back to the current
        // behaviour if googlefc is absent. Non-EEA behaviour unchanged.
        if (isEEARegion) {
          const w = window as unknown as {
            googlefc?: { showRevocationMessage?: () => void };
          };
          if (typeof w.googlefc?.showRevocationMessage === "function") {
            w.googlefc.showRevocationMessage();
            return;
          }
        }
        window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
        window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
      }}
      className={className}
    >
      Cookie preferences
    </button>
  );
}

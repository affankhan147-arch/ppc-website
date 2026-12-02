/**
 * M-17 — Consent Mode v2 defaults (STAGED, not live).
 *
 * Renders the Google Consent Mode v2 default-denied snippet as an inline
 * <script> in <head>, BEFORE any Google tag loads. This is the technical
 * kernel of consent compliance: until a visitor grants consent, Google tags
 * must see every storage/personalisation signal as denied.
 *
 * Mount in src/app/layout.tsx <head>, BEFORE <AdSenseScript /> (see
 * docs/m17-banner-wiring-patch.md §1).
 *
 * What this file is NOT:
 * - It is NOT a CMP. It sets consent signals; it does not show a banner,
 *   collect a choice, or produce an IAB TCF consent string.
 * - It does NOT satisfy Google's certified-CMP requirement for EEA/UK/CH
 *   AdSense traffic on its own. That needs Funding Choices (or another
 *   Google-certified CMP) activated in the AdSense account — see
 *   docs/m17-cmp-setup-steps.md. The Funding Choices loader snippet is
 *   generated in the AdSense UI and must be copied verbatim there; it
 *   cannot be staged here.
 *
 * Behaviour:
 * - Defaults: ad_storage, ad_user_data, ad_personalization and
 *   analytics_storage all "denied"; functionality/security/
 *   personalization_storage "granted" (these are not advertising).
 * - wait_for_update 500: GA holds its first ping 500 ms so an Accept click
 *   can upgrade the signals before measurement fires.
 * - The custom CookieConsent banner (Batch B) pushes gtag('consent',
 *   'update', ...) on Accept — see docs/m17-banner-wiring-patch.md §2.
 *   Decline leaves the defaults denied.
 * - Funding Choices, once live, manages EEA/UK/CH consent itself and the
 *   AdSense tag reads the TCF string automatically; this component stays
 *   in place as the default-denied baseline underneath it.
 */
export function ConsentModeDefaults() {
  return (
    <script
      id="consent-mode-defaults"
      dangerouslySetInnerHTML={{
        __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied',
  'functionality_storage': 'granted',
  'personalization_storage': 'granted',
  'security_storage': 'granted',
  'wait_for_update': 500
});
        `.trim(),
      }}
    />
  );
}

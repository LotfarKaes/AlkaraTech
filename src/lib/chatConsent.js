/** Gate live chat for GDPR / cookie consent (`localStorage.chatConsent`). */

export const CHAT_CONSENT_KEY = 'chatConsent';

export function hasStoredChatConsent() {
  try {
    const value = localStorage.getItem(CHAT_CONSENT_KEY);
    if (value === null) return true;
    return value === 'true' || value === '1';
  } catch {
    return true;
  }
}

export function setChatConsent(allowed) {
  try {
    localStorage.setItem(CHAT_CONSENT_KEY, allowed ? 'true' : 'false');
  } catch {
    /* ignore */
  }
}

/** Use before mount when a cookie banner accepts marketing/support chat. */
export function resolveChatConsent(hasConsentProp) {
  if (typeof hasConsentProp === 'boolean') return hasConsentProp;
  return hasStoredChatConsent();
}
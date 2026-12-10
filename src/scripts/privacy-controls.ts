type GooglePrivacy = {callbackQueue: Array<Record<string, () => void>>; showRevocationMessage?: () => void};
const browser = window as Window & {googlefc?: GooglePrivacy};
browser.googlefc ??= {callbackQueue: []};
browser.googlefc.callbackQueue ??= [];
// The certified Google CMP exposes this callback; no consent value is fabricated here.
browser.googlefc.callbackQueue.push({CONSENT_API_READY: () => {
  if (typeof browser.googlefc?.showRevocationMessage !== 'function') return;
  document.querySelectorAll<HTMLButtonElement>('[data-consent-reopen]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => browser.googlefc?.showRevocationMessage?.());
  });
}});

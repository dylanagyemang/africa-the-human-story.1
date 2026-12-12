(() => {
  const measurementId = 'G-37K3YSN5LR';
  const preferenceKey = 'africa-the-human-story:analytics';
  const disabledKey = 'ga-disable-' + measurementId;
  let preference;
  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    return;
  }

  function startAnalytics() {
    window[disabledKey] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    const page = new URL(location.pathname, location.origin);
    page.pathname = page.pathname.replace(/\/index\.html$/, '/');
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_path: '/africa-the-human-story/',
      page_location: page.href,
      page_referrer: document.referrer ? new URL(document.referrer).origin : ''
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }

  if (preference === 'allow') startAnalytics();

  window.addEventListener('storage', event => {
    if (event.key === preferenceKey && event.newValue !== 'allow') window[disabledKey] = true;
  });

  if (window.self !== window.top) return;
  const settings = document.getElementById('analytics-settings');
  if (!settings && preference) return;

  const panel = settings || document.createElement('aside');
  // The prompt is a slim bar: full width on phones, centred at the bottom on wider screens,
  // so it covers as little of the map and side panels as possible.
  const compact = !settings;
  const phone = matchMedia('(max-width: 1060px), (max-height: 500px) and (pointer: coarse)').matches;
  if (!settings) {
    panel.setAttribute('aria-label', 'Optional analytics');
    panel.style.cssText = phone
      ? 'position:fixed;inset:auto .5rem .5rem .5rem;z-index:1000;display:flex;flex-wrap:wrap;align-items:center;gap:.25rem .4rem;padding:.45rem .6rem;background:#11191c;color:#f0e9db;border:1px solid #566465;border-radius:.55rem;font:.85rem/1.35 system-ui'
      : 'position:fixed;left:50%;bottom:.75rem;transform:translateX(-50%);z-index:1000;width:max-content;max-width:calc(100% - 2rem);display:flex;flex-wrap:wrap;align-items:center;gap:.3rem .5rem;padding:.4rem .7rem;background:#11191cf2;color:#f0e9db;border:1px solid #566465;border-radius:.55rem;box-shadow:0 4px 14px #0008;font:.9rem/1.35 system-ui';
    const description = document.createElement('p');
    description.textContent = 'Allow optional Google Analytics page views?';
    description.style.margin = compact ? '0' : '0 0 .6rem';
    panel.append(description);
    document.body.append(panel);
  }

  for (const [value, label] of [['allow', 'Allow analytics'], ['decline', 'Decline analytics']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.style.cssText = (compact ? 'margin:0;padding:.3rem .55rem;font:inherit;' : 'margin:.15rem .4rem .15rem 0;padding:.4rem .65rem;') +
      'color:#f0e9db;background:#18252b;border:1px solid #566465;border-radius:.35rem;cursor:pointer';
    button.addEventListener('click', () => {
      localStorage.setItem(preferenceKey, value);
      if (value === 'decline') window[disabledKey] = true;
      location.reload();
    });
    panel.append(button);
  }

  if (settings) {
    const status = document.createElement('p');
    status.textContent = preference === 'allow' ? 'Analytics is enabled in this browser.' : 'Analytics is off in this browser.';
    panel.prepend(status);
  }
})();

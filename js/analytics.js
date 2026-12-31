// Our own visitor count (shown at /admin), then Google Analytics.
// Declining cookies stops both. Nothing loads from Google and no cookie is
// set until the visitor presses Accept; the choice can be changed in the footer.
(() => {
  const ID = 'G-9GPQVH67FT', KEY = 'vj-analytics';
  const live = /(^|\.)vjsolutions\.tech$/.test(location.hostname);
  let saved = null, started = false, bar = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  // Our own count: a random ID that says nothing about the person. Skipped on
  // devices that have signed in at /admin.
  const count = () => {
    if (!live || saved === 'no') return;
    let visitor = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8, '0')).join('');
    try {
      if (localStorage.getItem('vj-staff')) return;
      visitor = localStorage.getItem('vj-visitor') || visitor;
      localStorage.setItem('vj-visitor', visitor);
    } catch (e) {}
    const page = location.pathname.slice(1).replace(/\.html$/, '') || 'index';
    fetch('/api/visit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page, visitor }), keepalive: true }).catch(() => {});
  };

  const start = () => {
    window['ga-disable-' + ID] = false;
    if (started || !live) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(s);
  };

  const stop = () => {
    try { localStorage.removeItem('vj-visitor'); } catch (e) {}
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').forEach(c => {
      const name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      ['', '; domain=' + location.hostname, '; domain=.vjsolutions.tech'].forEach(d => {
        document.cookie = name + '=; path=/; max-age=0' + d;
      });
    });
  };

  const choose = yes => {
    try { localStorage.setItem(KEY, yes ? 'yes' : 'no'); } catch (e) {}
    bar.remove(); bar = null;
    if (yes) start(); else stop();
  };

  const ask = focus => {
    if (!bar) {
      bar = document.createElement('section');
      bar.className = 'cookie';
      bar.setAttribute('aria-label', 'Cookie choices');
      bar.innerHTML = '<p>Can we use Google Analytics cookies to count visits and see which pages are useful? <a href="privacy.html">Privacy policy</a></p>' +
        '<div><button type="button">Accept</button><button type="button">Decline</button></div>';
      const [yes, no] = bar.querySelectorAll('button');
      yes.onclick = () => choose(true);
      no.onclick = () => choose(false);
      document.body.append(bar);
    }
    if (focus) bar.querySelector('button').focus();
  };

  const list = document.querySelector('footer ul');
  if (list) {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'cookie-link'; b.textContent = 'Cookie choices';
    b.onclick = () => ask(true);
    li.append(b); list.append(li);
  }

  count();
  if (saved === 'yes') start();
  else if (saved !== 'no') ask(false);
})();

// The private visitor count at /admin. The numbers come from server/visits.js.
(() => {
  const $ = id => document.getElementById(id), num = n => n.toLocaleString('en-IN');
  let timer;
  const error = m => { $('err').textContent = m || ''; $('err').hidden = !m; };
  const signedIn = on => { $('login').hidden = on; $('board').hidden = !on; $('logout').hidden = !on; };
  const api = async (path, data) => {
    let r;
    try {
      r = await fetch('/api/admin/' + path, data && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    } catch (e) { throw new Error('Could not connect. Check your internet and try again.'); }
    const got = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(got.error || 'The visitor count is not available right now.'), { status: r.status });
    return got;
  };
  const row = d => {
    const tr = document.createElement('tr'), th = document.createElement('th');
    th.scope = 'row';
    th.textContent = new Date(d.day + 'T12:00:00+05:30').toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short' });
    tr.append(th, ...[d.visitors, d.views].map(n => { const td = document.createElement('td'); td.textContent = num(n); return td; }));
    return tr;
  };
  async function load() {
    clearTimeout(timer);
    try {
      const v = await api('visits');
      ['today', 'week', 'month'].forEach(k => { $(k).textContent = num(v[k]); });
      $('days').replaceChildren(...v.days.map(row));
      signedIn(true); error('');
      try { localStorage.setItem('vj-staff', '1'); localStorage.removeItem('vj-visitor'); } catch (e) {}
    } catch (e) {
      if (e.status === 401) { signedIn(false); error(''); return; }
      error(e.message);
    }
    timer = setTimeout(load, 30000);
  }
  $('login').addEventListener('submit', async e => {
    e.preventDefault();
    try { await api('login', { password: $('pw').value }); $('pw').value = ''; await load(); }
    catch (err) { error(err.message); $('pw').focus(); }
  });
  $('logout').addEventListener('click', async () => {
    try { await api('logout', {}); } catch (e) { if (e.status !== 401) return error(e.message); }
    load();
  });
  load();
})();

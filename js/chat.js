// Ask YUKI, the VJ Solutions website assistant: a guided chat in English and Telugu.
// Everything runs in the visitor's browser. Enquiries are handed to WhatsApp
// or the visitor's email app; nothing is stored or sent anywhere else.
{
  const PHONE = '919177344009', EMAIL = 'connectvjsolutions@gmail.com';
  const PAGES = { web: 'websites-software.html', marketing: 'digital-marketing.html', consulting: 'consulting.html' };
  const TOPIC = { web: 'Websites & Software', marketing: 'Digital Marketing', consulting: 'Consulting' };
  // The page head adds "offer-over" once the free website design offer has ended.
  const OFFER = !document.documentElement.classList.contains('offer-over');
  const T = {
    en: {
      open: 'Ask YUKI', title: 'Ask YUKI', close: 'Close chat', other: 'తెలుగు', otherLabel: 'Switch to Telugu',
      note: 'YUKI is an automatic assistant. Tap an option to continue.',
      greet: 'Hi! I’m YUKI, the VJ Solutions assistant. I can help you find the right service, answer common questions or pass your message to the team. What would you like to do?',
      menu: { find: 'Find the right service', faq: 'Ask a question', enquiry: 'Send an enquiry', person: 'Talk to a person' },
      who: 'Who is it for?', whoOpts: ['Local business', 'Startup', 'Larger company', 'Myself'],
      goal: 'What matters most right now?',
      goalOpts: [['Getting online', 'web'], ['Getting more customers', 'marketing'], ['Taking orders or bookings online', 'web'], ['Choosing what to do first', 'consulting']],
      rec: {
        web: 'Websites & Software sounds like the right start: a site or tool that does a real job for your business, such as taking orders or bookings.',
        marketing: 'Digital Marketing sounds like the right start: helping the right people find you through search, social media and useful content.',
        consulting: 'Consulting sounds like the right start: talking through your options before you spend money on technology.'
      },
      see: 'See what’s included', again: 'Start again', main: 'Main menu', more: 'Another question',
      faqAsk: 'Choose a question:',
      faq: [
        ['How does it work?', 'Five steps: you reach us and tell us the problem, we discuss it step by step, you see the design before it’s built, we build it with regular updates, and we launch it with support.'],
        ['How much does it cost?', 'It depends on what you need. A few pages of information is a much smaller job than an online shop. Tell us what you need and we’ll discuss it step by step.' + (OFFER ? ' Current offer: website designing is free of cost up to Dec 31st. Hosting charges apply.' : '')],
        ['I already have a website. Can you help?', 'Yes. Send us the address and tell us what bothers you about it. Sometimes a few changes are enough, and sometimes starting again makes more sense.'],
        ['Can you guarantee first place on Google?', 'No, and nobody honestly can, because Google decides the order. We can improve the things that help people and search engines understand your business.'],
        ['I’m not technical. Is that a problem?', 'Not at all. Explain the business side, and we’ll explain the technical side in everyday words.'],
        ['Do you work with clients outside India?', 'Yes. We work with businesses in India and abroad, by phone or WhatsApp.']
      ],
      need: 'What do you need? Write it in your own words.', name: 'What’s your name?', biz: 'Business name? (optional)',
      skip: 'Skip', send: 'Next', type: 'Type here', required: 'Please write a line about what you need.', nameRequired: 'Please write your name.',
      ready: 'Your message is ready. Choose how to send it: WhatsApp or your email app opens with the message written, and you press send.',
      viaWa: 'Send on WhatsApp', viaMail: 'Send by email', edit: 'Write it again',
      person: 'You can reach the team directly:', call: 'Call +91 91773 44009', mail: 'Email us'
    },
    te: {
      open: 'Ask YUKI', title: 'Ask YUKI', close: 'చాట్ మూసివేయండి', other: 'English', otherLabel: 'Switch to English',
      note: 'ఇది ఆటోమేటిక్ సహాయకుడు. కొనసాగడానికి ఒక ఎంపికను నొక్కండి.',
      greet: 'నమస్కారం! నేను YUKI, VJ Solutions తరఫున మీకు సహాయం చేస్తాను. సరైన సేవను కనుగొనడంలో, సాధారణ ప్రశ్నలకు జవాబులు ఇవ్వడంలో లేదా మీ సందేశాన్ని మా బృందానికి చేర్చడంలో నేను సహాయం చేయగలను. మీరు ఏమి చేయాలనుకుంటున్నారు?',
      menu: { find: 'సరైన సేవను కనుగొనండి', faq: 'ఒక ప్రశ్న అడగండి', enquiry: 'విచారణ పంపండి', person: 'మా బృందంతో మాట్లాడండి' },
      who: 'ఇది ఎవరి కోసం?', whoOpts: ['స్థానిక వ్యాపారం', 'స్టార్టప్', 'పెద్ద సంస్థ', 'నా కోసమే'],
      goal: 'ఇప్పుడు మీకు ఏది ముఖ్యం?',
      goalOpts: [['ఆన్‌లైన్‌లోకి రావడం', 'web'], ['ఎక్కువ మంది కస్టమర్లను పొందడం', 'marketing'], ['ఆన్‌లైన్‌లో ఆర్డర్లు లేదా బుకింగ్‌లు తీసుకోవడం', 'web'], ['ముందుగా ఏమి చేయాలో నిర్ణయించుకోవడం', 'consulting']],
      rec: {
        web: 'వెబ్‌సైట్లు & సాఫ్ట్‌వేర్ మీకు సరైన ప్రారంభం: ఆర్డర్లు లేదా బుకింగ్‌లు తీసుకోవడం వంటి నిజమైన పని చేసే సైట్ లేదా టూల్.',
        marketing: 'డిజిటల్ మార్కెటింగ్ మీకు సరైన ప్రారంభం: సెర్చ్, సోషల్ మీడియా మరియు ఉపయోగకరమైన కంటెంట్ ద్వారా సరైన వ్యక్తులు మిమ్మల్ని కనుగొనేలా చేయడం.',
        consulting: 'కన్సల్టింగ్ మీకు సరైన ప్రారంభం: టెక్నాలజీపై డబ్బు ఖర్చు చేసే ముందు మీ ఎంపికల గురించి మాట్లాడుకోవడం.'
      },
      see: 'ఏమేమి ఉన్నాయో చూడండి', again: 'మళ్ళీ మొదలుపెట్టండి', main: 'ప్రధాన మెనూ', more: 'మరో ప్రశ్న',
      faqAsk: 'ఒక ప్రశ్నను ఎంచుకోండి:',
      faq: [
        ['ఇది ఎలా పని చేస్తుంది?', 'ఐదు దశలు: మీరు మమ్మల్ని సంప్రదించి సమస్య చెబుతారు, దశలవారీగా చర్చిస్తాము, నిర్మించే ముందు డిజైన్ చూపిస్తాము, క్రమం తప్పకుండా అప్‌డేట్‌లతో నిర్మిస్తాము, సపోర్ట్‌తో లాంచ్ చేస్తాము.'],
        ['దీనికి ఎంత ఖర్చవుతుంది?', 'ఇది మీకు ఏమి కావాలో దానిపై ఆధారపడి ఉంటుంది. కొన్ని పేజీల సమాచార వెబ్‌సైట్ ఆన్‌లైన్ షాప్ కంటే చాలా చిన్న పని. మీకు ఏమి కావాలో చెప్పండి, దశలవారీగా చర్చిద్దాం.' + (OFFER ? ' ప్రస్తుత ఆఫర్: డిసెంబర్ 31 వరకు వెబ్‌సైట్ డిజైనింగ్ ఉచితం. హోస్టింగ్ ఛార్జీలు వర్తిస్తాయి.' : '')],
        ['నాకు ఇప్పటికే వెబ్‌సైట్ ఉంది. మీరు సహాయం చేయగలరా?', 'అవును. దాని చిరునామా పంపి, మీకు ఏది నచ్చలేదో చెప్పండి. కొన్నిసార్లు కొన్ని మార్పులు సరిపోతాయి, కొన్నిసార్లు కొత్తగా మొదలుపెట్టడం మంచిది.'],
        ['Googleలో మొదటి స్థానానికి హామీ ఇస్తారా?', 'లేదు, నిజాయితీగా ఎవరూ ఇవ్వలేరు, ఎందుకంటే క్రమాన్ని Google నిర్ణయిస్తుంది. ప్రజలు మరియు సెర్చ్ ఇంజిన్‌లు మీ వ్యాపారాన్ని అర్థం చేసుకోవడానికి సహాయపడే విషయాలను మేము మెరుగుపరచగలము.'],
        ['నాకు టెక్నికల్ విషయాలు తెలియవు. అది సమస్యా?', 'అస్సలు కాదు. మీ వ్యాపారం గురించి చెప్పండి, టెక్నికల్ విషయాలను మేము సాధారణ మాటల్లో వివరిస్తాము.'],
        ['భారతదేశం బయట ఉన్న క్లయింట్లతో పని చేస్తారా?', 'అవును. భారతదేశంలో మరియు విదేశాల్లోని వ్యాపారాలతో ఫోన్ లేదా WhatsApp ద్వారా పని చేస్తాము.']
      ],
      need: 'మీకు ఏమి కావాలి? మీ మాటల్లో రాయండి.', name: 'మీ పేరు ఏమిటి?', biz: 'వ్యాపారం పేరు? (ఐచ్ఛికం)',
      skip: 'దాటవేయండి', send: 'తర్వాత', type: 'ఇక్కడ రాయండి', required: 'దయచేసి మీకు ఏమి కావాలో ఒక లైన్ రాయండి.', nameRequired: 'దయచేసి మీ పేరు రాయండి.',
      ready: 'మీ సందేశం సిద్ధంగా ఉంది. ఎలా పంపాలో ఎంచుకోండి: WhatsApp లేదా మీ ఈమెయిల్ యాప్ సందేశంతో తెరుచుకుంటుంది, మీరు పంపండి నొక్కండి.',
      viaWa: 'WhatsAppలో పంపండి', viaMail: 'ఈమెయిల్ ద్వారా పంపండి', edit: 'మళ్ళీ రాయండి',
      person: 'మా బృందాన్ని నేరుగా సంప్రదించవచ్చు:', call: 'కాల్ చేయండి +91 91773 44009', mail: 'ఈమెయిల్ పంపండి'
    }
  };

  let lang = 'en';
  try { if (localStorage.getItem('vj-chat-lang') === 'te') lang = 'te'; } catch (e) {}
  let t = T[lang], data = {}, step = null;

  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v12H10l-5 4v-4H3z" fill="currentColor"/></svg>';

  const launch = el('button', 'chat-open'); launch.type = 'button'; launch.setAttribute('aria-expanded', 'false'); launch.setAttribute('aria-controls', 'chat');
  const box = el('section', 'chat-box'); box.id = 'chat'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'chat-title');
  box.innerHTML = '<header class="chat-top"><b id="chat-title"></b><button type="button" class="chat-lang"></button><button type="button" class="chat-x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.5"/></svg></button></header>'
    + '<div class="chat-log" aria-live="polite"></div><div class="chat-act"></div>'
    + '<form class="chat-in" hidden><label class="sr" for="chat-text"></label><textarea id="chat-text" rows="2"></textarea><button type="submit" class="btn"></button></form>';
  document.body.append(launch, box);
  const log = box.querySelector('.chat-log'), act = box.querySelector('.chat-act'), form = box.querySelector('.chat-in'), input = form.querySelector('textarea');

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const bot = text => { log.append(el('p', 'chat-m', text)); scroll(); };
  const me = text => { log.append(el('p', 'chat-m me', text)); scroll(); };
  const choices = list => {
    act.replaceChildren(); form.hidden = true;
    for (const [label, run, href] of list) {
      const b = el(href ? 'a' : 'button', 'chat-c', label);
      if (href) { b.href = href; if (/^https?:/.test(href) && !href.includes('wa.me')) b.rel = 'noopener'; }
      else b.type = 'button';
      if (run) b.addEventListener('click', e => { if (!href) me(label); run(e); });
      act.append(b);
    }
    scroll();
  };
  const ask = (q, key, optional) => {
    step = { key, optional }; bot(q);
    act.replaceChildren(); form.hidden = false; input.value = data[key] || '';
    input.placeholder = t.type; form.querySelector('label').textContent = q; form.querySelector('button').textContent = t.send;
    if (optional) { const s = el('button', 'chat-c', t.skip); s.type = 'button'; s.addEventListener('click', () => { data[key] = ''; next(); }); act.append(s); }
    input.focus(); scroll();
  };

  const menu = () => choices([
    [t.menu.find, find], [t.menu.faq, faq], [t.menu.enquiry, enquiry], [t.menu.person, person]
  ]);
  const start = () => { log.replaceChildren(el('p', 'chat-note', t.note)); data = {}; bot(t.greet); menu(); };
  const find = () => { bot(t.who); choices(t.whoOpts.map((o, i) => [o, () => { data.who = T.en.whoOpts[i]; goal(); }])); };
  const goal = () => { bot(t.goal); choices(t.goalOpts.map(([o, k]) => [o, () => recommend(k)])); };
  const recommend = k => {
    data.topic = TOPIC[k]; bot(t.rec[k]);
    choices([[t.see, null, PAGES[k]], [t.menu.enquiry, enquiry], [t.again, find], [t.main, () => { bot(t.greet); menu(); }]]);
  };
  const faq = () => { bot(t.faqAsk); choices(t.faq.map(([q, a]) => [q, () => { bot(a); choices([[t.more, faq], [t.menu.enquiry, enquiry], [t.main, () => { bot(t.greet); menu(); }]]); }])); };
  const enquiry = () => ask(t.need, 'need', false);
  const order = ['need', 'name', 'biz'];
  const next = () => {
    const i = order.indexOf(step.key);
    if (i === 0) ask(t.name, 'name', false);
    else if (i === 1) ask(t.biz, 'biz', true);
    else ready();
  };
  const message = () => {
    const lines = ['Hi VJ Solutions,', '', data.need, ''];
    if (data.topic) lines.push('About: ' + data.topic);
    if (data.who) lines.push('For: ' + data.who);
    if (data.name) lines.push('Name: ' + data.name);
    if (data.biz) lines.push('Business: ' + data.biz);
    if (lang === 'te') lines.push('(Sent from the website assistant in Telugu)');
    return lines.join('\n').trim();
  };
  const ready = () => {
    step = null; const text = message(); bot(t.ready);
    choices([
      [t.viaWa, null, 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text)],
      [t.viaMail, null, 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Website enquiry') + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'))],
      [t.edit, enquiry], [t.main, () => { bot(t.greet); menu(); }]
    ]);
  };
  const person = () => {
    bot(t.person);
    choices([
      ['WhatsApp', null, 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Hi VJ Solutions, I’d like to talk about my business.')],
      [t.call, null, 'tel:+' + PHONE], [t.mail, null, 'mailto:' + EMAIL], [t.main, () => { bot(t.greet); menu(); }]
    ]);
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v && !step.optional) { bot(step.key === 'name' ? t.nameRequired : t.required); input.focus(); return; }
    data[step.key] = v; if (v) me(v); next();
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });

  const label = () => {
    launch.innerHTML = icon; launch.append(el('span', '', t.open));
    box.querySelector('#chat-title').textContent = t.title;
    const l = box.querySelector('.chat-lang'); l.textContent = t.other; l.setAttribute('aria-label', t.otherLabel); l.lang = lang === 'en' ? 'te' : 'en';
    box.querySelector('.chat-x').setAttribute('aria-label', t.close);
    box.lang = lang;
    if (lang === 'te' && !document.getElementById('font-te')) {
      const f = el('link'); f.id = 'font-te'; f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;600&display=swap'; document.head.append(f);
    }
  };
  const toggle = show => {
    box.hidden = !show; launch.setAttribute('aria-expanded', String(show)); document.body.classList.toggle('chat-on', show);
    if (show) { if (!log.childElementCount) start(); (act.querySelector('button,a') || box.querySelector('.chat-x')).focus(); }
    else launch.focus();
  };
  launch.addEventListener('click', () => toggle(box.hidden));
  box.querySelector('.chat-x').addEventListener('click', () => toggle(false));
  box.querySelector('.chat-lang').addEventListener('click', () => {
    lang = lang === 'en' ? 'te' : 'en'; t = T[lang];
    try { localStorage.setItem('vj-chat-lang', lang); } catch (e) {}
    label(); start(); (act.querySelector('button') || box.querySelector('.chat-x')).focus();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) toggle(false); });
  label();
}

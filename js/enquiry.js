// Turns the enquiry form into a ready-to-send WhatsApp message or email.
// Nothing is stored or sent until the visitor presses send in their own app.
{
  const form = document.getElementById('enquiry');
  const wa = document.getElementById('send-wa');
  const mail = document.getElementById('send-mail');
  const required = ['name', 'need'];
  const val = n => form.elements[n].value.trim();
  const mark = (n, bad) => {
    document.getElementById(n + '-error').hidden = !bad;
    if (bad) form.elements[n].setAttribute('aria-invalid', 'true');
    else form.elements[n].removeAttribute('aria-invalid');
  };
  const update = () => {
    const lines = ['Hi VJ Solutions,', '', val('need'), ''];
    if (val('topic')) lines.push('About: ' + val('topic'));
    if (val('name')) lines.push('Name: ' + val('name'));
    if (val('business')) lines.push('Business: ' + val('business'));
    const text = lines.join('\n').trim();
    wa.href = 'https://wa.me/919177344009?text=' + encodeURIComponent(text);
    mail.href = 'mailto:connectvjsolutions@gmail.com?subject=' + encodeURIComponent('Website enquiry') + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
    for (const n of required) if (val(n)) mark(n, false);
  };
  const check = e => {
    update();
    const missing = required.filter(n => !val(n));
    if (!missing.length) return;
    e.preventDefault();
    for (const n of required) mark(n, missing.includes(n));
    form.elements[missing[0]].focus();
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', e => e.preventDefault());
  wa.addEventListener('click', check);
  mail.addEventListener('click', check);
  update();
}

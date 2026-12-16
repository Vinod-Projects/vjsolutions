// Turns the enquiry form into a ready-to-send WhatsApp message or email.
// Nothing is stored or sent until the visitor presses send in their own app.
{
  const form = document.getElementById('enquiry');
  const wa = document.getElementById('send-wa');
  const mail = document.getElementById('send-mail');
  const err = document.getElementById('need-error');
  const need = form.elements.need;
  const val = n => form.elements[n].value.trim();
  const update = () => {
    const lines = ['Hi VJ Solutions,', '', val('need'), ''];
    if (val('topic')) lines.push('About: ' + val('topic'));
    if (val('name')) lines.push('Name: ' + val('name'));
    if (val('business')) lines.push('Business: ' + val('business'));
    const text = lines.join('\n').trim();
    wa.href = 'https://wa.me/919177344009?text=' + encodeURIComponent(text);
    mail.href = 'mailto:connectvjsolutions@gmail.com?subject=' + encodeURIComponent('Website enquiry') + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));
    if (val('need')) { err.hidden = true; need.removeAttribute('aria-invalid'); }
  };
  const check = e => {
    update();
    if (val('need')) return;
    e.preventDefault();
    err.hidden = false;
    need.setAttribute('aria-invalid', 'true');
    need.focus();
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', e => e.preventDefault());
  wa.addEventListener('click', check);
  mail.addEventListener('click', check);
  update();
}

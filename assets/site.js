/* Bozcaada Bağcılık Fonu — rapor indirme formu.
   Report links carry data-rapor. Clicking one opens a short form; the email
   is sent to the BBF Google Form (responses land in a Google Sheet) and the
   report then opens. Without JavaScript the links simply open the PDF. */
(function () {
  'use strict';

  // Google Form "BBF rapor formu" (murat@3dots.ooo's Drive). Answers land in the
  // Google Sheet "BBF rapor formu · yanıtlar". Field ids come from the form's own page.
  var FORM = {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSe1B5CGg-0_Z7rUCxq381aK1pSvKZmD9nWlScA_iQS87vqN1w/formResponse',
    email: 'entry.1585728601',   // E-posta
    org: 'entry.1820934261',     // Kurum
    news: 'entry.1256435370',    // Haber almak istiyor
    source: 'entry.507072741'    // Kaynak: which button the visitor used
  };
  var KEY = 'bbf-rapor-form';
  // Until the form address is filled in above, report links open the PDF directly.
  var READY = FORM.action.indexOf('FORM_ID') === -1;

  function seen() { try { return window.localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function remember() { try { window.localStorage.setItem(KEY, '1'); } catch (e) { /* storage may be off */ } }

  var dialog = document.getElementById('rapor-dialog');

  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[data-rapor]') : null;
    if (!READY || !link || seen() || !dialog || typeof dialog.showModal !== 'function') return;
    e.preventDefault();
    var src = dialog.querySelector('input[name="kaynak"]');
    if (src) src.value = link.getAttribute('data-rapor') || '';
    dialog.showModal();
    var first = dialog.querySelector('input[name="email"]');
    if (first) first.focus();
  });

  if (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || (e.target.closest && e.target.closest('[data-close]'))) dialog.close();
    });
  }

  var forms = document.querySelectorAll('form.rapor-form');
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('input[name="email"]');
      var value = (email.value || '').trim();
      email.value = value;
      if (!value || !email.checkValidity() || value.indexOf('.') === -1) {
        form.classList.add('has-error');
        email.focus();
        return;
      }
      form.classList.remove('has-error');

      var org = form.querySelector('input[name="kurum"]');
      var news = form.querySelector('input[name="haber"]');
      var src = form.querySelector('input[name="kaynak"]');
      var body = new URLSearchParams();
      body.append(FORM.email, value);
      if (org && org.value.trim()) body.append(FORM.org, org.value.trim());
      if (news && news.checked) body.append(FORM.news, news.value);
      body.append(FORM.source, (src && src.value) || document.documentElement.lang + ' ' + location.pathname);

      var button = form.querySelector('button[type="submit"]');
      if (button) button.disabled = true;

      var finished = false;
      function done() {
        if (finished) return;
        finished = true;
        remember();
        var box = form.closest('[data-gate]');
        if (box) box.classList.add('is-done');
        var read = box && box.querySelector('.gate-done a');
        if (read) read.focus();
      }
      // The reader gets the report even if the form service cannot be reached.
      try {
        fetch(FORM.action, { method: 'POST', mode: 'no-cors', body: body }).then(done, done);
      } catch (err) { done(); }
      setTimeout(done, 4000);
    });
  });
})();

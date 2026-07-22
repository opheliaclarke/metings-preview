/* ============================================================
   METINGS — request form
   Delivered via FormSubmit (https://formsubmit.co) — no account,
   no API key. On first deployment the owner clicks the one-time
   activation link FormSubmit emails to the inbox in the form's
   action attribute (index.html); after that every request arrives
   automatically. Without JS the form still works as a plain POST
   (FormSubmit redirects to /thanks.html via the _next field).
   ============================================================ */
'use strict';

(function () {
  var form = document.getElementById('request-form');
  if (!form) return;

  var btn = document.getElementById('submit-btn');
  var err = document.getElementById('form-error');
  var endpoint = form.getAttribute('action').replace('formsubmit.co/', 'formsubmit.co/ajax/');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.classList.remove('err');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status ' + res.status);
        return res.json();
      })
      .then(function () {
        window.location.href = '/thanks.html';
      })
      .catch(function () {
        // AJAX failed — fall back to a plain form POST (native
        // submit() skips this listener, so no loop) and let
        // FormSubmit's regular flow redirect to /thanks.html.
        btn.disabled = false;
        btn.textContent = 'Send request';
        HTMLFormElement.prototype.submit.call(form);
      });
  });
})();

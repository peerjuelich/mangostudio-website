// Free check form: sends the entries to the n8n check workflow in the same shape
// the Webflow form used, so the workflow runs unchanged.
(function () {
  var form = document.getElementById('wf-form-Kostenloser-Check');
  if (!form) return;
  var HOOK = 'https://peer0.app.n8n.cloud/webhook/62b586d7-cc0c-4a38-8da6-edd89ff9584c';
  var loaded = Date.now();
  var wrap = form.parentElement;
  var done = wrap.querySelector('.w-form-done');
  var fail = wrap.querySelector('.w-form-fail');
  var btn = form.querySelector('[type="submit"]');
  var label = btn ? btn.value : '';

  // The small form on other pages passes the website along in the address.
  try {
    var w = new URLSearchParams(location.search).get('website');
    if (w && form.elements['Website'] && !form.elements['Website'].value) form.elements['Website'].value = w;
  } catch (e) {}

  // A field people never see. Programs that fill in every field give themselves away here.
  var trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'Faxnummer'; trap.tabIndex = -1; trap.autocomplete = 'off';
  trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
  form.appendChild(trap);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (fail) fail.style.display = 'none';
    if (!form.reportValidity()) return;
    var showDone = function () { form.style.display = 'none'; if (done) { done.style.display = 'block'; done.focus(); } };
    // Filled trap or a submit within two seconds of loading: treat as a program, send nothing.
    if (trap.value || Date.now() - loaded < 2000) { showDone(); return; }
    var v = function (n) { var el = form.elements[n]; return el ? String(el.value || '').trim() : ''; };
    var data = {
      'Website': v('Website'), 'Vorname': v('Vorname'), 'Firmenname': v('Firmenname'),
      'WhatsApp': v('WhatsApp'), 'E-Mail': v('E-Mail'),
      'Follow-up-E-Mails': form.elements['Follow-up-E-Mails'] && form.elements['Follow-up-E-Mails'].checked ? 'true' : 'false',
      'Branche': v('Branche')
    };
    if (btn) { btn.disabled = true; btn.value = btn.getAttribute('data-wait') || label; }
    fetch(HOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        triggerType: 'form_submission',
        payload: {
          name: 'Kostenloser Check', siteId: '6ad7721587e5991621ce3f73', data: data,
          submittedAt: new Date().toISOString(), publishedPath: '/kostenloser-check', pageUrl: location.href.split('?')[0]
        }
      })
    }).then(function (r) {
      if (!r.ok) throw new Error('status ' + r.status);
      showDone();
      if (window.gtag) window.gtag('event', 'check_abgeschickt');
    }).catch(function () {
      if (fail) fail.style.display = 'block';
      if (btn) { btn.disabled = false; btn.value = label; }
    });
  });
})();

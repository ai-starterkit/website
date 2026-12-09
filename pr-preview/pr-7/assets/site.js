// Bot previews: clicking the example prompt drops it into the input box.
document.querySelectorAll('.bot .chip').forEach(function (chip) {
  chip.addEventListener('click', function () {
    var input = chip.closest('.bot').querySelector('input');
    input.value = chip.textContent;
    input.focus();
  });
});

// Contact form: until a form service is chosen, open the visitor's email app with the message filled in.
var form = document.getElementById('cf');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var lines = [
      v('cf-msg'),
      '',
      'Name: ' + v('cf-name'),
      'Email: ' + v('cf-email'),
      'Institution: ' + v('cf-inst'),
      'Please contact me: ' + (document.getElementById('cf-contact').checked ? 'Yes' : 'No'),
      'Send me updates: ' + (document.getElementById('cf-upd').checked ? 'Yes' : 'No'),
    ];
    location.href = 'mailto:' + form.dataset.to +
      '?subject=' + encodeURIComponent('AI Starter Kit: ' + v('cf-topic')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    document.getElementById('cf-msgout').textContent = form.dataset.done;
  });
}

// Readiness and maturity grid: selecting a quadrant shows what it means underneath; selecting it
// again clears it and brings back the introduction.
document.querySelectorAll('.quad').forEach(function (fig) {
  var out = fig.querySelector('.quad-out');
  var intro = out.innerHTML;
  var buttons = Array.prototype.slice.call(fig.querySelectorAll('.quad-q'));
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      var info = on ? fig.querySelector('.quad-info[data-q="' + b.dataset.q + '"]') : null;
      if (info) b.setAttribute('aria-pressed', 'true');
      out.innerHTML = info ? info.innerHTML : intro;
    });
  });
});

// Password screen until launch: a matching password (compared as a SHA-256 hash, in lower case)
// sets a cookie for this browser session, so every page and tab opens without asking again.
var gateForm = document.getElementById('gate-form');
if (gateForm) {
  gateForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('gate-pw');
    var err = document.getElementById('gate-err');
    var bytes = new TextEncoder().encode(input.value.trim().toLowerCase());
    crypto.subtle.digest('SHA-256', bytes).then(function (d) {
      var hex = Array.prototype.map.call(new Uint8Array(d), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      if (hex === gateForm.dataset.hash) {
        document.cookie = 'sk_gate=1; path=/; SameSite=Lax; Secure';
        document.documentElement.classList.remove('gated');
        var main = document.getElementById('main');
        if (main) { main.setAttribute('tabindex', '-1'); main.focus(); }
      } else {
        err.textContent = err.dataset.msg;
        input.select();
      }
    });
  });
}

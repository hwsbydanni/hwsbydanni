/* The chat assistant is run by an outside provider (Wonderchat), so nothing
   loads from it until the visitor opens chat and agrees. */
(function () {
  'use strict';
  function load() {
    window.wonderchatSettings = { id: "cmua1j3hsn5ly45pxjpq3wdie", address: "app.wonderchat.io", widgetSize: "normal", widgetButtonSize: "normal" };
    var s = document.createElement('script');
    s.src = 'https://app.wonderchat.io/scripts/wonderchat-seo.js';
    s.defer = true;
    document.body.appendChild(s);
  }
  var style = document.createElement('style');
  style.textContent =
    '.hws-chat-open{position:fixed;right:1rem;bottom:1rem;z-index:900;min-height:48px;padding:0 1.25rem;border-radius:999px;border:2px solid #fff;background:#1d1a1a;color:#fff;font:600 .95rem Inter,Arial,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.3);cursor:pointer}' +
    '.hws-chat-note{position:fixed;right:1rem;bottom:1rem;left:1rem;max-width:24rem;margin-left:auto;z-index:901;padding:1rem;background:#fff;color:#1d1a1a;border:2px solid #1d1a1a;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:400 .92rem/1.5 Inter,Arial,sans-serif}' +
    '.hws-chat-note p{margin:0 0 .75rem;color:#1d1a1a}.hws-chat-note a{color:#1d1a1a;text-decoration:underline}' +
    '.hws-chat-note div{display:flex;gap:.75rem}.hws-chat-note button{flex:1;min-height:44px;border-radius:8px;border:2px solid #1d1a1a;background:#1d1a1a;color:#fff;font:600 .95rem Inter,Arial,sans-serif;cursor:pointer}' +
    '@media print{.hws-chat-open,.hws-chat-note{display:none}}';
  document.head.appendChild(style);
  var open = document.createElement('button');
  open.type = 'button'; open.className = 'hws-chat-open'; open.textContent = 'Chat with us';
  var note;
  open.addEventListener('click', function () {
    open.hidden = true; open.style.display = 'none';
    note = document.createElement('section');
    note.className = 'hws-chat-note'; note.setAttribute('aria-label', 'Before you chat');
    note.innerHTML = '<p>Chat is run by an outside company, which processes what you type. Please leave out sensitive details. <a href="/privacy.html">Privacy policy</a></p><div><button type="button" data-a="no">Not now</button><button type="button" data-a="yes">Start chat</button></div>';
    note.addEventListener('click', function (e) {
      var a = e.target.getAttribute('data-a');
      if (!a) return;
      note.remove();
      if (a === 'yes') load(); else { open.hidden = false; open.style.display = ''; open.focus(); }
    });
    document.body.appendChild(note);
    note.querySelector('[data-a="yes"]').focus();
  });
  document.body.appendChild(open);
})();

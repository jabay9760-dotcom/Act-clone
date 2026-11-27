(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Mobile menu
  var burger = $('.burger'), menu = $('#menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // Count-up stats
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
      (function tick(t) {
        var p = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(end * p).toLocaleString() + (p === 1 ? suf : '');
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  $$('[data-count]').forEach(function (el) { io.observe(el); });

  // Program tabs
  $$('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.tabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
      $$('.panel').forEach(function (p) { p.hidden = p.id !== b.dataset.tab; });
    });
  });

  // Partner marquee: duplicate logos for a seamless loop
  var track = $('.track');
  track.innerHTML += track.innerHTML;


  // Contact form: validate, then open the visitor's mail app
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, st = $('#status');
    var ok = $$('[required]', f).every(function (x) { return x.value.trim(); }) && /\S+@\S+\.\S+/.test(f.email.value);
    if (!ok) { st.textContent = 'Please fill in every field with a valid email address.'; return; }
    var body = 'Name: ' + f.first.value + ' ' + f.last.value + '\nEmail: ' + f.email.value + '\n\n' + f.message.value;
    location.href = 'mailto:info@act.edu.et?subject=' + encodeURIComponent(f.subject.value) + '&body=' + encodeURIComponent(body);
    st.textContent = 'Opening your email app to send the message.';
  });
})();

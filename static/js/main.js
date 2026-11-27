// Ondřej Vojáček – drobné interakce bez knihoven.
(function () {
  // Mobilní menu
  var tl = document.querySelector('.menu-tlac'), menu = document.getElementById('menu');
  if (tl && menu) {
    tl.addEventListener('click', function () {
      var o = tl.getAttribute('aria-expanded') === 'true';
      tl.setAttribute('aria-expanded', String(!o));
      menu.classList.toggle('otevreno', !o);
      var t = tl.querySelector('.menu-txt'); if (t) t.textContent = o ? 'Menu' : 'Zavřít';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && tl.getAttribute('aria-expanded') === 'true') { tl.click(); tl.focus(); }
    });
  }

  // Signature: plánek stolu – kdo kde sedí
  document.querySelectorAll('[data-plan]').forEach(function (plan) {
    var svgs = Array.prototype.slice.call(plan.querySelectorAll('svg.stul'));
    var casPohyb = null;
    var tabs = Array.prototype.slice.call(plan.querySelectorAll('[role="tab"]'));
    function vyber(tab, fokus) {
      tabs.forEach(function (t) {
        var ano = t === tab;
        t.setAttribute('aria-selected', String(ano));
        t.tabIndex = ano ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) {
          p.hidden = !ano;
          if (ano && svgs.length) {
            var stav = t.getAttribute('data-stav'), popis = p.getAttribute('data-popis');
            svgs.forEach(function (svg) {
              if (svg.getAttribute('data-stav') !== stav) {
                svg.classList.remove('pohyb'); void svg.getBoundingClientRect(); svg.classList.add('pohyb');
              }
              svg.setAttribute('data-stav', stav);
              if (popis) svg.setAttribute('aria-label', popis);
            });
            clearTimeout(casPohyb);
            casPohyb = setTimeout(function () { svgs.forEach(function (svg) { svg.classList.remove('pohyb'); }); }, 700);
          }
        }
      });
      if (fokus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { vyber(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); vyber(n, true); }
      });
    });
  });

  // Plánek v úvodu podstránky: figury přijdou dveřmi na svá místa
  var vstupy = document.querySelectorAll('.stul[data-vstup]');
  if (vstupy.length) {
    setTimeout(function () {
      vstupy.forEach(function (svg) { svg.removeAttribute('data-vstup'); svg.classList.add('pohyb'); setTimeout(function () { svg.classList.remove('pohyb'); }, 700); });
    }, 450);
  }

  // Kotvy: pruh se natáhne od první nabídky k dohodě
  var kotvy = document.querySelectorAll('.kotva');
  if (kotvy.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (zaznamy) {
        zaznamy.forEach(function (z) { if (z.isIntersecting) { z.target.classList.add('videt'); io.unobserve(z.target); } });
      }, { threshold: 0.45 });
      kotvy.forEach(function (k) { io.observe(k); });
    } else kotvy.forEach(function (k) { k.classList.add('videt'); });
  }

  // Reference: filtr jednání / trénink
  document.querySelectorAll('[data-filtr]').forEach(function (s) {
    var tl = s.querySelectorAll('.filtr button'), refs = s.querySelectorAll('.citace .ref');
    tl.forEach(function (b) {
      b.addEventListener('click', function () {
        var typ = b.getAttribute('data-typ');
        tl.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        refs.forEach(function (r) { r.hidden = !(typ === 'vse' || r.getAttribute('data-typ') === typ); });
      });
    });
  });

  // Formulář: demo režim neodesílá nic, ostrý režim posílá na endpoint ze site.json (data-endpoint).
  document.querySelectorAll('form.formular').forEach(function (f) {
    var stav = f.querySelector('.formular-stav');
    f.addEventListener('submit', function (e) {
      var endpoint = f.getAttribute('data-endpoint');
      var demo = f.getAttribute('data-demo') === '1';
      e.preventDefault();
      if (f.querySelector('.past input').value) return;   // robot
      if (demo || !endpoint) {
        stav.textContent = 'Ukázka formuláře: nic se neodesílá. Po spuštění webu přijde zpráva přímo Ondřeji Vojáčkovi.';
        return;
      }
      stav.textContent = 'Odesílám…';
      fetch(endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); stav.textContent = 'Děkuji, zpráva odešla. Ozvu se do 24 hodin.'; })
        .catch(function () { stav.textContent = 'Odeslání se nepodařilo. Napište mi prosím na e-mail.'; });
    });
  });
})();

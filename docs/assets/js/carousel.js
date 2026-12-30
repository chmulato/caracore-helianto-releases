// Carrossel circular da vitrine Helianto Condominium.
// A faixa recebe clones de borda (o último antes do primeiro, o primeiro depois do último)
// para que Avancar e Voltar girem sem salto nos dois sentidos: 1-2-3-4-1 e 4-3-2-1-4.
// Sem este arquivo a pagina segue legivel: os quatro slides ficam empilhados pelo CSS.
(function () {
  var car = document.getElementById('carrossel');
  if (!car) { return; }

  var list = car.querySelector('.hel-car-list');
  var view = car.querySelector('.hel-car-view');
  var dotsWrap = car.querySelector('.hel-car-dots');
  var status = car.querySelector('.hel-car-status');
  var playBtn = car.querySelector('[data-pausa]');
  var playPath = playBtn ? playBtn.querySelector('path') : null;
  var slides = Array.prototype.slice.call(list.children);
  var real = slides.length;
  var total = real + 2;
  var DURACAO = 420;
  var INTERVALO = 6500;
  var LIMIAR = 40;
  var ICONE_PAUSE = 'M8 5h3v14H8zM13 5h3v14h-3z';
  var ICONE_PLAY = 'M8 5l11 7-11 7z';

  function semMovimento() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  var i = 1;                      // 0 e total-1 sao os clones; 1..real sao os slides reais
  var timer = null;
  var atraso = null;
  var hover = false;
  var dentro = false;
  var toque = null;
  var tocando = !semMovimento();

  var cloneDoUltimo = slides[real - 1].cloneNode(true);
  var cloneDoPrimeiro = slides[0].cloneNode(true);
  cloneDoUltimo.setAttribute('aria-hidden', 'true');
  cloneDoPrimeiro.setAttribute('aria-hidden', 'true');
  list.insertBefore(cloneDoUltimo, slides[0]);
  list.appendChild(cloneDoPrimeiro);

  var dots = slides.map(function (slide, n) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'hel-car-dot';
    b.setAttribute('aria-label', 'Ir para o slide ' + (n + 1) + ' de ' + real);
    b.addEventListener('click', function () { ir(n + 1); });
    dotsWrap.appendChild(b);
    return b;
  });

  Array.prototype.forEach.call(car.querySelectorAll('[data-passo]'), function (btn) {
    btn.addEventListener('click', function () { andar(parseInt(btn.getAttribute('data-passo'), 10)); });
  });

  function visivel() { return ((i - 1) % real + real) % real; }

  function pintar(salto) {
    if (salto) { car.classList.add('no-anim'); }
    car.style.setProperty('--i', String(i));
    if (salto) {
      void list.offsetWidth;
      car.classList.remove('no-anim');
    }
    var k = visivel();
    dots.forEach(function (b, n) {
      if (n === k) { b.setAttribute('aria-current', 'true'); } else { b.removeAttribute('aria-current'); }
    });
    slides.forEach(function (slide, n) {
      slide.setAttribute('aria-hidden', n === k ? 'false' : 'true');
    });
    if (status) { status.textContent = 'Slide ' + (k + 1) + ' de ' + real; }
  }

  function ir(proximo, salto) {
    i = proximo;
    pintar(!!salto);
  }

  // Caiu no clone: salta, sem animacao, para o slide real que ele representa.
  function acertarClone() {
    if (i === 0) { ir(real, true); } else if (i === total - 1) { ir(1, true); }
  }

  function andar(passo) {
    // Clique durante a janela de assentamento deixa o indice em cima do clone: se somar em
    // cima dele, o passo seguinte sai da faixa e a janela fica sem slide nenhum (medido no
    // clique a cada 120 ms: i chegou a -7). Resolve o clone antes de somar.
    acertarClone();
    ir(i + passo);
    if (semMovimento()) {
      acertarClone();
    } else {
      window.clearTimeout(atraso);
      atraso = window.setTimeout(acertarClone, DURACAO + 60);
    }
  }

  function bloqueado() { return hover || dentro || document.hidden; }

  function desenharBotao() {
    if (!playBtn) { return; }
    playBtn.setAttribute('aria-pressed', tocando ? 'false' : 'true');
    playBtn.setAttribute('aria-label', tocando ? 'Pausar avanço automático' : 'Retomar avanço automático');
    if (playPath) { playPath.setAttribute('d', tocando ? ICONE_PAUSE : ICONE_PLAY); }
  }

  function relogio() {
    window.clearInterval(timer);
    timer = null;
    if (tocando) {
      timer = window.setInterval(function () { if (!bloqueado()) { andar(1); } }, INTERVALO);
    }
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      tocando = !tocando;
      desenharBotao();
      relogio();
    });
  }

  car.addEventListener('mouseenter', function () { hover = true; });
  car.addEventListener('mouseleave', function () { hover = false; });
  car.addEventListener('focusin', function () { dentro = true; });
  car.addEventListener('focusout', function () { dentro = false; });

  car.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); andar(-1); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); andar(1); }
  });

  // O PNG e arrastavel por padrao: sem isto o drag nativo cancela o pointer e o arrasto
  // na faixa nunca vira troca de slide no mouse (o toque, nao).
  view.addEventListener('dragstart', function (ev) { ev.preventDefault(); });
  view.addEventListener('pointerdown', function (ev) { toque = { x: ev.clientX, y: ev.clientY }; });
  view.addEventListener('pointercancel', function () { toque = null; });
  view.addEventListener('pointerup', function (ev) {
    if (!toque) { return; }
    var dx = ev.clientX - toque.x;
    var dy = ev.clientY - toque.y;
    toque = null;
    if (Math.abs(dx) > LIMIAR && Math.abs(dx) > Math.abs(dy)) { andar(dx < 0 ? 1 : -1); }
  });

  var medio = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (medio && medio.addEventListener) {
    medio.addEventListener('change', function () {
      tocando = !semMovimento();
      desenharBotao();
      relogio();
    });
  }

  car.style.setProperty('--total', String(total));
  car.classList.add('is-ready');
  pintar(false);
  desenharBotao();
  relogio();
})();

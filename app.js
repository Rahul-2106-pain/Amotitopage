(() => {
  const C = CONFIG;
  const $ = s => document.querySelector(s);

  const pantalla1 = $('#pantalla1'), pantalla2 = $('#pantalla2');
  const btnSi = $('#btnSi'), btnNo = $('#btnNo');
  const audio = $('#audio');
  const lienzo = $('#lienzo'), ctx = lienzo.getContext('2d');

  $('#textoPerdon').textContent = C.textoPerdon;
  btnNo.textContent = C.botonNoPerdonar;
  btnSi.innerHTML = '<span class="t"></span>';
  const txtSi = btnSi.firstChild;
  txtSi.textContent = C.botonPerdonar;
  /* ---- Cierre: mensaje final ---- */
  const finalEl = $('#final');
  finalEl.innerHTML = '<div class="msg"></div>';
  finalEl.querySelector('.msg').textContent = C.mensajeFinal;

  // Segundo de la canción en que aparece cada foto (foto 1, foto 2, foto 3, foto 4)
  const FOTOS_EN = Array.isArray(C.fotosEn) ? C.fotosEn : [34.15, 38, 41, 46];
  const FINAL_DESDE = (typeof C.finalDesde === 'number') ? C.finalDesde : 145;  // 2:25: aparece el mensaje

  /* =========================================================
     NOMBRE animado letra por letra (de amarillo a rosado)
     ========================================================= */
  const nombreEl = $('#nombre');
  nombreEl.setAttribute('aria-label', C.nombre);
  const letrasNombre = Array.from(C.nombre);
  const AMARILLO = [255, 216, 74], ROSA = [255, 111, 174];
  letrasNombre.forEach((ch, i) => {
    const s = document.createElement('span');
    s.className = 'l';
    s.textContent = ch === ' ' ? ' ' : ch;
    const t = letrasNombre.length > 1 ? i / (letrasNombre.length - 1) : 0;
    const [r, g, b] = AMARILLO.map((v, k) => Math.round(v + (ROSA[k] - v) * t));
    s.style.setProperty('--i', i);
    s.style.setProperty('--c', `rgb(${r},${g},${b})`);
    s.style.setProperty('--g', `rgba(${r},${g},${b},.7)`);
    nombreEl.appendChild(s);
  });

  /* =========================================================
     BOTONES: "No perdonar" escapa y se encoge;
     "Perdonar" crece hasta tapar TODA la pantalla
     ========================================================= */
  const PASOS = 8;               // escapes necesarios para que "Perdonar" cubra todo
  let paso = 0, escalaNo = 1, escalaSi = 1, sMax = 1;
  let base = { x: 0, y: 0 };     // centro original del botón "Perdonar"
  let noSuelto = false;
  let ultimoEscape = 0;
  let puntero = { x: innerWidth / 2, y: innerHeight / 2 };

  function centroNo() {
    const r = btnNo.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  // Escala necesaria para que el botón (en forma de píldora) cubra la pantalla entera
  function escalaParaCubrir(r) {
    // el botón viaja hacia el centro de la pantalla mientras crece
    const Mx = innerWidth / 2, My = innerHeight / 2;
    let s = 1;
    for (; s < 300; s *= 1.02) {
      const a = r.height * s / 2, L = r.width * s / 2;
      if (My <= a && (Mx <= L - a || (Mx - (L - a)) ** 2 + My ** 2 <= a * a)) break;
    }
    return s * 1.06;
  }

  function escapar() {
    const ahora = performance.now();
    if (ahora - ultimoEscape < 300) return;
    ultimoEscape = ahora;

    if (!noSuelto) {
      const r = btnNo.getBoundingClientRect();
      btnNo.style.position = 'fixed';
      btnNo.style.left = r.left + 'px';
      btnNo.style.top = r.top + 'px';
      noSuelto = true;
      const rs = btnSi.getBoundingClientRect();      // aún sin escalar
      base = { x: rs.left + rs.width / 2, y: rs.top + rs.height / 2 };
      sMax = escalaParaCubrir(rs);
    }

    paso = Math.min(PASOS, paso + 1);
    escalaNo = Math.max(0.2, Math.pow(0.8, paso));
    const f = paso / PASOS;
    escalaSi = Math.pow(sMax, f);
    const dx = (innerWidth / 2 - base.x) * f, dy = (innerHeight / 2 - base.y) * f;

    // el texto de "Perdonar" nunca se sale de la pantalla
    const k = Math.min(1, (innerWidth * 0.7) / (txtSi.offsetWidth * escalaSi));
    txtSi.style.transform = `scale(${k})`;
    btnSi.style.transform = `translate(${dx}px, ${dy}px) scale(${escalaSi})`;

    const w = btnNo.offsetWidth * escalaNo;
    const h = btnNo.offsetHeight * escalaNo;
    const scx = base.x + dx, scy = base.y + dy;
    const sw = btnSi.offsetWidth * escalaSi, sh = btnSi.offsetHeight * escalaSi;

    let x = 20, y = 20;
    for (let i = 0; i < 60; i++) {
      const cx = 20 + Math.random() * (innerWidth - w - 40) + w / 2;
      const cy = 20 + Math.random() * (innerHeight - h - 40) + h / 2;
      const lejosPuntero = Math.hypot(cx - puntero.x, cy - puntero.y) > 220;
      const fueraSi = Math.abs(cx - scx) > (sw + w) / 2 + 20 || Math.abs(cy - scy) > (sh + h) / 2 + 20;
      x = cx; y = cy;
      if (lejosPuntero && fueraSi) break;
    }
    btnNo.style.left = (x - btnNo.offsetWidth / 2) + 'px';
    btnNo.style.top = (y - btnNo.offsetHeight / 2) + 'px';
    btnNo.style.transform = `scale(${escalaNo})`;
  }

  addEventListener('pointermove', e => {
    puntero = { x: e.clientX, y: e.clientY };
    if (pantalla1.classList.contains('salir')) return;
    const c = centroNo();
    const radio = Math.max(70, btnNo.offsetWidth * escalaNo * 0.9);
    if (Math.hypot(e.clientX - c.x, e.clientY - c.y) < radio) escapar();
  });
  ['pointerenter', 'pointerdown', 'touchstart'].forEach(ev =>
    btnNo.addEventListener(ev, e => { e.preventDefault(); escapar(); }, { passive: false }));
  btnNo.addEventListener('click', e => { e.preventDefault(); escapar(); });

  /* =========================================================
     TULIPANES (canvas) + pétalos
     ========================================================= */
  let W, H, dpr;
  function ajustar() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    lienzo.width = W * dpr; lienzo.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener('resize', ajustar);
  ajustar();

  const rnd = (a, b) => a + Math.random() * (b - a);
  const suave = t => t * t * (3 - 2 * t);
  const tulipanes = [];

  function nuevoTulipan(x, retraso) {
    tulipanes.push({
      x,
      alto: H * rnd(0.18, 0.42),
      tam: rnd(34, 62),
      curva: rnd(-30, 30),
      fase: rnd(0, 6.28),
      vel: rnd(0.5, 1.1),
      nace: performance.now() + retraso,
      dur: rnd(3500, 5500),
      hoja: Math.random() < 0.8
    });
  }
  // Pantalla 1: pocos tulipanes tenues
  for (let i = 0; i < 6; i++) nuevoTulipan((i + 0.5) * W / 6 + rnd(-30, 30), 600 + i * 500);

  let brillo = 0.5, brilloMeta = 0.5;

  function petalo(w, h) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.bezierCurveTo(-w * 0.62, -h * 0.55, -w * 0.28, -h * 0.9, 0, -h);
    ctx.bezierCurveTo(w * 0.28, -h * 0.9, w * 0.62, -h * 0.55, w * 0.5, 0);
    ctx.bezierCurveTo(w * 0.3, w * 0.28, -w * 0.3, w * 0.28, -w * 0.5, 0);
    ctx.closePath();
  }

  function dibujarTulipan(t, ahora) {
    const prog = Math.min(1, Math.max(0, (ahora - t.nace) / t.dur));
    if (prog <= 0) return;
    const crece = suave(Math.min(1, prog / 0.7));
    const abre = suave(Math.max(0, (prog - 0.55) / 0.45));
    const tiempo = ahora / 1000;
    const mece = Math.sin(tiempo * t.vel + t.fase) * 14 + t.curva;

    const bx = t.x, by = H + 4;
    const largo = t.alto * crece;
    const tx = bx + mece * crece, ty = by - largo;
    const cx = bx + mece * 0.2 * crece, cy = by - largo * 0.55;

    ctx.save();
    ctx.globalAlpha = brillo;

    // tallo
    ctx.shadowColor = 'rgba(120, 255, 160, .25)'; ctx.shadowBlur = 10;
    ctx.strokeStyle = '#1f8f50'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(cx, cy, tx, ty); ctx.stroke();

    // hoja
    if (t.hoja && crece > 0.3) {
      const hx = bx + (cx - bx) * 0.5, hy = by - largo * 0.3;
      ctx.fillStyle = '#1b7a45';
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.quadraticCurveTo(hx + 34, hy - largo * 0.18, hx + 10 + mece * 0.3, hy - largo * 0.3);
      ctx.quadraticCurveTo(hx + 8, hy - largo * 0.12, hx, hy);
      ctx.fill();
    }

    // cabeza
    const ang = Math.atan2(tx - cx, -(ty - cy));
    const e = t.tam * (0.25 + 0.75 * abre) * crece;
    if (e > 3) {
      ctx.translate(tx, ty);
      ctx.rotate(ang);
      const w = e * 0.95, h = e * 1.45;
      ctx.shadowColor = 'rgba(255, 200, 80, .95)';
      ctx.shadowBlur = 38 * Math.max(.3, abre);

      const grad = (a, b) => {
        const g = ctx.createLinearGradient(0, 0, 0, -h);
        g.addColorStop(0, a); g.addColorStop(1, b);
        return g;
      };
      // pétalos laterales (más rosados)
      const sep = 0.12 + 0.28 * abre;
      ctx.fillStyle = grad('#ffc22e', '#ff4f9a');
      ctx.save(); ctx.rotate(-sep); petalo(w, h * 0.97); ctx.fill(); ctx.restore();
      ctx.save(); ctx.rotate(sep);  petalo(w, h * 0.97); ctx.fill(); ctx.restore();
      // pétalo central (amarillo con punta rosada)
      const g = ctx.createLinearGradient(0, 0, 0, -h);
      g.addColorStop(0, '#ffd23a'); g.addColorStop(0.6, '#ffe878'); g.addColorStop(1, '#ff7eb6');
      ctx.fillStyle = g;
      ctx.strokeStyle = 'rgba(255, 130, 175, .45)'; ctx.lineWidth = 1.2;
      petalo(w * 0.92, h); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  // pétalos cayendo
  const petalos = [];
  let petalosActivos = 8;
  for (let i = 0; i < 60; i++) {
    petalos.push({
      x: rnd(0, W), y: rnd(-H, H), r: rnd(5, 11), vy: rnd(0.35, 1.1),
      oscila: rnd(0.4, 1.4), fase: rnd(0, 6.28), rot: rnd(0, 6.28), vr: rnd(-.02, .02),
      rosa: Math.random() < 0.5
    });
  }
  function dibujarPetalos(ahora) {
    for (let i = 0; i < petalosActivos; i++) {
      const p = petalos[i];
      p.y += p.vy; p.rot += p.vr;
      p.x += Math.sin(ahora / 1000 * p.oscila + p.fase) * 0.6;
      if (p.y > H + 20) { p.y = -20; p.x = rnd(0, W); }
      ctx.save();
      ctx.globalAlpha = 0.8 * brillo;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.rosa ? '#ff8dbd' : '#ffd84a';
      ctx.shadowColor = p.rosa ? 'rgba(255,110,170,.9)' : 'rgba(255,210,80,.9)';
      ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.55, p.r, 0, 0, 6.283); ctx.fill();
      ctx.restore();
    }
  }

  /* =========================================================
     FOTOS estáticas, a los lados de la letra
     ========================================================= */
  // Desde dónde se "enfoca" cada foto cuando hay que recortarla.
  // 'center top' = toma la foto desde arriba. Puedes agregar más en config.js:
  //   enfoque: { "fotos/foto2.jpg": "center 20%" }
  const ENFOQUE = Object.assign({
    'fotos/foto3.jpg': 'center 25%',      // 0% = parte de arriba, 100% = parte de abajo
    'fotos/foto3.jpeg': 'center 25%'
  }, C.enfoque || {});

  // Fotos que se muestran COMPLETAS, sin recortar (para que se vean los dos).
  // Puedes agregar más en config.js:  fotosCompletas: ["fotos/foto2.jpg"],
  const COMPLETAS = new Set([].concat(C.fotosCompletas || []));

  // Fotos que se recortan en un recuadro del mismo tamaño que la foto 4
  const COMO_FOTO4 = new Set(['fotos/foto3.jpg', 'fotos/foto3.jpeg'].concat(C.fotosComoFoto4 || []));

  const fotosEl = $('#fotos');
  const fotoEls = [];

  // Se precargan al abrir la página; las que no existan se ignoran
  const precarga = Promise.all(C.fotos.map(src => new Promise(res => {
    const im = new Image();
    im.onload = () => res({ src, ar: im.naturalWidth / im.naturalHeight });
    im.onerror = () => res(null);
    im.src = src;
  }))).then(l => l.filter(Boolean));

  function mostrarFotos(lista) {
    const n = lista.length;
    const arFoto4 = n > 3 ? lista[3].ar : null;     // proporción de la foto 4
    lista.forEach(({ src }, i) => {
      const lado = i % 2 === 0 ? 'left' : 'right';
      const j = Math.floor(i / 2);
      const m = lado === 'left' ? Math.ceil(n / 2) : Math.floor(n / 2);

      const div = document.createElement('div');
      div.className = 'foto';
      const im = new Image();
      im.src = src; im.alt = '';
      div.appendChild(im);
      if (COMPLETAS.has(src)) im.style.maxHeight = 'none';    // se ve entera, sin recortar
      if (COMO_FOTO4.has(src) && arFoto4) im.style.aspectRatio = arFoto4;   // mismo recuadro que la foto 4
      div.style.zIndex = i < 2 ? 2 : 1;                        // fotos 1 y 2 al frente, 3 y 4 atrás

      div.style.top = (9 + (j + 0.5) * (72 / m)) + '%';       // reparto vertical parejo
      div.style[lado] = (3 + (j % 2) * 5) + '%';                // un poco escalonadas
      div.style.setProperty('--r', ((lado === 'left' ? -1 : 1) * (3 + (j * 3) % 4)) + 'deg');
      div.style.setProperty('--d', '0s');                        // todas aparecen a la vez
      div.style.setProperty('--enf', ENFOQUE[src] || 'center center');
      div.style.animationPlayState = 'paused';                   // esperan su segundo para aparecer
      fotosEl.appendChild(div);
      fotoEls.push(div);
    });
  }

  // Cada foto empieza a aparecer (despacio) en su segundo de la canción
  function revisarFotos() {
    const t = audio.currentTime;
    fotoEls.forEach((el, i) => {
      if (el.dataset.ya) return;
      if (t >= (FOTOS_EN[i] ?? Infinity)) {
        el.dataset.ya = '1';
        el.style.animationPlayState = 'running';
      }
    });
  }

  /* =========================================================
     LETRA sincronizada (LRC)
     ========================================================= */
  const lrc = [];
  C.letra.split('\n').forEach(l => {
    const m = l.match(/^\s*\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);
    if (m) lrc.push({ t: parseInt(m[1], 10) * 60 + parseFloat(m[2]), s: m[3].trim() });
  });
  lrc.sort((a, b) => a.t - b.t);

  const elPrev = document.querySelector('.linea.prev');
  const elAct = document.querySelector('.linea.act');
  const elNext = document.querySelector('.linea.next');
  let idxLetra = -2;

  function actualizarLetra() {
    if (!lrc.length) return;
    const t = audio.currentTime + C.desfaseLetra;
    let idx = -1;
    for (let i = 0; i < lrc.length; i++) { if (lrc[i].t <= t) idx = i; else break; }
    if (idx === idxLetra) return;
    idxLetra = idx;
    elPrev.textContent = idx > 0 ? lrc[idx - 1].s : '';
    elAct.textContent = idx >= 0 ? lrc[idx].s : '';
    elNext.textContent = idx + 1 < lrc.length ? lrc[idx + 1].s : '';
    elAct.classList.remove('pop');
    void elAct.offsetWidth;
    elAct.classList.add('pop');
  }

  /* =========================================================
     Bucle de animación
     ========================================================= */
  function cuadro(ahora) {
    ctx.clearRect(0, 0, W, H);
    brillo += (brilloMeta - brillo) * 0.02;
    tulipanes.forEach(t => dibujarTulipan(t, ahora));
    dibujarPetalos(ahora);
    if (!audio.paused) {
      actualizarLetra();
      revisarFotos();
      if (audio.currentTime >= FINAL_DESDE) mostrarFinal();
    }
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);

  /* =========================================================
     PERDONAR → pantalla 2
     ========================================================= */
  let iniciado = false;
  btnSi.addEventListener('click', () => {
    if (iniciado) return;
    iniciado = true;

    audio.src = C.cancion;
    audio.play().catch(err => console.warn('No se pudo reproducir el audio:', err));

    $('#destello').classList.add('go');
    pantalla1.classList.add('salir');

    setTimeout(() => {
      pantalla2.classList.add('activa');
      brilloMeta = 1;
      petalosActivos = 55;
      const total = Math.max(16, Math.round(W / 70));
      for (let i = 0; i < total; i++) nuevoTulipan((i + 0.5) * W / total + rnd(-25, 25), rnd(0, 6000));
      precarga.then(mostrarFotos);     // se colocan ya, pero invisibles hasta su segundo
    }, 1100);
  });

  // Cierre: "TE AULLO, AMOR". Empieza a los 2:25 (cuando ya no hay letra);
  // si por algo no se activó antes, también salta cuando termina la canción.
  let finalMostrado = false;
  function mostrarFinal() {
    if (finalMostrado) return;
    finalMostrado = true;
    $('#letra').classList.add('oculta');
    fotosEl.classList.add('tenue');
    setTimeout(() => finalEl.classList.add('ver'), 800);
  }
  audio.addEventListener('ended', mostrarFinal);
})();

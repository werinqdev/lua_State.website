/* Page logic. Your games and links live in site.js, not here. */
'use strict';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const link = u => (/^(https?:|mailto:)/i.test(u || '') ? esc(u) : '');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------ covers cut from the logo */

const POSTERS = [
  ['#1f1f1f', [['a', 520, -190, 1290, 1290, '#00ff38']]],
  ['#ffffff', [['s', 300, -250, 1010, 1330, '#1f1f1f'], ['a', 1235, 90, 250, 250, '#00ff38']]],
  ['#00ff38', [['l', 190, -330, 700, 1100, '#1f1f1f'], ['u', 1010, 604, 420, 84, '#ffffff']]],
  ['#2d2d2d', [['u', -120, 560, 1240, 248, '#ffffff'], ['a', 1130, 130, 300, 300, '#00ff38']]]
];

function cover(item, i) {
  if (item.image) return `<div class="cover"><img src="${esc(item.image)}" alt="${esc(item.name)}"></div>`;
  const [bg, parts] = POSTERS[i % POSTERS.length];
  return `<div class="cover" style="background:${bg}"><svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path fill="${bg}" d="M0 0h1600v900H0z"/>${parts.map(([id, x, y, w, h, f]) =>
      `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`).join('')}</svg></div>`;
}

/* ------------------------------------------------ games */

const stack = $('#stack');
const solo = SITE.games.length === 1;

const buttons = g => {
  const play = link(g.play), trailer = link(g.trailer);
  const html =
    (trailer ? `<a class="btn line" href="${trailer}" target="_blank" rel="noopener">Trailer</a>` : '') +
    (play ? `<a class="btn" href="${play}" target="_blank" rel="noopener" aria-label="Play ${esc(g.name)} on Roblox">Play</a>` : '');
  return html && `<div class="actions">${html}</div>`;
};
const meta = g => `<p class="meta">${[g.genre, g.status].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join(' ')}</p>`;

if (solo) {
  /* one game: it gets the whole section */
  const g = SITE.games[0], play = link(g.play);
  $('#games').classList.add('solo');
  stack.innerHTML = `<article>
    <h3>${esc(g.name)}<span class="star" aria-hidden="true">*</span></h3>
    <div class="show">${cover(g, 0)}<div class="info">${meta(g)}<p>${esc(g.text)}</p>${buttons(g)}</div></div>
    ${g.features?.length ? `<ul class="points">${g.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
  </article>`;
  if (play) Object.assign($('#cta'), { href: g.play, target: '_blank', rel: 'noopener', textContent: `Play ${g.name}` });
} else {
  /* several games: a stack to pick from */
  stack.innerHTML = SITE.games.map((g, i) => `<article class="game">
    <h3><button type="button" aria-controls="game-${i}"><i aria-hidden="true">-${i + 1}</i><span>${esc(g.name)}</span></button></h3>
    <div class="panel" id="game-${i}">${cover(g, i)}
      <div class="info"><div>${meta(g)}<p>${esc(g.text)}</p></div>${buttons(g)}</div>
    </div>
  </article>`).join('') + '<svg class="ptr" aria-hidden="true"><use href="#a"/></svg>';
}

/* a picture that won't load falls back to a cover cut from the logo */
stack.querySelectorAll('.cover img').forEach((img, i) => {
  const swap = () => { img.parentNode.outerHTML = cover({}, i); };
  if (img.complete && !img.naturalWidth) swap(); else img.addEventListener('error', swap);
});

if (!solo) {
  const games = [...stack.querySelectorAll('.game')];
  const ptr = stack.querySelector('.ptr');
  let on = 0, turns = 0;

  // Park the asterisk where the logo has it: up and to the right of the name.
  const park = () => {
    if (!games.length) { ptr.remove(); return; }
    const range = document.createRange();
    range.selectNodeContents(games[on].querySelector('h3 span'));
    const lines = range.getClientRects(), box = stack.getBoundingClientRect();
    const end = lines[lines.length - 1];
    if (!end) return;
    ptr.style.transform = `translate(${end.right - box.left + 5}px, ${end.top - box.top + 1}px) rotate(${turns * 180}deg)`;
  };
  const select = i => {
    if (i !== on) turns++;
    on = i;
    games.forEach((g, n) => {
      g.classList.toggle('on', n === i);
      g.querySelector('button').setAttribute('aria-expanded', n === i);
    });
    park();
  };
  games.forEach((g, i) => {
    const b = g.querySelector('button');
    b.addEventListener('click', () => select(i));
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') select(i); });
    b.addEventListener('focus', () => select(i));
    b.addEventListener('keydown', e => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      games[(i + step + games.length) % games.length].querySelector('button').focus();
    });
  });
  if (games.length) select(0); else $('#games').hidden = true;
  addEventListener('resize', park);
  document.fonts?.ready.then(park);
}

/* ------------------------------------------------ links */

$('#links').innerHTML = SITE.links.map(l => {
  const url = link(l.url);
  const note = url ? l.note : 'soon', text = `<b>${esc(l.name)}</b>` + (note ? `<small>${esc(note)}</small>` : '');
  const tab = /^http/i.test(url) ? ' target="_blank" rel="noopener"' : '';
  return `<li>${url ? `<a href="${url}"${tab}>${text}</a>` : `<span>${text}</span>`}</li>`;
}).join('');

if (link(SITE.group)) { $('#group').href = SITE.group; $('#group').hidden = false; }

/* ------------------------------------------------ the logo, built from bricks */

{
  const GRID = [
    '                            ',
    '                            ',
    '                            ',
    '                            ',
    '                            ',
    '                            ',
    '                            ',
    '          SSSSSSS           ',
    '        SSSSSSSSSSS         ',
    '       SSSSSSSSSSSSS        ',
    '       SSSSS   SSSSS        ',
    '      SSSSS     SSSS        ',
    '      SSSS       SSSS       ',
    '      SSSSS                 ',
    '      SSSSSSS               ',
    '       SSSSSSSSSS           ',
    'LLLL    SSSSSSSSSSS         ',
    'LLLL      SSSSSSSSSS        ',
    'LLLL         SSSSSSSS       ',
    'LLLL            SSSSS       ',
    'LLLL  SSSS       SSSS       ',
    'LLLL  SSSS       SSSS       ',
    'LLLL  SSSSS     SSSSS       ',
    'LLLL   SSSSS   SSSSS        ',
    'LLLL   SSSSSSSSSSSSS        ',
    'LLLL    SSSSSSSSSSS         ',
    'LLLL      SSSSSSS           ',
    'LLLL                        ',
    'LLLL                        ',
    'LLLL     _________          ',
    'LLLL     _________          ',
    'LLLL                        ',
    'LLLL                        ',
    'LLLLLLLLLLLL                ',
    'LLLLLLLLLLLL                ',
    'LLLLLLLLLLLL                '
  ];
  const COLS = 27, ROWS = GRID.length, FLOOR = -ROWS / 2 + .5;
  const DEPTH = 2.6, FOCAL = 3.6, YAW = -.42, PITCH = .16;

  const hero = $('.hero'), stage = $('.stage'), canvas = $('#bricks'), breaker = $('#break');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });

  if (!gl) document.documentElement.classList.add('nogl');
  else start();

  function start() {
    const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

    /* one brick: a box with a round stud on its face */
    const v = [];
    const quad = (a, b, c, d, n) => [a, b, c, a, c, d].forEach(p => v.push(...p, ...n));
    const h = .485, z = DEPTH / 2;
    quad([-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z], [0, 0, 1]);
    quad([h, -h, -z], [-h, -h, -z], [-h, h, -z], [h, h, -z], [0, 0, -1]);
    quad([h, -h, z], [h, -h, -z], [h, h, -z], [h, h, z], [1, 0, 0]);
    quad([-h, -h, -z], [-h, -h, z], [-h, h, z], [-h, h, -z], [-1, 0, 0]);
    quad([-h, h, z], [h, h, z], [h, h, -z], [-h, h, -z], [0, 1, 0]);
    quad([-h, -h, -z], [h, -h, -z], [h, -h, z], [-h, -h, z], [0, -1, 0]);
    const R = .3, T = z + .2, N = 20;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2, m = (a + b) / 2;
      const p = [Math.cos(a) * R, Math.sin(a) * R], q = [Math.cos(b) * R, Math.sin(b) * R];
      quad([...p, z], [...q, z], [...q, T], [...p, T], [Math.cos(m), Math.sin(m), 0]);
      [[0, 0, T], [...p, T], [...q, T]].forEach(c => v.push(...c, 0, 0, 1));
    }
    const COUNT = v.length / 6;

    /* bricks */
    const bricks = [];
    const add = (home, turn, up, star) => bricks.push({
      home, turn, up, star,
      p: [...home], v: [0, 0, 0], r: [0, 0, turn], w: [0, 0, 0],
      wake: 0, loose: false
    });
    GRID.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === ' ') return;
      const home = [x - COLS / 2 + .5, ROWS / 2 - y - .5, 0];
      add(home, 0, ROWS - y, false);
    }));
    /* the asterisk: one upright bar and four arms at 60 degrees, as in the logo */
    const SX = 9.5, SY = 13.35, K = .92;
    for (let i = 0; i < 9; i++) for (const s of [-.5, .5]) add([SX + s * K, SY + (i - 4) * K, 0], 0, 30, true);
    for (const a of [1, 2, 4, 5].map(n => n * Math.PI / 3))
      for (let i = 0; i < 3; i++) for (const s of [-.5, .5]) {
        const d = (2.24 + i) * K, q = s * K;
        add([SX - Math.sin(a) * d + Math.cos(a) * q, SY + Math.cos(a) * d + Math.sin(a) * q, 0], a > 1.6 ? a - Math.PI : a, 30, true);
      }

    /* shaders */
    const shader = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, `
      layout(location=0) in vec3 pos; layout(location=1) in vec3 nrm;
      layout(location=2) in vec3 at; layout(location=3) in vec3 rot; layout(location=4) in float star;
      uniform mat3 view; uniform vec4 lens; uniform vec2 shift;
      out vec3 vp; out vec3 vn; out vec3 wn; flat out float vs;
      vec3 turn(vec3 p, vec3 r) {
        float a = length(r); if (a < 1e-4) return p;
        vec3 k = r / a; return p * cos(a) + cross(k, p) * sin(a) + k * dot(k, p) * (1. - cos(a));
      }
      void main() {
        vec3 w = view * (turn(pos * (star > .5 ? .92 : 1.), rot) + at);
        vp = pos; vn = nrm; wn = view * turn(nrm, rot); vs = star;
        float d = lens.x - w.z, n = 2., f = 600.;
        gl_Position = vec4(w.x * lens.y + shift.x * d, w.y * lens.z + shift.y * d, (f + n) / (f - n) * d - 2. * f * n / (f - n), d);
      }`));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `
      in vec3 vp; in vec3 vn; in vec3 wn; flat in float vs; out vec4 o;
      void main() {
        float lit = max(dot(normalize(wn), normalize(vec3(-.42, .62, .78))), 0.);
        float tone = .34 + .84 * lit;
        if (vn.z > .5 && vp.z < ${(z + .01).toFixed(3)}) {
          tone *= mix(.66, 1., smoothstep(.31, .43, length(vp.xy - vec2(.075, -.1))));
          tone *= 1. - .22 * smoothstep(.42, .485, max(abs(vp.x), abs(vp.y)));
        } else if (vn.z > .5) tone *= 1.05;
        o = vec4(mix(vec3(1.), vec3(0., 1., .22), vs) * min(tone, 1.), 1.);
      }`));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { document.documentElement.classList.add('nogl'); return; }
    gl.useProgram(prog);
    const U = n => gl.getUniformLocation(prog, n), uView = U('view'), uLens = U('lens'), uShift = U('shift');

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    const data = new Float32Array(bricks.length * 7);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    [[2, 3, 0], [3, 3, 12], [4, 1, 24]].forEach(([l, n, off]) => {
      gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 28, off); gl.vertexAttribDivisor(l, 1);
    });
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);

    /* size: the canvas fills the hero, the logo sits in .stage */
    let W, H, cx, cy, unit, dist;
    const measure = () => {
      const a = hero.getBoundingClientRect(), b = stage.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = a.width; H = a.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      cx = b.left - a.left + b.width / 2; cy = b.top - a.top + b.height / 2;
      unit = Math.max(ROWS / (b.height * .92), COLS / (b.width * .9));
      dist = H * unit * FOCAL / 2;
    };

    let yaw = YAW, pitch = PITCH, mx = 0, my = 0, pointer = null, now = 0, last = 0, raf = 0, seen = true;

    const draw = () => {
      bricks.forEach((b, i) => { data.set(b.p, i * 7); data.set(b.r, i * 7 + 3); data[i * 7 + 6] = b.star ? 1 : 0; });
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      const c = Math.cos(yaw), s = Math.sin(yaw), C = Math.cos(pitch), S = Math.sin(pitch);
      gl.uniformMatrix3fv(uView, false, [c, s * S, -s * C, 0, C, S, s, -c * S, c * C]);
      gl.uniform4f(uLens, dist, FOCAL * H / W, FOCAL, 0);
      gl.uniform2f(uShift, cx / W * 2 - 1, 1 - cy / H * 2);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, COUNT, bricks.length);
    };

    const step = dt => {
      let busy = 0;
      for (const b of bricks) {
        const { p, v, r, w, home } = b;
        if (now < b.wake) {
          busy = 1;
          if (!b.loose) continue;
          v[1] -= 95 * dt;
          for (let k = 0; k < 3; k++) { p[k] += v[k] * dt; r[k] += w[k] * dt; }
          if (p[1] < FLOOR) {
            p[1] = FLOOR; v[1] *= -.38;
            v[0] *= .72; v[2] *= .72;
            for (let k = 0; k < 3; k++) w[k] *= .6;
          }
          continue;
        }
        b.loose = false;
        let lift = 0;
        if (pointer) {
          const dx = home[0] - pointer[0], dy = home[1] - pointer[1];
          lift = 2.6 * Math.exp(-(dx * dx + dy * dy) / 14);
        }
        for (let k = 0; k < 3; k++) {
          v[k] += (105 * (home[k] + (k === 2 ? lift : 0) - p[k]) - 16.5 * v[k]) * dt; p[k] += v[k] * dt;
          w[k] += (105 * ((k === 2 ? b.turn : 0) - r[k]) - 17 * w[k]) * dt; r[k] += w[k] * dt;
          busy = Math.max(busy, Math.abs(v[k]), Math.abs(w[k]));
        }
      }
      const ty = YAW + mx * .3, tp = PITCH + my * .16, e = 1 - Math.exp(-7 * dt);
      busy = Math.max(busy, Math.abs(ty - yaw) * 10, Math.abs(tp - pitch) * 10);
      yaw += (ty - yaw) * e; pitch += (tp - pitch) * e;
      return busy > .015;
    };

    const frame = t => {
      raf = 0;
      const dt = Math.min((t - last) / 1000, .05); last = t; now += dt;
      const busy = step(dt / 2) | step(dt / 2);
      draw();
      if (busy && seen) raf = requestAnimationFrame(frame);
    };
    const run = () => { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    const smash = (x, y) => {
      for (const b of bricks) {
        const d = [b.p[0] - x, b.p[1] - y, b.p[2] + 3], len = Math.hypot(...d) || 1;
        const f = 14 + 62 * Math.exp(-len * len / 260);
        for (let k = 0; k < 3; k++) { b.v[k] = d[k] / len * f + rnd(7); b.w[k] = rnd(9); }
        b.v[1] += 16;
        b.loose = true;
        b.wake = now + 1.25 + b.up * .022 + Math.random() * .3;
      }
      run();
    };

    measure();
    new ResizeObserver(() => { measure(); draw(); }).observe(hero);

    if (calm) { draw(); return; }

    /* first load: built from the ground up, asterisk last */
    for (const b of bricks) {
      b.p = [b.home[0] + rnd(5), b.home[1] + ROWS + 16 + Math.random() * 8, rnd(8)];
      b.r = [rnd(2.4), rnd(2.4), rnd(2.4)];
      b.wake = .1 + (b.star ? 1.15 + Math.random() * .12 : b.up * .028 + Math.random() * .16);
    }
    run();

    const at = e => {
      const a = hero.getBoundingClientRect();
      const x = e.clientX - a.left, y = e.clientY - a.top;
      return [x, y, (x - cx) * unit / Math.cos(yaw), -(y - cy) * unit];
    };
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const [x, y, X, Y] = at(e);
      mx = (x - cx) / W; my = (y - cy) / H; pointer = [X, Y]; run();
    });
    hero.addEventListener('pointerleave', () => { pointer = null; mx = my = 0; run(); });
    hero.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      const [, , X, Y] = at(e);
      if (Math.abs(X) < COLS / 2 + 3 && Math.abs(Y) < ROWS / 2 + 2) smash(X, Y);
    });
    breaker.hidden = false;
    breaker.addEventListener('click', () => smash(rnd(6), rnd(8)));

    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(); }).observe(hero);
  }
}

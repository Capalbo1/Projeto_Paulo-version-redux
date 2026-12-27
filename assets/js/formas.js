/* Formas DISC: as mesmas esferas se reorganizam no símbolo de cada perfil.
   D = alvo atingido por uma flecha · I = pessoa que irradia para outras · S = base firme em degraus · C = lista conferida item a item */
(() => {
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, { PI, sin, cos, sqrt, min, max, abs } = Math;
  const VM = [.93, .23, .23], BR = [.97, .97, .98], AM = [.97, .62, .06], LA = [.9, .42, .05], VD = [.06, .7, .48], AZ = [.2, .47, .95], AE = [.09, .2, .42], OU = [.98, .76, .2];
  const esc = (c, k) => c.map(v => min(1, v * k));
  /* cada esfera: x, y, z, raio, cor, atraso (0 a 1), tipo (1 = flecha, 2 = pulso, 3 = conferência) */
  const D = () => { const o = [], R = .062;
    for (let r = 0; r <= 15; r++) { const raio = r * .064, n = r ? Math.round(2 * PI * raio / .064) : 1, c = [0, 1, 2, 3, 4, 5].includes(r) ? (r < 3 ? VM : BR) : r < 10 ? VM : r < 13 ? BR : VM; for (let k = 0; k < n; k++) { const a = k / n * 2 * PI; for (const z of r > 13 ? [0, -.07, -.14] : [0]) o.push([cos(a) * raio, sin(a) * raio, z, R * .62, c, r / 40, 0]); } }
    const d = [.5, .42, .76]; for (let k = 0; k < 40; k++) { const t = k * .031; o.push([d[0] * t, d[1] * t, d[2] * t + .03, .031, AE, .2, 1]); }
    for (let k = 0; k < 7; k++) for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const m of [1, 2, 3]) { const t = .94 + k * .045 + m * .03, q = m * .04; o.push([d[0] * t + (u * .84 - v * .35) * q, d[1] * t + v * .9 * q, d[2] * t - (u * .55 + v * .5) * q, .029, OU, .2, 1]); }
    return o; };
  const esfera = (o, cx, cy, cz, r, n, R, c, meia, at) => { for (let k = 0; k < n; k++) { const y = meia ? k / n : 1 - 2 * (k + .5) / n, s = sqrt(max(0, 1 - y * y)), a = k * 2.39996; o.push([cx + cos(a) * s * r, cy + y * r * (meia ? 1.05 : 1), cz + sin(a) * s * r * (meia ? .7 : 1), R, c, at, 2]); } };
  const I = () => { const o = [], gente = (x, y, z, e, c, at) => { esfera(o, x, y + .2 * e, z, .155 * e, Math.round(150 * e), .036 * (.55 + .45 * e), c, 0, at); esfera(o, x, y - .27 * e, z, .27 * e, Math.round(230 * e), .038 * (.55 + .45 * e), c, 1, at); };
    gente(0, .02, .12, 1.15, AM, 0); const cor = [VM, VD, AZ, LA, VD, AZ];
    for (let k = 0; k < 6; k++) { const a = k / 6 * 2 * PI + PI / 6, x = cos(a) * .92, y = sin(a) * .74, z = sin(a * 2) * .22 - .12; gente(x, y, z, .5, cor[k], .35 + k * .06); for (let t = .36; t < .78; t += .055) o.push([x * t, y * t + .02, z * t, .019, AM, .25, 2]); }
    return o; };
  const S = () => { const o = [], p = .083; [[23, 4], [17, 4], [11, 4], [5, 4]].forEach(([n, h], i) => { const y0 = -.74 + i * h * p, c = esc(VD, .74 + i * .15), acima = [17, 11, 5, 0][i]; for (let l = 0; l < h; l++) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const borda = a === 0 || b === 0 || a === n - 1 || b === n - 1, m = (n - acima) / 2, topo = l === h - 1 && (a < m + 1 || b < m + 1 || a >= n - m - 1 || b >= n - m - 1); if (borda || topo) o.push([(a - (n - 1) / 2) * p * .98, y0 + l * p, (b - (n - 1) / 2) * p * .98, .045, c, i * .2 + l * .04, 0]); } });
    return o; };
  const C = () => { const o = [], p = .074; for (let a = 0; a < 19; a++) for (let b = 0; b < 25; b++) { const borda = a < 1 || a > 17 || b < 1 || b > 23; for (const z of borda ? [0, -.07] : [0]) o.push([(a - 9) * p, (b - 12) * p - .06, z, .041, borda ? AZ : BR, b / 60, 0]); }
    for (let a = -4; a <= 4; a++) for (let l = 0; l < 3; l++) if (l < 2 || abs(a) < 2) for (const z of [.06, .12]) o.push([a * .055, .8 + l * .058, z, .033, AE, .45, 0]);
    [.46, .1, -.26, -.62].forEach((y, i) => { const at = .3 + i * .2; [[-.13, .02], [-.095, -.025], [-.06, -.07], [-.02, -.03], [.015, .015], [.05, .06], [.085, .105], [.12, .15]].forEach(([x, dy]) => o.push([-.36 + x, y + dy, .085, .034, VD, at, 3])); for (let x = -.1; x < .56; x += .052) { o.push([x, y + .05, .07, .026, AZ, at, 0]); if (x < .34) o.push([x, y - .05, .07, .022, esc(AZ, 1.3), at, 0]); } });
    return o; };
  const FORMAS = [D(), I(), S(), C()], N = max(...FORMAS.map(f => f.length)), TIPO = [], sem = [];
  let s = 7; const ale = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) sem.push([ale() - .5, ale() - .5, ale() - .5, ale()]);
  /* ordena por altura para a troca parecer reorganização; sobras ficam escondidas dentro das outras */
  const DADOS = FORMAS.map(f => { const g = [...f]; for (let i = 0; g.length < N; i++) g.push([...f[(i * 7) % f.length].slice(0, 3), .004, ...f[(i * 7) % f.length].slice(4)]); return g.sort((a, b) => a[1] - b[1] || a[0] - b[0]); });
  const GIRO = [[-.42, .1], [0, 0], [.6, .42], [-.38, .1]], ESC = [.98, 1.04, .76, .98];
  const VS = 'attribute vec4 p;attribute vec3 c;uniform vec2 g,tam;uniform float e;varying vec3 k;varying float z;void main(){float a=cos(g.x),b=sin(g.x),d=cos(g.y),f=sin(g.y);vec3 q=vec3(p.x*a+p.z*b,p.y,-p.x*b+p.z*a);q=vec3(q.x,q.y*d-q.z*f,q.y*f+q.z*d);float w=5.-q.z;gl_Position=vec4(q.x*e*5./w*tam.y/tam.x,q.y*e*5./w,-q.z*.3,1.);gl_PointSize=p.w*e*5./w*tam.y;k=c;z=q.z;}';
  const FS = 'precision mediump float;varying vec3 k;varying float z;void main(){vec2 u=gl_PointCoord*2.-1.;u.y=-u.y;float r=dot(u,u);if(r>1.)discard;vec3 n=vec3(u,sqrt(1.-r)),l=normalize(vec3(-.45,.75,.6));float d=max(dot(n,l),0.),s=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),42.);vec3 o=k*(.42+.7*d)+s*.4;o*=.86+.14*smoothstep(-1.,.9,z);gl_FragColor=vec4(o,1.);}';
  class Forma {
    constructor(cv, i = 0) {
      this.cv = cv; const gl = this.gl = cv.getContext('webgl', { alpha: true, antialias: true }); if (!gl) { cv.parentElement.classList.add('sem3d'); return; }
      const pr = gl.createProgram(); for (const [t, x] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, x); gl.compileShader(h); gl.attachShader(pr, h); } gl.linkProgram(pr); gl.useProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); cv.parentElement.classList.add('sem3d'); return; }
      this.u = {}; for (const k of ['g', 'tam', 'e']) this.u[k] = gl.getUniformLocation(pr, k);
      this.buf = new Float32Array(N * 7); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, this.buf, gl.DYNAMIC_DRAW); for (const [n, t, o] of [['p', 4, 0], ['c', 3, 16]]) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, t, gl.FLOAT, false, 28, o); } gl.enable(gl.DEPTH_TEST);
      this.de = Float32Array.from(DADOS[i].flatMap(d => [d[0], d[1], d[2], d[3], ...d[4]])); this.i = i; this.T = 9; this.t = 0; this.g = [...GIRO[i]]; this.m = [0, 0]; this.e = ESC[i]; this.mede(); this.passo(0);
      addEventListener('resize', () => { this.mede(); this.passo(0); }); addEventListener('pointermove', e => { this.m = [(e.clientX / innerWidth - .5) * .5, (e.clientY / innerHeight - .5) * .25]; }, { passive: true });
      if (!calmo) { let ant = 0; const f = ms => { if (!this.ve) return; const dt = ant ? min(.05, (ms - ant) / 1000) : .016; ant = ms; this.passo(dt); requestAnimationFrame(f); }; new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !this.ve) { this.ve = true; ant = 0; requestAnimationFrame(f); } this.ve = v; }).observe(cv); }
    }
    mede() { const r = this.cv.getBoundingClientRect(), d = min(3, max(2, devicePixelRatio || 1)); this.L = this.cv.width = max(2, r.width * d); this.H = this.cv.height = max(2, r.height * d); this.gl.viewport(0, 0, this.L, this.H); }
    vai(i) { if (!this.gl || i === this.i) return; this.de = this.buf.slice(); this.i = i; this.T = calmo ? 9 : 0; if (calmo) { this.g = [...GIRO[i]]; this.e = ESC[i]; this.passo(0); } }
    passo(dt) {
      const { gl, buf, de, i } = this, f = DADOS[i]; this.t += dt; this.T += dt; const t = this.t, T = this.T;
      for (let n = 0; n < N; n++) { const a = f[n], o = n * 7, tp = a[6]; let k = min(1, max(0, (T - a[5] * .55 - (tp === 1 ? .75 : 0)) / (tp === 1 ? .28 : .85))); const v = k; k = k * k * (3 - 2 * k); const ar = sin(v * PI) * (tp === 1 ? 0 : .42), q = sem[n];
        let x = a[0], y = a[1], z = a[2], r = a[3];
        if (tp === 1 && v < 1) { x += .5 * (1 - v) * 2.2; y += .42 * (1 - v) * 2.2; z += .76 * (1 - v) * 2.2; r *= v > 0 ? 1 : 0; buf[o] = x; buf[o + 1] = y; buf[o + 2] = z; buf[o + 3] = r; for (let c = 0; c < 3; c++) buf[o + 4 + c] = a[4][c]; continue; }
        if (tp === 2 && !calmo) r *= 1 + .24 * max(0, sin(sqrt(x * x + y * y) * 6 - t * 3.4)) ** 3;
        if (i === 0 && T > 1.25 && T < 2.4) { const h = sin((T - 1.25) * 26 - sqrt(x * x + y * y) * 5) * Math.exp(-(T - 1.25) * 4.5) * .05; z += h; }
        if (tp === 3 && !calmo) { const h = (t * .28 - a[5] * .9) % 1; if (h > 0 && h < .12) r *= 1 + .5 * sin(h / .12 * PI); }
        buf[o] = de[o] + (x - de[o]) * k + q[0] * ar; buf[o + 1] = de[o + 1] + (y - de[o + 1]) * k + q[1] * ar; buf[o + 2] = de[o + 2] + (z - de[o + 2]) * k + q[2] * ar; buf[o + 3] = de[o + 3] + (r - de[o + 3]) * k; for (let c = 0; c < 3; c++) buf[o + 4 + c] = de[o + 4 + c] + (a[4][c] - de[o + 4 + c]) * k; }
      const kk = min(1, dt * 3.5), bal = calmo ? 0 : sin(t * .55) * (i === 2 ? .3 : i === 1 ? .22 : .16); this.g[0] += (GIRO[i][0] + bal + this.m[0] - this.g[0]) * kk; this.g[1] += (GIRO[i][1] + this.m[1] - this.g[1]) * kk; this.e += (ESC[i] - this.e) * kk;
      const larg = min(1, this.L / this.H / 1.08); gl.bufferSubData(gl.ARRAY_BUFFER, 0, buf); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform2f(this.u.g, ...this.g); gl.uniform2f(this.u.tam, this.L, this.H); gl.uniform1f(this.u.e, this.e * .86 * larg); gl.drawArrays(gl.POINTS, 0, N);
    }
  }
  const caixa = document.querySelector('.forma');
  if (caixa) {
    const f = window.formaInicio = new Forma(caixa.querySelector('canvas')), bs = [...document.querySelectorAll('.perfis button')]; let mao = false, n = 0;
    const troca = i => { n = i; f.vai(i); bs.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-pressed', i === j); }); }; troca(0);
    bs.forEach((b, i) => { b.addEventListener('click', () => { mao = true; troca(i); }); b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { mao = true; troca(i); } }); });
    caixa.addEventListener('click', () => { mao = true; troca((n + 1) % 4); });
    if (!calmo) setInterval(() => { if (!mao && f.ve && !document.hidden) troca((n + 1) % 4); }, 5200);
  }
  /* resultado: aparece o símbolo do perfil predominante (em empate, alterna entre os empatados) */
  const res = document.querySelector('.forma-res');
  if (res) { let r = []; try { r = JSON.parse(localStorage.getItem('disc_respostas') || '[]'); } catch {} const c = ['D', 'I', 'S', 'C'].map(k => r.filter(x => x === k).length), m = max(...c); if (!m) res.hidden = true; else { const e = [0, 1, 2, 3].filter(k => c[k] === m), f = window.formaRes = new Forma(res, e[0]); let k = 0; if (e.length > 1 && !calmo) setInterval(() => f.vai(e[++k % e.length]), 4500); } }
  /* links do topo: levam até o cartão e o destacam */
  const destaca = h => { const a = /^#(teste|curriculo-card)$/.test(h) && document.querySelector(h); if (!a) return; a.classList.add('alvo'); setTimeout(() => a.classList.remove('alvo'), 2600); };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) destaca(a.getAttribute('href')); }); addEventListener('load', () => destaca(location.hash));
})();

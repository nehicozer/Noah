// Movimento do site: abas com portas, símbolo com volume e pilhas de telas.
{
const parado = matchMedia('(prefers-reduced-motion: reduce)');
const trilho = 'cubic-bezier(.2,.9,.2,1)';
let pausado = false;
try { pausado = localStorage.getItem('noah-parado') === 'sim'; } catch {}
const quieto = () => parado.matches || pausado || document.hidden;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- Abas: cada parte do site é uma vista com endereço próprio ---------- */
const vistas = [...document.querySelectorAll('.vista')], links = [...document.querySelectorAll('header nav a')];
/* ---------- Sons: criados aqui mesmo, sem arquivos, bem baixos ---------- */
let audio;
function som(tipo) {
  try { if (localStorage.getItem('noah-som') === 'nao') return; } catch {}
  if (!navigator.userActivation?.hasBeenActive) return;   // só depois de um toque da pessoa
  try {
    audio ||= new AudioContext(); if (audio.state === 'suspended') audio.resume();
    const t = audio.currentTime + .005;
    const nota = (f, ate, dura, vol, quando = 0) => {
      const o = audio.createOscillator(), g = audio.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(f, t + quando); o.frequency.exponentialRampToValueAtTime(ate, t + quando + dura);
      g.gain.setValueAtTime(.0001, t + quando); g.gain.exponentialRampToValueAtTime(vol, t + quando + .008); g.gain.exponentialRampToValueAtTime(.0001, t + quando + dura);
      o.connect(g).connect(audio.destination); o.start(t + quando); o.stop(t + quando + dura + .02);
    };
    if (tipo === 'toque') nota(620, 520, .07, .016);
    if (tipo === 'encaixe') { nota(190, 120, .11, .035); nota(760, 700, .06, .010, .012); }
    if (tipo === 'tela') {   // um sopro curto e o encaixe das duas metades
      const n = audio.sampleRate * .3 | 0, b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      const f = audio.createBiquadFilter(), g = audio.createGain(), r = audio.createBufferSource(); r.buffer = b; f.type = 'bandpass'; f.Q.value = .8;
      f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(1500, t + .26);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.014, t + .16); g.gain.exponentialRampToValueAtTime(.0001, t + .3);
      r.connect(f).connect(g).connect(audio.destination); r.start(t); nota(180, 120, .12, .028, .27);
    }
  } catch {}
}
const guia = document.querySelector('.guia'), portas = document.querySelector('.portas');
const [dir, esq] = portas.children, [meiaD, meiaE] = portas.querySelectorAll('.meia'), rolagem = {};
let onde = '', alvo = null, trocando = false;
const separar = endereco => {
  const nome = endereco.replace(/^#/, '').replace('/', '-');
  const vista = vistas.find(x => nome === x.id || nome.startsWith(x.id + '-')) || vistas[0], s = nome.slice(vista.id.length + 1);
  return { vista, sub: vista.querySelector(`.painel[data-sub="${CSS.escape(s)}"]`) ? s : '' };
};
function moverGuia() {
  const a = links.find(l => l.hasAttribute('aria-current')); guia.style.opacity = a ? 1 : 0; if (!a) return;
  guia.style.transform = `translateX(${a.offsetLeft}px)`; guia.style.width = a.offsetWidth + 'px';
}
const esticar = vista => { if (parado.matches) return; for (const t of vista.querySelectorAll('.estica')) { t.classList.remove('vai'); void t.offsetWidth; [...t.children].forEach((s, i) => s.style.setProperty('--n', i)); t.classList.add('vai'); } };
const chegar = partes => partes.forEach((e, i) => {
  e.classList.remove('chega'); void e.offsetWidth; e.style.setProperty('--i', i); e.classList.add('chega');
  e.addEventListener('animationend', () => e.classList.remove('chega'), { once: true });
});
function mostrar({ vista, sub }, topo) {
  const outra = onde !== vista.id;
  if (onde && outra) rolagem[onde] = scrollY;
  onde = vista.id; document.body.dataset.vista = onde;
  for (const v of vistas) v.hidden = v !== vista;
  for (const l of links) l.dataset.aba === (vista.dataset.grupo || onde) ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current');
  for (const p of vista.querySelectorAll('.painel')) p.hidden = p.dataset.sub !== sub;
  for (const l of vista.querySelectorAll('.sub:not(.trilha) a')) separar(l.getAttribute('href')).sub === sub ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
  document.title = onde === 'inicio' ? MARCA : `${vista.dataset.nome} | ${MARCA}`;
  moverGuia();
  { const t = vista.querySelector('.trilha'), a = t?.querySelector('[aria-current]'); if (a) t.scrollLeft = a.offsetLeft - t.clientWidth / 2 + a.offsetWidth / 2; }
  delete document.body.dataset.ato;
  if (outra) scrollTo({ top: topo ? 0 : rolagem[onde] || 0, behavior: 'instant' });
  noTopo(); dispatchEvent(new Event('noah:aba'));
}
// movimento das portas: longe (abertas), solto (destravadas) e zero (fechadas)
const passos = () => { const d = (innerWidth + innerHeight) * .62, s = innerHeight * .07; return { longe: k => `translate(${-k * (s + d)}px,${k * (d - s)}px)`, solto: k => `translate(${-k * s}px,${-k * s}px)`, zero: () => 'translate(0,0)' }; };
const mover = (quais, duration, easing) => Promise.all([[esq, 1], [dir, -1], [meiaE, 1], [meiaD, -1]].map(([e, k]) => e.animate(quais.map(q => ({ transform: passos()[q](k) })), { duration, easing, fill: 'both' }).finished));
async function ir(destino, topo = true, foco = true) {
  const mesma = destino.vista.id === onde;
  const entrar = () => {
    mostrar(destino, topo); if (!mesma) esticar(destino.vista);
    if (parado.matches) return;
    const v = destino.vista;
    chegar(mesma ? [...v.querySelectorAll('.painel:not([hidden])')] : [...v.querySelectorAll('.cabeca,.sub,.precos,.mini,.painel:not([hidden]),.faixa.dupla>*')]);
  };
  if (mesma || parado.matches) { entrar(); som('toque'); }
  else {
    alvo = { destino, entrar }; if (trocando) return;
    trocando = true; portas.hidden = false; som('tela');
    await mover(['longe', 'zero'], 280, 'cubic-bezier(.5,0,.3,1)');
    alvo.entrar(); alvo = null;
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    trocando = false; const vez = {}; ir.vez = vez;
    await mover(['zero', 'solto', 'longe'], 520, 'cubic-bezier(.45,0,.25,1)');
    if (ir.vez === vez && !trocando) portas.hidden = true;
  }
  if (foco && !mesma) { const h = document.getElementById(onde).querySelector('h1,h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const h = a.getAttribute('href'), d = separar(h), aqui = document.querySelector('.vista:not([hidden]) .sub:not(.trilha) [aria-current]')?.getAttribute('href') || '#' + onde;
  if (h === aqui) { scrollTo({ top: 0 }); return; }
  if (d.vista.id !== onde) rolagem[onde] = scrollY;
  try { history.pushState(null, '', h); } catch {}
  ir(d);
});
history.scrollRestoration = 'manual';
addEventListener('popstate', () => ir(separar(location.hash), false));
addEventListener('hashchange', () => { const d = separar(location.hash); if (d.vista.id !== onde && !trocando) ir(d); });
// A barra do topo fica sempre presa; só muda de fundo quando a página desce.
const noTopo = () => document.body.classList.toggle('no-topo', scrollY < 30);
addEventListener('scroll', noTopo, { passive: true });
addEventListener('resize', moverGuia); addEventListener('noah:fonte', moverGuia);

/* ---------- Modo escuro e modo claro: fica guardado no aparelho ---------- */
{
  const raiz = document.documentElement, b = document.getElementById('modo'), cor = document.querySelector('meta[name=theme-color]');
  const mostrarModo = () => { const claro = raiz.dataset.modo === 'claro'; b.setAttribute('aria-label', claro ? 'Usar o modo escuro' : 'Usar o modo claro'); cor.content = claro ? '#f3f3f4' : '#0a0a0a'; };
  const trocar = () => { if (raiz.dataset.modo === 'claro') delete raiz.dataset.modo; else raiz.dataset.modo = 'claro'; try { localStorage.setItem('noah-modo', raiz.dataset.modo || 'escuro'); } catch {} mostrarModo(); };
  b.onclick = async () => {
    som('tela');
    if (!document.startViewTransition || quieto()) return trocar();
    // carrega a seda do outro modo antes, para o círculo não abrir vazio
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const seda = new Image(); seda.src = `img/seda-${raiz.dataset.modo === 'claro' ? 'escura' : 'clara'}.webp`; await Promise.race([seda.decode().catch(() => {}), new Promise(f => setTimeout(f, 300))]);
    raiz.classList.add('trocando-modo'); const v = document.startViewTransition(trocar);
    v.ready.then(() => raiz.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.5,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    v.finished.finally(() => raiz.classList.remove('trocando-modo'));
  };
  mostrarModo();
}

/* ---------- Símbolo com volume ----------
   Desenha as duas peças com lateral, luz e sombra. Puxar separa; soltar encaixa. */
const arco = [0, 1, 2, 3, 4, 5, 6].map(i => { const a = -Math.PI / 2 - i * Math.PI / 12; return [74 + 22 * Math.cos(a), 114 + 22 * Math.sin(a)]; });
// contorno de uma metade; a outra é a mesma, girada. Cada metade tem uma cor só: a viva fica na direita
const contorno = [[0, 0], [92, 92], ...arco, [52, 148], [0, 200]];
const pecas = [-1, 1].map(k => ({ k, cor: k < 0 ? 'esq' : 'dir', p: contorno.map(([x, y]) => k < 0 ? [x - 80, y - 100] : [80 - x, 100 - y]) }));
const rgb = c => { const n = parseInt(c.trim().slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const tom = (c, f) => `rgb(${c.map((v, i) => Math.round(f < 0 ? v * (1 + f) - [20, 20, 26][i] * f : v + (255 - v) * f)).join()})`;
let nasceu = Infinity;          // o balanço da logo começa quando a página abre, na mesma pose da logo do carregamento
let aberto = false;             // vira true quando o carregamento abre as portas
let saida = 0;                 // quanto a abertura já rolou, de 0 a 1: as peças se afastam
const giro = { x: 0, y: 0 };   // inclinação pedida pelo mouse ou pelo aparelho, de -1 a 1
/* Motor da logo: malha com quinas arredondadas, quinas polidas, faces lisas e sombra suave, na placa de vídeo.
   Sem WebGL, devolve null e vale o desenho simples de simbolo(). */
const FUNDO = 34, QUINA = 3.6;
function malhaDaLogo() {
  const arcoFino = Array.from({ length: 25 }, (_, i) => { const a = -Math.PI / 2 - i * Math.PI / 48; return [74 + 22 * Math.cos(a), 114 + 22 * Math.sin(a)]; });
  const p = [[0, 0], [92, 92], ...arcoFino, [52, 148], [0, 200]].map(([x, y]) => [x - 80, y - 100]), n = p.length, v = [];
  const lado = p.map((a, i) => { const b = p[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; });
  // em cada ponto: para onde a quina recua, e a direção da luz (contínua na curva, quebrada nos cantos)
  const canto = p.map((_, i) => { const a = lado[(i + n - 1) % n], b = lado[i], d = a[0] * b[0] + a[1] * b[1], m = [(a[0] + b[0]) / (1 + d), (a[1] + b[1]) / (1 + d)], l = Math.hypot(...m); return { m, suave: d > .95 ? [m[0] / l, m[1] / l] : null }; });
  const perfil = [], voltas = 6;
  for (let j = 0; j <= voltas; j++) { const a = j / voltas * Math.PI / 2; perfil.push([QUINA * (1 - Math.sin(a)), -QUINA * (1 - Math.cos(a)), Math.sin(a), Math.cos(a)]); }
  for (let j = voltas; j >= 0; j--) { const a = j / voltas * Math.PI / 2; perfil.push([QUINA * (1 - Math.sin(a)), -FUNDO + QUINA * (1 - Math.cos(a)), Math.sin(a), -Math.cos(a)]); }
  const ponto = (i, normal, [d, z, h, w]) => [p[i][0] - canto[i].m[0] * d, p[i][1] - canto[i].m[1] * d, z, normal[0] * h, normal[1] * h, w];
  for (let i = 0; i < n; i++) {
    const k = (i + 1) % n, ni = canto[i].suave || lado[i], nk = canto[k].suave || lado[i];
    for (let j = 0; j < perfil.length - 1; j++) { const a = ponto(i, ni, perfil[j]), b = ponto(k, nk, perfil[j]), c = ponto(i, ni, perfil[j + 1]), d = ponto(k, nk, perfil[j + 1]); v.push(...a, ...b, ...c, ...b, ...d, ...c); }
  }
  for (const f of [perfil[0], perfil.at(-1)]) for (let i = 1; i < n - 1; i++) v.push(...ponto(0, [0, 0], f), ...ponto(i, [0, 0], f), ...ponto(i + 1, [0, 0], f));
  return new Float32Array(v);
}
function motorDaLogo(tela) {
  const gl = tela.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const comum = `precision highp float;
    uniform float vao;
    float seg(vec2 p,vec2 a,vec2 b,inout float s){vec2 e=b-a,w=p-a,d=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);
      bvec3 c=bvec3(p.y>=a.y,p.y<b.y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;return dot(d,d);}
    float peca(vec2 q){vec2 p=q+vec2(80.+vao,100.+vao);float s=1.,d=1e9;
      d=min(d,seg(p,vec2(0.),vec2(92.),s));d=min(d,seg(p,vec2(92.),vec2(74.,92.),s));d=min(d,seg(p,vec2(74.,92.),vec2(63.,95.),s));
      d=min(d,seg(p,vec2(63.,95.),vec2(55.,103.),s));d=min(d,seg(p,vec2(55.,103.),vec2(52.,114.),s));d=min(d,seg(p,vec2(52.,114.),vec2(52.,148.),s));
      d=min(d,seg(p,vec2(52.,148.),vec2(0.,200.),s));d=min(d,seg(p,vec2(0.,200.),vec2(0.),s));return s*sqrt(d);}`;
  const vertice = `precision highp float;attribute vec3 pos,nor;uniform mat3 gira;uniform vec2 escala;uniform float lado,vao;varying vec3 P,N;varying vec2 q;varying float nz,prof;
    void main(){vec3 o=lado>1.5?pos:vec3((pos.xy-vao)*lado,pos.z);q=o.xy;nz=nor.z;prof=-pos.z/34.;P=gira*o;N=gira*vec3(nor.xy*lado,nor.z);
      float d=760.-P.z;gl_Position=vec4(P.x*escala.x,-P.y*escala.y,(2.5333*d-1625.33)/760.,d/760.);}`;
  const peca = comum + `uniform vec3 cor;uniform float lado,metal;varying vec3 P,N;varying vec2 q;varying float nz,prof;
    float caixa(vec3 r,vec3 d,vec3 u,vec2 t,float b){vec3 v=cross(d,u);float f=dot(r,d);if(f<=0.)return 0.;vec2 c=abs(vec2(dot(r,v),dot(r,u))/f)-t;return (1.-smoothstep(-b,b,c.x))*(1.-smoothstep(-b,b,c.y));}
    vec3 estudio(vec3 r){vec3 c=mix(vec3(.012),vec3(.13,.13,.14),smoothstep(.55,-.9,r.y));
      c+=vec3(1.)*2.6*caixa(r,normalize(vec3(-.5,-.62,.6)),normalize(vec3(.35,-.75,-.5)),vec2(.42,.2),.12);
      c+=vec3(.95,.97,1.)*1.7*caixa(r,normalize(vec3(.92,-.12,.36)),normalize(vec3(.1,-1.,-.1)),vec2(.13,.8),.1);
      c+=vec3(.8,.82,.88)*.8*caixa(r,normalize(vec3(-.25,.9,.35)),normalize(vec3(0.,.35,-.9)),vec2(.7,.14),.14);
      c+=vec3(.9)*.5*caixa(r,normalize(vec3(.12,-.1,1.)),normalize(vec3(.25,-1.,0.)),vec2(.05,.9),.09);return c;}
    void main(){vec3 n=normalize(N),v=normalize(vec3(0.,0.,760.)-P),r=reflect(-v,n);
      float chave=max(dot(n,normalize(vec3(-.42,-.62,.66))),0.),cheia=max(dot(n,normalize(vec3(.85,.05,.5))),0.),ceu=.5-.5*n.y;
      float perto=nz>.97?30.:peca(-q*lado);
      float sombra=mix(.42,1.,smoothstep(-2.,30.,perto));sombra=mix(sombra,1.,smoothstep(.5,.98,normalize(N).z));
      vec3 luz=mix(vec3(.07),vec3(.26,.27,.3),ceu)+vec3(1.,.985,.96)*chave*.76+vec3(.7,.75,.9)*cheia*.28;
      float fr=.045+.75*pow(1.-max(dot(n,v),0.),5.),frente=smoothstep(.9,.999,abs(nz)),fundo=smoothstep(0.,1.,prof);
      vec3 c=metal>.5?cor*luz*sombra+estudio(r)*(.05+.8*pow(1.-max(dot(n,v),0.),4.)+.3*(1.-frente))*mix(.4,1.,sombra)
        :cor*luz*sombra*mix(mix(1.,.62,fundo),mix(1.06,.92,smoothstep(-110.,110.,q.y)),frente)+estudio(r)*(fr*.6+.05*(1.-frente))*mix(.5,1.,sombra);
      c=pow(clamp(c,0.,1.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`;
  const chao = comum + `varying vec2 q;uniform float forca;void main(){vec2 p=q-vec2(24.,32.);float d=min(peca(p),peca(-p));
      float a=.5*(1.-smoothstep(-20.,34.,d))+.12*(1.-smoothstep(0.,80.,d));a*=forca;gl_FragColor=vec4(vec3(0.)*a,a);}`;
  const programa = f => {
    const p = gl.createProgram();
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, vertice], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(tipo); gl.shaderSource(x, fonte); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) console.warn(gl.getShaderInfoLog(x)); gl.attachShader(p, x); }
    gl.bindAttribLocation(p, 0, 'pos'); gl.bindAttribLocation(p, 1, 'nor'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    return { p, u: Object.fromEntries(['gira', 'escala', 'lado', 'vao', 'cor', 'metal', 'forca'].map(n => [n, gl.getUniformLocation(p, n)])) };
  };
  const pPeca = programa(peca), pChao = programa(chao);
  if (!pPeca || !pChao) return null;
  const malha = malhaDaLogo(), Z = -96, X = 250, parede = [-X, -X, X, -X, -X, X, X, -X, X, X, -X, X];
  const dados = new Float32Array(malha.length + 36); dados.set(malha);
  for (let i = 0; i < 6; i++) dados.set([parede[i * 2], parede[i * 2 + 1], Z, 0, 0, 1], malha.length + i * 6);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  const linear = c => c.map(v => Math.pow(v / 255, 2.2)), total = malha.length / 6;
  return {
    vivo: () => !gl.isContextLost(),
    desenhar(sa, ca, sb, cb, vao, e, larg, alt, cores, sombra) {
      gl.viewport(0, 0, tela.width, tela.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const m = [ca, sa * sb, -sa * cb, 0, cb, sb, sa, -ca * sb, ca * cb], esc = [e * 2 / larg, e * 2 / alt];
      const usar = (x, lado) => { gl.useProgram(x.p); gl.uniformMatrix3fv(x.u.gira, false, m); gl.uniform2fv(x.u.escala, esc); gl.uniform1f(x.u.vao, vao); gl.uniform1f(x.u.lado, lado); };
      gl.disable(gl.DEPTH_TEST); usar(pChao, 2); gl.uniform1f(pChao.u.forca, sombra); gl.drawArrays(gl.TRIANGLES, total, 6);
      gl.enable(gl.DEPTH_TEST);
      // a malha é a metade esquerda; girada meia volta, vira a direita
      for (const [giroPeca, cor] of [[1, cores.negra], [-1, cores.dir]]) { usar(pPeca, giroPeca); gl.uniform1f(pPeca.u.metal, giroPeca > 0 ? 1 : 0); gl.uniform3fv(pPeca.u.cor, linear(cor)); gl.drawArrays(gl.TRIANGLES, 0, total); }
    }
  };
}
function simbolo(tela) {
  const c = tela.getContext('2d'), area = tela.parentElement, botao = area.querySelector('.toque'), parede = area.classList.contains('heroi');
  let nitida = document.createElement('canvas'), motor = null, nitidez = 0, media = 16, contados = 0, antes = 0, decidido = false, quieto = false;
  nitida.className = 'nitida'; nitida.setAttribute('aria-hidden', 'true');
  // só prepara a placa de vídeo quando esta logo aparece pela primeira vez
  let preparada = false;
  const preparar = () => { if (preparada) return; preparada = true; try { motor = motorDaLogo(nitida); } catch {} if (motor) { tela.after(nitida); medir(); } };
  nitida.addEventListener('webglcontextlost', () => { motor = null; nitida.remove(); desenhar(performance.now()); });
  const poeira = Array.from({ length: parede ? 170 : 70 }, () => [Math.random(), Math.random(), Math.random(), Math.random()]);
  let corPo = '#eef0f6', sombraLogo = 1, W, H, cx, cy, e, cores, visivel = false, ultimo = 0, puxando = null, rodando = 0;
  let proximo = 0, sozinho = false;   // de tempos em tempos as metades se soltam e se encaixam sem ninguém tocar
  let rx = parede ? .05 : 0, ry = parede ? .14 : 0, vx = 0, vy = 0, vao = parado.matches || parede ? 0 : 70, vv = 0;
  const lerCores = () => { const s = getComputedStyle(document.documentElement); cores = Object.fromEntries(['abre', 'esq', 'dir', 'negra', 'po'].map(n => [n, rgb(s.getPropertyValue('--' + n))])); corPo = `rgb(${cores.po})`; sombraLogo = +s.getPropertyValue('--sombra-logo') || 1; };
  function medir() {
    const r = area.getBoundingClientRect(), b = botao.getBoundingClientRect(), q = Math.min(devicePixelRatio || 1, 2);
    if (!r.width) return;
    W = r.width; H = r.height; tela.width = W * q; tela.height = H * q; c.setTransform(q, 0, 0, q, 0, 0);
    cx = b.left - r.left + b.width / 2; cy = b.top - r.top + b.height / 2; e = b.height / 212;
    if (motor) { // desenha maior do que aparece e reduz: é isso que deixa as bordas lisas, mesmo em tela comum
      nitidez ||= limitar((devicePixelRatio || 1) * 2, 2, 3); const l = Math.round(500 * e), a = Math.round(570 * e);
      nitida.width = l * nitidez; nitida.height = a * nitidez; nitida.style.cssText = `width:${l}px;height:${a}px;left:${cx - l / 2}px;top:${cy - a / 2}px`;
    }
    desenhar(performance.now());
  }
  function desenhar(t) {
    if (!W) return;
    const vida = parado.matches ? 0 : 1; t = pausado ? 0 : Math.max(0, t - nasceu); const a = -.34 + ry + Math.sin(t / 1900) * .3 * vida, b = .2 + rx + Math.sin(t / 2600) * .11 * vida;
    const sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), F = 760;
    const girar = (x, y, z) => { const x1 = x * ca + z * sa, z1 = z * ca - x * sa; return [x1, y * cb - z1 * sb, z1 * cb + y * sb]; };
    const ver = (x, y, z) => { const [X, Y, Z] = girar(x, y, z), s = F / (F - Z); return [cx + X * s * e, cy + Y * s * e, Z]; };
    const forma = pts => { c.beginPath(); for (const p of pts) c.lineTo(p[0], p[1]); c.closePath(); };
    c.clearRect(0, 0, W, H);
    for (const [x, y, z, v] of poeira) { // glitter solto no ar: some e brilha
      const pisca = vida ? Math.pow(.5 + .5 * Math.sin(t / 1000 * (.5 + v) + x * 50), 6) : .35, tam = .5 + z * 1.1;
      c.globalAlpha = pisca * (.25 + z * .65); c.fillStyle = corPo;
      c.fillRect((x + ry * z * .05 + 1) % 1 * W, (y - t / 1e5 * (.4 + z) % 1 + 1) % 1 * H, tam, tam);
    }
    c.globalAlpha = 1;
    const g = Math.max(0, vao) + (1 + Math.sin(t / 1700)) * 1.4 * vida, fundo = FUNDO;
    if (motor) return motor.desenhar(sa, ca, sb, cb, g, e, nitida.width / nitidez, nitida.height / nitidez, cores, sombraLogo);
    const partes = pecas.map(m => ({ ...m, p: m.p.map(([x, y]) => [x + m.k * g, y + m.k * g]) }));
    c.fillStyle = 'rgba(0,0,0,.26)'; c.beginPath();
    for (const m of partes) m.p.forEach(([x, y], i) => { const q = ver(x + 26, y + 34, -96); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); });
    c.fill();
    const lados = [];
    for (const m of partes) for (let i = 0; i < m.p.length; i++) {
      const p = m.p[i], q = m.p[(i + 1) % m.p.length], dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1;
      const N = girar(dy / n, -dx / n, 0), M = girar((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, -fundo / 2);
      if (N[0] * -M[0] + N[1] * -M[1] + N[2] * (F - M[2]) <= 0) continue;
      const luz = N[0] * -.55 + N[1] * -.8 + N[2] * .25;
      lados.push({ z: M[2], cor: tom(cores[m.cor], -.52 + .3 * luz), p: [ver(...p, 0), ver(...q, 0), ver(...q, -fundo), ver(...p, -fundo)] });
    }
    lados.sort((p, q) => p.z - q.z);
    c.lineWidth = .8; c.lineJoin = 'round';
    for (const l of lados) { c.fillStyle = c.strokeStyle = l.cor; forma(l.p); c.fill(); c.stroke(); }
    for (const m of partes) { c.fillStyle = c.strokeStyle = tom(cores[m.cor], limitar((-a - .34 - b + .2) * .16, -.1, .1)); forma(m.p.map(p => ver(...p, 0))); c.fill(); c.stroke(); }
  }
  function passo(t) {
    rodando = 0; if (!visivel || document.hidden) return;
    const dt = Math.min(.033, (t - ultimo) / 1000 || .016);
    if (motor && !decidido && !pausado && t - ultimo < 200) {
      media += (Math.min(50, t - ultimo) - media) * .06;
      if (++contados > (media > 36 ? 18 : 60)) {
        if (media > 26) { // lento: tenta com menos pontos; se não ajudar, o limite é do aparelho e a nitidez volta
          const ajudou = !antes || media < antes * .85;
          if (!ajudou || nitidez === 1) { decidido = true; if (media > 45) { motor = null; nitida.remove(); } else if (!ajudou) { nitidez = 0; medir(); } }
          else { antes = media; nitidez = media > 36 ? 1 : Math.max(1, nitidez * .6); medir(); }
          contados = 0;
        } else if (contados > 400) decidido = true;
      }
    }
    ultimo = t;
    if (puxando) { sozinho = false; proximo = t + 5000; }
    proximo ||= t + 3200;
    if (t > proximo && saida < .1 && !pausado) { proximo = t + 5200; sozinho = true; vv = 640; vy += 1.6; }
    const ax = puxando ? puxando.y : giro.y * -.2, ay = puxando ? puxando.x : giro.x * .42;
    vx += ((ax - rx) * 70 - vx * 11) * dt; vy += ((ay - ry) * 70 - vy * 11) * dt; rx += vx * dt; ry += vy * dt;
    vv += (((puxando ? puxando.vao : parede ? saida * 95 : 0) - vao) * 190 - vv * (puxando ? 22 : 9)) * dt; vao += vv * dt;
    if (vao < 0) { // as peças batem e se encaixam
      if (vv < -90) { if (!sozinho) { if (!parede || saida < .1) som('encaixe'); navigator.userActivation?.hasBeenActive && navigator.vibrate?.(12); } vx += .5; vy -= .7; }
      vao = 0; vv = Math.abs(vv) > 60 ? -vv * .26 : 0;
    }
    if (!(pausado && quieto)) desenhar(t);
    quieto = !puxando && Math.abs(vv) + Math.abs(vx) + Math.abs(vy) + Math.abs(ax - rx) + Math.abs(ay - ry) + vao < .02;   // pausada e parada: nem redesenha
    rodando = requestAnimationFrame(passo);
  }
  const acordar = () => { if (aberto && visivel && !rodando && !parado.matches) { ultimo = performance.now(); rodando = requestAnimationFrame(passo); } };
  botao.onpointerdown = ev => { if (!parado.matches) { puxando = { x0: ev.clientX, y0: ev.clientY, x: ry, y: rx, vao: 7 }; botao.setPointerCapture(ev.pointerId); } };
  botao.onpointermove = ev => {
    if (!puxando) return;
    const dx = ev.clientX - puxando.x0, dy = ev.clientY - puxando.y0;
    puxando.x = limitar(dx / 260, -.75, .75); puxando.y = limitar(-dy / 420, -.4, .4); puxando.vao = 7 + Math.min(62, Math.hypot(dx, dy) * .42);
  };
  botao.onpointerup = botao.onpointercancel = () => { puxando = null; };
  botao.onclick = () => { if (vao < 14 && saida < .1) { sozinho = false; vv = 620; } };   // um toque, ou Enter, também separa e encaixa
  new IntersectionObserver(es => { visivel = es.at(-1).isIntersecting; if (visivel) preparar(); acordar(); }).observe(area);
  document.addEventListener('visibilitychange', acordar); addEventListener('noah:aberto', acordar);
  new ResizeObserver(medir).observe(area);
  new MutationObserver(() => { lerCores(); desenhar(performance.now()); }).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'data-modo'] });
  lerCores(); medir();
}
document.querySelectorAll('.cena').forEach(simbolo);

const visivel = e => { const r = e.getBoundingClientRect(), m = r.top + r.height / 2; return r.height > 0 && m > 0 && m < innerHeight; };
/* ---------- Pilhas de telas ---------- */
for (const mostra of document.querySelectorAll('.mostra')) {
  const pilha = mostra.querySelector('.pilha'), telas = [...pilha.children], escolha = mostra.querySelector('.escolha'), legenda = mostra.querySelector('.legenda');
  let frente = 0, inicio = null, espera = 0;
  const usar = n => {
    frente = (n + telas.length) % telas.length;
    // só as quatro da frente existem na página: as outras nem são baixadas até chegar a vez delas
    telas.forEach((f, i) => { const k = (i - frente + telas.length) % telas.length; f.style.setProperty('--k', Math.min(k, 3)); f.style.setProperty('--z', -k); f.hidden = k > 3; f.classList.toggle('fundo', k > 2); });
    [...escolha.children].forEach((b, i) => b.setAttribute('aria-pressed', i === frente));
    legenda.textContent = telas[frente].dataset.texto;
  };
  telas.forEach((f, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = f.dataset.nome; b.onclick = () => { usar(i); som('toque'); }; escolha.append(b);
  });
  legenda.setAttribute('aria-live', 'off');
  mostra.addEventListener('pointerdown', () => { espera = performance.now() + 12000; legenda.removeAttribute('aria-live'); });
  mostra.addEventListener('focusin', () => { espera = performance.now() + 12000; legenda.removeAttribute('aria-live'); });
  setInterval(() => { if (!pausado && !document.hidden && performance.now() > espera && visivel(pilha) && !pilha.querySelector('.espera:not([hidden])')) usar(frente + 1); }, 3400);
  pilha.onpointerdown = e => { inicio = e.clientX; };
  pilha.onpointerup = e => {
    if (inicio === null) return; som('toque');
    const d = e.clientX - inicio, f = telas.indexOf(e.target.closest('figure')); inicio = null;
    if (Math.abs(d) > 36) usar(frente + (d < 0 ? 1 : -1)); else usar(f === frente || f < 0 ? frente + 1 : f);
  };
  usar(0);
}

/* ---------- Inclinação: mouse no computador, movimento do aparelho no celular ---------- */
let pedido = 0;
function inclinar(x, y) {
  giro.x = limitar(x, -1, 1); giro.y = limitar(y, -1, 1);
  pedido ||= requestAnimationFrame(() => { pedido = 0; for (const p of document.querySelectorAll('.vista:not([hidden]) .pilha')) { p.style.setProperty('--rx', giro.x.toFixed(3)); p.style.setProperty('--ry', giro.y.toFixed(3)); } });
}
if (!parado.matches) {
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') inclinar(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }, { passive: true });
  let base = null;
  addEventListener('deviceorientation', e => {
    if (e.gamma === null || e.beta === null) return;
    base ||= { g: e.gamma, b: e.beta };
    base.g += (e.gamma - base.g) * .008; base.b += (e.beta - base.b) * .008;   // volta ao centro aos poucos
    inclinar((e.gamma - base.g) / 22, (e.beta - base.b) / 22);
  });
}
/* ---------- Atos do início: cada cena roda sozinha, em ciclo, enquanto está na tela ---------- */
const atos = [...document.querySelectorAll('[data-ato]')], heroi = document.querySelector('.heroi'), fala = heroi.querySelector('.fala');
const suave = t => 1 - (1 - t) ** 3, faixa = (T, de, dura) => limitar((T - de) / dura, 0, 1);
let largura = 0, cartas = [];
const pedido1 = document.querySelector('.pedido'), pedidos = [pedido1.textContent, 'Planejar a festa junina', 'Montar um plano de aula'];
function medirAtos() {
  largura = innerWidth;
  const p = pedido1;
  cartas = [...document.querySelectorAll('.cartas li')].map(e => ({ e, x: p.offsetLeft + p.offsetWidth / 2 - e.offsetLeft - e.offsetWidth / 2, y: p.offsetTop + p.offsetHeight / 2 - e.offsetTop - e.offsetHeight / 2 }));
}
const cenas = {
  // apresentação do Noah Play: cenas, textos e tempos ficam em filme.js
  play: criarFilme(document.querySelector('.a-play'), (f, n) => {
    f.T = quieto() ? f.meio(n) : f.inicio[n]; som('toque');
    if (quieto()) f.pintar(f.T); else { f.valendo = true; ligarCenas(); }
  }),
  // o pedido é escrito, vira oito cartas, cada IA trabalha na sua vez e as cartas voltam
  atlas: { dura: 11.4, texto: -1, letras: -1, foco: -1, pintar(T, t, volta) {
    const n = volta % pedidos.length, frase = pedidos[n], letras = Math.round(frase.length * faixa(T, .1, 1.1));
    if (n !== this.texto || letras !== this.letras) {
      const resto = document.createElement('span'); resto.style.opacity = 0; resto.textContent = frase.slice(letras);
      pedido1.replaceChildren(frase.slice(0, letras), resto);
      if (n !== this.texto) medirAtos();
      this.texto = n; this.letras = letras;
    }
    const anda = (T - 3.9) / .6, foco = anda >= 0 && anda < 9.4 ? Math.floor(anda) % 8 : -1;
    if (foco !== this.foco) { this.foco = foco; cartas.forEach(({ e }, i) => e.classList.toggle('foco', i === foco)); }
    cartas.forEach(({ e, x, y }, i) => {
      const q = T < 9.8 ? 1 - suave(faixa(T, 1.3 + i * .15, 1.2)) : faixa(T, 9.8 + (7 - i) * .05, .9) ** 3;
      const alto = i === foco ? Math.sin(anda % 1 * Math.PI) * 34 : 0;
      e.style.transform = q ? `translate3d(${x * q}px,${y * q}px,${Math.sin(q * Math.PI) * 190}px) rotateY(${q * -78}deg) rotate(${q * (i % 2 ? 12 : -12)}deg)` : `translate3d(0,${Math.sin(t * 1.5 + i * .8) * 2.5}px,${alto}px)`;
      e.style.opacity = q > .995 ? 0 : 1;
    });
  } }
};
let filme = 0, tempoAntes = 0;
function rodarCenas(t) {
  filme = 0; if (quieto()) return;
  const dt = limitar((t - tempoAntes) / 1000 || 0, 0, .05); tempoAntes = t; let alguma = false;
  if (largura !== innerWidth) medirAtos();
  for (const c of Object.values(cenas)) if (c.naTela) { alguma = true; if (c.valendo) c.T = (c.T || 0) + dt; c.pintar((c.T || 0) % c.dura, t / 1000, Math.floor((c.T || 0) / c.dura)); }
  if (alguma) filme = requestAnimationFrame(rodarCenas);
}
const ligarCenas = () => { if (!filme && !quieto()) { tempoAntes = performance.now(); filme = requestAnimationFrame(rodarCenas); } };
// aparelho com os efeitos de animação desligados: as telas passam sozinhas, como fotos
if (parado.matches) setInterval(() => { const f = cenas.play; if (pausado || document.hidden || !aberto || !f.naTela) return; f.T = f.fotos.find(x => x > f.ultimo + .01) ?? f.fotos[0]; f.pintar(f.T); }, 2400);
const olho = new IntersectionObserver(es => { for (const e of es) {
  const c = cenas[e.target.dataset.ato]; c.naTela = e.isIntersecting;
  if (e.intersectionRatio > .3 && aberto) c.valendo = true;      // começa quando dá para ver
  if (!e.isIntersecting) { c.valendo = false; if (c !== cenas.play) c.T = Math.floor((c.T || 0) / c.dura) * c.dura; }
} ligarCenas(); }, { threshold: [0, .15, .32, .6, .9] });
for (const a of atos) if (cenas[a.dataset.ato]) olho.observe(a);
document.addEventListener('visibilitychange', ligarCenas); addEventListener('noah:pausa', () => { if (pausado) { cenas.atlas.pintar(9.7, 0, 0); } ligarCenas(); });

function encenar() {
  if (onde !== 'inicio') return;
  saida = limitar(scrollY / (heroi.offsetHeight * .8), 0, 1);
  if (!parado.matches) { fala.style.transform = saida && saida < 1 ? `translateY(${scrollY * .38}px)` : ''; fala.style.opacity = 1 - saida * .85; }
  let sob = '';
  for (const a of atos) { const r = a.getBoundingClientRect(); if (r.top < 40 && r.bottom > 40) sob = a.dataset.ato; }
  if (sob) document.body.dataset.ato = sob; else delete document.body.dataset.ato;
}
let cena = 0;
const pedirCena = () => { cena ||= requestAnimationFrame(() => { cena = 0; encenar(); }); };
addEventListener('scroll', pedirCena, { passive: true });
addEventListener('resize', () => { largura = 0; pedirCena(); }); addEventListener('noah:aba', () => { largura = 0; pedirCena(); });
addEventListener('noah:fonte', () => { largura = 0; pedirCena(); });

/* ---------- De tempos em tempos uma onda passa pelo título ---------- */
setInterval(() => {
  if (quieto() || !aberto || trocando) return;
  for (const t of document.querySelectorAll('.vista:not([hidden]) .estica')) if (visivel(t)) {
    t.classList.remove('vai', 'onda'); [...t.children].forEach((s, i) => s.style.setProperty('--n', i)); void t.offsetWidth; t.classList.add('onda');
    setTimeout(() => t.classList.remove('onda'), 2000);
  }
}, 7000);

/* ---------- Segurar para espiar; sem ninguém tocar, a porta também se abre sozinha ---------- */
{
  const caixa = document.querySelector('.espiar'), b = caixa.querySelector('.segurar'), [folhaD, folhaE] = caixa.querySelectorAll('.folha'), [metadeD, metadeE] = caixa.querySelectorAll('.meia');
  let quer = 0, abre = 0, vel = 0, quadro = 0, antes = 0, desde = 0, solta = 0;
  const pintar = () => {
    const d = (caixa.clientWidth + caixa.clientHeight) * .5 * Math.max(0, abre), s = caixa.clientHeight * .06 * Math.min(1, Math.max(0, abre) * 4);
    metadeE.style.transform = folhaE.style.transform = `translate(${-s - d}px,${d - s}px)`; metadeD.style.transform = folhaD.style.transform = `translate(${s + d}px,${s - d}px)`;
  };
  const andar = t => {
    const dt = Math.min(.033, (t - antes) / 1000 || .016); antes = t;
    vel += ((quer - abre) * 60 - vel * 13) * dt; abre += vel * dt;
    if (abre < 0) { abre = 0; vel = 0; }
    const segue = Math.abs(quer - abre) > .001 || Math.abs(vel) > .01; if (!segue) { abre = quer; vel = 0; }
    pintar(); quadro = segue ? requestAnimationFrame(andar) : 0;
  };
  const ir = v => { quer = v; if (parado.matches) { abre = v; pintar(); } else if (!quadro) { antes = performance.now(); quadro = requestAnimationFrame(andar); } };
  let tocou = -1e5, passo = 0;
  setInterval(() => {
    if (quieto() || !visivel(caixa) || performance.now() - tocou < 7000) { passo = 0; return; }
    passo = passo % 8 + 1; if (passo === 2) ir(.8); if (passo === 6) ir(0);
  }, 1000);
  const abrir = () => { tocou = performance.now(); clearTimeout(solta); if (!quer) som('tela'); desde = performance.now(); ir(.8); };
  // um toque rápido também mostra: a porta fica aberta por pelo menos 1,6 s
  const fechar = () => { tocou = performance.now(); clearTimeout(solta); solta = setTimeout(() => ir(0), Math.max(0, 1600 - (performance.now() - desde))); };
  b.onpointerdown = e => { if (e.button) return; abrir(); };
  b.onpointerup = b.onpointercancel = b.onpointerleave = () => { if (quer) fechar(); };
  b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); abrir(); } };
  b.onkeyup = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fechar(); } };
  b.oncontextmenu = e => e.preventDefault();
}
/* ---------- Demonstrações: se ninguém mexe, elas se mostram sozinhas ---------- */
{
  let mexeu = -1e5;
  for (const id of ['tela', 'mesa']) for (const t of ['pointerdown', 'focusin', 'keydown']) document.getElementById(id).addEventListener(t, () => { mexeu = performance.now(); dispatchEvent(new CustomEvent('noah:mexeu', { detail: id })); });
  setInterval(() => {
    if (quieto() || !aberto || trocando || performance.now() - mexeu < 9000) return;
    for (const [id, alvo] of [['tela', 'grade'], ['mesa', 'roteador']]) if (visivel(document.getElementById(alvo))) dispatchEvent(new CustomEvent('noah:passo', { detail: id }));
  }, 1000);
  const b = document.getElementById('pausar');
  const mostrarPausa = () => { document.body.classList.toggle('pausado', pausado); b.textContent = pausado ? 'Ligar as animações' : 'Pausar as animações'; const f = document.querySelector('.filme-toca'); f.setAttribute('aria-label', b.textContent); f.onclick = () => b.click(); };
  b.hidden = parado.matches; mostrarPausa();
  b.onclick = () => { pausado = !pausado; try { localStorage.setItem('noah-parado', pausado ? 'sim' : 'nao'); } catch {} mostrarPausa(); dispatchEvent(new Event('noah:pausa')); };
}
/* ---------- Começo: a logo termina de se pintar, as metades batem e a página abre ---------- */
// Página recarregada (F5) ou atualizada por uma versão nova: volta para a mesma aba e a mesma altura.
// claude.hot só existe quando o site é visto dentro do Claude; lá a versão nova entra sem repetir o carregamento.
const quente = window.claude?.hot, lugar = () => ({ aba: '#' + onde + (document.querySelector('.vista:not([hidden]) .painel:not([hidden])')?.dataset.sub ? '-' + document.querySelector('.vista:not([hidden]) .painel:not([hidden])').dataset.sub : ''), y: Math.round(scrollY) });
let volta = null, atualizada = false;
try { volta = quente?.data?.aba ? quente.data : null; atualizada = !!volta; } catch {}
try { if (!volta && performance.getEntriesByType('navigation')[0]?.type === 'reload') volta = JSON.parse(sessionStorage.getItem('noah-lugar')); } catch {}
window.lugarAgora = lugar;   // o guardador dos campos, no fim do index.html, leva isto junto
try { quente?.snapshot(lugar); } catch {}
addEventListener('pagehide', () => { try { sessionStorage.setItem('noah-lugar', JSON.stringify(lugar())); } catch {} });
const aplicar = () => {
  mostrar(separar(volta?.aba || location.hash), true);
  // as imagens têm tamanho reservado, então a altura já é a certa
  if (volta?.y) { const descer = () => scrollTo({ top: volta.y, behavior: 'instant' }); descer(); requestAnimationFrame(descer); }
  if (atualizada) portas.style.visibility = 'hidden';
};
aplicar();
try { quente?.ready?.(d => { if (!volta && d?.aba) { volta = d; atualizada = !aberto; aplicar(); } }); } catch {}
carga.partes.programa = 1;
carga.fim.then(async () => {
  const metades = [meiaE, meiaD], palco = portas.querySelector('.palco'), luz = palco.querySelector('.luz'), anda = !parado.matches && !atualizada;
  if (anda) { // as metades se encaixam: pegam impulso, batem e a luz azul abre atrás
    await Promise.all(metades.map((m, i) => { const k = i ? 1 : -1, de = getComputedStyle(m).transform, h = palco.clientHeight || m.clientHeight; return m.animate([{ transform: de, easing: 'ease-out' }, { transform: `translate(${k * h * .15}px,${k * h * .12}px)`, offset: .45, easing: 'cubic-bezier(.7,0,.9,.6)' }, { transform: 'none' }], { duration: 330, fill: 'both' }).finished; }));
    luz.style.animation = 'none'; luz.animate([{ opacity: .72, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1.3)', offset: .3 }, { opacity: .5, transform: 'scale(1.1)' }], { duration: 420, easing: 'ease-out', fill: 'both' });
    await Promise.all(metades.map(m => m.animate([{ transform: 'none' }, { transform: 'scale(1.05)' }, { transform: 'none' }], { duration: 230, easing: 'ease-out' }).finished));
  }
  const casa = onde === 'inicio' && !trocando && scrollY < 40, alvoLogo = document.querySelector('.heroi .toque').getBoundingClientRect(), soltas = [];
  nasceu = Infinity; if (anda && casa) document.documentElement.classList.add('chegando');
  portas.removeAttribute('role'); portas.removeAttribute('aria-label'); portas.setAttribute('aria-hidden', 'true');
  aberto = true; esticar(document.getElementById(onde));
  if (anda && casa) { // no início, a logo do carregamento vai até o lugar dela e vira a principal
    const h = meiaE.clientHeight / .993, r = palco.getBoundingClientRect(), opcoes = { duration: 620, easing: 'cubic-bezier(.6,0,.15,1)', fill: 'both' };
    soltas.push(...[dir, esq].map(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { ...opcoes, duration: 480 })), luz.animate([{ opacity: .5 }, { opacity: 0 }], opcoes));
    soltas.push(palco.animate([{ transform: 'none' }, { transform: `translate(${alvoLogo.left + alvoLogo.width / 2 - r.left}px,${alvoLogo.top + alvoLogo.height / 2 - r.top}px) scale(${alvoLogo.height / h})` }], opcoes));
    await soltas.at(-1).finished;
    document.documentElement.classList.remove('chegando');
    await palco.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }).finished.then(() => palco.getAnimations().forEach(x => soltas.push(x)));
  }
  portas.classList.remove('carregando');
  nasceu = performance.now(); for (const a of atos) if (cenas[a.dataset.ato]) { olho.unobserve(a); olho.observe(a); } dispatchEvent(new Event('noah:aberto'));
  if (anda && !casa && !trocando) { metades.forEach(m => m.getAnimations().forEach(x => x.cancel())); await mover(['zero', 'solto', 'longe'], 540, 'cubic-bezier(.45,0,.25,1)'); }
  const livre = !trocando && !ir.vez;   // se alguém já trocou de aba, as portas são daquela troca
  if (livre) metades.forEach(m => m.getAnimations().forEach(x => x.cancel()));
  if (livre) portas.hidden = true;
  portas.style.visibility = '';
  [...soltas, ...luz.getAnimations()].forEach(x => x.cancel());
  // com a página aberta e a internet livre, adianta as telas das outras abas
  const rede = navigator.connection;
  if (!rede?.saveData && !/2g|3g/.test(rede?.effectiveType || '')) (self.requestIdleCallback || setTimeout)(() => { for (const f of document.querySelectorAll('.pilha source,.pilha img')) if (f.tagName === 'IMG' && !f.complete && !f.closest('[hidden]:is(figure)')) new Image().src = f.closest('picture').querySelector('source') && innerWidth <= 700 ? f.closest('picture').querySelector('source').srcset : f.src; });
});
}

// Enquanto a foto de uma tela não chega, a logo pulsa no lugar dela.
for (const img of document.querySelectorAll('.pilha img')) {
  if (img.complete && img.naturalWidth) continue;
  const f = img.closest('figure');
  f.classList.add('espera');
  f.insertAdjacentHTML('beforeend', '<span class="marca pulsa" aria-hidden="true"><i class="meia esq"></i><i class="meia dir"></i></span>');
  const chegou = () => { f.classList.remove('espera'); setTimeout(() => f.querySelector('.pulsa')?.remove(), 600); };
  img.addEventListener('load', chegou, { once: true });
  img.addEventListener('error', chegou, { once: true });
}

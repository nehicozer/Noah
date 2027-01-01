// Apresentação do Noah Play: as telas de verdade do programa, em movimento, desenhadas pela própria página (não é vídeo).
// Para mudar textos, ordem ou tempos, mexa só em CENAS. vivo.js chama pintar(T) a cada quadro.
//   d: duração em segundos      q: [quando, tela, 'faixa' para trocar em diagonal]
//   c: câmera no computador     m: câmera no celular   -> [quando, centro x, centro y, zoom]
//   b: [quando, botão apertado]
const CENAS = [
  { t: 'É só abrir', x: 'O Noah Play encontra os jogos instalados no seu PC e reúne tudo em um app só, para você jogar no conforto do sofá.', d: 4.6,
    q: [[0, 'abertura'], [2.4, 'menu']], c: [[0, .5, .4, 1.35], [2.3, .5, .47, 1.04], [3.4, .5, .5, 1], [4.6, .4, .5, 1.08]], m: [[0, .5, .4, 1.1], [2.3, .5, .47, 1], [3.2, .34, .5, 1], [4.6, .32, .5, 1.06]], b: [[4.1, 'A']] },
  { t: 'Tudo em um lugar só', x: 'Steam, Epic, Xbox, GOG, Riot e outras lojas viram uma biblioteca só, com capas grandes.', d: 5,
    q: [[0, 'bib0']], c: [[0, .45, .55, 1], [2.8, .38, .56, 1.14], [5, .38, .56, 1.14]], m: [[0, .34, .55, 1], [5, .34, .56, 1.06]], b: [] },
  { t: 'Feito para o controle', x: 'Passeie pelas capas, marque um favorito com X e troque de loja com LB e RB.', d: 9,
    q: [[0, 'bib0'], [.9, 'bib1'], [1.7, 'bib2'], [2.5, 'bib3'], [3.9, 'fav'], [5.5, 'favoritos'], [7.1, 'steam']], c: [[.7, .36, .56, 1.3], [3.4, .4, .58, 1.4], [4.6, .36, .5, 1.4], [5.5, .3, .38, 1.4], [7.6, .36, .5, 1.2], [9, .5, .5, 1]], m: [[.7, .34, .56, 1.15], [3.4, .42, .58, 1.3], [4.6, .36, .5, 1.3], [5.5, .32, .38, 1.35], [9, .34, .5, 1.1]], b: [[.8, '→'], [1.6, '→'], [2.4, '↓'], [3.8, 'X'], [5.4, 'RB'], [7, 'RB']] },
  { t: 'Aperte A e jogue', x: 'Ele abre o jogo pela loja certa e sai da frente. Quando você fecha o jogo, a biblioteca volta sozinha.', d: 6.6,
    q: [[0, 'bib0'], [1.7, 'abrindo'], [4.1, 'jogo']], c: [[.9, .84, .7, 1.7], [1.6, .84, .7, 1.7], [2.2, .5, .5, 1.12], [4, .5, .5, 1], [6.6, .52, .5, 1.12]], m: [[.9, .83, .7, 1.35], [1.6, .83, .7, 1.35], [2.2, .5, .52, 1.1], [4, .5, .52, 1], [6.6, .52, .5, 1.1]], b: [[1.4, 'A']] },
  { t: 'Troque sem sair do sofá', x: 'Start e Y abrem o menu rápido por cima do jogo que está rodando.', d: 5,
    q: [[0, 'jogo']], c: [[0, .52, .5, 1.12], [1.4, .5, .5, 1], [5, .5, .5, 1]], m: [[0, .52, .5, 1.1], [1.4, .36, .6, 1], [3.4, .62, .6, 1], [5, .62, .6, 1]], b: [[.4, 'Start + Y'], [4.4, 'B']] },
  { t: 'Tem o seu perfil', x: 'Escolha a foto e o apelido. Fica guardado só no seu computador.', d: 5.4,
    q: [[0, 'menu'], [1.4, 'perfil'], [3, 'perfil2']], c: [[.8, .3, .5, 1.15], [1.9, .72, .5, 1.3], [5.4, .72, .52, 1.36]], m: [[.8, .32, .5, 1.05], [1.9, .7, .5, 1.05], [5.4, .7, .52, 1.1]], b: [[1.2, 'A'], [2.8, '→']] },
  { t: 'Ajustes simples', x: 'Geral, som, aparência, tela e TV. Cada mudança vale na hora.', d: 7.6,
    q: [[0, 'geral'], [2, 'som'], [3.8, 'aparencia'], [5.6, 'tela-tv']], c: [[.6, .72, .52, 1.36], [2.2, .72, .42, 1.5], [4, .72, .55, 1.36], [6, .72, .45, 1.5], [7.6, .72, .45, 1.5]], m: [[.6, .7, .52, 1.08], [2.2, .7, .42, 1.12], [4, .7, .55, 1.08], [6, .7, .45, 1.12], [7.6, .7, .45, 1.12]], b: [[1.8, 'RB'], [3.6, 'RB'], [5.4, 'RB']] },
  { t: 'Seis aparências', x: 'Verde, Rosa, Oceano, Neon, Deserto e Vitrine mudam a cor e o fundo de todas as telas.', d: 9,
    q: [[0, 'bib0', 'faixa'], [1.5, 'rosa', 'faixa'], [3, 'oceano', 'faixa'], [4.5, 'neon', 'faixa'], [6, 'deserto', 'faixa'], [7.5, 'vitrine', 'faixa']], c: [[.8, .5, .5, 1], [9, .5, .46, 1.12]], m: [[.8, .4, .5, 1], [9, .6, .48, 1.05]], b: [] },
  { t: 'Ajuda sempre por perto', x: 'Os botões e os atalhos aparecem com Start, e a sua opinião chega direto até a gente.', d: 5.4,
    q: [[0, 'ajuda'], [2.9, 'opiniao']], c: [[.6, .42, .42, 1.3], [2.7, .42, .5, 1.3], [3.3, .5, .5, 1.1], [5.4, .5, .5, 1.16]], m: [[.6, .4, .42, 1.15], [2.7, .4, .55, 1.15], [3.3, .5, .5, 1], [5.4, .5, .5, 1.05]], b: [[.2, 'Start']] },
  { t: 'Do computador para a TV', x: 'O computador roda o jogo e a imagem vai pela rede da casa até a TV da sala.', d: 12.4,
    q: [[0, 'bib0']], c: [[.6, .5, .5, 1]], m: [[.6, .36, .5, 1], [1.8, .5, .5, 1]], b: [[8.6, '→'], [9.7, 'A']] },
  { t: 'A TV joga, o PC fica livre', x: 'Alguém joga na TV com o controle enquanto outra pessoa usa o computador para navegar ou escrever.', breve: true, d: 10,
    q: [[0, 'tarefa']], c: [[0, .5, .5, 1]], m: [[0, .5, .5, 1]], b: [] }
];

function criarFilme(raiz, aoPular) {
  const $ = s => raiz.querySelector(s), novo = (tag, classe, pai) => { const e = document.createElement(tag); if (classe) e.className = classe; pai.append(e); return e; };
  const palco = $('.palco-filme'), pc = $('.ap.pc'), tv = $('.ap.tv2'), mundo = pc.querySelector('.mundo'), mundoTv = tv.querySelector('.mundo');
  const cabo = $('.cabo'), fio = $('.fio'), pulso = $('.pulso'), mini = [...raiz.querySelectorAll('.viaja')], sofa = $('.sofa'), pessoa = $('.pessoa'), tecla = $('.tecla');
  const titulo = $('.filme-titulo'), texto = $('.filme-texto'), breve = $('.filme-breve'), trechos = $('.trechos'), lig = tv.querySelector('.liga');
  const prende = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k;
  const macio = k => k * k * (3 - 2 * k), chega = k => 1 - (1 - k) ** 3, parte = (t, de, dura) => prende((t - de) / dura, 0, 1);
  const inicio = []; let total = 0; for (const c of CENAS) { inicio.push(total); total += c.d; }

  /* ---- peças ---- */
  const camadas = { pc: {}, tv: {} };
  const tela = (onde, nome) => camadas[onde][nome] ||= (() => {
    if (nome === 'tarefa') { const e = mundo.querySelector('.folha-pc'); return e; }
    const i = novo('img', '', onde === 'pc' ? mundo : mundoTv); i.alt = ''; i.decoding = 'async'; i.width = 1600; i.height = 900; i.src = `img/filme/${nome}.webp`; i.style.opacity = 0; return i;
  })();
  // as capas soltas que se juntam na biblioteca: recortes da própria tela
  const capas = novo('div', 'capas', mundo), solta = [[-900, -700, -28], [80, -900, 14], [900, -650, 24], [-1100, 60, 18], [1300, 260, -12], [1050, 90, -20], [-760, 800, -16], [-60, 980, 22], [900, 760, 12]], peca = [];
  for (let k = 0; k < 9; k++) { const x = 46.7 + k % 3 * 331.7, y = 267.5 + Math.floor(k / 3) * 196; const vaga = novo('i', '', capas), b = novo('b', '', vaga); vaga.style.cssText = `left:${x}px;top:${y}px`; b.style.backgroundPosition = `${-x}px ${-y}px`; peca.push(b); }
  capas.style.display = 'none';
  const rapido = novo('img', 'rapido', mundo); rapido.alt = ''; rapido.width = 1433; rapido.height = 389;
  const trecho = CENAS.map((c, i) => { const b = novo('button', '', trechos); b.type = 'button'; b.setAttribute('aria-label', c.t); novo('i', '', b); b.onclick = () => pular(i); return b.firstChild; });

  /* ---- medidas ---- */
  let W = 0, H = 0, alta = false, perto = false;
  const medir = () => { const w = palco.clientWidth, h = palco.clientHeight; if (w) { W = w; H = h; alta = w / h < 1.5; cabo.setAttribute('viewBox', `0 0 ${W} ${H}`); } };
  new ResizeObserver(() => { medir(); if (W && perto) film.pintar(film.ultimo); }).observe(palco);
  // as imagens só começam a baixar quando a apresentação está chegando na tela
  new IntersectionObserver((q, eu) => { if (q.some(e => e.isIntersecting)) { perto = true; eu.disconnect(); film.pintar(film.ultimo); } }, { rootMargin: '500px 0px' }).observe(palco);
  // caixa 16:9 pelo centro e pela largura, em partes do palco
  const c16 = (x, y, w) => { const l = w * W, a = l * 9 / 16; return [x * W - l / 2, y * H - a / 2, l, a]; };
  const entre = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
  const por = (e, [x, y, w, h]) => { e.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`; e.style.width = w.toFixed(2) + 'px'; e.style.height = h.toFixed(2) + 'px'; };
  const filmar = (m, w, h, [x, y, z]) => { const s = Math.max(w / 1600, h / 900) * z, tx = prende(w / 2 - x * 1600 * s, w - 1600 * s, 0), ty = prende(h / 2 - y * 900 * s, h - 900 * s, 0); m.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${s.toFixed(5)})`; };

  /* ---- câmera: vai de uma marca à outra e atravessa a troca de cena sem pulo ---- */
  const marcas = q => CENAS.flatMap((c, i) => c[q].map(([t, ...v]) => ({ t: inicio[i] + t, v }))), viagem = { c: marcas('c'), m: marcas('m') };
  const camera = T => { const L = viagem[alta ? 'm' : 'c']; let i = 0; while (i < L.length - 1 && L[i + 1].t <= T) i++; const a = L[i], b = L[i + 1]; if (!b || T <= a.t) return a.v; return entre(a.v, b.v, macio(parte(T, a.t, Math.min(b.t - a.t, 2.6)))); };

  /* ---- camadas de uma tela: a última entra por cima ---- */
  const trocar = (onde, lista, t) => {
    let n = 0; while (n < lista.length - 1 && lista[n + 1][0] <= t) n++;
    const [quando, nome, modo] = lista[n], antes = n ? lista[n - 1][1] : '', k = n ? parte(t, quando, modo ? .8 : .22) : 1;
    tela(onde, nome);
    for (const [i, e] of Object.entries(camadas[onde])) {
      const v = i === nome ? 1 : i === antes && k < 1 ? 2 : 0;
      if (!v) { if (e.style.opacity !== '0') { e.style.opacity = 0; e.style.clipPath = ''; } continue; }
      e.style.zIndex = v === 1 ? 2 : 1; e.style.opacity = v === 1 && !modo ? k : 1;
      const p = macio(k) * 145; e.style.clipPath = v === 1 && modo && k < 1 ? `polygon(0 0,${p}% 0,${p - 45}% 100%,0 100%)` : '';
    }
  };

  let cenaAtual = -1, botaoAtual = '', caminho = '', comprimento = 1;
  function legenda(n) {
    const c = CENAS[n]; cenaAtual = n; titulo.textContent = c.t; texto.textContent = c.x; breve.hidden = !c.breve;
    for (const e of [titulo, texto]) { e.classList.remove('entra'); void e.offsetWidth; e.classList.add('entra'); }
    trecho.forEach((e, i) => { e.parentNode.toggleAttribute('data-feito', i < n); if (i === n) e.parentNode.setAttribute('aria-current', 'true'); else { e.parentNode.removeAttribute('aria-current'); e.style.transform = ''; } });
    // adianta as telas da próxima cena, para nenhuma aparecer vazia
    for (const [, nome] of CENAS[(n + 1) % CENAS.length].q) tela('pc', nome);
    if (n >= 3 && !rapido.src) rapido.src = 'img/filme/rapido.webp';
    if (n >= CENAS.length - 3) for (const nome of ['bib0', 'bib1', 'abrindo', 'jogo2']) tela('tv', nome);
  }
  function apertar(c, t) {
    let b = null; for (const x of c.b) if (t >= x[0] && t < x[0] + 1) b = x;
    const nome = b ? b[1] : ''; if (nome !== botaoAtual) { botaoAtual = nome; if (nome) tecla.textContent = nome; }
    const k = b ? t - b[0] : 1; tecla.style.opacity = b ? Math.min(1, k / .1, (1 - k) / .2) : 0;
    tecla.style.transform = `translate(-50%,0) scale(${b ? 1 - .14 * Math.sin(prende((k - .12) / .22, 0, 1) * Math.PI) : 1})`;
  }

  /* ---- o computador, o fio e a TV ---- */
  function aparelhos(n, t) {
    const tvCena = CENAS.length - 2, cheio = [0, 0, W, H];
    const pcP = alta ? c16(.3, .2, .56) : c16(.2, .4, .37), tvP = alta ? c16(.62, .66, .74) : c16(.72, .4, .5), tvG = alta ? c16(.5, .46, 1) : c16(.5, .47, .9);
    let P = cheio, V = tvP, pe = 0, vPc = 1, vTv = 0, desenha = 0, some = 1, fluxo = 0, luz = 0, vSofa = 0, vPes = 0;
    if (n === tvCena) {
      const k = macio(parte(t, .5, 1.3)), g = macio(parte(t, 6, 1.5));
      P = entre(cheio, pcP, k); pe = parte(t, 1.3, .5); vTv = chega(parte(t, 1.4, .7)); desenha = macio(parte(t, 2.1, 1.3)); fluxo = t > 2.5 ? 1 : 0;
      luz = parte(t, 3.7, .55); V = entre(tvP, tvG, g); vPc = 1 - parte(t, 6, .8); some = 1 - parte(t, 5.9, .6); P = P.map((v, i) => i ? v : v - g * W * .3); vSofa = chega(parte(t, 7, .9));
      trocar('tv', [[0, 'bib0'], [8.7, 'bib1'], [9.9, 'abrindo'], [11.2, 'jogo2']], t);
    } else if (n > tvCena) {
      const k = macio(parte(t, .2, 1.4)), f = parte(t, CENAS[n].d - .6, .6);
      P = pcP.map((v, i) => i ? v : v - (1 - k) * W * .06); vPc = macio(parte(t, .8, .8)) * (1 - f); pe = 1; V = entre(tvG, tvP, k); vTv = 1 - f; luz = 1; desenha = macio(parte(t, 1.2, .9)); some = 1 - f; fluxo = t > 1.6 ? 1 : 0; vSofa = 1 - f; vPes = chega(parte(t, 1, .9)) * (1 - f);
      trocar('tv', [[0, 'jogo2']], t);
    }
    const junto = n >= tvCena;
    por(pc, P); pc.style.opacity = vPc; pc.style.setProperty('--pe', pe);
    if (junto !== aparelhos.junto) { aparelhos.junto = junto; for (const e of [tv, cabo, sofa, pessoa]) e.style.visibility = junto ? '' : 'hidden'; mini.forEach(e => { e.style.display = junto ? 'block' : 'none'; }); }
    if (!junto) return P;
    por(tv, V); tv.style.opacity = vTv; tv.style.setProperty('--pe', 1); filmar(mundoTv, V[2], V[3], [.5 + Math.sin(t * .5) * .03, .5, t > 11 || n > tvCena ? 1.1 + Math.sin(t * .6) * .05 : 1]);
    lig.style.opacity = luz < 1 ? 1 : 0; mundoTv.parentNode.style.clipPath = luz <= 0 ? 'inset(50% 50% 50% 50%)' : luz < 1 ? `inset(${(1 - chega(parte(luz, .4, .6))) * 49.2}% ${(1 - chega(parte(luz, 0, .45))) * 50}% ${(1 - chega(parte(luz, .4, .6))) * 49.2}% ${(1 - chega(parte(luz, 0, .45))) * 50}%)` : '';
    // o fio sai do pé do computador, corre pelo chão e sobe na TV
    const [ax, ay, aw, ah] = pcP, [bx, by, bw, bh] = tvP, x0 = ax + aw / 2, y0 = ay + ah * 1.16, x1 = bx + bw / 2, y1 = by + bh * 1.06, chao = Math.min(H - 6, Math.max(y0, y1) + H * .13);
    const d = alta ? `M${x0} ${y0}C${x0} ${y0 + H * .1} ${bx * .4} ${y0 + H * .04} ${bx * .45} ${by + bh * .5}S${bx * .5} ${H - 8} ${x1 - bw * .2} ${H - 8}S${x1} ${H - 8} ${x1} ${y1}` : `M${x0} ${y0}C${x0} ${chao} ${x0 + W * .08} ${chao} ${x0 + W * .16} ${chao}S${x1 - W * .16} ${chao} ${x1 - W * .1} ${chao}S${x1} ${chao} ${x1} ${y1}`;
    if (d !== caminho) { caminho = d; fio.setAttribute('d', d); pulso.setAttribute('d', d); comprimento = fio.getTotalLength(); }
    cabo.style.opacity = some; fio.style.strokeDasharray = comprimento; fio.style.strokeDashoffset = comprimento * (1 - desenha);
    pulso.style.opacity = fluxo * desenha; pulso.style.strokeDasharray = `${comprimento * .07} ${comprimento * .13}`; pulso.style.strokeDashoffset = -t * comprimento * .34;
    mini.forEach((e, i) => { // quadrinhos da tela viajam pelo fio
      const k = (t * .3 + i / mini.length) % 1, m = fluxo * desenha * some; if (!m) { e.style.opacity = 0; return; }
      const p = fio.getPointAtLength(comprimento * k); e.style.opacity = m * Math.min(1, k * 8, (1 - k) * 8); e.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%) scale(${(.8 + Math.sin(k * Math.PI) * .35).toFixed(3)})`;
    });
    const s = V[2] * (alta ? .6 : .52); sofa.style.width = s + 'px'; sofa.style.opacity = vSofa; sofa.style.transform = `translate(${V[0] + V[2] / 2 - s / 2}px,${Math.min(V[1] + V[3] * 1.0, H) - s * .2 + (1 - vSofa) * 60}px)`;
    const l = pcP[2] * .44; pessoa.style.width = l + 'px'; pessoa.style.opacity = vPes; pessoa.style.transform = `translate(${pcP[0] + pcP[2] * .5 - l / 2}px,${pcP[1] + pcP[3] * 1.2 - l * .85 + (1 - vPes) * 40}px)`;
    palco.classList.toggle('jogando', n > tvCena);
    return P;
  }

  const film = {
    dura: total, ultimo: inicio[0] + CENAS[0].d * .75,
    pintar(T) {
      if (!W) medir(); if (!W) return; film.ultimo = T;
      let n = CENAS.length - 1; while (n && inicio[n] > T) n--; const c = CENAS[n], t = T - inicio[n];
      if (n !== cenaAtual) legenda(n);
      trecho[n].style.transform = `scaleX(${(t / c.d).toFixed(4)})`;
      trocar('pc', c.q, t); const P = aparelhos(n, t); filmar(mundo, P[2], P[3], camera(T));
      // cena 2: as capas voam para a biblioteca
      const voa = n === 1 && t < 3.6; capas.style.display = voa ? '' : 'none';
      if (voa) peca.forEach((b, i) => { const k = 1 - chega(parte(t, .25 + i * .13, 1.7)), [x, y, g] = solta[i]; b.style.transform = k ? `translate(${x * k}px,${y * k + Math.sin(t * 2 + i) * 16 * k}px) rotate(${g * k}deg) scale(${1 + k * .5})` : 'none'; });
      // cena 5: menu rápido por cima do jogo
      const r = n === 4 ? chega(parte(t, .7, .4)) * (1 - macio(parte(t, 4.5, .3))) : 0; rapido.style.opacity = r; rapido.style.transform = `translateY(${(1 - r) * 120}px)`;
      if (c.q[0][1] === 'tarefa') { const e = tela('pc', 'tarefa'), l = Math.floor(parte(t, 1.8, 6.4) * 100); if (l !== film.escrito) { film.escrito = l; e.style.setProperty('--escreve', l / 100); } }
      apertar(c, t);
    },
    // paradas da apresentação em fotos: uma por tela, mais os momentos do fio e da TV
    fotos: CENAS.flatMap((c, i) => (i === CENAS.length - 2 ? [1.9, 4.9, 8.4, 9.6, 12] : i === CENAS.length - 1 ? [4, 8.8] : i === 4 ? [2.4] : c.q.map((q, k) => (c.q[k + 1]?.[0] ?? c.d) - .35)).map(t => inicio[i] + t)),
    cena: () => Math.max(0, cenaAtual), meio: n => inicio[n] + CENAS[n].d * .62, inicio
  };
  const pular = n => aoPular(film, (n + CENAS.length) % CENAS.length);
  $('.filme-antes').onclick = () => pular(film.cena() - 1); $('.filme-depois').onclick = () => pular(film.cena() + 1);
  raiz.filme = film; return film;
}

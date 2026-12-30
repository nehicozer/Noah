const MARCA = 'Noah Hub'; // trocar o nome da startup: mude aqui (e o <title> e a descrição em index.html)
{
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const ler = k => { try { return localStorage.getItem(k); } catch { return null; } };
for (const m of document.querySelectorAll('[data-marca]')) m.textContent = MARCA;

/* ---------- Capas originais, desenhadas aqui ---------- */
const poli = (c, cor, ...p) => { c.fillStyle = cor; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill(); };
const bola = (c, cor, x, y, r) => { c.fillStyle = cor; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const caixa = (c, cor, x, y, w, h) => { c.fillStyle = cor; c.fillRect(x, y, w, h); };
// cada cena usa um quadro de 160 x 90
const jogos = [
  { nome: 'Órbita Nove', loja: 'Steam', cena: c => { caixa(c, '#2a1a6b', 0, 0, 160, 90); for (let i = 0; i < 40; i++) caixa(c, '#d9d2ff', i * 61 % 160, i * 37 % 90, 1.2, 1.2); bola(c, '#ff8a4c', 104, 42, 25); bola(c, '#ffb27a', 97, 36, 15); c.strokeStyle = '#ffe3b0'; c.lineWidth = 3; c.beginPath(); c.ellipse(104, 42, 44, 9, -.35, 0, 7); c.stroke(); bola(c, '#7de0ff', 32, 24, 6); } },
  { nome: 'Serra Alta', loja: 'Steam', cena: c => { caixa(c, '#ff9e6d', 0, 0, 160, 90); bola(c, '#fff0c2', 112, 34, 14); poli(c, '#a8436b', 0, 62, 40, 22, 78, 60, 116, 32, 160, 66, 160, 90, 0, 90); poli(c, '#fff', 40, 22, 29, 34, 38, 32, 44, 37, 52, 34); poli(c, '#4a1f57', 0, 78, 52, 54, 98, 80, 134, 60, 160, 76, 160, 90, 0, 90); } },
  { nome: 'Pista Molhada', loja: 'Xbox', cena: c => { caixa(c, '#0e6fb8', 0, 0, 160, 90); caixa(c, '#083a66', 0, 40, 160, 50); poli(c, '#27323f', 72, 40, 88, 40, 150, 90, 10, 90); for (const [y, h] of [[44, 4], [54, 8], [70, 14]]) poli(c, '#ffe14d', 79, y, 81, y, 82 + h / 5, y + h, 78 - h / 5, y + h); caixa(c, '#ff3d54', 92, 62, 28, 10); caixa(c, '#ff3d54', 98, 55, 16, 8); caixa(c, '#121820', 94, 71, 6, 6); caixa(c, '#121820', 112, 71, 6, 6); for (let i = 0; i < 26; i++) poli(c, '#ffffff70', i * 47 % 160, i * 29 % 80, i * 47 % 160 + 1, i * 29 % 80, i * 47 % 160 - 3, i * 29 % 80 + 9); } },
  { nome: 'Castelo de Papel', loja: 'Epic', cena: c => { caixa(c, '#ffd84d', 0, 0, 160, 90); bola(c, '#fff3b8', 80, 60, 46); caixa(c, '#e0473a', 48, 44, 64, 46); for (const x of [38, 72, 106]) { caixa(c, '#c23329', x, 30, 16, 60); poli(c, '#2d49a8', x - 3, 30, x + 8, 10, x + 19, 30); } c.fillStyle = '#5a1511'; c.beginPath(); c.arc(80, 76, 8, Math.PI, 0); c.lineTo(88, 90); c.lineTo(72, 90); c.fill(); } },
  { nome: 'Fundo do Mar', loja: 'Xbox', cena: c => { caixa(c, '#00a3a8', 0, 0, 160, 90); poli(c, '#2cc5c2', 40, 0, 70, 0, 40, 90, -20, 90); poli(c, '#2cc5c2', 100, 0, 116, 0, 120, 90, 80, 90); c.fillStyle = '#ff7043'; c.beginPath(); c.ellipse(92, 42, 24, 13, 0, 0, 7); c.fill(); poli(c, '#ff7043', 70, 42, 52, 28, 52, 56); caixa(c, '#fff', 90, 30, 5, 24); bola(c, '#fff', 106, 38, 4); bola(c, '#122', 107, 38, 2); for (let i = 0; i < 9; i++) poli(c, '#005d6b', i * 19, 90, i * 19 + 5, 62 + i * 7 % 15, i * 19 + 10, 90); } },
  { nome: 'Última Estação', loja: 'Steam', cena: c => { caixa(c, '#5b2a86', 0, 0, 160, 90); bola(c, '#ffd3e8', 34, 24, 11); for (let i = 0; i < 9; i++) caixa(c, '#3f1a63', i * 18, 26 + i * 23 % 24, 15, 60); caixa(c, '#f2f2f7', 26, 52, 134, 24); poli(c, '#f2f2f7', 26, 52, 10, 70, 14, 76, 26, 76); caixa(c, '#ff4f8b', 14, 68, 146, 5); for (let i = 0; i < 7; i++) caixa(c, '#ffd84d', 38 + i * 18, 56, 11, 8); caixa(c, '#1f0c33', 0, 78, 160, 12); } },
  { nome: 'Farol da Ilha', loja: 'Epic', cena: c => { caixa(c, '#123b8f', 0, 0, 160, 90); poli(c, '#ffe98a', 54, 25, 160, 2, 160, 48); caixa(c, '#0a2358', 0, 70, 160, 20); poli(c, '#3b7a57', 14, 76, 34, 62, 74, 62, 96, 76); poli(c, '#fff', 44, 66, 48, 30, 60, 30, 64, 66); poli(c, '#ff4b3e', 46, 50, 47, 40, 61, 40, 62, 50); caixa(c, '#ffe98a', 49, 20, 10, 10); poli(c, '#ff4b3e', 46, 20, 54, 12, 62, 20); } },
  { nome: 'Bloco a Bloco', loja: 'Steam', cena: c => { caixa(c, '#7ed957', 0, 0, 160, 90); const cs = ['#ff5a5f', '#ffd84d', '#2d6cdf', '#fff']; for (let y = 0; y < 5; y++) for (let x = y; x < 10; x++) if ((x * 7 + y * 5) % 6) { const px = x * 16, py = 74 - y * 16; caixa(c, cs[(x * 3 + y) % 4], px, py, 15, 15); caixa(c, '#00000026', px, py + 11, 15, 4); } bola(c, '#132', 22, 34, 9); caixa(c, '#fff', 24, 30, 3, 5); } }
];
function capa(j, w, h, destino) {
  const c = destino || el('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), e = Math.max(w / 160, h / 90);
  x.translate((w - 160 * e) / 2, (h - 90 * e) / 2); x.scale(e, e); j.cena(x);
  return c;
}

/* ---------- Aparências do Noah Play ---------- */
const peles = [['Verde', '#48f0a8'], ['Rosa', '#ff9eb6'], ['Oceano', '#68d0ff'], ['Neon', '#ff54be'], ['Deserto', '#f4d4a8'], ['Vitrine', '#f6f8fc']];
function usarPele(nome) {
  const [n, cor] = peles.find(p => p[0] === nome) || [];
  if (!n) return; // sem escolha, a amostra acompanha as cores do site
  $('tela').style.setProperty('--pele', cor); $('tela').style.setProperty('--pele-t', '#101018');
  for (const b of $('peles').children) b.setAttribute('aria-pressed', b.title === n);
}
for (const [n, cor] of peles) {
  const i = el('i'); i.style.background = cor;
  const b = el('button', { type: 'button', title: n, onclick: () => { usarPele(n); guardar('noah-pele', n); } }, i);
  b.setAttribute('aria-label', 'Aparência ' + n); $('peles').append(b);
}
usarPele(ler('noah-pele'));

/* ---------- Demonstração do Noah Play ---------- */
let comSom = ler('noah-som') !== 'nao', tocando;
function tocar(nome) {
  if (tocando) tocando.pause();   // um som por vez, como no programa
  if (!comSom) return;
  tocando = new Audio(`sons/${nome}.mp3`); tocando.volume = .2; tocando.play().catch(() => {});
}
const abas = ['Todos', 'Favoritos', 'Steam', 'Xbox', 'Epic'];
let aba = 'Todos', atual = 0;
const favoritos = new Set(['Serra Alta']);
const lista = () => jogos.filter(j => aba === 'Todos' || (aba === 'Favoritos' ? favoritos.has(j.nome) : j.loja === aba));
const estrela = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/></svg>';
for (const nome of abas) $('abas').append(el('button', { type: 'button', textContent: nome, onclick: () => trocarAba(nome) }));
function montar(focar) {
  [...$('abas').children].forEach((b, i) => b.setAttribute('aria-pressed', abas[i] === aba));
  const l = lista(); atual = Math.max(0, Math.min(atual, l.length - 1));
  $('grade').replaceChildren(...l.map((j, i) => {
    const b = el('button', { type: 'button', className: 'jogo', tabIndex: i === atual ? 0 : -1 }, capa(j, 480, 330), el('small', { textContent: j.loja }), el('b', { textContent: j.nome }));
    if (favoritos.has(j.nome)) b.insertAdjacentHTML('beforeend', estrela);
    b.setAttribute('aria-label', `${j.nome}, ${j.loja}${favoritos.has(j.nome) ? ', favorito' : ''}`);
    b.onclick = () => { atual = i; marcar(); abrir(j); };
    b.onfocus = () => { if (i !== atual) { atual = i; marcar(); } };
    return b;
  }));
  if (!l.length) $('grade').append(el('p', { className: 'vazio', textContent: 'Nenhum favorito ainda. Volte em Todos, escolha um jogo e aperte F.' }));
  if (focar) focarAtual();
}
const marcar = () => [...$('grade').children].forEach((b, i) => { b.tabIndex = i === atual ? 0 : -1; });
function focarAtual() { const b = $('grade').children[atual]; if (b && b.tagName === 'BUTTON') b.focus({ preventScroll: true }); else $('abas').children[abas.indexOf(aba)].focus({ preventScroll: true }); }
function trocarAba(nome, focar) { aba = nome; atual = 0; tocar('categoria'); montar(focar); }
function abrir(j) {
  capa(j, 640, 360, $('abrindo-capa'));
  $('abrindo-nome').textContent = j.nome;
  $('abrindo').hidden = false; $('grade').inert = $('abas').inert = true; tocar('abrir'); $('fechar').focus({ preventScroll: true });
}
function fechar() { $('abrindo').hidden = true; $('grade').inert = $('abas').inert = false; tocar('fechar'); focarAtual(); }
$('fechar').onclick = fechar;
function mudarSom() { comSom = !comSom; guardar('noah-som', comSom ? 'sim' : 'nao'); dispatchEvent(new Event('noah:som')); tocar('confirmar'); }
function mostrarSom() { $('som').textContent = comSom ? 'Som ligado' : 'Som desligado'; for (const b of [$('som'), $('som-site')]) b.setAttribute('aria-pressed', comSom); $('som-site').setAttribute('aria-label', comSom ? 'Desligar os sons do site' : 'Ligar os sons do site'); }
$('som').onclick = $('som-site').onclick = mudarSom; mostrarSom(); addEventListener('noah:som', mostrarSom);
$('tela').addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'm') return mudarSom();
  if (!$('abrindo').hidden) { if (k === 'escape') fechar(); return; }
  if (k === 'q' || k === 'e') return trocarAba(abas[(abas.indexOf(aba) + (k === 'e' ? 1 : abas.length - 1)) % abas.length], true);
  if (!e.target.classList.contains('jogo')) return;
  const l = lista(), cols = getComputedStyle($('grade')).gridTemplateColumns.split(' ').length;
  if (k === 'f') { const n = l[atual].nome; favoritos.has(n) ? favoritos.delete(n) : favoritos.add(n); tocar('favoritar'); return montar(true); }
  const anda = { arrowright: 1, arrowleft: -1, arrowdown: cols, arrowup: -cols }[k];
  if (!anda) return;
  e.preventDefault();
  if (l[atual + anda]) { atual += anda; marcar(); focarAtual(); tocar('mover_1'); }
});
montar();
// sem ninguém mexendo, a seleção passeia pelos jogos e a aparência muda a cada volta
let giros = 0;
addEventListener('noah:passo', e => {
  if (e.detail !== 'tela' || !$('abrindo').hidden) return;
  const l = lista(); if (l.length < 2) return;
  atual = (atual + 1) % l.length; marcar();
  if (!atual) usarPele(peles[giros++ % peles.length][0]);
});

/* ---------- Roteador do Atlas IA: mesmas regras de router.js ---------- */
const ferramentas = [
  ['DeepSeek', 'https://chat.deepseek.com/', 'codigo analise', 'Chat gratuito com limites'],
  ['Gemini', 'https://gemini.google.com/', 'pesquisa texto analise', 'Gratuito com limites'],
  ['Claude', 'https://claude.ai/', 'texto codigo analise', 'Plano gratuito com limites'],
  ['ChatGPT', 'https://chatgpt.com/', 'texto codigo planejamento', 'Plano gratuito com limites'],
  ['Canva', 'https://www.canva.com/', 'design imagem', 'Recursos gratuitos e pagos'],
  ['Qwen', 'https://chat.qwen.ai/', 'codigo analise', 'Gratuito com limites'],
  ['Perplexity', 'https://www.perplexity.ai/', 'pesquisa', 'Plano gratuito com limites'],
  ['Ollama', 'https://ollama.com/', 'codigo texto analise', 'Roda no seu computador'],
  ['OpenCode', 'https://opencode.ai/', 'codigo', 'Custo depende do modelo']
];
const regras = [
  ['codigo', 'programação', /c[oó]digo|program|site|app|aplicativ|javascript|python|bug|erro|api|software|landing page/i],
  ['design', 'design', /design|logo|marca|banner|cartaz|post|apresenta[cç][aã]o|identidade visual/i],
  ['imagem', 'imagem', /imagem|ilustra|foto|desenh|arte visual/i],
  ['pesquisa', 'pesquisa', /pesquis|fontes|refer[eê]ncias|not[ií]cia|investig|estud/i],
  ['texto', 'texto', /escrev|texto|email|e-mail|artigo|roteiro|copy|legenda|revis[aã]o textual/i],
  ['analise', 'análise', /an[aá]lis|dados|planilha|compar|relat[oó]rio/i]
];
const etapas = [
  ['Planejar', t => `Organize a seguinte tarefa em etapas claras, entregáveis e critérios de qualidade. Não invente informações: ${t}`],
  ['Executar', t => `Execute a tarefa a seguir. Explique escolhas e entregue um resultado utilizável. Se faltar informação, declare suas suposições: ${t}`],
  ['Revisar', t => `Revise criticamente o resultado da tarefa: ${t}. Aponte erros, lacunas e melhorias práticas. Não afirme ter testado algo que não testou.`]
];
let etapa = 0;
for (const [nome, url, , acesso] of ferramentas)
  $('ias').append(el('li', {}, el('a', { href: url, target: '_blank', rel: 'noopener' }, el('b', { textContent: nome }), el('span', { textContent: acesso }))));
etapas.forEach(([nome], i) => $('etapas').append(el('button', { type: 'button', textContent: nome, onclick: () => { etapa = i; rotear(); } })));
for (const t of ['Criar uma landing page', 'Pesquisar fontes sobre clima', 'Desenhar um logo', 'Comparar duas planilhas'])
  $('exemplos').append(el('button', { type: 'button', textContent: t, onclick: () => { $('tarefa').value = t; $('tarefa').dispatchEvent(new Event('input', { bubbles: true })); } }));
let acesas = '';
function rotear() {
  const tarefa = $('tarefa').value.trim();
  const [cat, nome] = regras.find(r => r[2].test(tarefa)) || ['planejamento', 'planejamento'];
  const sim = tarefa ? ferramentas.filter(f => f[2].split(' ').includes(cat)).slice(0, 4).map(f => f[0]) : [];
  [...$('ias').children].forEach((li, i) => li.classList.toggle('acesa', sim.includes(ferramentas[i][0])));
  const texto = tarefa ? `Parece uma tarefa de ${nome}. Sugestão: ${sim.join(', ')}.` : 'Descreva a tarefa para receber as sugestões.';
  if ($('resultado').textContent !== texto) $('resultado').textContent = texto;
  $('ordem').textContent = tarefa ? etapas[etapa][1](tarefa) : 'A ordem pronta aparece aqui.';
  $('copiar-ordem').disabled = !tarefa; $('copiar-ordem').textContent = 'Copiar ordem';
  [...$('etapas').children].forEach((b, i) => b.setAttribute('aria-pressed', i === etapa));
  if (acesas !== sim.join()) { acesas = sim.join(); ligarFios(true); }
}
function ligarFios(novo) {
  const m = $('mesa').getBoundingClientRect(), r = $('roteador').getBoundingClientRect();
  const x1 = r.right - m.left, meio = r.top - m.top + r.height / 2, luz = [...$('ias').querySelectorAll('.acesa')];
  $('fios').innerHTML = `<g${novo ? ' class="novo"' : ''}>` + luz.map((li, i) => {
    const c = li.getBoundingClientRect(), x2 = c.left - m.left - 6, y2 = c.top - m.top + c.height / 2 - 6, y1 = meio + (i - (luz.length - 1) / 2) * 16;
    const dobra = x1 + 24 + i * 14, d = Math.sign(y2 - y1) * Math.min(Math.abs(y2 - y1), 36);
    return `<path pathLength="1" d="M${x1} ${y1}H${dobra}L${dobra + Math.abs(d)} ${y1 + d}V${y2}H${x2}"/>`;
  }).join('') + '</g>';
}
const tamanhoMesa = new ResizeObserver(() => ligarFios()); tamanhoMesa.observe($('mesa'));
addEventListener('noah:aba', () => ligarFios(true));
$('tarefa').addEventListener('input', rotear);
$('roteador').onsubmit = e => e.preventDefault();
$('copiar-ordem').onclick = async () => {
  try { await navigator.clipboard.writeText($('ordem').textContent); $('copiar-ordem').textContent = 'Copiada'; }
  catch { getSelection().selectAllChildren($('ordem')); $('copiar-ordem').textContent = 'Use Ctrl+C'; }
};
rotear();
// a caixa escreve os exemplos sozinha até a pessoa usar a mesa
let meu = true, fila = 0, digitando = 0, descanso = 1;
$('resultado').setAttribute('aria-live', 'off');
addEventListener('noah:mexeu', e => { if (e.detail === 'mesa') { meu = false; clearInterval(digitando); $('resultado').removeAttribute('aria-live'); rotear(); } });
addEventListener('noah:passo', e => {
  if (e.detail !== 'mesa' || !meu || digitando || descanso-- > 0) return;
  const frase = $('exemplos').children[fila++ % $('exemplos').children.length].textContent; let n = 0;
  digitando = setInterval(() => {
    $('tarefa').value = frase.slice(0, ++n);
    if (n >= frase.length) { clearInterval(digitando); digitando = 0; descanso = 2; rotear(); }
  }, 45);
});

/* ---------- Assinatura: quando a venda abrir, cole aqui o endereço da página de pagamento ---------- */
const PAGAMENTO = '';
for (const b of document.querySelectorAll('[data-assinar]')) b.onclick = () => { if (PAGAMENTO) location.href = PAGAMENTO; else $('assinar').showModal(); };
$('assinar').addEventListener('click', e => { if (e.target === $('assinar') || e.target.closest('[data-fechar],a')) $('assinar').close(); });
if (PAGAMENTO) $('aviso-venda').hidden = true;

/* ---------- Noah Foco e Noah Notas: exemplos para testar as abas de sistemas ---------- */
{
  let total = 25 * 60, resta = total, fim = 0, conta = 0;
  const pintar = () => { $('foco-tempo').textContent = `${String(Math.floor(resta / 60)).padStart(2, '0')}:${String(resta % 60).padStart(2, '0')}`; $('foco-barra').style.transform = `scaleX(${1 - resta / total})`; $('foco-ir').textContent = conta ? 'Pausar' : resta === 0 ? 'Começar de novo' : resta < total ? 'Continuar' : 'Começar'; };
  const parar = () => { clearInterval(conta); conta = 0; };
  const andar = () => { resta = Math.max(0, Math.ceil((fim - Date.now()) / 1000)); if (!resta) { parar(); tocar('confirmar'); } pintar(); };
  $('foco-ir').onclick = () => { if (conta) { andar(); parar(); } else { if (!resta) resta = total; fim = Date.now() + resta * 1000; conta = setInterval(andar, 250); } pintar(); };
  $('foco-zerar').onclick = () => { parar(); resta = total; pintar(); };
  for (const b of $('foco-modos').children) b.onclick = () => { parar(); resta = total = b.dataset.min * 60; for (const x of $('foco-modos').children) x.setAttribute('aria-pressed', x === b); pintar(); };

  let notas; try { notas = JSON.parse(ler('noah-notas')); } catch {}
  if (!Array.isArray(notas)) notas = ['Testar o Noah Play na TV'];
  const listar = aviso => {
    $('notas-lista').replaceChildren(...notas.map((t, i) => { const b = el('button', { type: 'button', textContent: 'Apagar', onclick: () => { notas.splice(i, 1); listar('Nota apagada.'); $('nota-texto').focus({ preventScroll: true }); } }); b.setAttribute('aria-label', 'Apagar a nota: ' + t); return el('li', {}, el('span', { textContent: t }), b); }));
    $('notas-aviso').textContent = aviso || (notas.length ? '' : 'Nenhuma nota ainda. Escreva a primeira acima.');
    if (aviso) guardar('noah-notas', JSON.stringify(notas));
  };
  $('notas-nova').onsubmit = e => { e.preventDefault(); const t = $('nota-texto').value.trim(); if (!t) return $('nota-texto').focus(); notas.unshift(t); $('nota-texto').value = ''; listar('Nota guardada neste navegador.'); };
  listar();
}

/* ---------- Opinião: monta a mensagem para o GitHub ---------- */
const nomes = { NoahPlay: 'Noah Play', 'Atlas-ia': 'Atlas IA' };
const recado = () => { const f = new FormData($('recado')); return { repo: f.get('prog'), titulo: `${f.get('tipo')}: ${nomes[f.get('prog')]}`, texto: $('msg').value.trim() }; };
function atualizarLink() { const r = recado(); $('enviar').href = `https://github.com/nehicozer/${r.repo}/issues/new?` + new URLSearchParams({ title: r.titulo, body: r.texto }); $('aviso').textContent = ''; }
$('recado').addEventListener('input', atualizarLink);
$('recado').onsubmit = e => e.preventDefault();
$('enviar').onclick = e => { if (!$('msg').value.trim()) { e.preventDefault(); $('aviso').textContent = 'Escreva sua mensagem antes de abrir o GitHub.'; $('msg').focus(); } };
$('copiar').onclick = async () => {
  const r = recado();
  if (!r.texto) { $('aviso').textContent = 'Escreva sua mensagem antes de copiar.'; $('msg').focus(); return; }
  try { await navigator.clipboard.writeText(`${r.titulo}\n\n${r.texto}`); $('aviso').textContent = 'Mensagem copiada.'; }
  catch { $('msg').select(); $('aviso').textContent = 'Não deu para copiar sozinho. O texto está selecionado: use Ctrl+C.'; }
};
atualizarLink();
}

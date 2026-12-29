// Temporário: seletor para o Neto comparar cores. Depois da escolha, as cores vão para :root em estilo.css e este arquivo sai.
{
const papeis = 'abre abre-t esq dir play play-t titulo tela tela-t atlas atlas-t luz luz-t carta carta-t prox prox-t op op-t bot bot-t tit caixa caixa-t campo campo-t campo-b carta-atlas dir-claro dir-cor vez vez-t'.split(' ');
// Marinho é o padrão de estilo.css; Chat usa os tons do print do chat.
const paletas = {
  Marinho: '',
  Chat: '#191919 #ffffff #ffffff #08b490 #0b0b0b #ffffff #08b490 #162925 #ffffff #191919 #ffffff #08b490 #07140f #162925 #ffffff #162925 #ffffff #191919 #ffffff #08b490 #07140f #08b490 #162925 #ffffff #191919 #ffffff #4a5a55 #162925 #08b490 #08b490 #08b490 #07140f'
};
const lista = document.createElement('div');
function usar(nome) {
  const cores = paletas[nome].split(' ');
  papeis.forEach((p, i) => cores[i] ? document.documentElement.style.setProperty('--' + p, cores[i]) : document.documentElement.style.removeProperty('--' + p));
  for (const b of lista.children) b.setAttribute('aria-pressed', b.dataset.nome === nome);
}
for (const nome in paletas) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.nome = nome;
  b.innerHTML = '<i>' + (nome === 'Chat' ? ['#191919', '#08b490', '#ffffff'] : ['#07163a', '#e6eaf2', '#8fb4ff']).map(x => `<b style="background:${x}"></b>`).join('') + '</i>' + nome;
  b.onclick = () => { usar(nome); try { localStorage.setItem('noah-paleta-3', nome); } catch {} };
  lista.append(b);
}
lista.className = 'provar'; lista.setAttribute('role', 'group'); lista.setAttribute('aria-label', 'Comparar as cores do site');
document.querySelector('header').append(lista);
let salva; try { salva = localStorage.getItem('noah-paleta-3'); } catch {}
usar(salva in paletas ? salva : 'Marinho');
}

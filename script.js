{
/* ======== CONFIGURAÇÃO — trocar pelos dados reais do projeto ======== */
const CONFIG = {
  instagram: 'https://www.instagram.com/',   // ex.: 'https://www.instagram.comvidasdofuturo/'
  whatsapp:  '',                             // ex.: '5598900000000' (DDI + DDD + número, só dígitos)
  coordenadora: '5598989146766'              // WhatsApp que recebe os cadastros — número de TESTE, trocar pelo da coordenadora
};
/* =================================================================== */

const waLink = msg => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}` : CONFIG.instagram;

document.querySelectorAll('[data-ig]').forEach(a => { a.href = CONFIG.instagram; a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* galeria */
const fotos = [
  ['1513086670993-297187d3a281', 'Menina regando uma árvore'],
  ['1488521787991-ed7bbaae773c', 'Crianças sorrindo'],
  ['1598335624134-5bceb5de202d', 'Plantio de árvore'],
  ['1585735197098-b96a813183c6', 'Dois meninos sorrindo'],
  ['1542815760-9558be153655', 'Mutirão de plantio'],
  ['1787385974057-18d07d504d81', 'Criança com chapéu de palha'],
  ['1776660913956-213dc8e7e1af', 'Crianças sentadas ao ar livre'],
  ['1621353417044-d9585aee7346', 'Meninas perto de uma árvore'],
  ['1547496614-d145e2fa88ed', 'Meninos sorrindo'],
  ['1599059813005-11265ba4b4ce', 'Voluntários organizando doações'],
  ['1677128354559-62814c7d07e2', 'Crianças brincando numa árvore'],
  ['1758599668203-05ee0bca83ef', 'Voluntária sorrindo']
];
const ratios = ['3/4','1/1','4/5','3/4','1/1','4/5','1/1','3/4','4/5','1/1','3/4','1/1'];
document.getElementById('gallery').innerHTML = fotos.map(([id, alt], i) =>
  `<a class="g-item rv" href="${CONFIG.instagram}" target="_blank" rel="noopener" style="transition-delay:${(i % 4) * .06}s">
     <img loading="lazy" style="aspect-ratio:${ratios[i]};object-fit:cover" src="https://images.unsplash.com/photo-${id}?w=600&q=70&auto=format&fit=crop" alt="${alt}">
     <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>Ver no Instagram</span>
   </a>`).join('');

/* marquee */
const words = ['Educação','Afeto','Cuidado','Comunidade','Esperança','Futuro'];
const half = words.concat(words).map(w => `<span>${w}</span>`).join('');
document.getElementById('marquee').innerHTML = half + half;

/* menu mobile */
const drawer = document.getElementById('drawer');
document.getElementById('openMenu').onclick = () => drawer.classList.add('open');
document.getElementById('closeMenu').onclick = () => drawer.classList.remove('open');
drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

/* header */
const hdr = document.getElementById('hdr');
let tick = false;
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { hdr.classList.toggle('solid', scrollY > 40); tick = false; }); } }, { passive: true });

/* reveal */
const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => revealObs.observe(el));

/* cadastro de voluntário */
const toast = document.getElementById('toast');
let toastT;
const showToast = t => { toast.textContent = t; toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 3200); };
const $ = id => document.getElementById(id);
const form = $('volForm'), reg = $('reg'), done = $('regDone');
const steps = [...form.querySelectorAll('.step')];
const total = steps.length;
const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
let cur = 0;

// máscara do WhatsApp: (98) 9 9123-1854
$('vTel').addEventListener('input', e => {
  const d = e.target.value.replace(/\D/g, '').slice(0, 11);
  let v = d;
  if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 3) v = `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3)}`;
  if (d.length > 7) v = `(${d.slice(0, 2)}) ${d.slice(2, 3)} ${d.slice(3, 7)}-${d.slice(7)}`;
  e.target.value = v;
});
$('vIdade').addEventListener('input', e => {
  e.target.value = e.target.value.replace(/\D/g, '');
  const n = +e.target.value;
  $('hintIdade').classList.toggle('show', n > 0 && n < 18);
});

const rules = {
  nome:  v => v.length >= 3,
  tel:   v => v.replace(/\D/g, '').length >= 10,
  idade: v => +v >= 8 && +v <= 99,
  txt:   v => v.length >= 2,
  email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
};
function validate(step) {
  let first = null;
  step.querySelectorAll('[data-rule]').forEach(el => {
    const bad = !rules[el.dataset.rule](el.value.trim());
    el.closest('.field').classList.toggle('bad', bad);
    if (bad && !first) first = el;
  });
  step.querySelectorAll('[data-group]').forEach(f => {
    const bad = !f.querySelector('input:checked');
    f.classList.toggle('bad', bad);
    if (bad && !first) first = f.querySelector('input');
  });
  if (first) first.focus();
  return !first;
}
form.addEventListener('input', e => { const f = e.target.closest('.field'); if (f) f.classList.remove('bad'); });
form.addEventListener('change', e => { const f = e.target.closest('.field'); if (f) f.classList.remove('bad'); });

function bringIntoView() {
  const top = reg.getBoundingClientRect().top;
  if (top < 70) scrollTo({ top: scrollY + top - 90, behavior: 'smooth' });
}
function go(n) {
  steps[cur].classList.remove('is-on');
  cur = n;
  steps[cur].classList.add('is-on');
  $('regNum').textContent = cur + 1;
  $('regLabel').textContent = `Etapa ${cur + 1} de ${total} · ${steps[cur].dataset.title}`;
  $('regBar').style.width = ((cur + 1) / total * 100) + '%';
  $('regBack').style.visibility = cur ? 'visible' : 'hidden';
  $('regNext').innerHTML = (cur === total - 1 ? 'Gerar meu cadastro ' : 'Continuar ') + arrow;
  bringIntoView();
}

const checked = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(i => i.value);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function finish() {
  const d = {
    nome: $('vNome').value.trim().replace(/\s+/g, ' '),
    tel: $('vTel').value.trim(),
    idade: $('vIdade').value.trim(),
    bairro: $('vBairro').value.trim(),
    email: $('vEmail').value.trim(),
    areas: checked('area').join(', '),
    hab: $('vHab').value.trim().replace(/\s+/g, ' '),
    dias: checked('dia').join(', '),
    turnos: checked('turno').join(', '),
    origem: $('vOrigem').value
  };
  const msg = [
    'Olá! Acabei de fazer meu cadastro de voluntário(a) pelo site do *Vidas do Futuro*.',
    '',
    `*Nome:* ${d.nome}`,
    `*Idade:* ${d.idade} anos`,
    `*WhatsApp:* ${d.tel}`,
    `*Bairro:* ${d.bairro}`,
    d.email ? `*E-mail:* ${d.email}` : null,
    '',
    `*Quero ajudar com:* ${d.areas}`,
    d.hab ? `*Habilidades:* ${d.hab}` : null,
    '',
    `*Dias:* ${d.dias}`,
    `*Turnos:* ${d.turnos}`,
    d.origem ? `*Conheci o projeto por:* ${d.origem}` : null
  ].filter(l => l !== null).join('\n');

  const link = CONFIG.coordenadora
    ? `https://wa.me/${CONFIG.coordenadora}?text=${encodeURIComponent(msg)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;

  const rows = [
    ['Nome', d.nome], ['Idade', d.idade + ' anos'], ['WhatsApp', d.tel], ['Bairro', d.bairro],
    ['E-mail', d.email], ['Quer ajudar com', d.areas], ['Habilidades', d.hab],
    ['Disponibilidade', `${d.dias} · ${d.turnos}`]
  ].filter(r => r[1]);
  $('doneSum').innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
  $('doneTitle').textContent = `Tudo pronto, ${d.nome.split(' ')[0]}!`;
  $('doneLink').value = link;
  $('doneSend').href = link;

  form.hidden = true;
  done.hidden = false;
  $('regLabel').textContent = 'Revise e envie';
  $('regCount').innerHTML = '<b>✓</b>';
  $('regBar').style.width = '100%';
  bringIntoView();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate(steps[cur])) return;
  cur < total - 1 ? go(cur + 1) : finish();
});
$('regBack').addEventListener('click', () => go(cur - 1));
$('doneEdit').addEventListener('click', () => {
  done.hidden = true;
  form.hidden = false;
  $('regCount').innerHTML = `<b id="regNum">1</b>/${total}`;
  go(0);
});
$('doneSend').addEventListener('click', () => showToast('Abrindo o WhatsApp… é só tocar em enviar.'));
$('doneCopy').addEventListener('click', () => {
  const inp = $('doneLink');
  const ok = () => { $('doneCopy').textContent = 'Copiado'; setTimeout(() => $('doneCopy').textContent = 'Copiar link', 2000); };
  if (navigator.clipboard) navigator.clipboard.writeText(inp.value).then(ok, () => { inp.select(); document.execCommand('copy'); ok(); });
  else { inp.select(); document.execCommand('copy'); ok(); }
});

/* pássaros voando */
const NS = 'http://www.w3.org/2000/svg';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function flock(host, count, delayBase) {
  if (reduce) return;
  for (let i = 0; i < count; i++) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', '60'); svg.setAttribute('height', '30'); svg.setAttribute('viewBox', '-30 -15 60 30');
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'bird');
    g.innerHTML = `<path class="wl" d="M0 0 C-6 -8 -14 -9 -22 -4 C-14 -4 -7 -2 0 0z" fill="#2f3a2c"/><path class="wr" d="M0 0 C6 -8 14 -9 22 -4 C14 -4 7 -2 0 0z" fill="#2f3a2c"/><ellipse cx="0" cy="1" rx="4" ry="2.4" fill="#2f3a2c"/>`;
    const speed = .42 + Math.random() * .2;
    g.querySelectorAll('.wl,.wr').forEach(w => { w.style.animationDuration = speed + 's'; w.style.animationDelay = (-Math.random()) + 's'; });
    svg.appendChild(g); host.appendChild(svg);
    const scale = .55 + Math.random() * .55;
    const fly = () => {
      const W = host.clientWidth, H = host.clientHeight;
      const y0 = H * (.08 + Math.random() * .35), y1 = y0 - 40 - Math.random() * 80;
      const dur = 14000 + Math.random() * 9000;
      const a = svg.animate([
        { transform: `translate(-80px,${y0}px) scale(${scale})`, opacity: 0 },
        { opacity: .85, offset: .08 },
        { transform: `translate(${W * .5}px,${(y0 + y1) / 2 + 30 * Math.sin(i)}px) scale(${scale})`, offset: .5 },
        { opacity: .85, offset: .92 },
        { transform: `translate(${W + 80}px,${y1}px) scale(${scale})`, opacity: 0 }
      ], { duration: dur, easing: 'linear' });
      a.onfinish = () => setTimeout(fly, 1500 + Math.random() * 6000);
    };
    svg.style.opacity = 0;
    setTimeout(fly, delayBase + i * 1400 + Math.random() * 1200);
  }
}
flock(document.getElementById('sky'), 4, 4200);
flock(document.getElementById('sky2'), 3, 0);

/* início da animação */
let started = false;
const start = () => { if (started) return; started = true; requestAnimationFrame(() => document.body.classList.add('ready')); };
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(start, 150));
setTimeout(start, 1200);
}

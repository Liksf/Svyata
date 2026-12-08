const PARK_LOCATIONS = [
  { id: 'kupalle',          name: 'Статуя Купалле',               x: 83.5, y: 73.6, desc: 'скульптура, обряд, вода' },
  { id: 'maslenitsa',       name: 'Статуя Масленіца',             x: 65.1, y: 29.3, desc: 'скульптура женщины в костюме' },
  { id: 'skatepark',        name: 'Скейт-парк',                   x: 70.0, y: 20.9, desc: 'скейт, самокат, велосипед, ролики, движ' },
  { id: 'bagach',           name: 'Статуя Багач',                 x: 35.6, y: 48.5, desc: 'рог изобилия' },
  { id: 'kolyadovshchiki',  name: 'Статуя Колядовщиков',          x: 13.9, y: 32.5, desc: 'ряженые' },
  { id: 'star',             name: 'Калядная зорка',               x: 15.5, y: 16.3, desc: 'вифлеемская звезда' },
  { id: 'sand-playground',  name: 'Площадка на песчаном покрытии',x: 37.3, y: 19.0, desc: 'детская площадка' },
  { id: 'foodcourt',        name: 'Фудкорт',                      x: 24.9, y: 72.5, desc: 'драники, колдуны, сбитень' },
  { id: 'gazebo',           name: 'Беседки',                      x: 9.6,  y: 90.4, desc: 'тихий отдых, спокойствие' },
  { id: 'rubber-playground',name: 'Площадка на резиновом покрытии',x: 82.3, y: 43.6, desc: 'детская площадка' },
  { id: 'stage',            name: 'Центральная сцена',            x: 49.5, y: 43.3, desc: 'концерты, праздники, движ' },
  { id: 'kupalle-relax',    name: 'Зона отдыха у Купалле',        x: 61.7, y: 93.9, desc: 'релакс, коконы, босоногая тропа, спокойствие' }
];

const PARK_PATHS = {
  nodes: {
    p1:  { x: 51.9,  y: 98.6 }, p2:  { x: 46.6,  y: 91.6 }, p3:  { x: 41.0,  y: 91.1 },
    p4:  { x: 34.4,  y: 88.1 }, p5:  { x: 30.3,  y: 93.6 }, p6:  { x: 18.6,  y: 90.4 },
    p7:  { x: 11.5,  y: 90.4 }, p8:  { x: 14.2,  y: 84.6 }, p9:  { x: 21.5,  y: 75.1 },
    p10: { x: 19.2,  y: 67.0 }, p11: { x: 23.3,  y: 63.8 }, p12: { x: 35.6,  y: 48.7 },
    p13: { x: 38.7,  y: 41.5 }, p14: { x: 46.1,  y: 30.9 }, p15: { x: 57.1,  y: 31.1 },
    p16: { x: 60.0,  y: 36.6 }, p17: { x: 64.9,  y: 29.3 }, p18: { x: 68.2,  y: 22.8 },
    p19: { x: 70.8,  y: 19.7 }, p20: { x: 81.8,  y: 33.2 }, p21: { x: 81.6,  y: 39.2 },
    p22: { x: 80.7,  y: 45.1 }, p23: { x: 71.0,  y: 39.4 }, p24: { x: 67.6,  y: 39.8 },
    p25: { x: 69.8,  y: 45.7 }, p26: { x: 71.5,  y: 53.2 }, p27: { x: 77.3,  y: 65.8 },
    p28: { x: 82.5,  y: 72.5 }, p29: { x: 78.4,  y: 78.8 }, p30: { x: 83.1,  y: 83.5 },
    p31: { x: 81.5,  y: 87.0 }, p32: { x: 79.1,  y: 89.5 }, p33: { x: 73.3,  y: 90.9 },
    p34: { x: 67.4,  y: 87.8 }, p35: { x: 62.2,  y: 89.0 }, p36: { x: 59.5,  y: 93.4 },
    p37: { x: 36.1,  y: 38.7 }, p38: { x: 32.0,  y: 38.7 }, p39: { x: 31.6,  y: 35.2 },
    p40: { x: 38.5,  y: 23.7 }, p41: { x: 33.8,  y: 20.8 }, p42: { x: 28.9,  y: 39.7 },
    p43: { x: 24.8,  y: 40.1 }, p44: { x: 17.0,  y: 42.7 }, p45: { x: 13.8,  y: 33.9 },
    p46: { x: 15.8,  y: 22.5 }, p47: { x: 16.7,  y: 16.5 }, p48: { x: 57.4,  y: 18.4 },
    p49: { x: 53.5,  y: 12.2 }, p50: { x: 51.8,  y: 5.7  }, p51: { x: 49.8,  y: 2.0  },
    p52: { x: 46.4,  y: 1.7  }, p53: { x: 45.2,  y: 7.1  }, p54: { x: 42.2,  y: 15.6 },
    p55: { x: 58.6,  y: 86.5 }, p56: { x: 58.1,  y: 81.8 }, p57: { x: 49.3,  y: 73.7 },
    p58: { x: 45.9,  y: 60.6 }, p59: { x: 43.1,  y: 51.4 }, p60: { x: 43.2,  y: 46.8 },
    p61: { x: 63.3,  y: 42.0 }, p62: { x: 64.8,  y: 51.4 }, p63: { x: 67.3,  y: 63.8 },
    p64: { x: 69.9,  y: 71.1 }, p65: { x: 67.0,  y: 75.8 }, p66: { x: 74.5,  y: 72.5 },
    p67: { x: 86.5,  y: 58.8 }, p68: { x: 89.5,  y: 55.0 }, p69: { x: 94.8,  y: 48.0 },
    p70: { x: 96.1,  y: 42.9 }, p71: { x: 90.2,  y: 39.5 }, p72: { x: 86.5,  y: 36.5 },
    p73: { x: 15.0,  y: 60.3 }, p74: { x: 12.5,  y: 54.9 }, p75: { x: 6.1,   y: 51.7 },
    p76: { x: 12.5,  y: 46.8 }, p77: { x: 4.9,   y: 45.1 }, p78: { x: 5.2,   y: 37.4 },
    p79: { x: 3.8,   y: 31.4 }, p80: { x: 3.5,   y: 19.6 }, p81: { x: 3.7,   y: 13.5 },
    p82: { x: 35.7,  y: 94.6 }, p83: { x: 37.7,  y: 90.2 }
  },
  edges: [
    ['p1','p2'], ['p2','p3'], ['p3','p4'], ['p4','p5'], ['p5','p6'], ['p6','p7'], ['p7','p8'], ['p8','p9'], ['p9','p10'], ['p10','p11'],
    ['p11','p12'], ['p12','p13'], ['p13','p14'], ['p14','p15'], ['p15','p16'], ['p16','p17'], ['p17','p18'], ['p18','p19'], ['p19','p20'], ['p20','p21'],
    ['p21','p22'], ['p22','p23'], ['p23','p24'], ['p24','p25'], ['p25','p26'], ['p26','p27'], ['p27','p28'], ['p28','p29'], ['p29','p30'], ['p30','p31'],
    ['p31','p32'], ['p32','p33'], ['p33','p34'], ['p34','p35'], ['p35','p36'], ['p12','p37'], ['p37','p38'], ['p38','p39'], ['p39','p40'], ['p40','p41'],
    ['p38','p42'], ['p42','p43'], ['p43','p44'], ['p44','p45'], ['p45','p46'], ['p46','p47'], ['p15','p48'], ['p48','p49'], ['p49','p50'], ['p50','p51'],
    ['p51','p52'], ['p52','p53'], ['p53','p54'], ['p14','p54'], ['p35','p55'], ['p55','p56'], ['p56','p57'], ['p57','p58'], ['p58','p59'], ['p59','p60'],
    ['p60','p61'], ['p61','p62'], ['p62','p63'], ['p63','p64'], ['p64','p65'], ['p64','p66'], ['p66','p28'], ['p28','p67'], ['p67','p68'], ['p68','p69'],
    ['p69','p70'], ['p70','p71'], ['p71','p72'], ['p72','p20'], ['p11','p73'], ['p73','p74'], ['p74','p75'], ['p75','p76'], ['p76','p44'], ['p75','p77'],
    ['p77','p78'], ['p78','p79'], ['p79','p80'], ['p80','p81'], ['p81','p82'], ['p82','p83'], ['p83','p1']
  ]
};

const LOCATION_TO_NODE = {
  kupalle: 'p28', maslenitsa: 'p17', skatepark: 'p18', bagach: 'p12',
  kolyadovshchiki: 'p45', star: 'p47', 'sand-playground': 'p2',
  foodcourt: 'p6', gazebo: 'p7', 'rubber-playground': 'p22',
  stage: 'p60', 'kupalle-relax': 'p36'
};

function findPathOnGraph(startId, endId) {
  const nodes = PARK_PATHS.nodes;
  const edges = PARK_PATHS.edges;
  const adj = {};
  Object.keys(nodes).forEach(k => adj[k] = []);
  edges.forEach(([a, b]) => {
    const da = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
    adj[a].push({ to: b, w: da });
    adj[b].push({ to: a, w: da });
  });

  const dist = {}, prev = {};
  Object.keys(nodes).forEach(k => { dist[k] = Infinity; prev[k] = null; });
  dist[startId] = 0;
  const visited = new Set();

  while (visited.size < Object.keys(nodes).length) {
    let u = null, best = Infinity;
    for (const k in dist) {
      if (!visited.has(k) && dist[k] < best) { best = dist[k]; u = k; }
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    if (u === endId) break;
    adj[u].forEach(({ to, w }) => {
      const nd = dist[u] + w;
      if (nd < dist[to]) { dist[to] = nd; prev[to] = u; }
    });
  }

  if (dist[endId] === Infinity) return null;
  const path = [];
  let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return path;
}

function optimizeRouteOrder(routeIds) {
  if (routeIds.length < 3) return routeIds;
  const getNode = (id) => LOCATION_TO_NODE[id];
  const getCoords = (nodeId) => PARK_PATHS.nodes[nodeId];
  const dist = (a, b) => {
    const p1 = getCoords(a); const p2 = getCoords(b);
    if (!p1 || !p2) return Infinity;
    return Math.hypot(p1.x - p2.x, p1.y - p2.y);
  };

  let best = null; let bestLen = Infinity;
  const used = new Array(routeIds.length).fill(false);
  const current = [];

  function backtrack() {
    if (current.length === routeIds.length) {
      let len = 0;
      for (let i = 0; i < current.length - 1; i++) len += dist(getNode(current[i]), getNode(current[i + 1]));
      len += dist(getNode(current[current.length - 1]), getNode(current[0]));
      
      if (len < bestLen) { bestLen = len; best = current.slice(); }
      return;
    }
    for (let i = 0; i < routeIds.length; i++) {
      if (used[i]) continue;
      used[i] = true; current.push(routeIds[i]);
      backtrack();
      current.pop(); used[i] = false;
    }
  }
  backtrack();
  const finalRoute = best || routeIds;
  if (finalRoute.length > 2) finalRoute.push(finalRoute[0]);
  return finalRoute;
}

async function getRouteFromAI(answers) {
  const allowedIds = PARK_LOCATIONS.map(l => l.id);

  const locationList = PARK_LOCATIONS.map(l =>
    `- ${l.id}: ${l.name} (${l.desc})`
  ).join('\n');

  const prompt = `Ты — помощник по парку.
Пользователь ответил: ${answers}

Вот ЕДИНСТВЕННЫЕ доступные локации (id, название, описание):
${locationList}

ЖЁСТКОЕ ПРАВИЛО:
- Выбирай ТОЛЬКО id из списка выше.
- НЕ придумывай новые id.
- НЕ используй id, которых нет в списке.
- Разрешённые id: ${allowedIds.join(', ')}

Выбери 4-6 локаций в логичном порядке для прогулки.
Ответь ТОЛЬКО JSON-массивом id. Пример: ["bagach","foodcourt","kupalle"]`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer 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',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'openrouter/free',
      messages: [{ role: 'user', content: prompt }]
    })
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || 'Ошибка OpenRouter ' + response.status);

  const text = data.choices[0].message.content.trim();
  const jsonMatch = text.match(/\[.*\]/s);
  if (!jsonMatch) throw new Error('AI вернул не JSON');

  let routeIds = JSON.parse(jsonMatch[0]);

  routeIds = routeIds.filter(id => allowedIds.includes(id));

  if (routeIds.length < 2) {
    throw new Error('ИИ не выбрал ни одной корректной локации');
  }
  return routeIds;
}

function drawSmoothRoute(routeIds, canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const mapImg = document.querySelector('.plan');
  if (!mapImg) return;

  canvas.width = mapImg.clientWidth;
  canvas.height = mapImg.clientHeight;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (canvas.width === 0 || canvas.height === 0) return;

  const segments = [];
  for (let i = 0; i < routeIds.length - 1; i++) {
    const a = LOCATION_TO_NODE[routeIds[i]];
    const b = LOCATION_TO_NODE[routeIds[i + 1]];
    if (!a || !b) continue;
    const path = findPathOnGraph(a, b);
    if (path) segments.push(path);
  }

  if (!segments.length) return;
  const pts = [];
  segments.forEach((seg, idx) => {
    seg.forEach((nodeId, i) => {
      if (idx > 0 && i === 0) return;
      const n = PARK_PATHS.nodes[nodeId];
      pts.push({ x: (n.x / 100) * canvas.width, y: (n.y / 100) * canvas.height });
    });
  });

  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }

  ctx.strokeStyle = 'red';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.setLineDash([12, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  routeIds.forEach((id, i) => {
    if (i === routeIds.length - 1 && routeIds[0] === id) return;
    const nodeId = LOCATION_TO_NODE[id];
    if (!nodeId) return;
    const n = PARK_PATHS.nodes[nodeId];
    const x = (n.x / 100) * canvas.width;
    const y = (n.y / 100) * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'red';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(i + 1, x, y);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  const popups = document.querySelectorAll('.popup');
  function closeAll() { popups.forEach(p => p.classList.remove('is-open')); }

  document.querySelectorAll('.pin').forEach(function (pin) {
    pin.addEventListener('click', function (event) {
      event.stopPropagation();
      const popup = document.getElementById('popup-' + pin.dataset.id);
      if (!popup) return;
      const isOpen = popup.classList.contains('is-open');
      closeAll();
      if (!isOpen) popup.classList.add('is-open');
    });
  });

  document.querySelectorAll('.news-card--clickable').forEach(function (card) {
    card.addEventListener('click', function (event) {
      event.stopPropagation();
      const popup = document.getElementById('news-popup-' + card.dataset.news);
      if (popup) { closeAll(); popup.classList.add('is-open'); }
    });
  });

  document.querySelectorAll('.popup__close').forEach(function (btn) {
    btn.addEventListener('click', function (event) { event.stopPropagation(); closeAll(); });
  });

  popups.forEach(function (popup) {
    popup.addEventListener('click', function (event) { if (event.target === popup) closeAll(); else event.stopPropagation(); });
  });

  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeAll(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const helperBtn = document.querySelector('.helper');
  const modal = document.getElementById('ai-modal');
  const form = document.getElementById('ai-form');
  const input = document.getElementById('ai-input');
  if (!helperBtn || !modal) return;

  function closeModal() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); }

  helperBtn.addEventListener('click', function (event) { event.preventDefault(); modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); setTimeout(() => input && input.focus(), 50); });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) { input.focus(); return; }

    try {
      const routeIdsRaw = await getRouteFromAI(value);
      const routeIds = optimizeRouteOrder(routeIdsRaw);
      const routeName = 'Маршрут ' + new Date().toLocaleDateString('ru-RU');

      const toggle = document.getElementById('route-toggle');
      if (toggle) toggle.hidden = false;
      const canvas = document.getElementById('route-canvas');
      if (canvas) canvas.style.display = 'block';
      if (toggle) toggle.textContent = 'Скрыть маршрут';

      document.querySelector('.nav-link[data-target="home"]').click();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawSmoothRoute(routeIds, 'route-canvas');
        });
      });

      window.saveRoute({ name: routeName, points: routeIds, date: new Date().toLocaleString('ru-RU') });
      closeModal();
      input.value = '';
    } catch (err) {
      alert('Не удалось построить маршрут: ' + err.message);
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const links = document.querySelectorAll('.nav-link');
  const sections = {
    home: document.getElementById('section-home'), news: document.getElementById('section-news'),
    menu: document.getElementById('section-menu'), 'Sign-upForEveningGatherings': document.getElementById('section-Sign-upForEveningGatherings'),
    account: document.getElementById('section-account')
  };

  function showSection(name) {
    Object.keys(sections).forEach(key => { if (sections[key]) sections[key].hidden = key !== name; });
    links.forEach(link => link.classList.toggle('is-active', link.dataset.target === name));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  links.forEach(link => link.addEventListener('click', e => { e.preventDefault(); showSection(link.dataset.target); }));
  showSection('home');
});

document.addEventListener('DOMContentLoaded', function () {
  const uploadBtn = document.getElementById('upload-photo-btn');
  const input = document.getElementById('photo-input');
  const gallery = document.getElementById('photo-gallery');
  const viewer = document.getElementById('photo-viewer');
  const viewerImg = document.getElementById('photo-viewer-img');
  const deleteBtn = document.getElementById('photo-delete-btn');
  if (!uploadBtn || !input || !gallery || !viewer) return;

  const photos = [];
  let activeIndex = -1;

  function closeViewer() { viewer.classList.remove('is-open'); viewer.setAttribute('aria-hidden', 'true'); activeIndex = -1; }
  function render() {
    gallery.innerHTML = '';
    photos.forEach((photo, index) => {
      const item = document.createElement('div');
      item.className = 'account-photo__item';
      const img = document.createElement('img');
      img.src = photo.url; img.className = 'account-photo__img';
      item.appendChild(img);
      item.addEventListener('click', () => { activeIndex = index; viewerImg.src = photo.url; viewer.classList.add('is-open'); viewer.setAttribute('aria-hidden', 'false'); });
      gallery.appendChild(item);
    });
  }

  uploadBtn.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    if (input.files) Array.from(input.files).forEach(file => { if (file.type.startsWith('image/')) photos.push({ url: URL.createObjectURL(file) }); });
    render(); input.value = '';
  });

  deleteBtn.addEventListener('click', () => {
    if (activeIndex >= 0 && photos[activeIndex]) { URL.revokeObjectURL(photos[activeIndex].url); photos.splice(activeIndex, 1); closeViewer(); render(); }
  });
  viewer.querySelectorAll('[data-close-photo]').forEach(el => el.addEventListener('click', closeViewer));
});

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation(); document.querySelectorAll('.popup').forEach(p => p.classList.remove('is-open'));
      const link = document.querySelector('.nav-link[data-target="' + btn.dataset.goto + '"]');
      if (link) link.click();
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const burger = document.getElementById('burger-btn');
  const navLinks = document.getElementById('nav-links');
  if (!burger || !navLinks) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  function closeMenu() { navLinks.classList.remove('is-open'); backdrop.classList.remove('is-open'); burger.classList.remove('is-open'); }
  burger.addEventListener('click', e => { e.stopPropagation(); if (navLinks.classList.contains('is-open')) closeMenu(); else { navLinks.classList.add('is-open'); backdrop.classList.add('is-open'); burger.classList.add('is-open'); } });
  backdrop.addEventListener('click', closeMenu);
  navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMenu(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const STORAGE_KEY = 'savedRoutes';
  const listEl = document.getElementById('saved-routes-list');
  const emptyEl = document.getElementById('saved-routes-empty');
  if (!listEl) return;

  function loadRoutes() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; } }
  function saveRoutes(routes) { localStorage.setItem(STORAGE_KEY, JSON.stringify(routes)); }

  function renderRoutes() {
    const routes = loadRoutes();
    listEl.querySelectorAll('.route-item').forEach(el => el.remove());
    if (!routes.length) { if (emptyEl) emptyEl.hidden = false; return; }
    if (emptyEl) emptyEl.hidden = true;

    routes.forEach(route => {
      const item = document.createElement('div'); item.className = 'route-item';
      const info = document.createElement('div'); info.className = 'route-item__info';
      const title = document.createElement('p'); title.className = 'route-item__title'; title.textContent = route.name || 'Маршрут';
      const date = document.createElement('p'); date.className = 'route-item__date'; date.textContent = route.date || '';
      info.appendChild(title); info.appendChild(date);

      const actions = document.createElement('div'); actions.className = 'route-item__actions';
      const openBtn = document.createElement('button'); openBtn.className = 'route-item__btn'; openBtn.textContent = 'Открыть';
      openBtn.addEventListener('click', () => window.dispatchEvent(new CustomEvent('route:open', { detail: route })));

      const delBtn = document.createElement('button'); delBtn.className = 'route-item__btn route-item__btn--delete'; delBtn.textContent = 'Удалить';
      delBtn.addEventListener('click', () => { saveRoutes(loadRoutes().filter(r => r.id !== route.id)); renderRoutes(); });

      actions.appendChild(openBtn); actions.appendChild(delBtn);
      item.appendChild(info); item.appendChild(actions);
      listEl.appendChild(item);
    });
  }

  window.saveRoute = function (route) {
    const routes = loadRoutes();
    route.id = route.id || ('route-' + Date.now());
    route.date = route.date || new Date().toLocaleString('ru-RU');
    routes.unshift(route); saveRoutes(routes); renderRoutes();
  };

  renderRoutes();
  document.addEventListener('click', e => { if (e.target.closest('.nav-link[data-target="account"]')) renderRoutes(); });
});

document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('route-toggle');
  const canvas = document.getElementById('route-canvas');
  if (!toggle || !canvas) return;
  toggle.addEventListener('click', () => {
    const hidden = canvas.style.display === 'none';
    canvas.style.display = hidden ? 'block' : 'none';
    toggle.textContent = hidden ? 'Скрыть маршрут' : 'Показать маршрут';
  });
});

document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('route:open', function (event) {
    const route = event.detail;
    if (!route.points || !route.points.length) return;

    document.querySelector('.nav-link[data-target="home"]').click();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        drawSmoothRoute(route.points, 'route-canvas');
        const toggle = document.getElementById('route-toggle');
        const canvas = document.getElementById('route-canvas');
        if (toggle) { toggle.hidden = false; toggle.textContent = 'Скрыть маршрут'; }
        if (canvas) canvas.style.display = 'block';
      });
    });
  });
});
window.addEventListener('load', function () {
  const supabase = window.supabaseClient;
  if (!supabase) return console.error('Supabase не подключен');

  const emailInput = document.getElementById('auth-email');
  const passInput = document.getElementById('auth-password');
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const btnLogout = document.getElementById('btn-logout');
  const statusEl = document.getElementById('auth-status');


  btnRegister?.addEventListener('click', async () => {
    const { data, error } = await supabase.auth.signUp({
      email: emailInput.value,
      password: passInput.value,
    });

    if (error) {
      statusEl.textContent = 'Ошибка: ' + error.message;
    } else {
      if (data.user) {
        await supabase.from('user_roles').insert({ user_id: data.user.id, role: 'user' });
      }
      statusEl.textContent = 'Успешно! Теперь войдите.';
    }
  });
  btnLogin?.addEventListener('click', async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput.value,
      password: passInput.value,
    });
    if (error) statusEl.textContent = 'Ошибка: ' + error.message;
  });
  btnLogout?.addEventListener('click', async () => {
    await supabase.auth.signOut();
  });

  async function updateUI() {
  const { data: { session } } = await supabase.auth.getSession();
  
  const authForm = document.getElementById('auth-form');
  const userProfile = document.getElementById('user-profile');
  const userNickname = document.getElementById('user-nickname');
  const userEmail = document.getElementById('user-email');
  const btnLogout = document.getElementById('btn-logout');
  const statusEl = document.getElementById('auth-status');

  if (session) {
    authForm.hidden = true;
    userProfile.hidden = false;
    btnLogout.hidden = false;

    const email = session.user.email;
    const nick = email.split('@')[0];
    
    userNickname.textContent = `Привет, ${nick}!`;
    userEmail.textContent = email;

    const { data: roleData } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', session.user.id)
      .single();

    const role = roleData ? roleData.role : 'user';

    document.querySelectorAll('.moderator-only').forEach(el => {
      if (el.id !== 'btn-logout') {
        el.hidden = role !== 'moderator';
      }
    });
    
  } else {
    authForm.hidden = false;
    userProfile.hidden = true;
    btnLogout.hidden = true;
    
    statusEl.textContent = '';
    document.querySelectorAll('.moderator-only').forEach(el => el.hidden = true);
  }
}
});
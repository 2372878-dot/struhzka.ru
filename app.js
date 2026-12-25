const places = [
  { id:'assumption', name:'Успенский собор', kind:'temple', label:'Действующий собор · Соборное дворище', distance:'центр', lat:60.7614,lng:46.2997, year:'1652–1653', story:'Главный собор Великого Устюга и центральная точка красного дворища. Каменная церковь возведена вместо прежней деревянной Успенской соборной церкви. Внутри сохранилась атмосфера северного церковного центра.' },
  { id:'prokopiy', name:'Прокопьевский собор', kind:'temple', label:'Действующий собор · Соборное дворище', distance:'центр', lat:60.7619,lng:46.3008, year:'1668', story:'Собор посвящён Великому Устюгу юродивому Прокопию. Он входит в ансамбль Соборного дворища и связан с одним из главных небесных покровителей города.' },
  { id:'ioann', name:'Иоанно-Предтеченская церковь', kind:'temple', label:'Действующий храм · Соборное дворище', distance:'центр', lat:60.7616,lng:46.3020, year:'1689', story:'Изящная церковная постройка над юго-восточным краем Соборного дворища. Дополняла ансамбль и сохранила типичные для Вологодского края решения ярусного построения.' },
  { id:'mikhailo', name:'Михайло-Архангельский монастырь', kind:'monastery', label:'Действующая обитель · центр города', distance:'0,8 км', lat:60.7596,lng:46.2983, year:'с XVII века', story:'Значимый монастырский комплекс Великого Устюга. Связывает археологическую память, церковную жизнь и панораму старого города. Режим посещения уточняйте заранее.' },
  { id:'trinity', name:'Троице-Гледенский монастырь', kind:'monastery', label:'Действующая обитель · за городом', distance:'4 км', lat:60.7953,lng:46.3119, year:'основан 1524', story:'Основан преподобным Макарием Гледенским в начале XVI века. Стоит у живописного поворота Сухоны и сохраняет один из выразительных ансамблей окрестностей Великого Устюга.' },
  { id:'voznesenie', name:'Церковь Вознесения Господня', kind:'temple', label:'Действующий храм · исторический центр', distance:'0,4 км', lat:60.7589,lng:46.3031, year:'1648', story:'Крупный приходской храм с богатой церковной историей. В период развития Великого Устюга Вознесенская церковь была важной точкой среди торговых и жилых улиц.' },
  { id:'bogoyavlenie', name:'Богоявленская церковь', kind:'temple', label:'Действующий храм · набережная Сухоны', distance:'0,6 км', lat:60.7568,lng:46.3056, year:'1685', story:'Приходской храм Богоявления стоял у старых судоходных путей. Для туриста он интересен как часть речного фасада города и связь Устюга с Сухоной.' },
  { id:'john-ustyug', name:'Церковь Иоанна Устюжского', kind:'temple', label:'Действующий храм · Текстильная сторона', distance:'0,7 км', lat:60.7561,lng:46.2984, year:'1693', story:'Посвящена Иоанну Устюжскому Блаженному — местному святому, чья память жива в устюжских преданиях. Храм связан с образом праведной жизни старого купеческого города.' },
  { id:'simeon', name:'Церковь Симеона Столпника', kind:'temple', label:'Действующий храм · исторический центр', distance:'0,5 км', lat:60.7591,lng:46.2964, year:'XVIII век', story:'Небольшая приходская церковь с северной колористикой. Точка полезна для маршрута по малоизвестным переулкам и жилой застройке XVIII–XIX веков.' },
  { id:'varlaam', name:'Церковь Варлаама Хутынского', kind:'temple', label:'Действующий храм · Ямская слобода', distance:'1 км', lat:60.7682,lng:46.2945, year:'1668', story:'Храм связывают с развитием Ямской слободы и дорогами из Устюга в вологодскую глубинку. Его облик дополняет маршрут по окраинным храмам.' },
  { id:'george', name:'Церковь Великомученика Георгия', kind:'temple', label:'Действующий храм · георгиевская сторона', distance:'1,1 км', lat:60.7688,lng:46.3072, year:'XVII век', story:'Приходская церковь Георгия Победоносца отражает традицию названных воинских и уличных храмов. Рядом удобно включить прогулку вдоль тихих старых улиц.' },
  { id:'sretenskaya', name:'Сретенская церковь', kind:'temple', label:'Действующий храм · у речных кварталов', distance:'0,8 км', lat:60.7552,lng:46.3021, year:'1680-е', story:'Храм в честь Сретения Господня относится к типу ранних приходских церквей города. Сохранившееся окружение помогает почувствовать плотность старой устюжской застройки.' },
  { id:'spaso', name:'Спасо-Преображенская церковь', kind:'temple', label:'Действующий храм · бывшая монастырская территория', distance:'0,5 км', lat:60.7583,lng:46.2937, year:'1648', story:'Церковь связана с прошлым Спасо-Преображенского монастыря. Она поддерживала монастырскую и приходскую жизнь в этой части города.' },
  { id:'nikolaevskaya', name:'Николаевская церковь', kind:'temple', label:'Действующий храм · Гостинодворская сторона', distance:'0,9 км', lat:60.7671,lng:46.3018, year:'1690-е', story:'Посвящена одному из почитаемых святых русской торговой культуры. Николаевский храм был естественной точкой маршрута купцов и приезжих гостей.' },
  { id:'vlasievskaya', name:'Власиевская церковь', kind:'temple', label:'Действующий храм · старый посад', distance:'1 км', lat:60.7704,lng:46.3004, year:'1665', story:'Храм Святого Власия сохраняет приходскую историю северной окраины посадской застройки. Внутреннее убранство и режим посещения лучше уточнить до поездки.' },
  { id:'vannogorod', name:'Ванногородская церковь Николая Чудотворца', kind:'temple', label:'Приходская церковь · Тихая сторона', distance:'1,3 км', lat:60.7715,lng:46.3065, year:'XVII век', story:'Малая приходская церковь раскрывает уличную ткань старого города вне Соборного дворища. Точка удобна для маршрута по тихим окраинным кварталам.' },
  { id:'mikhail-mirskiy', name:'Церковь Михаила Архангела Мирского', kind:'temple', label:'Приходская церковь · к северу от центра', distance:'1,4 км', lat:60.7732,lng:46.2950, year:'1680-е', story:'Местная церковь с редким посвящением демонстрирует разнообразие приходских культов Великого Устюга XVII–XVIII веков.' },
  { id:'chapel-suhona', name:'Часовня на Сухоне', kind:'chapel', label:'Памятное место · набережная', distance:'0,8 км', lat:60.7540,lng:46.3080, year:'современная', story:'Современный ориентир для остановки у воды. Часовня напоминает о речной истории города и помогает начать короткую прогулку вдоль Сухоны.' },
  { id:'lost-market', name:'Храмовая площадь старого торга', kind:'lost', label:'Утраченный ансамбль · историческое место', distance:'центр', lat:60.7627,lng:46.2966, year:'утрачен', story:'Во внутреннем городе храмы соседствовали с торговыми улицами. Современная точка обозначает ориентировочное историческое место утрат, не точное положение конкретной постройки.' },
  { id:'lost-river', name:'Речной храмовый участок', kind:'lost', label:'Утраченный объект · требует архивной сверки', distance:'0,7 км', lat:60.7554,lng:46.3064, year:'утрачен', story:'Место у Сухоны, где формировалась речная часть храмовой среды. Координата не утверждена как точное местоположение конкретного объекта.' },
  { id:'lost-sloboda', name:'Храмы Ямской слободы', kind:'lost', label:'Утраченный ансамбль · Ямская слобода', distance:'1 км', lat:60.7660,lng:46.2940, year:'утрачены', story:'Ямская слобода была связана с дорогами и перевозками. Сохранились сведения о приходах и постройках, но полный план требует архивного сверения.' }
];

const mapElement = document.querySelector('#map');
const listElement = document.querySelector('#place-list');
const searchInput = document.querySelector('#place-search');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const saved = new Set();
let activeFilter = 'all';
let activePlaceId = null;
let toastTimer;
let map;
let markerById = new Map();
let routeLine = null;

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function iconFor(kind) {
  return kind === 'monastery' ? '✳' : kind === 'lost' ? '·' : '✦';
}

function visiblePlaces() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  return places.filter((place) => {
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'temple' && (place.kind === 'temple' || place.kind === 'chapel')) || (activeFilter === 'monastery' && place.kind === 'monastery') || (activeFilter === 'lost' && place.kind === 'lost') || (activeFilter === 'saved' && saved.has(place.id));
    const matchesText = !query || `${place.name} ${place.label}`.toLocaleLowerCase('ru').includes(query);
    return matchesFilter && matchesText;
  });
}

function markerIcon(kind) {
  return L.divIcon({
    className: '',
    html: `<span class="custom-marker ${kind}"><i>${iconFor(kind)}</i></span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -23]
  });
}

function openRelatedIcon(place) {
  const shop = document.querySelector('#shop');
  shop.dataset.relatedPlace = place.name;
  const title = document.querySelector('#shop-related-title');
  if (title) title.textContent = `Образы, связанные с местом: ${place.name}`;
  shop.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`Подборка к месту «${place.name}»`);
}

function selectPlace(id, pan = true) {
  const place = places.find((item) => item.id === id);
  if (!place) return;
  activePlaceId = id;
  document.querySelectorAll('.place-item').forEach((item) => item.classList.toggle('active', item.dataset.id === id));
  const marker = markerById.get(id);
  if (map) {
    if (pan) map.setView([place.lat, place.lng], Math.max(map.getZoom(), 15), { animate: true });
    if (marker) marker.openPopup();
  } else {
    markerById.forEach((element, markerId) => element.classList.toggle('active', markerId === id));
    showFallbackPopup(place);
  }
}

function renderPlaces() {
  const filtered = visiblePlaces();
  listElement.innerHTML = '';
  filtered.forEach((place) => {
    const button = document.createElement('div');
    button.className = `place-item${activePlaceId === place.id ? ' active' : ''}`;
    button.dataset.id = place.id;
    button.innerHTML = `<button class="place-select" type="button"><span class="place-icon ${place.kind}">${iconFor(place.kind)}</span><span class="place-info"><strong></strong><span></span></span><span class="place-distance"></span></button><button class="place-save${saved.has(place.id) ? ' is-saved' : ''}" type="button" aria-label="${saved.has(place.id) ? 'Убрать из' : 'Добавить в'} избранное" aria-pressed="${saved.has(place.id)}">♡</button>`;
    button.querySelector('strong').textContent = place.name;
    button.querySelector('.place-info span').textContent = `${place.label}${place.year ? ` · ${place.year}` : ''}`;
    button.querySelector('.place-distance').textContent = place.distance;
    button.querySelector('.place-select').addEventListener('click', () => selectPlace(place.id));
    button.querySelector('.place-save').addEventListener('click', () => toggleSaved(place.id));
    listElement.append(button);
  });
  document.querySelector('#visible-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'место' : 'места'}`;
  document.querySelector('#all-count').textContent = places.length;
  if (map) {
    places.forEach((place) => {
      const marker = markerById.get(place.id);
      if (marker && map.hasLayer(marker) && !filtered.includes(place)) map.removeLayer(marker);
      if (marker && !map.hasLayer(marker) && filtered.includes(place)) marker.addTo(map);
    });
  } else {
    places.forEach((place) => {
      const marker = markerById.get(place.id);
      if (marker) marker.hidden = !filtered.includes(place);
    });
  }
}

function showFallbackPopup(place) {
  const popup = mapElement.querySelector('.map-place-popup');
  if (!popup) return;
  popup.innerHTML = '';
  const title = document.createElement('strong');
  const label = document.createElement('span');
  const year = document.createElement('span');
  const story = document.createElement('p');
  title.textContent = place.name;
  label.textContent = place.label;
  year.textContent = place.year ? `Дата / период: ${place.year}` : '';
  story.textContent = place.story;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'popup-shop-link';
  button.textContent = 'Смотреть связанный образ';
  button.addEventListener('click', () => openRelatedIcon(place));
  popup.append(title, label, year, story, button);
  popup.hidden = false;
}

function drawFallbackMap() {
  mapElement.innerHTML = `
    <svg class="schematic-map" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path class="map-river" d="M-30 115 C135 40 170 215 322 183 S535 74 830 166"/>
      <path class="map-road" d="M45 450 C180 345 180 250 318 247 S552 295 782 31"/>
      <path class="map-road secondary" d="M22 100 C174 185 260 332 490 476"/>
      <path class="map-road secondary" d="M86 10 C155 137 414 138 698 447"/>
      <path class="map-road secondary" d="M286 0 C264 147 364 339 386 500"/>
      <path class="map-road secondary" d="M0 338 C207 285 533 371 802 280"/>
      <text x="395" y="126" class="river-label">СУХОНА</text>
      <text x="540" y="392" class="district-label">ВЕЛИКИЙ УСТЮГ</text>
      <g class="map-blocks"><path d="M170 125h70v37h-70zm85 12h43v30h-43zm-65 59h54v32h-54zm83 9h52v29h-52zm-75 63h48v28h-48zm79 3h47v39h-47zm90-56h50v31h-50zm64 10h50v34h-50z"/></g>
    </svg>
    <div class="fallback-markers" aria-label="Метки на схематичной карте"></div>
    <div class="map-place-popup" hidden></div>
    <span class="schematic-label">СХЕМА ГОРОДА · ТОЧКИ ПРЕДВАРИТЕЛЬНЫЕ</span>`;
  const markerLayer = mapElement.querySelector('.fallback-markers');
  places.forEach((place) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = `custom-marker ${place.kind}`;
    marker.setAttribute('aria-label', place.name);
    marker.style.left = `${Math.max(4, Math.min(96, ((place.lng - 46.285) / 0.035) * 100))}%`;
    marker.style.top = `${Math.max(9, Math.min(90, 100 - ((place.lat - 60.75) / 0.06) * 100))}%`;
    marker.innerHTML = `<i>${iconFor(place.kind)}</i>`;
    marker.addEventListener('click', () => selectPlace(place.id, false));
    markerLayer.append(marker);
    markerById.set(place.id, marker);
  });
  renderPlaces();
}

function initMap() {
  if (!window.L || !mapElement) {
    drawFallbackMap();
    return;
  }
  map = L.map(mapElement, { zoomControl: false, scrollWheelZoom: false }).setView([60.765, 46.302], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  places.forEach((place) => {
    const marker = L.marker([place.lat, place.lng], { icon: markerIcon(place.kind) }).addTo(map);
    marker.bindPopup(`<strong>${place.name}</strong><span>${place.label}</span><span>${place.story}</span><button type="button" class="popup-shop-link" data-place="${place.id}">Смотреть связанный образ</button>`);
    marker.on('click', () => {
      activePlaceId = place.id;
      document.querySelectorAll('.place-item').forEach((item) => item.classList.toggle('active', item.dataset.id === place.id));
    });
    markerById.set(place.id, marker);
  });
  map.on('popupopen', (event) => {
    const target = event.popup.getElement();
    if (target) target.setAttribute('aria-live', 'polite');
    const link = target?.querySelector('[data-place]');
    if (link) {
      link.addEventListener('click', () => {
        const place = places.find((item) => item.id === link.dataset.place);
        if (place) openRelatedIcon(place);
      });
    }
  });
  renderPlaces();
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('selected', item === button));
    renderPlaces();
  });
});

searchInput.addEventListener('input', renderPlaces);
document.querySelector('#saved-toggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const isSavedMode = button.getAttribute('aria-pressed') === 'true';
  button.setAttribute('aria-pressed', String(!isSavedMode));
  if (!isSavedMode) {
    activeFilter = 'saved';
    filterButtons.forEach((item) => item.classList.remove('selected'));
    showToast(saved.size ? 'Показаны места в избранном' : 'Чтобы добавить место в избранное, выберите его на карте');
  } else {
    activeFilter = 'all';
    document.querySelector('[data-filter="all"]').classList.add('selected');
  }
  renderPlaces();
});

document.querySelector('#map-locate').addEventListener('click', () => {
  if (map) {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          map.setView([position.coords.latitude, position.coords.longitude], 15, { animate: true });
          showToast('Показано ваше положение');
        },
        () => {
          map.fitBounds(places.filter((place) => place.kind !== 'lost').map((place) => [place.lat, place.lng]), { padding: [35, 35] });
          showToast('Показан весь маршрут по городу');
        },
        { enableHighAccuracy: true, timeout: 7000 }
      );
    } else {
      map.fitBounds(places.filter((place) => place.kind !== 'lost').map((place) => [place.lat, place.lng]), { padding: [35, 35] });
    }
  }
  else {
    activePlaceId = null;
    document.querySelectorAll('.fallback-markers .custom-marker').forEach((marker) => marker.classList.remove('active'));
    const popup = mapElement.querySelector('.map-place-popup');
    if (popup) popup.hidden = true;
    renderPlaces();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.value = '';
    searchInput.blur();
    renderPlaces();
  }
});

function toggleSaved(id) {
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  document.querySelector('#saved-count').textContent = saved.size;
  renderPlaces();
  showToast(saved.has(id) ? 'Добавлено в избранное' : 'Удалено из избранного');
}

document.querySelectorAll('.route-action').forEach((button) => {
  button.addEventListener('click', () => {
    const route = button.dataset.route;
    const sets = {
      heart: ['assumption', 'prokopiy', 'john'],
      monasteries: ['mikhailo', 'trinity', 'spaso'],
      lost: ['lost-market', 'lost-river']
    };
    const routePlaces = sets[route].map((id) => places.find((place) => place.id === id));
    const toast = document.querySelector('#route-toast');
    toast.textContent = `Маршрут: ${routePlaces.map((place) => place.name).join(' → ')}. Это ориентировочная подборка — проверьте расстояния и доступность перед выходом.`;
    toast.classList.add('show');
    if (map) {
      const coords = routePlaces.map((place) => [place.lat, place.lng]);
      map.fitBounds(coords, { padding: [45, 45], maxZoom: 15 });
      if (routeLine) map.removeLayer(routeLine);
      routeLine = L.polyline(coords, { color: '#b08a4d', weight: 3, opacity: 0.75, dashArray: '8 8' }).addTo(map);
      activeFilter = 'all';
      filterButtons.forEach((item) => item.classList.toggle('selected', item.dataset.filter === 'all'));
      renderPlaces();
    }
    document.querySelector('#map-section').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

document.querySelectorAll('.add-cart').forEach((button) => {
  button.addEventListener('click', () => showToast(`«${button.dataset.product}» добавлен в демонстрационную корзину`));
});

document.querySelector('#audio-play').addEventListener('click', () => {
  const player = document.querySelector('.audio-player');
  const button = document.querySelector('#audio-play');
  const speaking = player.classList.contains('playing');
  if (speaking) {
    window.speechSynthesis?.cancel();
    player.classList.remove('playing');
    button.setAttribute('aria-label', 'Слушать аудиорассказ');
    return;
  }
  if (!('speechSynthesis' in window)) {
    showToast('Озвучивание не поддерживается этим браузером');
    return;
  }
  const text = 'Вы на Соборном дворище Великого Устюга. Здесь, среди старинных храмов, складывалась история северного города. Остановитесь на минуту, прислушайтесь к реке Сухоне и представьте, как много поколений устюжан проходили этой дорогой.';
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ru-RU';
  utterance.rate = 0.88;
  utterance.onend = () => {
    player.classList.remove('playing');
    button.setAttribute('aria-label', 'Слушать аудиорассказ');
  };
  utterance.onerror = () => {
    player.classList.remove('playing');
    button.setAttribute('aria-label', 'Слушать аудиорассказ');
    showToast('Не удалось запустить аудиорассказ');
  };
  player.classList.add('playing');
  button.setAttribute('aria-label', 'Остановить аудиорассказ');
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
});

initMap();

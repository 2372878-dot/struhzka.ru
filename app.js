const places = [
  { id: 'assumption', name: 'Собор Успения Божией Матери', kind: 'temple', label: 'Действующий собор · Соборное дворище', distance: 'центр', lat: 60.7615, lng: 46.3003, story: 'Один из главных архитектурных ансамблей Соборного дворища. Перед посещением проверьте расписание богослужений.' },
  { id: 'prokopiy', name: 'Собор Прокопия Праведного', kind: 'temple', label: 'Храм · Соборное дворище', distance: 'центр', lat: 60.7621, lng: 46.3014, story: 'Храм посвящён небесному покровителю Великого Устюга. Рассказ о Прокопии — один из главных сюжетов местной истории.' },
  { id: 'mikhailo', name: 'Михайло-Архангельский монастырь', kind: 'monastery', label: 'Монастырский ансамбль · XVI век', distance: '0,8 км', lat: 60.7752, lng: 46.2992, story: 'Одна из древних обителей города. Часть построек ансамбля сохранила северный облик старого Устюга.' },
  { id: 'spaso', name: 'Спасо-Преображенская церковь', kind: 'temple', label: 'Храм · бывший монастырь', distance: '0,5 км', lat: 60.7583, lng: 46.2937, story: 'Церковь связана с историей Спасо-Преображенского монастыря. Сведения о доступе и состоянии объекта лучше уточнять на месте.' },
  { id: 'trinity', name: 'Троице-Гледенский монастырь', kind: 'monastery', label: 'Монастырь · за городом', distance: '4 км', lat: 60.7937, lng: 46.3132, story: 'Знаменитая обитель близ села Морозовица, у слияния рек Сухоны и Юга. Уточните транспорт и сезонную доступность.' },
  { id: 'john', name: 'Церковь Иоанна Устюжского', kind: 'temple', label: 'Исторический храм · набережная', distance: '0,6 км', lat: 60.7548, lng: 46.2986, story: 'Место, связанное с преданием об Иоанне Устюжском. Обратите внимание на соседнюю застройку старого города.' },
  { id: 'lost-market', name: 'Церковь на старой Торговой площади', kind: 'lost', label: 'Утраченный храм · историческое место', distance: 'центр', lat: 60.7627, lng: 46.2966, story: 'Историческое место утраченной приходской застройки. Точное положение и название требуют сверки с архивными планами.' },
  { id: 'lost-river', name: 'Храмовый участок у Сухоны', kind: 'lost', label: 'Утраченный храм · историческое место', distance: '0,7 км', lat: 60.7554, lng: 46.3064, story: 'Память об утраченной храмовой постройке у реки. Точка дана ориентировочно и нуждается в источниковой проверке.' }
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
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'temple' && place.kind === 'temple') || (activeFilter === 'monastery' && place.kind === 'monastery') || (activeFilter === 'lost' && place.kind === 'lost') || (activeFilter === 'saved' && saved.has(place.id));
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
    button.querySelector('.place-info span').textContent = place.label;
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
  const story = document.createElement('p');
  title.textContent = place.name;
  label.textContent = place.label;
  story.textContent = place.story;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'popup-shop-link';
  button.textContent = 'Смотреть связанный образ';
  button.addEventListener('click', () => openRelatedIcon(place));
  popup.append(title, label, story, button);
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

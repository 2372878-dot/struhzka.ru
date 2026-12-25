const params = new URLSearchParams(window.location.search);
const place = window.UG_PLACES.find((item) => item.id === params.get('id'));

if (!place) {
  document.querySelector('#place-content').innerHTML = '<a class="back-link" href="index.html#map-section">← Назад к карте</a><h1>Место не найдено</h1><p>Вернитесь к карте и выберите объект из каталога.</p>';
} else {
  const search = `${place.name} Великий Устюг`;
  const searchUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(search)}`;
  const widgetUrl = `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(search)}&z=16&lang=ru_RU`;

  document.title = `${place.name} — путеводитель по Великому Устюгу`;
  document.querySelector('meta[name="description"]').content = `Путеводительная справка: ${place.name}, Великий Устюг. Найдите место и фотографии в Яндекс Картах.`;
  document.querySelector('#place-title').textContent = place.name;
  document.querySelector('#place-label').textContent = place.label;
  document.querySelector('#place-period').textContent = place.period;
  document.querySelector('#place-story').textContent = place.detail;
  document.querySelector('#yandex-map').src = widgetUrl;
  document.querySelector('#yandex-photo-link').href = searchUrl;
  document.querySelector('#yandex-source-link').href = searchUrl;
}

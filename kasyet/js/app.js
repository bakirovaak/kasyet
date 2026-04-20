// ============================================================
// KASYET — App JS
// ============================================================

// ---- Navigation ----
const views = document.querySelectorAll('.view');
const snavBtns = document.querySelectorAll('.snav-btn');
const bnBtns = document.querySelectorAll('.bn-btn');

function switchView(name) {
  views.forEach(v => v.classList.remove('active'));
  snavBtns.forEach(b => b.classList.remove('active'));
  bnBtns.forEach(b => b.classList.remove('active'));
  document.getElementById('view-' + name)?.classList.add('active');
  document.querySelectorAll(`[data-view="${name}"]`).forEach(b => b.classList.add('active'));
}

snavBtns.forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});
bnBtns.forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

// ---- Filter buttons ----
document.querySelectorAll('.feed-filters').forEach(group => {
  group.querySelectorAll('.ff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.ff-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

// ---- Like button toggle ----
document.querySelectorAll('.post-action').forEach(btn => {
  if (btn.textContent.includes('🤍')) {
    btn.addEventListener('click', function () {
      this.classList.toggle('liked');
      const count = parseInt(this.textContent.replace(/\D/g, ''));
      const liked = this.classList.contains('liked');
      this.textContent = `🤍 ${liked ? count + 1 : count - 1}`;
    });
  }
  if (btn.textContent.includes('→')) {
    btn.addEventListener('click', () => switchView('sherik'));
  }
});

// ---- Join trip ----
function joinTrip(btn) {
  if (btn.classList.contains('joined')) {
    btn.classList.remove('joined');
    btn.textContent = 'Хочу поехать';
  } else {
    btn.classList.add('joined');
    btn.textContent = '✓ Вы в группе!';
  }
}

// ---- Modals ----
document.getElementById('newPostBtn')?.addEventListener('click', () => {
  document.getElementById('newPostModal').classList.add('open');
});
document.getElementById('newTripBtn')?.addEventListener('click', () => {
  document.getElementById('newTripModal').classList.add('open');
});
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// ---- Place data ----
const places = {
  issyk: {
    title: 'Иссык-Куль',
    type: 'Священное озеро',
    region: 'Иссык-Кульская область · 1 607 м над уровнем моря',
    imgClass: 'img-lake',
    imgStyle: 'background:linear-gradient(135deg,#2a4a6a,#6aaada)',
    desc: 'Иссык-Куль — священное море кыргызов. Название означает «тёплое озеро» — оно никогда не замерзает даже зимой. В древности здесь совершались духовные ритуалы и молитвы. Легенды гласят, что на дне озера покоится древний город. Вода Иссык-Куля считается целебной.',
    status: '🟢 Открыто · Сезон: май–сентябрь',
    season: '🌊 Лучшее время для купания: июль–август',
    how: 'Из Бишкека: маршрутки от Западного автовокзала. Время в пути ~3 часа. Можно на такси за 1500–2000 сом. Основной курортный центр — Чолпон-Ата.',
    reviews: [
      { name: 'А', author: 'Айгуль', text: 'Вода невероятно прозрачная, виден каждый камень на дне. Рассвет над озером — это что-то фантастическое. Обязательно встаньте пораньше!', stars: '★★★★★' },
      { name: 'М', author: 'Марат', text: 'Мы приезжаем сюда каждое лето уже 10 лет. Это место заряжает энергией и успокаивает душу. Особенно красиво в сентябре, когда меньше туристов.', stars: '★★★★★' },
      { name: 'К', author: 'Калыс', text: 'Горы отражаются в воде. Чувствуешь себя частью природы. Советую взять лодку и выйти на середину — вид просто потрясающий.', stars: '★★★★★' }
    ]
  },
  saimaly: {
    title: 'Саймалы-Таш',
    type: 'Петроглифы',
    region: 'Джалал-Абадская область · Фергано-Кетменский хребет · 3 500 м',
    imgStyle: 'background:linear-gradient(135deg,#5a3e2b,#c4a070)',
    desc: 'Саймалы-Таш — одно из крупнейших собраний петроглифов в мире: более 10 000 наскальных рисунков, датируемых от II тысячелетия до нашей эры. Название означает «вышитые камни». Изображения животных, охотников, небесных тел — это летопись жизни древних кочевников Тянь-Шаня.',
    status: '🟡 Сезонный доступ · Открыто: июнь–август',
    season: '🏔 Высокогорный треккинг · Сложность: средняя',
    how: 'Из Жалал-Абада до кишлака Казарман — 170 км. Далее на лошади или пешком 2–3 дня. Рекомендуется нанять местного гида. Нужны хорошая обувь и тёплая одежда.',
    reviews: [
      { name: 'М', author: 'Марат', text: 'Поход занял 3 дня, но оно того стоит. Когда стоишь рядом с этими рисунками и понимаешь, что им тысячи лет — мурашки по коже. Обязательно берите гида.', stars: '★★★★★' },
      { name: 'Б', author: 'Бегим', text: 'Место силы. Тишина, горы, и эти удивительные символы. Я фотографировала всё подряд — не могла остановиться. Возьмите с собой местного жителя, он расскажет легенды.', stars: '★★★★★' }
    ]
  },
  manas: {
    title: 'Манас Ордо',
    type: 'Мазар',
    region: 'Таласская область · г. Талас',
    imgStyle: 'background:linear-gradient(135deg,#3a5a3a,#8ac08a)',
    desc: 'Манас Ордо — мемориальный комплекс великого эпического героя кыргызского народа. Главный мавзолей построен в XIV веке. Это одно из самых почитаемых мест Кыргызстана. Эпос «Манас» — самый длинный эпос в мире, в 20 раз длиннее «Илиады». Здесь ощущается дух единства кыргызского народа.',
    status: '🟢 Открыто круглый год · Вход свободный',
    season: '📅 Лучшее время: апрель–октябрь',
    how: 'Из Бишкека до Таласа — 180 км, ~3 часа на машине. Комплекс находится в 18 км к югу от Таласа. Маршрутки из Таласа до Манас Ордо ходят несколько раз в день.',
    reviews: [
      { name: 'К', author: 'Калыс', text: 'Место, которое должен посетить каждый кыргыз. Чувствуешь связь с историей, с предками. Одевайтесь скромно и отключите телефон — уважайте тишину.', stars: '★★★★★' },
      { name: 'А', author: 'Айгуль', text: 'Мы приехали с детьми — хотели показать им историю. Смотритель рассказал легенды о Манасе. Дети слушали с открытым ртом. Это живая история.', stars: '★★★★☆' }
    ]
  },
  burana: {
    title: 'Башня Бурана',
    type: 'Исторический объект',
    region: 'Чуйская область · г. Токмок · XI–XII вв.',
    imgStyle: 'background:linear-gradient(135deg,#6a4a2a,#c4a080)',
    desc: 'Башня Бурана — всё, что осталось от минарета средневекового города Баласагун, столицы Карахандского ханства. Рядом расположено поле с балбалами — каменными изваяниями древних воинов. Башня была частью великого Шёлкового пути. Сейчас здесь небольшой музей под открытым небом.',
    status: '🟢 Открыто · Музей работает ежедневно',
    season: '📅 Вход: 100 сом · Можно подняться внутрь башни',
    how: 'Из Бишкека 80 км на восток по трассе А-365. Маршрутки из Бишкека до Токмока, затем такси. Время в пути ~1.5 часа. Удобно совмещать с поездкой на Иссык-Куль.',
    reviews: [
      { name: 'Д', author: 'Дамира', text: 'Обязательно поднимитесь на башню — лестница крутая, но вид сверху того стоит. Особенно красиво осенью, когда степь золотистая. Балбалы — очень атмосферные.', stars: '★★★★☆' },
      { name: 'Ж', author: 'Жаныл', text: 'Место с особой энергетикой. Прикладываешь руку к камням — и чувствуешь, что они помнят прошлое. Рекомендую взять экскурсовода.', stars: '★★★★☆' }
    ]
  },
  khan: {
    title: 'Хан-Тенгри',
    type: 'Священная гора',
    region: 'Центральный Тянь-Шань · 7 010 м над уровнем моря',
    imgStyle: 'background:linear-gradient(135deg,#1a2a3a,#7aaaca)',
    desc: 'Хан-Тенгри — «Повелитель Неба» — священная вершина Тянь-Шаня. Для кыргызов это обитель небесных духов. На закате пик окрашивается в кроваво-красный цвет — явление называют «Кровавый Хан». Восхождение технически сложное, но место можно увидеть с вертолётной экскурсии или из базового лагеря.',
    status: '🔴 Только для опытных альпинистов · Сезон: июль–август',
    season: '🚁 Вертолётные туры доступны из Каркары',
    how: 'Базовый лагерь — ущелье Иныльчек. Из Каракола ~180 км. Возможны вертолётные рейсы из посёлка Каркара. Требуется специальное разрешение. Помощь туристических агентств Бишкека.',
    reviews: [
      { name: 'Н', author: 'Нурлан', text: 'Даже не поднимаясь на вершину, а просто стоя у подножия — понимаешь масштаб и величие этого места. Природа здесь нетронутая, воздух кристально чистый.', stars: '★★★★★' }
    ]
  },
  sonkul: {
    title: 'Сон-Куль',
    type: 'Горное озеро',
    region: 'Нарынская область · 3 016 м над уровнем моря',
    imgStyle: 'background:linear-gradient(135deg,#2a4a3a,#6aaa8a)',
    desc: 'Сон-Куль — высокогорное озеро в центре Кыргызстана, окружённое альпийскими лугами — джайлоо. Летом здесь пасут скот кочевники, стоят юрты. Ночью небо просто взрывается звёздами. Кыргызы считают Сон-Куль местом духовного очищения и спокойствия. «Сон» означает «истинный», «глубокий».',
    status: '🟡 Открыто: июнь–сентябрь · Зимой недоступно',
    season: '🏕 Можно ночевать в юртах · Очень холодные ночи',
    how: 'Из Нарына ~3 часа на внедорожнике. Из Бишкека через Нарын — 5–6 часов. Дорога сложная, нужен 4WD. Можно заказать тур с ночёвкой в юрте через агентства Бишкека.',
    reviews: [
      { name: 'А', author: 'Айгуль', text: 'Это место изменило меня. Тишина, бескрайние луга, небо без горизонта. Ночью я вышла из юрты и просто стояла под звёздами — не могла говорить. Сильнейшее переживание.', stars: '★★★★★' },
      { name: 'Б', author: 'Бегим', text: 'Ночёвка в юрте — обязательный опыт. Хозяева угощали кумысом и бешбармаком. Утром туман над озером — нереальной красоты картина.', stars: '★★★★★' }
    ]
  }
};

// ---- Open/Close Place Card ----
function openPlaceCard(id) {
  const p = places[id];
  if (!p) return;

  document.getElementById('modalType').textContent = p.type;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalRegion').textContent = p.region;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalStatus').textContent = p.status;
  document.getElementById('modalSeason').textContent = p.season;
  document.getElementById('modalHow').textContent = p.how;

  const imgEl = document.getElementById('modalImg');
  imgEl.style.cssText = p.imgStyle + '; height: 240px;';
  imgEl.className = 'modal-img';

  // Reviews
  const revContainer = document.getElementById('modalReviews');
  revContainer.innerHTML = p.reviews.map(r => `
    <div class="review-item">
      <div class="rev-avatar" style="background:var(--earth)">${r.name}</div>
      <div class="rev-body">
        <strong>${r.author}</strong>
        <div class="rev-stars">${r.stars}</div>
        <p>${r.text}</p>
      </div>
    </div>
  `).join('');

  // Reset tabs
  switchModalTab('info', document.querySelector('.mt-btn'));

  document.getElementById('placeModal').classList.add('open');

  // Highlight marker
  document.querySelectorAll('.imap-marker').forEach(m => m.classList.remove('selected'));
  document.querySelector(`.imap-marker[data-id="${id}"]`)?.classList.add('selected');

  // Highlight list card
  document.querySelectorAll('.ps-card').forEach(c => c.style.borderColor = '');
  document.querySelector(`.ps-card[data-id="${id}"]`)?.style.setProperty('border-color', 'var(--gold)');
}

function closePlaceCard() {
  document.getElementById('placeModal').classList.remove('open');
  document.querySelectorAll('.imap-marker').forEach(m => m.classList.remove('selected'));
  document.querySelectorAll('.ps-card').forEach(c => c.style.borderColor = '');
}

document.getElementById('placeModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closePlaceCard();
});

function switchModalTab(name, btn) {
  document.querySelectorAll('.modal-tab-content').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.mt-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('mtab-' + name)?.classList.remove('hidden');
  if (btn) btn.classList.add('active');
}

function goToTrip() {
  closePlaceCard();
  switchView('sherik');
}

// ---- Search filter ----
function filterPlaces(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.ps-card').forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(q) ? '' : 'none';
  });
  // Update count
  const visible = document.querySelectorAll('.ps-card:not([style*="none"])').length;
  document.querySelector('.ps-title').textContent = `Все места (${visible})`;
}

// ---- Hash routing ----
if (window.location.hash === '#places') {
  switchView('karta');
}

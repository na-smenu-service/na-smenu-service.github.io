(function() {
  'use strict';

  // === PARTNER OFFERS CONFIG ===
  // 2026 marketplace offers with full UTM tracking configuration
  // Format: city: [offer1, offer2, ...]
  // Each offer: { name, slug, transport, schedule, payout, rate (hourlyRate), monthlyIncome, badgePayout, badgeEntry, badgeFormat, url }
  // UTM parameters: utm_source, utm_medium, utm_campaign, sub1 (city), sub2 (offer)
  // IMPORTANT: base url = official partner career landing from PARTNER_URLS below,
  // with NO city slug in pathname. City goes ONLY into ?sub1=.
  // Unified maximum rates for ALL cities (msk/spb/sochi) — no city coefficients.
  const PARTNER_URLS = {
    // Yandex Eda offer 9763 referral: build ya.cc link strictly clean (no
    // sub1..sub4). curl check 2026-12-11: ya.cc silently drops query params,
    // redirect stays referral_campaign_eda_3 either way, so params are useless
    // and only risk breaking a future ya.cc tail. leadlane.ru keeps sub1..sub4.
    'yandex-eda': 'https://ya.cc/t/VH_vgboWBJZ78g',
    'yandex-lavka': 'https://lavka.yandex.ru/about/stat_kuryerom',
    'samokat': 'https://vacancy.samokat.ru/',
    'vkusvill': 'https://vkusvill.ru/job/',
    'burger-king': 'https://burgerkingrus.ru/rabota',
    'qlean': 'https://leadlane.ru/click/8b90bbb55cdcae7a801a8fed2df67a32'
  };
  const MOSCOW_MAX_RATES = {
    'Яндекс.Еда': { rate: 850, monthlyIncome: 'до 230 000 ₽ / мес' },
    'Яндекс.Лавка': { rate: 750, monthlyIncome: 'до 180 000 ₽ / мес' },
    'Самокат': { rate: 750, monthlyIncome: 'до 200 000 ₽ / мес' },
    'ВкусВилл': { rate: 800, monthlyIncome: 'до 210 000 ₽ / мес' },
    'Burger King': { rate: 550, monthlyIncome: 'до 150 000 ₽ / мес' },
    'Qlean': { rate: 700, monthlyIncome: 'до 130 000 ₽ / мес' }
  };
  const PARTNER_OFFERS_CONFIG = {
    msk: [
      {
        name: 'Яндекс.Еда',
        slug: 'yandex-eda',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 850,
        hourlyRate: 850,
        monthlyIncome: 'до 230 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://ya.cc/t/VH_vgboWBJZ78g'
      },
      {
        name: 'Яндекс.Лавка',
        slug: 'yandex-lavka',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 750,
        hourlyRate: 750,
        monthlyIncome: 'до 180 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://lavka.yandex.ru/about/stat_kuryerom'
      },
      {
        name: 'Самокат',
        slug: 'samokat',
        transport: 'bike',
        schedule: 'shift',
        payout: 'weekly',
        rate: 750,
        hourlyRate: 750,
        monthlyIncome: 'до 200 000 ₽ / мес',
        badgePayout: 'Раз в неделю',
        badgeEntry: 'Требуются права категории B',
        badgeFormat: 'На авто',
        url: 'https://vacancy.samokat.ru/'
      },
      {
        name: 'ВкусВилл',
        slug: 'vkusvill',
        transport: 'car',
        schedule: 'weekend',
        payout: 'weekly',
        rate: 800,
        hourlyRate: 800,
        monthlyIncome: 'до 210 000 ₽ / мес',
        badgePayout: 'Еженедельно',
        badgeEntry: 'ГПХ-оформление',
        badgeFormat: 'В ритейле',
        url: 'https://vkusvill.ru/job/'
      },
      {
        name: 'Burger King',
        slug: 'burger-king',
        transport: 'foot',
        schedule: 'free',
        payout: 'daily',
        rate: 550,
        hourlyRate: 550,
        monthlyIncome: 'до 150 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Пеший',
        url: 'https://burgerkingrus.ru/rabota'
      },
      {
        name: 'Qlean',
        slug: 'qlean',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 700,
        hourlyRate: 700,
        monthlyIncome: 'до 130 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://leadlane.ru/click/8b90bbb55cdcae7a801a8fed2df67a32'
      }
    ],
    spb: [
      {
        name: 'Яндекс.Еда',
        slug: 'yandex-eda',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 850,
        hourlyRate: 850,
        monthlyIncome: 'до 230 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://ya.cc/t/VH_vgboWBJZ78g'
      },
      {
        name: 'Яндекс.Лавка',
        slug: 'yandex-lavka',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 750,
        hourlyRate: 750,
        monthlyIncome: 'до 180 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://lavka.yandex.ru/about/stat_kuryerom'
      },
      {
        name: 'Самокат',
        slug: 'samokat',
        transport: 'bike',
        schedule: 'shift',
        payout: 'weekly',
        rate: 750,
        hourlyRate: 750,
        monthlyIncome: 'до 200 000 ₽ / мес',
        badgePayout: 'Раз в неделю',
        badgeEntry: 'Требуются права категории B',
        badgeFormat: 'На авто',
        url: 'https://vacancy.samokat.ru/'
      },
      {
        name: 'ВкусВилл',
        slug: 'vkusvill',
        transport: 'car',
        schedule: 'weekend',
        payout: 'weekly',
        rate: 800,
        hourlyRate: 800,
        monthlyIncome: 'до 210 000 ₽ / мес',
        badgePayout: 'Еженедельно',
        badgeEntry: 'ГПХ-оформление',
        badgeFormat: 'В ритейле',
        url: 'https://vkusvill.ru/job/'
      },
      {
        name: 'Burger King',
        slug: 'burger-king',
        transport: 'foot',
        schedule: 'free',
        payout: 'daily',
        rate: 550,
        hourlyRate: 550,
        monthlyIncome: 'до 150 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Пеший',
        url: 'https://burgerkingrus.ru/rabota'
      },
      {
        name: 'Qlean',
        slug: 'qlean',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 700,
        hourlyRate: 700,
        monthlyIncome: 'до 130 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://leadlane.ru/click/8b90bbb55cdcae7a801a8fed2df67a32'
      }
    ],
    sochi: [
      {
        name: 'Яндекс.Еда',
        slug: 'yandex-eda',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 850,
        hourlyRate: 850,
        monthlyIncome: 'до 230 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://ya.cc/t/VH_vgboWBJZ78g'
      },
      {
        name: 'Яндекс.Лавка',
        slug: 'yandex-lavka',
        transport: 'bike',
        schedule: 'free',
        payout: 'daily',
        rate: 750,
        hourlyRate: 750,
        monthlyIncome: 'до 180 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Велокурьер',
        url: 'https://lavka.yandex.ru/about/stat_kuryerom'
      },
      {
        name: 'Самокат',
        slug: 'samokat',
        transport: 'bike',
        schedule: 'shift',
        payout: 'weekly',
        rate: 750,
        hourlyRate: 750,
        monthlyIncome: 'до 200 000 ₽ / мес',
        badgePayout: 'Раз в неделю',
        badgeEntry: 'Требуются права категории B',
        badgeFormat: 'На авто',
        url: 'https://vacancy.samokat.ru/'
      },
      {
        name: 'ВкусВилл',
        slug: 'vkusvill',
        transport: 'car',
        schedule: 'weekend',
        payout: 'weekly',
        rate: 800,
        hourlyRate: 800,
        monthlyIncome: 'до 210 000 ₽ / мес',
        badgePayout: 'Еженедельно',
        badgeEntry: 'ГПХ-оформление',
        badgeFormat: 'В ритейле',
        url: 'https://vkusvill.ru/job/'
      },
      {
        name: 'Burger King',
        slug: 'burger-king',
        transport: 'foot',
        schedule: 'free',
        payout: 'daily',
        rate: 550,
        hourlyRate: 550,
        monthlyIncome: 'до 150 000 ₽ / мес',
        badgePayout: 'Ежедневно',
        badgeEntry: 'Без опыта',
        badgeFormat: 'Пеший',
        url: 'https://burgerkingrus.ru/rabota'
      }
    ]
  };

  // === Incoming UTM capture (traffic-factory / УБТ) ===
  // Persist utm_source/medium/campaign from the landing URL into sessionStorage
  // so they survive city/tab switches and reloads within the session. Fresh URL
  // values win over stored ones; stored values are reused when the URL has none.
  const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];
  function readStoredUtm() {
    const stored = {};
    try {
      UTM_KEYS.forEach(k => {
        const v = sessionStorage.getItem(k);
        if (v) stored[k] = v;
      });
    } catch (e) { /* storage unavailable (private mode): fall through to URL only */ }
    return stored;
  }
  function captureIncomingUtm() {
    const stored = readStoredUtm();
    const fromUrl = {};
    try {
      const params = new URLSearchParams(window.location.search);
      UTM_KEYS.forEach(k => {
        const v = params.get(k);
        if (v) fromUrl[k] = v;
      });
    } catch (e) { /* ignore unreadable location.search */ }
    UTM_KEYS.forEach(k => {
      const v = fromUrl[k] || stored[k] || null;
      if (v) {
        try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ }
      }
    });
    return { ...stored, ...fromUrl };
  }
  const incomingUtm = captureIncomingUtm();
  function utmValue(key, fallback) {
    return incomingUtm[key] || readStoredUtm()[key] || fallback;
  }

  // Add UTM parameters to every offer URL.
  // sub3/sub4 пробрасывают входящие метки в sub-параметры Leads.su:
  // sub3 = utm_source (default 'direct'), sub4 = utm_campaign (default 'organic').
  function addUTMParams(offer, cityKey) {
    // ya.cc referral links must stay strictly clean: no utm/sub params at all
    // (ya.cc drops them silently today, but a clean tail can never lose the
    // referral code if ya.cc starts propagating or validating the query).
    if (/^https?:\/\/ya\.cc\//i.test(offer.url)) return offer;
    const url = new URL(offer.url);
    url.searchParams.set('utm_source', utmValue('utm_source', 'nasmenu'));
    url.searchParams.set('utm_medium', utmValue('utm_medium', 'cpa'));
    url.searchParams.set('utm_campaign', utmValue('utm_campaign', 'shifts-city'));
    url.searchParams.set('sub1', cityKey || offer.city || 'msk');
    url.searchParams.set('sub2', offer.slug);
    url.searchParams.set('sub3', utmValue('utm_source', 'direct'));
    url.searchParams.set('sub4', utmValue('utm_campaign', 'organic'));
    offer.url = url.toString();
    return offer;
  }

  // Initialize UTM on all offers (sub1 = actual city key).
  // Rates/monthlyIncome are unified across cities by offer name, and every
  // base URL is resolved from PARTNER_URLS by canonical slug, so the city
  // slug can never leak into pathname (city travels ONLY via ?sub1=).
  Object.entries(PARTNER_OFFERS_CONFIG).forEach(([cityKey, cityOffers]) => {
    cityOffers.forEach(offer => {
      const maxRate = MOSCOW_MAX_RATES[offer.name];
      if (maxRate) {
        offer.rate = maxRate.rate;
        offer.hourlyRate = maxRate.rate;
        offer.monthlyIncome = maxRate.monthlyIncome;
      }
      if (PARTNER_URLS[offer.slug]) offer.url = PARTNER_URLS[offer.slug];
      addUTMParams(offer, cityKey);
    });
  });

  // City name normalization: map user-facing names to config keys
  function normalizeCity(city) {
    const lower = (city || '').toLowerCase();
    if (lower === 'moscow' || lower === 'москва' || lower === 'msk') return 'msk';
    if (lower === 'spb' || lower === 'санкт-петербург' || lower === 'санкт петербург') return 'spb';
    if (lower === 'sochi' || lower === 'сочи') return 'sochi';
    return city || 'msk';
  }

  // State
  const state = {
    city: 'moscow',
    district: 'central',
    filters: {
      transport: 'all',
      schedule: 'all',
      payout: 'all',
      experience: 'all',
      selfemployed: 'all'
    }
  };

  // Normalize city name to PARTNER_OFFERS_CONFIG key
  state.city = normalizeCity(state.city);

  // DOM elements
  const offerCardsContainer = document.getElementById('offers-grid');
  const headerCityDropdown = document.getElementById('city-dropdown');
  const headerCityTrigger = document.getElementById('city-trigger');
  const headerCityTriggerName = document.getElementById('city-trigger-name');
  const headerCityMenu = document.getElementById('city-menu');
  const headerSearchInput = document.getElementById('header-search');
  const curatorBanner = document.getElementById('curator-banner');
  const curatorText = document.getElementById('curator-text');
  const simPayout = document.getElementById('sim-payout');
  const calcOfferDropdown = document.getElementById('calc-offer-dropdown');
  const calcOfferTrigger = document.getElementById('calc-offer-trigger');
  const calcOfferTriggerName = document.getElementById('calc-offer-trigger-name');
  const calcOfferTriggerRate = document.getElementById('calc-offer-trigger-rate');
  const calcOfferMenu = document.getElementById('calc-offer-menu');
  const calcFormulaHint = document.getElementById('calc-formula-hint');
  const calcCta = document.getElementById('calc-cta');

  // Selected calculator offer slug (custom dropdown state, survives city switches when available)
  let calcSelectedSlug = '';

  // Transport label
  const transportLabel = (v) => ({ foot: 'Пеший', bike: 'Велокурьер', car: 'Автокурьер', auto: 'Автокурьер' }[v] || v);

  // Schedule label
  const scheduleLabel = (v) => ({ free: 'Свободный', shift: 'Сменный', weekend: 'Выходные' }[v] || v);

  // Payout label
  const payoutLabel = (v) => ({ daily: 'Ежедневно', weekly: 'Еженедельно' }[v] || v);

  // Format rate
  function formatRate(rate) {
    return rate.toLocaleString('ru-RU') + ' ₽/ч';
  }

  // Brand color of the top strip for each offer
  const BRAND_COLORS = {
    'Яндекс.Еда': '#FACC15',
    'Яндекс.Лавка': '#3B82F6',
    'Самокат': '#F43F5E',
    'ВкусВилл': '#10B981',
    'Burger King': '#F97316',
    'Qlean': '#06B6D4'
  };

  // Format hourly rate: «до X XXX ₽ / час»
  function formatShiftRate(rate) {
    return 'до ' + Number(rate).toLocaleString('ru-RU') + ' ₽ / час';
  }

  // Render offer cards from PARTNER_OFFERS_CONFIG
  function renderOfferCards(city, roleFilter = 'all', searchQuery = '') {
    if (!offerCardsContainer) return;
    const cityOffers = PARTNER_OFFERS_CONFIG[city] || [];
    let html = '';
    let renderedIndex = 0;

    cityOffers.forEach(offer => {
      // Skip Qlean when Сочи is selected
      if (city === 'sochi' && offer.name.includes('Qlean')) return;

      // Apply role filter (hero role pills carry latin keys; match against
      // name + transport/schedule/payout labels + raw fields, case-insensitive)
      const offerNameLower = offer.name.toLowerCase();
      if (roleFilter !== 'all') {
        const haystack = [
          offer.name, offer.slug, transportLabel(offer.transport), scheduleLabel(offer.schedule),
          offer.badgePayout, offer.badgeEntry, offer.badgeFormat, offer.transport, offer.payout
        ].join(' ').toLowerCase();
        const ROLE_KEYWORDS = {
          kurier: ['велокурьер', 'пеший', 'яндекс'],
          sberegshchik: ['лавка', 'даркстор'],
          sklad: ['вкусвилл', 'склад'],
          prodavets: ['burger king', 'вкусвилл', 'продавец'],
          'bez-opyta': ['без опыта']
        };
        const keywords = ROLE_KEYWORDS[roleFilter] || [roleFilter.toLowerCase()];
        if (!keywords.some(k => haystack.includes(k))) return;
      }

      // Apply search filter
      if (searchQuery && !offerNameLower.includes(searchQuery.toLowerCase()) && !offer.slug.includes(searchQuery.toLowerCase())) return;

      const brandColor = BRAND_COLORS[offer.name] || '#FACC15';
      const isFirst = renderedIndex === 0;
      renderedIndex += 1;

      const conditions = [
        transportLabel(offer.transport),
        scheduleLabel(offer.schedule),
        '<span class="accent-num">' + offer.badgePayout + '</span>'
      ].filter(Boolean).join(' <span class="sep">•</span> ');

      html += `
        <div class="offer-card">
          <span class="strip" style="background: ${brandColor};"></span>
          <div class="body">
            <div class="badges">
              <span class="badge">${offer.badgeEntry}</span>
              <span class="badge">${offer.badgeFormat}</span>
            </div>
            <div class="title">${offer.name}</div>
            <div class="rate">${formatShiftRate(offer.hourlyRate || offer.rate)}</div>
            ${offer.monthlyIncome ? `<div class="monthly-income">${offer.monthlyIncome}</div>` : ''}
            <div class="conditions">${conditions}</div>
            <button class="btn-apply${isFirst ? ' first' : ''}" data-partner-url="${offer.url}" data-city="${city}" data-offer-slug="${offer.slug}">
              Откликнуться
            </button>
          </div>
        </div>
      `;
    });

    if (html === '') {
      offerCardsContainer.innerHTML = '<p class="real-offer-note">В этом городе пока нет доступных предложений. Попробуйте другой город.</p>';
    } else {
      offerCardsContainer.innerHTML = html;
      // Re-attach click handlers
      setupConnectButtons();
    }
  }

  // Curator banner: always visible yellow banner announcing a fast start in the selected city
  const CURATOR_CITY_NAMES = { msk: 'Москве', spb: 'Санкт-Петербурге', sochi: 'Сочи' };

  function updateCuratorBanner(cityKey) {
    if (!curatorBanner || !curatorText) return;
    const cityName = CURATOR_CITY_NAMES[cityKey] || 'Москве';
    curatorText.textContent = `Быстрый старт в ${cityName}: онлайн-оформление за 15 минут и выход на смену уже завтра`;
    curatorBanner.classList.add('visible');
    curatorBanner.style.display = '';
  }

  // Delivery offers where transport mode affects the achievable rate
  const COURIER_OFFERS = ['Яндекс.Еда', 'Яндекс.Лавка', 'Самокат'];
  const TRANSPORT_MULTIPLIERS = { foot: 0.85, bike: 1.0, car: 1.15 };

  // Offers available in the calculator for a city (Qlean hidden in Сочи like the cards)
  function getCalcOffers(cityKey) {
    const offers = PARTNER_OFFERS_CONFIG[cityKey] || [];
    return cityKey === 'sochi' ? offers.filter(o => !o.name.includes('Qlean')) : offers;
  }

  // Currently selected calculator offer (falls back to the first available one)
  function getSelectedCalcOffer(cityKey) {
    const offers = getCalcOffers(cityKey);
    if (!offers.length) return null;
    return offers.find(o => o.slug === calcSelectedSlug) || offers[0];
  }

  // Open/close the custom offer dropdown
  function setCalcOfferMenuOpen(open) {
    if (!calcOfferMenu || !calcOfferTrigger) return;
    calcOfferMenu.classList.toggle('open', open);
    calcOfferTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function isCalcOfferMenuOpen() {
    return !!(calcOfferMenu && calcOfferMenu.classList.contains('open'));
  }

  // Reflect the selected offer on the dropdown trigger (name left, yellow rate badge right)
  function syncCalcOfferTrigger(offer) {
    if (!offer) return;
    if (calcOfferTriggerName) calcOfferTriggerName.textContent = offer.name;
    if (calcOfferTriggerRate) calcOfferTriggerRate.textContent = 'до ' + Number(offer.rate).toLocaleString('ru-RU') + ' ₽ / час';
    document.querySelectorAll('#calc-offer-menu .calc-offer-item').forEach(item => {
      item.classList.toggle('selected', item.getAttribute('data-slug') === offer.slug);
    });
  }

  // Populate the custom calculator offer dropdown from the selected city offers.
  // Keeps the previous selection when it stays available; otherwise resets to the first offer.
  function populateCalcOffers(cityKey) {
    if (!calcOfferMenu) return;
    const offers = getCalcOffers(cityKey);
    const previousSlug = calcSelectedSlug;
    calcOfferMenu.innerHTML = offers.map(offer =>
      `<button type="button" class="calc-offer-item" role="option" data-slug="${offer.slug}">` +
        `<span class="calc-offer-name">${offer.name}</span>` +
        `<span class="calc-offer-rate">до ${Number(offer.rate).toLocaleString('ru-RU')} ₽ / час</span>` +
      `</button>`
    ).join('');
    calcOfferMenu.querySelectorAll('.calc-offer-item').forEach(item => {
      item.addEventListener('click', function() {
        calcSelectedSlug = this.getAttribute('data-slug') || '';
        setCalcOfferMenuOpen(false);
        updateCalculator();
      });
    });
    const selected = offers.find(o => o.slug === previousSlug) || offers[0];
    calcSelectedSlug = selected ? selected.slug : '';
    syncCalcOfferTrigger(selected);
  }

  // Setup connect button handlers with geo-logic aware UTM links
  function setupConnectButtons() {
    document.querySelectorAll('button.btn-apply[data-partner-url]').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        const partnerUrl = this.getAttribute('data-partner-url');
        if (partnerUrl) {
          const url = new URL(partnerUrl);
          // UTM parameters are already appended by addUTMParams
          const message = 'Партнёрская ссылка: ' + url.href + '\nМы получаем вознаграждение за переходы по партнёрским ссылкам. Это не влияет на порядок в рейтинге.';
          if (confirm(message)) {
            window.open(url.href, '_blank', 'noopener,noreferrer');
          }
        } else {
          alert('Подключение пока недоступно.');
        }
      });
    });
  }

  // City selector logic with geo-filtering
  function setCity(city) {
    // Normalize city name to config key
    const normalizedCity = normalizeCity(city);
    state.city = normalizedCity;

    // Update hero city pills
    document.querySelectorAll('.hero-city-pills .pill, .pill[data-city]').forEach(b => {
      const dataCity = b.getAttribute('data-city');
      if (!dataCity) return;
      b.classList.toggle('active', dataCity === normalizedCity);
    });

    // Sync header custom city dropdown (trigger label + selected item/check)
    syncHeaderCityDropdown(normalizedCity);

    // Update curator banner
    updateCuratorBanner(normalizedCity);

    // Render offer cards from PARTNER_OFFERS_CONFIG (reset search/role so Qlean check is unambiguous)
    if (headerSearchInput) headerSearchInput.value = '';
    document.querySelectorAll('.hero-role-pills .pill').forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-value') === 'all');
    });
    renderOfferCards(normalizedCity, 'all', '');

    // Update calculator (offer select synced with the city, then recompute)
    populateCalcOffers(normalizedCity);
    updateCalculator();
  }

  // Initialize city buttons - must match data-city attribute values
  document.querySelectorAll('.hero-city-pills .pill[data-city], .pill[data-city]').forEach(btn => {
    btn.addEventListener('click', function() {
      const city = this.getAttribute('data-city');
      setCity(city);
    });
  });

  // Header custom city dropdown (replaces the native <select>): toggle on
  // trigger, close on outside click / Escape, choose an item -> setCity syncs
  // pills, cards, calculator and sub1 in every partner URL.
  const HEADER_CITY_NAMES = { msk: 'Москва', spb: 'Санкт-Петербург', sochi: 'Сочи' };

  function syncHeaderCityDropdown(cityKey) {
    if (headerCityTriggerName) headerCityTriggerName.textContent = HEADER_CITY_NAMES[cityKey] || 'Москва';
    document.querySelectorAll('#city-menu .city-item').forEach(item => {
      const isSelected = item.getAttribute('data-city') === cityKey;
      item.classList.toggle('selected', isSelected);
      item.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
  }

  function setHeaderCityMenuOpen(open) {
    if (!headerCityDropdown || !headerCityTrigger) return;
    headerCityDropdown.classList.toggle('open', open);
    headerCityTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function isHeaderCityMenuOpen() {
    return !!(headerCityDropdown && headerCityDropdown.classList.contains('open'));
  }

  if (headerCityDropdown && headerCityTrigger) {
    headerCityTrigger.addEventListener('click', function(e) {
      e.stopPropagation();
      setHeaderCityMenuOpen(!isHeaderCityMenuOpen());
    });
    headerCityDropdown.addEventListener('click', function(e) {
      e.stopPropagation();
    });
    document.addEventListener('click', function() {
      setHeaderCityMenuOpen(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') setHeaderCityMenuOpen(false);
    });
    document.querySelectorAll('#city-menu .city-item').forEach(item => {
      item.addEventListener('click', function() {
        const city = this.getAttribute('data-city');
        setHeaderCityMenuOpen(false);
        if (city) setCity(city);
      });
    });
    // Reflect the default city (Москва) on the trigger/menu at startup
    syncHeaderCityDropdown(normalizeCity(state.city));
  }

  // Calculator pill groups: single-active per group, then recompute payout.
  // updateCalculator() reads #pill-shifts / #pill-duration / #pill-transport .pill.active.
  ['#pill-shifts', '#pill-duration', '#pill-transport'].forEach(groupSelector => {
    document.querySelectorAll(groupSelector + ' .pill').forEach(btn => {
      btn.addEventListener('click', function() {
        document.querySelectorAll(groupSelector + ' .pill').forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        updateCalculator();
      });
    });
  });

  // Role filter pills
  document.querySelectorAll('.hero-role-pills .pill').forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active from all role pills first
      document.querySelectorAll('.hero-role-pills .pill').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      // Filter offer cards
      const roleFilter = this.getAttribute('data-value') || 'all';
      const searchQuery = document.getElementById('header-search') ? document.getElementById('header-search').value : '';
      renderOfferCards(state.city, roleFilter, searchQuery);
    });
  });

  // Search input filtering
  if (headerSearchInput) {
    headerSearchInput.addEventListener('input', function() {
      const searchQuery = this.value;
      renderOfferCards(state.city, 'all', searchQuery);
    });
  }

  // Calculator logic: honest payout from the selected offer's hourly rate.
  // Courier offers (Яндекс.Еда/Лавка, Самокат): transport multiplier capped at the
  // offer's advertised ceiling. Non-courier offers: transport does not change the rate.
  // monthly = effectiveRate × shifts/week × hours/shift × 4.33 weeks/month.
  function updateCalculator() {
    const calcTransport = document.querySelector('#pill-transport .pill.active');
    const transport = calcTransport ? calcTransport.getAttribute('data-value') : 'foot';

    const calcShifts = document.querySelector('#pill-shifts .pill.active');
    const shifts = calcShifts ? parseInt(calcShifts.getAttribute('data-value'), 10) : 5;

    const calcDuration = document.querySelector('#pill-duration .pill.active');
    const duration = calcDuration ? calcDuration.getAttribute('data-value') : '8ч';

    const calcCity = document.querySelector('.hero-city-pills .pill.active');
    const calcCityKey = calcCity ? normalizeCity(calcCity.getAttribute('data-city')) : state.city;

    const hourMap = { '4ч': 4, '8ч': 8, '12ч': 12 };
    const hoursPerShift = hourMap[duration] || 8;
    const totalHours = shifts * hoursPerShift;

    const offer = getSelectedCalcOffer(calcCityKey);
    if (!offer) return;

    // Keep the dropdown trigger in sync with the offer actually used for
    // the payout (covers direct item clicks, which only set calcSelectedSlug
    // and call updateCalculator() without re-rendering the menu).
    syncCalcOfferTrigger(offer);

    const hourlyRate = Number(offer.rate) || 0;
    const isCourier = COURIER_OFFERS.includes(offer.name);
    const multiplier = isCourier ? (TRANSPORT_MULTIPLIERS[transport] || 1.0) : 1.0;
    const effectiveRate = Math.min(hourlyRate * multiplier, hourlyRate);
    const monthly = effectiveRate * totalHours * 4.33;

    const formatted = Math.round(monthly).toLocaleString('ru-RU') + ' ₽';
    if (simPayout) simPayout.textContent = formatted;

    if (calcFormulaHint) {
      calcFormulaHint.textContent = `Ставка ${offer.name}: до ${hourlyRate.toLocaleString('ru-RU')} ₽/ч · ${shifts} смен × ${hoursPerShift} ч`;
    }

    if (calcCta) {
      calcCta.textContent = `Откликнуться в ${offer.name} →`;
      calcCta.setAttribute('data-partner-url', offer.url);
      calcCta.setAttribute('data-city', calcCityKey);
      calcCta.setAttribute('data-offer-slug', offer.slug);
      const handler = calcCta._partnerHandler;
      if (handler) calcCta.removeEventListener('click', handler);
      calcCta._partnerHandler = function(e) {
        e.preventDefault();
        e.stopPropagation();
        const partnerUrl = this.getAttribute('data-partner-url');
        if (partnerUrl) {
          const message = 'Партнёрская ссылка: ' + partnerUrl + '\nМы получаем вознаграждение за переходы по партнёрским ссылкам. Это не влияет на порядок в рейтинге.';
          if (confirm(message)) {
            window.open(partnerUrl, '_blank', 'noopener,noreferrer');
          }
        } else {
          alert('Подключение пока недоступно.');
        }
      };
      calcCta.addEventListener('click', calcCta._partnerHandler);
    }
  }

  // Calculator offer dropdown: toggle on trigger, close on outside click / Escape.
  // Choosing an item recomputes payout/CTA synchronously (see populateCalcOffers).
  if (calcOfferTrigger && calcOfferDropdown) {
    calcOfferTrigger.addEventListener('click', function(e) {
      e.stopPropagation();
      setCalcOfferMenuOpen(!isCalcOfferMenuOpen());
    });
    calcOfferDropdown.addEventListener('click', function(e) {
      e.stopPropagation();
    });
    document.addEventListener('click', function() {
      setCalcOfferMenuOpen(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') setCalcOfferMenuOpen(false);
    });
  }

  // Scroll to offers grid (single handler, no globals / inline onclick)
  function scrollToOffers() {
    const offersSection = document.getElementById('real-offer') || document.querySelector('.offers-section');
    if (offersSection) {
      offersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  document.querySelectorAll('.js-scroll-offers').forEach(btn => {
    btn.addEventListener('click', scrollToOffers);
  });

  // Guide tabs («Честный гид по сменам»): [data-tab] -> #tab-<key> panel
  const guidePills = document.querySelectorAll('.shift-guide-section .pill[data-tab]');
  const guidePanels = document.querySelectorAll('.shift-guide-section .tab-content');
  function activateGuideTab(key) {
    guidePills.forEach(p => p.classList.toggle('active', p.getAttribute('data-tab') === key));
    guidePanels.forEach(panel => {
      panel.style.display = panel.id === 'tab-' + key ? '' : 'none';
    });
  }
  guidePills.forEach(pill => {
    pill.addEventListener('click', function() {
      activateGuideTab(this.getAttribute('data-tab'));
    });
  });

  // Guide CTA: apply search filter for the role, re-render offers, scroll to them
  document.querySelectorAll('.shift-guide-section .btn-view').forEach(btn => {
    btn.addEventListener('click', function() {
      const search = this.getAttribute('data-search') || this.getAttribute('data-role-keyword') || '';
      if (headerSearchInput) headerSearchInput.value = search;
      renderOfferCards(state.city, 'all', search);
      scrollToOffers();
    });
  });

  // FAQ accordion: toggle .open on BOTH question (arrow) and answer; reopening a closed item works
  document.querySelectorAll('.faq-q').forEach(q => {
    const toggleFaq = function() {
      const item = q.parentElement;
      const answer = item ? item.querySelector('.faq-a') : null;
      if (!answer) return;
      const isOpen = answer.classList.contains('open');
      document.querySelectorAll('.faq-a.open').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-q.open').forEach(el => el.classList.remove('open'));
      if (!isOpen) {
        answer.classList.add('open');
        q.classList.add('open');
      }
    };
    q.addEventListener('click', toggleFaq);
    q.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFaq();
      }
    });
  });

  // Initialization
  // Render offer cards from PARTNER_OFFERS_CONFIG on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', function() {
    // Normalize state.city for renderOfferCards
    const displayCity = normalizeCity(state.city);
    renderOfferCards(displayCity, 'all', '');
    populateCalcOffers(displayCity);
    updateCalculator();

    // Set initial curator banner text (always visible)
    updateCuratorBanner(displayCity);
  });

  // Initial call - render offer cards for default city
  // Normalize state.city for renderOfferCards
  const displayCity = normalizeCity(state.city);
  populateCalcOffers(displayCity);
  renderOfferCards(displayCity, 'all', '');
  updateCuratorBanner(displayCity);
  updateCalculator();
})();
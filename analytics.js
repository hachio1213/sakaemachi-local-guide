/* 栄町ローカルガイド アクセス解析（Umami Cloud）
   方針: 氏名・連絡先・検索文字列・フォーム本文等の自由入力は送らない。
   送るのは店舗ID・種別・結果件数帯のみ。解析が失敗しても表示・検索を壊さない。
   承認分離: 計測は無効がデフォルト。無効時はUmami外部スクリプト自体を
   読み込まず、イベントはキューせず破棄する（開始前に外部通信を発生させない）。
   有効化は管理者の別途承認による最小PRで下の定数をtrueへ切り替える。 */
(function () {
  'use strict';

  var ANALYTICS_ENABLED = false;
  var UMAMI_SCRIPT_SRC = 'https://cloud.umami.is/script.js';
  var UMAMI_WEBSITE_ID = '34576a4c-1ca1-4a90-91ab-020212c6a10c';

  var SHOP_ID_RE = /^c-[a-z0-9-]+$/;
  /* UTMは固定値の許可リスト方式。リスト外の値（個人情報が混入した
     可能性のある任意値を含む）は送信前に落とす。新しい流入施策で
     UTMを使う場合は、ここへ固定値を追加してからリンクを配布する。 */
  var UTM_ALLOWED = {
    utm_source: ['instagram', 'google', 'line', 'qr'],
    utm_medium: ['profile', 'story', 'reel', 'post', 'social', 'qr', 'referral'],
    utm_campaign: ['sakaemachi-guide', 'ohayou-market', 'year-end-2026',
                   'family', 'senbero', 'morning-lunch', 'late-dinner']
  };

  function scrubUrl(value, keepShopId) {
    if (typeof value !== 'string' || !value) return value;
    var url = new URL(value, location.origin);
    var kept = new URLSearchParams();
    Object.keys(UTM_ALLOWED).forEach(function (key) {
      var v = url.searchParams.get(key);
      if (v && UTM_ALLOWED[key].indexOf(v) !== -1) kept.set(key, v);
    });
    if (keepShopId && (url.pathname === '/shop' || url.pathname === '/shop.html')) {
      var id = url.searchParams.get('id');
      if (id && SHOP_ID_RE.test(id)) kept.set('id', id);
    }
    url.search = kept.toString();
    url.hash = '';
    return url.toString();
  }

  /* Umamiの送信前スクラブ。例外時は送信自体を中止する（素通ししない）。 */
  /* カスタムイベントのプロパティ許可リスト。キーと値の形が合わない
     ものは落とす（自由入力・個人情報の混入防止）。 */
  var PROP_RULES = {
    shop_id: function (v) { return SHOP_ID_RE.test(v); },
    from: function (v) { return ['direct', 'external', 'home', 'feature', 'site'].indexOf(v) !== -1; },
    provider: function (v) { return ['hotpepper', 'tabelog', 'gnavi', 'ebica', 'line', 'instagram', 'official'].indexOf(v) !== -1; },
    /* feature_idは実際に使う特集9種の固定値だけを許可する */
    feature_id: function (v) {
      return ['morning-lunch', 'family', 'ohayou-market', 'year-end',
              'rapport', 'sunday-night', 'late-dinner', 'budget-payment',
              'senbero'].indexOf(v) !== -1;
    },
    result_band: function (v) { return ['0', '1-5', '6-20', '21+'].indexOf(v) !== -1; },
    /* filter_typesは実際に使う種別だけを許可する。noneは単独の場合のみ */
    filter_types: function (v) {
      var allowed = ['smoke', 'pay', 'type', 'reserve', 'cuisine', 'open', 'none'];
      var parts = v.split(',');
      if (parts.length > 1 && parts.indexOf('none') !== -1) return false;
      return parts.every(function (part, i) {
        return allowed.indexOf(part) !== -1 && parts.indexOf(part) === i;
      });
    },
    form_type: function (v) { return ['listing', 'photo', 'review'].indexOf(v) !== -1; },
    link_type: function (v) { return ['menu', 'source', 'official', 'other', 'guide_instagram'].indexOf(v) !== -1; }
  };
  var EVENT_NAMES = ['shop_detail_view', 'map_tap', 'reserve_tap',
    'instagram_tap', 'phone_tap', 'feature_tap', 'search_submit',
    'search_zero', 'filter_apply', 'form_view', 'form_submit', 'outbound_tap'];

  window.__sakaemachiUmamiBeforeSend = function (type, payload) {
    try {
      if (!payload || typeof payload !== 'object') return false;
      if (type === 'identify') return false; /* Distinct IDは使わない */
      if (payload.name && EVENT_NAMES.indexOf(payload.name) === -1) return false;
      if (payload.url) payload.url = scrubUrl(payload.url, true);
      if (payload.referrer) payload.referrer = scrubUrl(payload.referrer, false);
      if (payload.data && typeof payload.data === 'object') {
        var clean = {};
        Object.keys(payload.data).forEach(function (key) {
          var v = payload.data[key];
          if (typeof v === 'string' && PROP_RULES[key] && PROP_RULES[key](v)) {
            clean[key] = v;
          }
        });
        payload.data = clean;
      }
      return payload;
    } catch (e) {
      return false;
    }
  };

  var lastSent = {};
  var pendingEvents = [];
  var umamiReady = false;
  function track(name, props) {
    try {
      /* 無効時はキューせず破棄する（後から遡って送信しない） */
      if (!ANALYTICS_ENABLED) return;
      /* 同一イベント・同一プロパティの1秒以内の重複発火を防ぐ */
      var key = name + '|' + JSON.stringify(props || {});
      var now = Date.now();
      if (lastSent[key] && now - lastSent[key] < 1000) return;
      lastSent[key] = now;
      if (umamiReady && window.umami && typeof window.umami.track === 'function') {
        window.umami.track(name, props || {});
      } else if (pendingEvents.length < 20) {
        /* 有効時のみ、外部スクリプト読込完了までメモリ内に保持する */
        pendingEvents.push([name, props || {}]);
      }
    } catch (e) { /* 解析失敗で操作を止めない */ }
  }

  var umamiScriptInserted = false;
  function loadUmami() {
    if (!ANALYTICS_ENABLED || umamiScriptInserted) return;
    umamiScriptInserted = true;
    try {
      var script = document.createElement('script');
      script.defer = true;
      script.src = UMAMI_SCRIPT_SRC;
      script.setAttribute('data-website-id', UMAMI_WEBSITE_ID);
      script.setAttribute('data-domains', 'sakaemachi-local-guide.pages.dev');
      script.setAttribute('data-exclude-hash', 'true');
      script.setAttribute('data-do-not-track', 'true');
      script.setAttribute('data-before-send', '__sakaemachiUmamiBeforeSend');
      script.addEventListener('load', function () {
        umamiReady = true;
        var queued = pendingEvents;
        pendingEvents = [];
        queued.forEach(function (item) {
          try {
            if (window.umami && typeof window.umami.track === 'function') {
              window.umami.track(item[0], item[1]);
            }
          } catch (e) { /* 解析失敗で操作を止めない */ }
        });
      });
      script.addEventListener('error', function () {
        pendingEvents = [];
      });
      document.head.appendChild(script);
    } catch (e) { /* 解析失敗で操作を止めない */ }
  }

  function currentShopId() {
    try {
      var id = new URLSearchParams(location.search).get('id');
      return id && SHOP_ID_RE.test(id) ? id : null;
    } catch (e) { return null; }
  }

  function shopIdNear(el) {
    var own = currentShopId();
    if (own) return own;
    try {
      var card = el.closest('article, li, section, div');
      for (var i = 0; i < 4 && card; i++) {
        var link = card.querySelector && card.querySelector('a[href*="shop?id="]');
        if (link) {
          var id = new URL(link.href).searchParams.get('id');
          if (id && SHOP_ID_RE.test(id)) return id;
        }
        card = card.parentElement;
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  function withShop(el, extra) {
    var props = extra || {};
    var id = shopIdNear(el);
    if (id) props.shop_id = id;
    return props;
  }

  function resultBand() {
    var btn = document.getElementById('filterSearch');
    var text = btn ? btn.textContent : '';
    var m = text.replace(/,/g, '').match(/(\d+)\s*(?:件|places)/);
    if (!m) return null;
    var n = parseInt(m[1], 10);
    if (n === 0) return '0';
    if (n <= 5) return '1-5';
    if (n <= 20) return '6-20';
    return '21+';
  }

  var FEATURES = {
    '/morning-lunch': 'morning-lunch', '/family': 'family',
    '/ohayou-market': 'ohayou-market', '/year-end': 'year-end',
    '/rapport': 'rapport', '/sunday-night': 'sunday-night',
    '/late-dinner': 'late-dinner', '/budget-payment': 'budget-payment',
    '/senbero': 'senbero'
  };

  function providerOf(host) {
    if (/hotpepper/.test(host)) return 'hotpepper';
    if (/tabelog/.test(host)) return 'tabelog';
    if (/gnavi/.test(host)) return 'gnavi';
    if (/ebica/.test(host)) return 'ebica';
    if (/line\.me|lin\.ee/.test(host)) return 'line';
    if (/instagram\.com/.test(host)) return 'instagram';
    return 'official';
  }

  function onClick(event) {
    var a = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var text = (a.textContent || '').trim();

    if (href.indexOf('tel:') === 0) { track('phone_tap', withShop(a)); return; }

    var url;
    try { url = new URL(a.href); } catch (e) { return; }

    if (/instagram\.com$/.test(url.hostname)) {
      if (/sakaemachi\.local\.guide/.test(url.pathname)) {
        track('outbound_tap', { link_type: 'guide_instagram' });
      } else if (/ネット予約|予約/.test(text)) {
        track('reserve_tap', withShop(a, { provider: 'instagram' }));
      } else {
        track('instagram_tap', withShop(a));
      }
      return;
    }
    if (/google\.[^/]+\/maps|maps\.google|maps\.apple|goo\.gl\/maps/.test(a.href)) {
      track('map_tap', withShop(a)); return;
    }
    if (/ネット予約/.test(text) ||
        (/予約/.test(text) && /hotpepper|tabelog|gnavi|ebica/.test(url.hostname))) {
      track('reserve_tap', withShop(a, { provider: providerOf(url.hostname) }));
      return;
    }
    var path = url.pathname.replace(/\.html$/, '');
    if (url.origin === location.origin && FEATURES[path] &&
        location.pathname.replace(/\.html$/, '') !== path) {
      track('feature_tap', { feature_id: FEATURES[path] });
      return;
    }
    if (url.origin !== location.origin && /^https?:$/.test(url.protocol)) {
      var type = /メニュー|menu/i.test(text) ? 'menu'
        : /出典|source/i.test(text) ? 'source'
        : /公式|official/i.test(text) ? 'official' : 'other';
      track('outbound_tap', withShop(a, { link_type: type }));
    }
  }

  function init() {
    /* 有効時のみ外部スクリプトを挿入する（無効時は通信自体が発生しない） */
    loadUmami();
    /* 店舗詳細表示（1回だけ） */
    var shopId = currentShopId();
    if (shopId && /\/shop(\.html)?$/.test(location.pathname)) {
      var from = 'direct';
      try {
        if (document.referrer) {
          var ref = new URL(document.referrer);
          if (ref.origin !== location.origin) from = 'external';
          else if (ref.pathname === '/' || /index/.test(ref.pathname)) from = 'home';
          else if (FEATURES[ref.pathname.replace(/\.html$/, '')]) from = 'feature';
          else from = 'site';
        }
      } catch (e) { from = 'direct'; }
      track('shop_detail_view', { shop_id: shopId, from: from });
    }

    document.addEventListener('click', onClick, true);

    /* 検索実行（確定時のみ、文字列は送らない） */
    var searchForm = document.getElementById('querySearch');
    if (searchForm) {
      searchForm.addEventListener('submit', function () {
        setTimeout(function () {
          var band = resultBand();
          if (band !== null) track(band === '0' ? 'search_zero' : 'search_submit',
                                    { result_band: band });
        }, 350);
      });
    }

    /* 絞り込み確定（「n件から探す」押下時のみ） */
    var filterBtn = document.getElementById('filterSearch');
    if (filterBtn) {
      filterBtn.addEventListener('click', function () {
        var types = [];
        document.querySelectorAll('[data-box]').forEach(function (box) {
          if (box.querySelector('input:checked')) types.push(box.getAttribute('data-box'));
        });
        var openOnly = document.getElementById('openOnly');
        if (openOnly && openOnly.checked) types.push('open');
        var band = resultBand();
        if (band !== null) {
          track('filter_apply', {
            filter_types: types.length ? types.join(',') : 'none',
            result_band: band
          });
        }
      });
    }

    /* フォーム表示・送信（種別のみ、本文は送らない） */
    var forms = { form: 'listing', photoForm: 'photo', reviewForm: 'review' };
    Object.keys(forms).forEach(function (id) {
      var form = document.getElementById(id);
      if (!form) return;
      form.addEventListener('submit', function () {
        track('form_submit', { form_type: forms[id] });
      });
      if ('IntersectionObserver' in window) {
        var seen = false;
        var io = new IntersectionObserver(function (entries) {
          if (!seen && entries.some(function (e) { return e.isIntersecting; })) {
            seen = true;
            track('form_view', { form_type: forms[id] });
            io.disconnect();
          }
        }, { threshold: 0.2 });
        io.observe(form);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

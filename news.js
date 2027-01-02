/* 最新情報 一覧・詳細表示（フェーズA）。期限切れは自動非表示。店舗マスタは変更しない。 */
(function () {
  'use strict';
  var core = window.NewsCore;
  var items = window.NEWS_ITEMS || [];
  var now = new Date();
  var activeType = 'all';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  function detailUrl(item) { return 'news.html?id=' + encodeURIComponent(item.id); }

  function cardHtml(item, detail) {
    var h = '<article class="card">';
    h += '<span class="type">' + esc(core.TYPES[item.type] || item.type) + '</span>';
    var title = item.verification_status === 'provisional' ? item.title + '（公式発表）' : item.title;
    h += '<h2>' + (detail ? esc(title) : '<a href="' + detailUrl(item) + '">' + esc(title) + '</a>') + '</h2>';
    if (item.venue_name) {
      h += '<p class="venue">' + (item.venue_id
        ? '<a href="/shop?id=' + encodeURIComponent(item.venue_id) + '">' + esc(item.venue_name) + '</a>'
        : esc(item.venue_name)) + '</p>';
    }
    if (item.superseded_by) {
      h += '<p class="corrected">訂正があります：<a href="news.html?id=' + encodeURIComponent(item.superseded_by) + '">訂正後の情報を見る</a></p>';
    }
    if (detail) {
      h += '<p class="body">' + esc(item.body) + '</p>';
      if (item.verification_status === 'provisional') {
        h += '<p class="notice">' + esc(core.PROVISIONAL_DISCLAIMER) + '</p>';
      }
    }
    h += '<p class="meta">情報源：<a href="' + esc(item.source_url) + '" rel="noopener noreferrer" target="_blank">'
      + esc(item.source_name) + '</a>（' + esc(fmt(item.checked_at)) + '確認）'
      + '／掲載期限：' + esc(fmt(item.publish_until)) + 'まで</p>';
    h += '</article>';
    return h;
  }

  function renderList() {
    var visible = core.visibleItems(items, now)
      .filter(function (i) { return activeType === 'all' || i.type === activeType; });
    var el = document.getElementById('list');
    el.innerHTML = visible.length
      ? visible.map(function (i) { return cardHtml(i, false); }).join('')
      : '<p class="empty">現在、新しいお知らせはありません。</p>';
  }
  function renderArchive() {
    var archived = core.archivedItems(items, now);
    document.getElementById('archive').innerHTML =
      '<h2 style="text-align:center;font-size:18px">終了した情報</h2>' +
      (archived.length ? archived.map(function (i) { return cardHtml(i, false); }).join('')
        : '<p class="empty">終了した情報はありません。</p>');
  }
  function renderChips() {
    var types = ['all'].concat(Object.keys(core.TYPES));
    document.getElementById('chips').innerHTML = types.map(function (t) {
      var label = t === 'all' ? 'すべて' : core.TYPES[t];
      return '<li><button type="button" data-type="' + t + '" aria-pressed="' + (t === activeType) + '">' + esc(label) + '</button></li>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('#chips button'), function (btn) {
      btn.addEventListener('click', function () { activeType = btn.getAttribute('data-type'); renderChips(); renderList(); });
    });
  }

  var id = new URLSearchParams(location.search).get('id');
  if (id) {
    var item = items.filter(function (i) { return i.id === id; })[0];
    var showable = item && (core.isVisible(item, now) || core.archivedItems(items, now).indexOf(item) !== -1);
    document.getElementById('chips').hidden = true;
    document.getElementById('archive-toggle').hidden = true;
    document.getElementById('list').innerHTML =
      '<p style="text-align:center"><a class="back" href="news.html">← 最新情報一覧へ</a></p>' +
      (showable ? cardHtml(item, true) : '<p class="empty">この情報は掲載を終了しました。</p>');
  } else {
    renderChips(); renderList(); renderArchive();
    var toggle = document.getElementById('archive-toggle');
    toggle.addEventListener('click', function () {
      var archive = document.getElementById('archive');
      archive.hidden = !archive.hidden;
      toggle.setAttribute('aria-pressed', String(!archive.hidden));
      toggle.textContent = archive.hidden ? '終了した情報を見る' : '終了した情報を閉じる';
    });
  }
})();

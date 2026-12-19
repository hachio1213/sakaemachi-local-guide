/*
 * 栄町ローカルガイド 最新情報（フェーズA・先行構築）
 * 既存ファイルから参照されない新規ファイル群の一部。本番公開・配信は未承認。
 * 設計: latest-info-design-2026-12-18-v2（暫定例外・訂正・マスタ分離・LINE無料枠）
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NewsCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TYPES = {
    'new-listing': '新規掲載',
    'hours-change': '営業時間変更',
    'temporary-closure': '臨時休業',
    'reopening': '営業再開',
    'event': 'イベント・期間限定',
    'tonight': '今夜のおすすめ',
    'menu-change': 'メニュー変更',
    'closure-relocation': '閉店・移転',
    'guide-notice': 'ガイドお知らせ'
  };
  var STATUSES = ['draft', 'published', 'expired', 'corrected', 'withdrawn', 'archived'];
  var VERIFICATION = ['verified', 'provisional', 'unverified'];
  var OFFICIAL_SOURCES = ['official-instagram', 'official-website', 'official-facebook', 'market-official', 'venue-provided', 'operator-confirmed'];
  var SOURCE_TYPES = OFFICIAL_SOURCES.concat(['multiple-sources', 'third-party']);
  var CHANNELS = ['site', 'instagram', 'line'];
  // 暫定例外公開を認める種別（緊急情報のみ）。今夜系・新規・閉店・メニュー価格は不可。
  var PROVISIONAL_TYPES = ['temporary-closure', 'reopening', 'event', 'hours-change'];
  var PROVISIONAL_MAX_MS = 72 * 60 * 60 * 1000;
  var PROVISIONAL_DISCLAIMER = '店舗公式発表に基づく情報です。内容が変わる場合があります。来店前に公式情報をご確認ください。';

  // LINE公式アカウント無料枠（2026-12-18確認・税別。導入前に公式再確認必須）
  var LINE_FREE_LIMIT_PER_MONTH = 200;      // コミュニケーション（0円）の上限通数
  var LINE_REVIEW_THRESHOLD_PER_MONTH = 160; // 上限の80%。到達時点で配信見直しを開始し本人へ報告
  var LINE_PAID_PLAN_NOTE = '有料プランへの移行・契約・課金は別途個別承認制。無料枠超過が予測される場合は自動配信しない。';

  var ALLOWED_FIELDS = ['id', 'tenant_id', 'type', 'title', 'body', 'venue_id', 'venue_name',
    'source_type', 'source_name', 'source_url', 'checked_at', 'verification_status',
    'publish_from', 'publish_until', 'channels', 'delivery_status', 'correction_of',
    'superseded_by', 'master_update_required', 'created_by', 'approved_by', 'approval',
    'emergency', 'status', 'history', 'deleted_at', 'delete_reason'];

  function isPlainObject(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  function parseDate(v) {
    if (typeof v !== 'string' || !v) return null;
    var d = new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }
  function jstDateKey(d) {
    // JST（UTC+9）の暦日キー
    var j = new Date(d.getTime() + 9 * 60 * 60 * 1000);
    return j.getUTCFullYear() + '-' + (j.getUTCMonth() + 1) + '-' + j.getUTCDate();
  }

  /*
   * 情報レコードの検証。errors が空でなければ登録・公開不可。
   * options: { now: Date, forPublish: boolean }
   */
  function validateItem(item, options) {
    var opts = options || {};
    var now = opts.now || new Date();
    var errors = [];
    if (!isPlainObject(item)) return ['レコードがオブジェクトではありません'];

    Object.keys(item).forEach(function (k) {
      if (ALLOWED_FIELDS.indexOf(k) === -1) errors.push('未知の項目: ' + k);
    });

    if (typeof item.id !== 'string' || !/^[a-z0-9][a-z0-9-]{2,63}$/.test(item.id)) errors.push('id は英小文字・数字・ハイフンのslug必須');
    if (typeof item.tenant_id !== 'string' || !item.tenant_id) errors.push('tenant_id 必須');
    if (!TYPES[item.type]) errors.push('type が種別マスタにありません: ' + item.type);
    if (typeof item.title !== 'string' || !item.title.trim()) errors.push('title 必須');
    if (typeof item.body !== 'string' || !item.body.trim()) errors.push('body 必須');
    if (item.type !== 'guide-notice' && (typeof item.venue_id !== 'string' || !item.venue_id)) errors.push('venue_id 必須（ガイド全体の情報以外）');
    if (item.venue_id != null && typeof item.venue_id !== 'string') errors.push('venue_id は文字列');

    // 出典（公式発表の出典URL・確認日時は必須記録）
    if (SOURCE_TYPES.indexOf(item.source_type) === -1) errors.push('source_type が不正です: ' + item.source_type);
    if (typeof item.source_name !== 'string' || !item.source_name.trim()) errors.push('source_name（出典名称）必須');
    if (typeof item.source_url !== 'string' || !/^https:\/\//.test(item.source_url)) errors.push('source_url は https の出典URL必須');
    var checkedAt = parseDate(item.checked_at);
    if (!checkedAt) errors.push('checked_at（確認日時）必須・ISO形式');

    if (VERIFICATION.indexOf(item.verification_status) === -1) errors.push('verification_status が不正です');
    if (STATUSES.indexOf(item.status) === -1) errors.push('status が不正です');
    if (typeof item.master_update_required !== 'boolean') errors.push('master_update_required は真偽値必須');
    if (typeof item.created_by !== 'string' || !item.created_by) errors.push('created_by 必須');

    var from = parseDate(item.publish_from);
    var until = parseDate(item.publish_until);
    if (!from) errors.push('publish_from 必須・ISO形式');
    if (!until) errors.push('publish_until 必須（無期限公開は不可）');
    if (from && until && until.getTime() <= from.getTime()) errors.push('publish_until は publish_from より後必須');

    if (!Array.isArray(item.channels) || item.channels.length === 0) errors.push('channels 必須');
    else item.channels.forEach(function (c) {
      if (CHANNELS.indexOf(c) === -1) errors.push('channels に不正な配信先: ' + c);
    });
    if (item.delivery_status != null && !isPlainObject(item.delivery_status)) errors.push('delivery_status はオブジェクト');
    if (item.history != null && !Array.isArray(item.history)) errors.push('history は配列');

    var publishing = item.status === 'published' || opts.forPublish === true;

    // 要確認は例外なく顧客向け公開不可
    if (publishing && item.verification_status === 'unverified') {
      errors.push('要確認（unverified）は顧客向けに公開できません');
    }
    // 第三者単独では確認済みにできない
    if (item.verification_status === 'verified' && item.source_type === 'third-party') {
      errors.push('第三者情報単独では確認済みにできません');
    }

    // 暫定の例外公開条件（全条件必須）
    if (publishing && item.verification_status === 'provisional') {
      if (PROVISIONAL_TYPES.indexOf(item.type) === -1) errors.push('暫定公開は臨時休業・営業再開・イベント中止/変更・当日の営業時間急変更のみ');
      if (item.emergency !== true) errors.push('暫定公開は緊急情報（emergency=true）のみ');
      if (OFFICIAL_SOURCES.indexOf(item.source_type) === -1) errors.push('暫定公開は公式発表（公式Instagram/HP/Facebook等）が実在する場合のみ');
      if (!Array.isArray(item.channels) || item.channels.length !== 1 || item.channels[0] !== 'site') {
        errors.push('暫定公開の配信先はサイトのみ（Instagram・LINE不可）');
      }
      if (from && until && until.getTime() - from.getTime() > PROVISIONAL_MAX_MS) {
        errors.push('暫定公開は最長72時間で自動失効（publish_until が72時間を超えています）');
      }
      var ap = item.approval;
      if (!isPlainObject(ap) || typeof ap.approver !== 'string' || !ap.approver ||
          !parseDate(ap.approved_at) || ap.item_id !== item.id) {
        errors.push('暫定公開は承認者・承認日時・承認対象の情報ID（approval.approver/approved_at/item_id）の記録必須');
      }
    }

    // 今夜系は当日確認・当日失効、暫定不可
    if (item.type === 'tonight') {
      if (item.verification_status !== 'verified') errors.push('今夜のおすすめは確認済みのみ（暫定・要確認不可）');
      if (checkedAt && from && jstDateKey(checkedAt) !== jstDateKey(from)) errors.push('今夜のおすすめは当日確認必須');
      if (from && until && jstDateKey(until) === jstDateKey(from) && until.getTime() - from.getTime() > 24 * 60 * 60 * 1000) {
        errors.push('今夜のおすすめは当日失効必須');
      }
      if (from && until && jstDateKey(new Date(until.getTime() - 1)) !== jstDateKey(from)) {
        errors.push('今夜のおすすめは当日失効必須（翌日以降まで公開不可）');
      }
    }

    // 期限切れ情報の（再）公開防止
    if (opts.forPublish === true && until && until.getTime() <= now.getTime()) {
      errors.push('期限切れ情報は公開・再公開できません（再確認と新規登録が必要）');
    }
    if (item.deleted_at && publishing) errors.push('論理削除済み情報は公開できません');
    if (item.correction_of != null && typeof item.correction_of !== 'string') errors.push('correction_of は文字列');

    return errors;
  }

  /*
   * 暫定例外公開の条件を、登録時検証（validateItem）とは独立に表示側でも
   * 防御的に検証する。データが検証を経ずに混入しても、条件を満たさない
   * 暫定情報は一覧・詳細・アーカイブのいずれにも表示しない。
   * 期限切れ判定は含めない（アーカイブ表示可否にも使うため）。
   */
  function provisionalConditionsMet(item) {
    if (!isPlainObject(item) || item.verification_status !== 'provisional') return false;
    // 公式発表の出典（出典種別・名称・https URL・確認日時）が揃っていること
    if (OFFICIAL_SOURCES.indexOf(item.source_type) === -1) return false;
    if (typeof item.source_name !== 'string' || !item.source_name.trim()) return false;
    if (typeof item.source_url !== 'string' || !/^https:\/\//.test(item.source_url)) return false;
    if (!parseDate(item.checked_at)) return false;
    // 対象種別が許可リスト内・緊急情報であること
    if (PROVISIONAL_TYPES.indexOf(item.type) === -1) return false;
    if (item.emergency !== true) return false;
    // 配信先はサイトのみ（Instagram・LINE不可）
    if (!Array.isArray(item.channels) || item.channels.length !== 1 || item.channels[0] !== 'site') return false;
    // 承認者・承認日時・承認対象の情報IDが記録されていること
    var ap = item.approval;
    if (!isPlainObject(ap) || typeof ap.approver !== 'string' || !ap.approver.trim() ||
        !parseDate(ap.approved_at) || ap.item_id !== item.id) return false;
    // 掲載期間自体が開始から72時間以内であること
    var from = parseDate(item.publish_from), until = parseDate(item.publish_until);
    if (!from || !until || until.getTime() <= from.getTime()) return false;
    if (until.getTime() - from.getTime() > PROVISIONAL_MAX_MS) return false;
    return true;
  }

  // サイト表示の共通条件: 配信先に site を含み、確認状態が表示可能であること
  function siteDisplayable(item) {
    if (!isPlainObject(item) || item.deleted_at) return false;
    if (!Array.isArray(item.channels) || item.channels.indexOf('site') === -1) return false;
    if (item.verification_status === 'verified') return true;
    if (item.verification_status === 'provisional') return provisionalConditionsMet(item);
    return false; // 要確認・不正な確認状態は表示しない
  }

  // 公開可否（期限切れ・取り下げ・要確認は表示しない。72時間経過で自動非公開）
  function isVisible(item, now) {
    var t = (now || new Date()).getTime();
    if (!siteDisplayable(item) || item.status !== 'published') return false;
    var from = parseDate(item.publish_from), until = parseDate(item.publish_until);
    if (!from || !until) return false;
    if (item.verification_status === 'provisional' && t - from.getTime() >= PROVISIONAL_MAX_MS) return false;
    return from.getTime() <= t && t < until.getTime();
  }

  function visibleItems(items, now) {
    return (items || []).filter(function (i) { return isVisible(i, now); })
      .sort(function (a, b) { return new Date(b.publish_from) - new Date(a.publish_from); });
  }
  function archivedItems(items, now) {
    var t = (now || new Date()).getTime();
    return (items || []).filter(function (i) {
      // 未承認の暫定情報・site配信でない情報はアーカイブにも表示しない
      if (!siteDisplayable(i)) return false;
      if (i.status === 'archived' || i.status === 'corrected') return true;
      var until = parseDate(i.publish_until);
      return i.status === 'published' && until && until.getTime() <= t;
    });
  }

  // 重複検知: 同一店舗・同一種別・期間重なり（訂正レコードは除く）
  function findDuplicates(items) {
    var pairs = [];
    var list = (items || []).filter(function (i) { return isPlainObject(i) && !i.deleted_at && i.status !== 'withdrawn'; });
    for (var a = 0; a < list.length; a++) for (var b = a + 1; b < list.length; b++) {
      var x = list[a], y = list[b];
      if (x.correction_of === y.id || y.correction_of === x.id) continue;
      if (x.venue_id !== y.venue_id || x.type !== y.type) continue;
      var xf = new Date(x.publish_from), xu = new Date(x.publish_until);
      var yf = new Date(y.publish_from), yu = new Date(y.publish_until);
      if (xf < yu && yf < xu) pairs.push([x.id, y.id]);
    }
    return pairs;
  }

  function validateAll(items, options) {
    var errors = [];
    if (!Array.isArray(items)) return ['news_items は配列必須'];
    var seen = {};
    items.forEach(function (item, idx) {
      validateItem(item, options).forEach(function (e) {
        errors.push('[' + (item && item.id ? item.id : 'index ' + idx) + '] ' + e);
      });
      if (item && item.id) {
        if (seen[item.id]) errors.push('id 重複: ' + item.id);
        seen[item.id] = true;
      }
    });
    findDuplicates(items).forEach(function (p) { errors.push('重複の疑い（同一店舗・同一種別・期間重なり）: ' + p.join(' / ')); });
    return errors;
  }

  /*
   * 期限延長は自動で行わない。再確認（rechecked_at）と個別承認
   * （承認者・承認日時・対象ID）が揃った場合のみ、新しい期限を返す。
   */
  function requestExtension(item, req) {
    var errors = [];
    if (!isPlainObject(item)) errors.push('対象情報が不正です');
    if (!isPlainObject(req)) errors.push('延長申請が不正です');
    else {
      if (!parseDate(req.rechecked_at)) errors.push('期限延長には再確認日時（rechecked_at）必須');
      var ap = req.approval;
      if (!isPlainObject(ap) || !ap.approver || !parseDate(ap.approved_at) || ap.item_id !== (item && item.id)) {
        errors.push('期限延長には個別承認（承認者・承認日時・対象ID）必須');
      }
      if (!parseDate(req.new_publish_until)) errors.push('new_publish_until 必須');
      else if (item && item.verification_status === 'provisional') {
        var from = parseDate(item.publish_from);
        if (from && new Date(req.new_publish_until).getTime() - from.getTime() > PROVISIONAL_MAX_MS) {
          errors.push('暫定公開の延長でも公開開始から72時間を超えられません');
        }
      }
    }
    if (errors.length) return { ok: false, errors: errors };
    return { ok: true, publish_until: req.new_publish_until };
  }

  /*
   * LINE配信見込み判定。無料枠上限200通/月、見直し開始基準160通/月（80%）。
   * 超過が予測される場合は自動配信しない（allowed=false）。
   */
  function lineQuotaCheck(friendCount, sendsThisMonth) {
    if (!Number.isInteger(friendCount) || friendCount < 0 ||
        !Number.isInteger(sendsThisMonth) || sendsThisMonth < 1) {
      return { ok: false, allowed: false, errors: ['友だち数・配信回数は0以上の整数必須'] };
    }
    var projected = friendCount * sendsThisMonth;
    return {
      ok: true,
      projected: projected,
      freeLimit: LINE_FREE_LIMIT_PER_MONTH,
      reviewThreshold: LINE_REVIEW_THRESHOLD_PER_MONTH,
      needsReview: projected >= LINE_REVIEW_THRESHOLD_PER_MONTH,
      allowed: projected <= LINE_FREE_LIMIT_PER_MONTH,
      note: LINE_PAID_PLAN_NOTE
    };
  }

  return {
    TYPES: TYPES, STATUSES: STATUSES, VERIFICATION: VERIFICATION,
    OFFICIAL_SOURCES: OFFICIAL_SOURCES, CHANNELS: CHANNELS,
    PROVISIONAL_TYPES: PROVISIONAL_TYPES, PROVISIONAL_MAX_MS: PROVISIONAL_MAX_MS,
    PROVISIONAL_DISCLAIMER: PROVISIONAL_DISCLAIMER,
    LINE_FREE_LIMIT_PER_MONTH: LINE_FREE_LIMIT_PER_MONTH,
    LINE_REVIEW_THRESHOLD_PER_MONTH: LINE_REVIEW_THRESHOLD_PER_MONTH,
    LINE_PAID_PLAN_NOTE: LINE_PAID_PLAN_NOTE,
    validateItem: validateItem, validateAll: validateAll,
    provisionalConditionsMet: provisionalConditionsMet,
    isVisible: isVisible, visibleItems: visibleItems, archivedItems: archivedItems,
    findDuplicates: findDuplicates, requestExtension: requestExtension,
    lineQuotaCheck: lineQuotaCheck
  };
});

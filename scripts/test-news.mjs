#!/usr/bin/env node
/* フェーズA テスト（架空のテスト用データのみ。実店舗情報は使わない） */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const core = require('../news-core.js');
import { generateAssets } from './generate-news-assets.mjs';

const NOW = new Date('2026-12-18T12:00:00+09:00');
let passed = 0;
function check(name, fn) { fn(); passed++; console.log('PASS: ' + name); }

function base(overrides = {}) {
  return Object.assign({
    id: 'test-event-1', tenant_id: 'sakaemachi', type: 'event',
    title: 'テストイベント', body: 'テスト用の本文です。',
    venue_id: 'test-venue', venue_name: 'テスト店舗',
    source_type: 'official-instagram', source_name: '店舗公式Instagram',
    source_url: 'https://example.com/official-post',
    checked_at: '2026-12-18T10:00:00+09:00',
    verification_status: 'verified', status: 'published',
    publish_from: '2026-12-18T11:00:00+09:00',
    publish_until: '2026-12-25T23:59:00+09:00',
    channels: ['site', 'instagram', 'line'],
    delivery_status: {}, master_update_required: false,
    created_by: 'operator', approved_by: 'operator', history: []
  }, overrides);
}
function provisional(overrides = {}) {
  return base(Object.assign({
    id: 'test-closure-1', type: 'temporary-closure', emergency: true,
    title: '臨時休業のお知らせ', verification_status: 'provisional',
    channels: ['site'],
    publish_from: '2026-12-18T11:00:00+09:00',
    publish_until: '2026-12-21T11:00:00+09:00', // ちょうど72時間
    approval: { approver: 'owner', approved_at: '2026-12-18T10:30:00+09:00', item_id: 'test-closure-1' }
  }, overrides));
}

check('1. 正常な情報登録が通る', () => {
  assert.deepEqual(core.validateItem(base(), { now: NOW, forPublish: true }), []);
  assert.equal(core.isVisible(base(), NOW), true);
});
check('2. 出典なし情報の登録拒否', () => {
  assert.ok(core.validateItem(base({ source_url: '' }), { now: NOW }).length > 0);
  assert.ok(core.validateItem(base({ source_name: '' }), { now: NOW }).length > 0);
  assert.ok(core.validateItem(base({ checked_at: '' }), { now: NOW }).length > 0);
  assert.ok(core.validateItem(base({ source_url: 'http://example.com/x' }), { now: NOW }).length > 0);
});
check('3. 要確認・暫定情報の公開拒否', () => {
  assert.ok(core.validateItem(base({ verification_status: 'unverified' }), { now: NOW, forPublish: true }).length > 0);
  assert.equal(core.isVisible(base({ verification_status: 'unverified' }), NOW), false);
  // 暫定は条件不足（承認記録なし・SNS配信・72時間超・非緊急・第三者出典）で拒否
  assert.ok(core.validateItem(provisional({ approval: undefined }), { now: NOW, forPublish: true }).length > 0);
  assert.ok(core.validateItem(provisional({ channels: ['site', 'line'] }), { now: NOW, forPublish: true }).length > 0);
  assert.ok(core.validateItem(provisional({ publish_until: '2026-12-22T11:00:01+09:00' }), { now: NOW, forPublish: true }).length > 0);
  assert.ok(core.validateItem(provisional({ emergency: false }), { now: NOW, forPublish: true }).length > 0);
  assert.ok(core.validateItem(provisional({ source_type: 'third-party' }), { now: NOW, forPublish: true }).length > 0);
  assert.ok(core.validateItem(provisional({ type: 'tonight' }), { now: NOW, forPublish: true }).length > 0);
});
check('4. 臨時休業の例外承認（全条件を満たせば公開可）', () => {
  assert.deepEqual(core.validateItem(provisional(), { now: NOW, forPublish: true }), []);
  assert.equal(core.isVisible(provisional(), NOW), true);
});
check('5. 72時間経過後の自動非公開', () => {
  const after72h = new Date('2026-12-21T11:00:00+09:00');
  assert.equal(core.isVisible(provisional(), new Date(after72h.getTime() - 1000)), true);
  assert.equal(core.isVisible(provisional(), after72h), false);
  assert.equal(core.archivedItems([provisional()], after72h).length, 1);
});
check('6. 期限切れ情報の再公開防止・自動延長なし', () => {
  const expired = base({ publish_until: '2026-12-18T11:59:00+09:00' });
  assert.ok(core.validateItem(expired, { now: NOW, forPublish: true }).length > 0);
  assert.equal(core.requestExtension(provisional(), {}).ok, false);
  assert.equal(core.requestExtension(provisional(), {
    rechecked_at: '2026-12-20T10:00:00+09:00',
    approval: { approver: 'owner', approved_at: '2026-12-20T10:05:00+09:00', item_id: 'test-closure-1' },
    new_publish_until: '2026-12-22T11:00:00+09:00' // 開始から72時間超は延長でも不可
  }).ok, false);
  assert.equal(core.requestExtension(base(), {
    rechecked_at: '2026-12-20T10:00:00+09:00',
    approval: { approver: 'owner', approved_at: '2026-12-20T10:05:00+09:00', item_id: 'test-event-1' },
    new_publish_until: '2027-01-05T23:59:00+09:00'
  }).ok, true);
});
check('7. 重複情報の検知', () => {
  const dup = base({ id: 'test-event-2' });
  assert.equal(core.findDuplicates([base(), dup]).length, 1);
  assert.ok(core.validateAll([base(), dup], { now: NOW }).length > 0);
  assert.equal(core.findDuplicates([base(), base({ id: 'test-event-3', correction_of: 'test-event-1' })]).length, 0);
});
check('8. 店舗マスタが自動変更されない', () => {
  const master = Object.freeze({ venue_id: 'test-venue', hours: '17:00-24:00', closed: '月曜' });
  const before = JSON.stringify(master);
  const item = base({ type: 'hours-change', master_update_required: true });
  core.validateItem(item, { now: NOW, forPublish: true });
  core.visibleItems([item], NOW);
  assert.equal(JSON.stringify(master), before);
  assert.equal(item.master_update_required, true); // マスタ更新は別手続き（PR・個別承認）として起票されるだけ
});
check('9. 不正なデータ・入力値の拒否', () => {
  assert.ok(core.validateItem(null).length > 0);
  assert.ok(core.validateItem(base({ id: 'Bad ID!' })).length > 0);
  assert.ok(core.validateItem(base({ type: 'unknown-type' })).length > 0);
  assert.ok(core.validateItem(base({ publish_until: '2026-12-18T10:00:00+09:00' })).length > 0); // 終了が開始以前
  assert.ok(core.validateItem(base({ channels: ['email'] })).length > 0);
  assert.ok(core.validateItem(base({ personal_email: 'a@example.com' })).length > 0); // 未知項目（個人情報混入）拒否
  assert.ok(core.validateItem(base({ verification_status: 'verified', source_type: 'third-party' })).length > 0);
});
check('10. LINE無料枠の上限・見直し基準・超過時自動配信なし', () => {
  assert.equal(core.LINE_FREE_LIMIT_PER_MONTH, 200);
  assert.equal(core.LINE_REVIEW_THRESHOLD_PER_MONTH, 160);
  assert.equal(core.lineQuotaCheck(40, 4).allowed, true);        // 160通: 見直し開始
  assert.equal(core.lineQuotaCheck(40, 4).needsReview, true);
  assert.equal(core.lineQuotaCheck(50, 4).allowed, true);        // 200通: 上限ちょうど
  assert.equal(core.lineQuotaCheck(50, 5).allowed, false);       // 250通: 超過予測→自動配信しない
  assert.equal(core.lineQuotaCheck(-1, 1).allowed, false);
});

// --- 2026-12-18 第三者監査（PR #118）追加テスト ---
check('11. 承認記録のない暫定情報は表示されない', () => {
  assert.equal(core.isVisible(provisional({ approval: undefined }), NOW), false);
  assert.equal(core.isVisible(provisional({ approval: { approver: 'owner', approved_at: '2026-12-18T10:30:00+09:00', item_id: 'other-id' } }), NOW), false);
  assert.equal(core.visibleItems([provisional({ approval: undefined })], NOW).length, 0);
});
check('12. 公式発表でない暫定情報は表示されない', () => {
  assert.equal(core.isVisible(provisional({ source_type: 'third-party' }), NOW), false);
  assert.equal(core.isVisible(provisional({ source_type: 'multiple-sources' }), NOW), false);
  assert.equal(core.isVisible(provisional({ source_url: '' }), NOW), false);
  assert.equal(core.isVisible(provisional({ emergency: false }), NOW), false);
  assert.equal(core.isVisible(provisional({ type: 'new-listing' }), NOW), false);
});
check('13. 72時間を超えた暫定情報は表示されない', () => {
  // 期限が72時間を超えて設定された暫定情報は、期間内でも表示しない
  const over = provisional({ publish_until: '2026-12-25T11:00:00+09:00' });
  assert.equal(core.isVisible(over, NOW), false);
  assert.equal(core.isVisible(over, new Date('2026-12-21T12:00:00+09:00')), false); // 開始から73時間後
});
check('14. siteが配信先にない情報は表示されない', () => {
  assert.equal(core.isVisible(base({ channels: ['instagram'] }), NOW), false);
  assert.equal(core.isVisible(base({ channels: ['line'] }), NOW), false);
  assert.equal(core.isVisible(base({ channels: ['instagram', 'line'] }), NOW), false);
  assert.equal(core.isVisible(provisional({ channels: ['site', 'instagram'] }), NOW), false);
  assert.equal(core.visibleItems([base({ channels: ['instagram'] })], NOW).length, 0);
});
check('15. 未承認の暫定情報がアーカイブにも表示されない', () => {
  const after = new Date('2026-12-22T12:00:00+09:00');
  assert.equal(core.archivedItems([provisional({ approval: undefined })], after).length, 0);
  assert.equal(core.archivedItems([provisional({ approval: undefined, status: 'archived' })], NOW).length, 0);
  assert.equal(core.archivedItems([provisional({ source_type: 'third-party', status: 'corrected' })], NOW).length, 0);
  assert.equal(core.archivedItems([base({ channels: ['line'], status: 'archived' })], NOW).length, 0);
  // 承認済み暫定情報の期限切れはアーカイブに残る（既存テスト5と整合）
  assert.equal(core.archivedItems([provisional()], after).length, 1);
});
check('16. LINE無料枠超過時でもInstagram文案は生成できる', () => {
  const r = generateAssets(base(), 50, 5); // 見込み250通 > 上限200通
  assert.deepEqual(r.errors, []);
  assert.ok(r.instagram && r.instagram.includes('テストイベント'));
});
check('17. LINE無料枠超過時はLINE文案のみ生成されない', () => {
  const over = generateAssets(base(), 50, 5);
  assert.equal(over.line, null);
  assert.ok(over.warnings.some((w) => w.includes('LINE無料枠')));
  const review = generateAssets(base(), 40, 4); // 160通: 見直し警告つきで生成
  assert.ok(review.line);
  assert.ok(review.warnings.some((w) => w.includes('見直し開始基準')));
  const ok = generateAssets(base(), 10, 1);
  assert.ok(ok.instagram && ok.line);
});

console.log('\n全 ' + passed + ' テスト合格');

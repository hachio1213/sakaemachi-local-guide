#!/usr/bin/env node
/*
* Instagram・LINE向け文案の下書き生成（生成のみ。投稿・配信は人間確認＋承認制）。
* 要確認・暫定は生成拒否。LINEは無料枠（200通/月）超過見込みなら生成前に止める。
* 使い方: node scripts/generate-news-assets.mjs <情報ID> [友だち数] [今月の配信回数]
*/
import { createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const core = require('../news-core.js');
const items = require('../news-data.js');

const [id, friendsArg, sendsArg] = process.argv.slice(2);
const item = items.find((i) => i.id === id);
if (!item) { console.error('情報が見つかりません: ' + id); process.exit(1);}
if (item.verification_status!== 'verified') {
console.error('要確認・暫定情報のSNS/LINE文案は生成できません（サイトのみ・確認済みへの格上げ後）');
process.exit(1);
}
const errors = core.validateItem(item, { forPublish: true});
if (errors.length) { console.error(errors.join('\n')); process.exit(1);}
if (item.delivery_status && (item.delivery_status.instagram || item.delivery_status.line)) {
console.error('配信済み経路への再配信は訂正レコードのみ可能です');
process.exit(1);
}

const friends = Number(friendsArg?? 0);
const sends = Number(sendsArg?? 1);
const quota = core.lineQuotaCheck(friends, sends);
if (!quota.ok ||!quota.allowed) {
console.error('LINE無料枠（月' + core.LINE_FREE_LIMIT_PER_MONTH + '通）超過見込みのため自動配信しません。'
+ '見込み' + (quota.projected?? '-') + '通。' + core.LINE_PAID_PLAN_NOTE);
process.exit(1);
}
if (quota.needsReview) {
console.error('注意: LINE見込み' + quota.projected + '通は見直し開始基準（月'
+ core.LINE_REVIEW_THRESHOLD_PER_MONTH + '通＝無料枠の80%）以上です。配信前に本人へ報告してください。');
}

const base = '' + item.title + '\n' + item.body
+ '\n情報源：' + item.source_name + '（確認日時はガイドの最新情報ページに記載）'
+ '\n詳しくはプロフィールのリンクから、栄町ローカルガイドの最新情報をご覧ください。';
console.log('--- Instagram下書き ---\n' + base + '\n#栄町 #那覇 #沖縄グルメ');
console.log('--- LINE下書き ---\n' + base);

#!/usr/bin/env node
/*
 * Instagram・LINE向け文案の下書き生成（生成のみ。投稿・配信は人間確認＋承認制）。
 * 要確認・暫定は生成拒否。
 * 経路ごとに独立して生成する: LINE無料枠（200通/月）超過見込みでも
 * Instagram文案は生成でき、LINE文案だけを生成しない。
 * LINE見込みが160通（無料枠の80%）以上なら見直し警告を出す。
 * 使い方: node scripts/generate-news-assets.mjs <情報ID> [友だち数] [今月の配信回数]
 */
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url);
const core = require('../news-core.js');
const items = require('../news-data.js');

/*
 * 文案生成（経路別に独立）。
 * 戻り値: { instagram: string|null, line: string|null, warnings: string[], errors: string[] }
 * errors が空でなければ、どの経路の文案も生成しない（情報自体が生成不可）。
 * LINE無料枠超過は errors ではなく warnings とし、LINE文案のみ null にする。
 */
export function generateAssets(item, friendCount = 0, sendsThisMonth = 1) {
  const result = { instagram: null, line: null, warnings: [], errors: [] };
  if (!item) { result.errors.push('情報が見つかりません'); return result; }
  if (item.verification_status !== 'verified') {
    result.errors.push('要確認・暫定情報のSNS/LINE文案は生成できません（サイトのみ・確認済みへの格上げ後）');
    return result;
  }
  const errors = core.validateItem(item, { forPublish: true });
  if (errors.length) { result.errors.push(...errors); return result; }

  const base = '' + item.title + '\n' + item.body
    + '\n情報源：' + item.source_name + '（確認日時はガイドの最新情報ページに記載）'
    + '\n詳しくはプロフィールのリンクから、栄町ローカルガイドの最新情報をご覧ください。';
  const channels = Array.isArray(item.channels) ? item.channels : [];
  const delivered = item.delivery_status || {};

  // Instagram文案: Instagram側の条件だけで独立して生成する（LINE無料枠に影響されない）
  if (channels.includes('instagram')) {
    if (delivered.instagram) {
      result.warnings.push('Instagramは配信済みのため文案を生成しません（再配信は訂正レコードのみ）');
    } else {
      result.instagram = base + '\n#栄町 #那覇 #沖縄グルメ';
    }
  }

  // LINE文案: LINE無料枠の判定を通過した場合のみ生成する
  if (channels.includes('line')) {
    if (delivered.line) {
      result.warnings.push('LINEは配信済みのため文案を生成しません（再配信は訂正レコードのみ）');
    } else {
      const quota = core.lineQuotaCheck(friendCount, sendsThisMonth);
      if (!quota.ok || !quota.allowed) {
        result.warnings.push('LINE無料枠（月' + core.LINE_FREE_LIMIT_PER_MONTH + '通）超過見込みのためLINE文案を生成しません。'
          + '見込み' + (quota.projected ?? '-') + '通。' + core.LINE_PAID_PLAN_NOTE);
      } else {
        if (quota.needsReview) {
          result.warnings.push('注意: LINE見込み' + quota.projected + '通は見直し開始基準（月'
            + core.LINE_REVIEW_THRESHOLD_PER_MONTH + '通＝無料枠の80%）以上です。配信前に本人へ報告してください。');
        }
        result.line = base;
      }
    }
  }
  return result;
}

function main(argv) {
  const [id, friendsArg, sendsArg] = argv;
  const item = items.find((i) => i.id === id);
  if (!item) { console.error('情報が見つかりません: ' + id); process.exit(1); }
  const result = generateAssets(item, Number(friendsArg ?? 0), Number(sendsArg ?? 1));
  if (result.errors.length) { console.error(result.errors.join('\n')); process.exit(1); }
  for (const w of result.warnings) console.error(w);
  if (result.instagram) console.log('--- Instagram下書き ---\n' + result.instagram);
  if (result.line) console.log('--- LINE下書き ---\n' + result.line);
  if (!result.instagram && !result.line) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2));
}

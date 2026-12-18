#!/usr/bin/env node
/* 最新情報データの検証（登録・公開前チェック）。出典・確認日時・期限・確認状態・暫定例外・重複を検査する。 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const core = require('../news-core.js');
const items = require('../news-data.js');

const errors = core.validateAll(items, { now: new Date() });
if (errors.length) {
  console.error('NG: ' + errors.length + '件');
  errors.forEach((e) => console.error('- ' + e));
  process.exit(1);
}
console.log('OK: ' + items.length + '件（表示中 ' + core.visibleItems(items).length + '件）');

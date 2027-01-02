/*
 * 最新情報レコード（フェーズA・先行構築）
 * 初期値は空。実情報のみを、出典・確認日時・期限・確認状態付きで登録する。
 * サンプル・推測情報は入れない。登録前に scripts/validate-news.mjs で検証する。
 * スキーマと入力ルールは news-core.js の validateItem を参照。
 */
(function (root) {
  var NEWS_ITEMS = [];
  if (typeof module === 'object' && module.exports) module.exports = NEWS_ITEMS;
  else root.NEWS_ITEMS = NEWS_ITEMS;
})(typeof self !== 'undefined' ? self : this);

// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-20 18:00確認36件＋19:18再確認で新規9件追加・失効1件削除＝44件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-1jxhnkr": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T19:32:42+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-1578yjn": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/y.ywaiwai/"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T00:35:46+09:00"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T04:12:03+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-3n8rob": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/harvestmoonmichiko/"
 },
 "c-13gc99h": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/bistrogloire/"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-wxx23t": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T00:09:20+09:00",
  "instagram": "https://www.instagram.com/uomaru.sakaemachi/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T22:55:10+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-1xhmogz": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/sake_obanzai_nakamura/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T19:28:36+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-2xh4z9": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T20:44:00+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-spulyv": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/okinawa_soba_day/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T23:26:17+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-fabmart": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/fabmart.sakaemachi/"
 },
 "c-ohirugara": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T22:36:25+09:00",
  "instagram": "https://www.instagram.com/ohirunogara_okinawa/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-toriaezu": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/toriaezu_sakaemachi/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-21T06:00:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-20T18:00:00+09:00",
  "expiresAt": "2026-12-20T20:05:43+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-1kg18qp": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-4j8l16": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-cswksb": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/standsuehiro/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-20T19:18:00+09:00",
  "expiresAt": "2026-12-21T07:18:00+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 }
};

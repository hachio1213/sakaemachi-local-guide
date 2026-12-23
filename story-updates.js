// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-23 17:00確認48件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-4j8l16": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T17:08:56+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T19:49:11+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-17ra7f2": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T19:05:11+09:00",
  "instagram": "https://www.instagram.com/aunya_sake/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T23:54:55+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T01:58:19+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-fabmart": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/fabmart.sakaemachi/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T22:17:03+09:00"
 },
 "c-1kg18qp": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-wew9h3": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hensamori/"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T18:38:44+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T21:51:21+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T20:46:36+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T00:15:27+09:00"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-2xh4z9": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T19:11:40+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-14ng50r": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T17:59:51+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-13gc99h": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T18:04:17+09:00"
 },
 "c-spulyv": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/okinawa_soba_day/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T23:39:58+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T19:38:06+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1egq5ok": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T21:00:52+09:00",
  "instagram": "https://www.instagram.com/tachinomidokoro/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T18:46:17+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T18:09:12+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T21:15:20+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-toriaezu": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T17:27:50+09:00",
  "instagram": "https://www.instagram.com/toriaezu_sakaemachi/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T00:12:33+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T18:32:10+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T19:31:11+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-23T23:50:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-bdssbk": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-23T17:00:00+09:00",
  "expiresAt": "2026-12-24T05:00:00+09:00"
 }
};

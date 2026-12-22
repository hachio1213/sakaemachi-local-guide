// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-22 17:00確認42件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-4j8l16": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T17:29:44+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-17ra7f2": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T18:20:43+09:00",
  "instagram": "https://www.instagram.com/aunya_sake/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-13gc99h": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bistrogloire/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T01:29:48+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-fabmart": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/fabmart.sakaemachi/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00"
 },
 "c-1kg18qp": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T18:39:10+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-da2pkh": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/jidoribincho_torigen/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T17:21:29+09:00"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T21:50:33+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T22:53:59+09:00"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-spulyv": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/okinawa_soba_day/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T23:37:59+09:00"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T01:29:31+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T18:12:27+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T21:57:10+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-toriaezu": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T17:31:17+09:00",
  "instagram": "https://www.instagram.com/toriaezu_sakaemachi/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-22T20:34:22+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 },
 "c-4s8inn": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yakitonkinkan/"
 },
 "c-bdssbk": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-22T17:00:00+09:00",
  "expiresAt": "2026-12-23T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 }
};

// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-26 17:02確認50件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-4j8l16": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T17:21:09+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-17ra7f2": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T18:47:16+09:00",
  "instagram": "https://www.instagram.com/aunya_sake/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T20:28:15+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T18:58:38+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T02:57:18+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T21:33:51+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T02:06:02+09:00"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-2xh4z9": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-14ng50r": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T18:00:46+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T19:27:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-1a6948e": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/ooishi_gyozaten/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-1xhmogz": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T20:21:41+09:00",
  "instagram": "https://www.instagram.com/sake_obanzai_nakamura/"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T17:56:51+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-shimamichi": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T18:30:40+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1y4bn2e": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00"
 },
 "c-1n20tpz": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T17:45:12+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T18:23:41+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T22:59:57+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T18:10:38+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-5w5ysg": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/urizun_okinawa/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T19:06:59+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-4s8inn": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T20:33:03+09:00",
  "instagram": "https://www.instagram.com/yakitonkinkan/"
 },
 "c-1j89fz2": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-26T17:33:14+09:00",
  "instagram": "https://www.instagram.com/yakitori.efu/"
 },
 "c-bdssbk": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-26T17:02:00+09:00",
  "expiresAt": "2026-12-27T05:02:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 }
};

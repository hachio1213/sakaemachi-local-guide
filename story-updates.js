// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-21 17:00確認46件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-4j8l16": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T17:07:33+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T22:09:36+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T23:01:57+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-13gc99h": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bistrogloire/"
 },
 "c-22moe4": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/charusoba_sakaemachi/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T22:48:08+09:00"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-fabmart": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/fabmart.sakaemachi/"
 },
 "c-3n8rob": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/harvestmoonmichiko/"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-hitotema": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hitotema2026/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T18:41:21+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T22:55:28+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T01:55:12+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-2xh4z9": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-8dbemw": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kushizaru.sakaemachi/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-lavie": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/lavie.cake.patisserie/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T21:53:23+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-spulyv": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/okinawa_soba_day/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T21:07:56+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T23:30:05+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T19:23:09+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-tenbagel": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/ten.cafe.matcha/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T19:15:37+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T20:37:30+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-toriaezu": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T17:27:30+09:00",
  "instagram": "https://www.instagram.com/toriaezu_sakaemachi/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-21T18:36:55+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-21T17:00:00+09:00",
  "expiresAt": "2026-12-22T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 }
};

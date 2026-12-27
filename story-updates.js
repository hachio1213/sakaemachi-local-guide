// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-27 17:10確認49件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-dashi26": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/dashi_dashi_okinawa/"
 },
 "c-1kg18qp": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-8dbemw": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/kushizaru.sakaemachi/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-tenbagel": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/ten.cafe.matcha/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T21:38:17+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-10uyhsn": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/yakitori28000/"
 },
 "c-4j8l16": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-17ra7f2": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:08:49+09:00",
  "instagram": "https://www.instagram.com/aunya_sake/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T01:58:31+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T03:30:32+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T19:26:28+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T23:20:57+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T21:21:08+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T17:21:58+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-14ng50r": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T17:52:34+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T00:40:24+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:26:43+09:00"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:46:17+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-shimamichi": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:18:35+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1y4bn2e": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T17:53:04+09:00"
 },
 "c-1n20tpz": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T17:53:04+09:00"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T01:13:30+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1egq5ok": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:24:39+09:00",
  "instagram": "https://www.instagram.com/tachinomidokoro/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:29:04+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T18:19:47+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T20:33:03+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T21:13:27+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-27T19:06:01+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-27T17:10:00+09:00",
  "expiresAt": "2026-12-28T05:10:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 }
};

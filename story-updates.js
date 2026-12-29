// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-29 17:02確認48件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-22moe4": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/charusoba_sakaemachi/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T23:59:29+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-4s8inn": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T23:55:39+09:00",
  "instagram": "https://www.instagram.com/yakitonkinkan/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-2xh4z9": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T18:03:55+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-wew9h3": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/hensamori/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T17:23:35+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-1kg18qp": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-1xhmogz": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T00:19:31+09:00",
  "instagram": "https://www.instagram.com/sake_obanzai_nakamura/"
 },
 "c-tenbagel": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/ten.cafe.matcha/"
 },
 "c-1j89fz2": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T18:00:46+09:00",
  "instagram": "https://www.instagram.com/yakitori.efu/"
 },
 "c-4j8l16": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T17:10:02+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T00:10:29+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T02:40:26+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-shimamichi": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T17:22:38+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T21:53:05+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T18:21:22+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T20:53:44+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T17:11:54+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T17:18:03+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-29T19:25:19+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 },
 "c-bdssbk": {
  "checkedAt": "2026-12-29T17:02:00+09:00",
  "expiresAt": "2026-12-30T05:02:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 }
};

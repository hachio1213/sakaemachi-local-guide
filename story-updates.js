// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-30 19:15確認50件（17:04確認からの再確認）。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-bar-orbe": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T00:21:24+09:00",
  "instagram": "https://www.instagram.com/barorbe_okinawa/"
 },
 "c-akumu": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-30T20:15:11+09:00"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/koryourisakaba_raku/"
 },
 "c-13gc99h": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/bistrogloire/"
 },
 "c-1egq5ok": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/tachinomidokoro/"
 },
 "c-dashi26": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/dashi_dashi_okinawa/"
 },
 "c-8dbemw": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/kushizaru.sakaemachi/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-14ng50r": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-wew9h3": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/hensamori/"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-mmfxrv": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-30T22:18:00+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-1xhmogz": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/sake_obanzai_nakamura/"
 },
 "c-1j89fz2": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/yakitori.efu/"
 },
 "c-4j8l16": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T05:18:01+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T01:39:24+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-30T21:11:43+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-shimamichi": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T00:04:28+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 },
 "c-bdssbk": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-30T19:15:00+09:00",
  "expiresAt": "2026-12-31T07:15:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 }
};

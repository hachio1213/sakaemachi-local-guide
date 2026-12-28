// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-28 09:31確認45件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-dashi26": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T12:04:51+09:00",
  "instagram": "https://www.instagram.com/dashi_dashi_okinawa/"
 },
 "c-1kg18qp": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T19:27:49+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T18:41:08+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-d0wvxl": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/kitayasakaemati/"
 },
 "c-8dbemw": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T12:07:01+09:00",
  "instagram": "https://www.instagram.com/kushizaru.sakaemachi/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T13:49:27+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-1xhmogz": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T20:22:26+09:00",
  "instagram": "https://www.instagram.com/sake_obanzai_nakamura/"
 },
 "c-tenbagel": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/ten.cafe.matcha/"
 },
 "c-1j89fz2": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T17:37:52+09:00",
  "instagram": "https://www.instagram.com/yakitori.efu/"
 },
 "c-10uyhsn": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T09:45:28+09:00",
  "instagram": "https://www.instagram.com/yakitori28000/"
 },
 "c-4j8l16": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T16:59:05+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T19:07:20+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T15:36:14+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T13:28:10+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T14:53:34+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T13:10:44+09:00"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T11:44:17+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T13:15:32+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T16:53:03+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T17:26:22+09:00"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T09:57:25+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T17:14:49+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T15:57:37+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-14ng50r": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T11:00:24+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-gwxnw1": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-shimamichi": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T17:51:24+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T16:15:20+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T19:02:34+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T18:32:30+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T12:18:15+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T18:10:57+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-pw1zf3": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T21:31:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T18:07:05+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T16:39:09+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T16:03:24+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T18:00:01+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 },
 "c-bdssbk": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T19:58:04+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-28T09:31:00+09:00",
  "expiresAt": "2026-12-28T12:07:47+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 }
};

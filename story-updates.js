// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2026-12-31 17:03確認57件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-bar-orbe": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T23:42:48+09:00",
  "instagram": "https://www.instagram.com/barorbe_okinawa/"
 },
 "c-akumu": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T20:11:15+09:00"
 },
 "c-1fv1m38": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/masuo_gold/"
 },
 "c-e05pjc": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/koryourisakaba_raku/"
 },
 "c-1v6w7kl": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/aracoya_sakaemati/"
 },
 "c-13gc99h": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/bistrogloire/"
 },
 "c-da2pkh": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T01:26:06+09:00",
  "instagram": "https://www.instagram.com/jidoribincho_torigen/"
 },
 "c-1fvfo4": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T20:36:13+09:00",
  "instagram": "https://www.instagram.com/sainorestaurant.okinawa/"
 },
 "c-1iho98e": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/tomiyalaundry/"
 },
 "c-toriaezu": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/toriaezu_sakaemachi/"
 },
 "c-1egq5ok": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T22:08:30+09:00",
  "instagram": "https://www.instagram.com/tachinomidokoro/"
 },
 "c-dashi26": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/dashi_dashi_okinawa/"
 },
 "c-8dbemw": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/kushizaru.sakaemachi/"
 },
 "c-t02a39": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-takusui": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-17ra7f2": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/aunya_sake/"
 },
 "c-1wy29ps": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T18:34:06+09:00",
  "instagram": "https://www.instagram.com/inistagram_sakaemachi/"
 },
 "c-d0wvxl": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T01:58:53+09:00",
  "instagram": "https://www.instagram.com/kitayasakaemati/"
 },
 "c-14ng50r": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T23:04:58+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-dbuwx3": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/tominaga.ramen/"
 },
 "c-1o2c25w": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-2xh4z9": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-b89a6r": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-49w6cv": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-1p0mlor": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-eb7z6x": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T20:03:09+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-7euc6l": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-1xhmogz": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T02:01:23+09:00",
  "instagram": "https://www.instagram.com/sake_obanzai_nakamura/"
 },
 "c-1j89fz2": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T17:12:23+09:00",
  "instagram": "https://www.instagram.com/yakitori.efu/"
 },
 "c-4j8l16": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T17:15:52+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T23:47:16+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T19:32:57+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-19ye1dr": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-y4lnv4": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1havyf6": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T23:02:47+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-1ljdc1j": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/michikusa_sakaemachi/"
 },
 "c-2iq0qe": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T21:22:09+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-shimamichi": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T17:18:29+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-ipukz1": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-1qo14wh": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/umamitasu.naha/"
 },
 "c-uoran": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2027-01-01T05:03:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-il20s3": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T17:13:45+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-sv5hms": {
  "checkedAt": "2026-12-31T17:03:00+09:00",
  "expiresAt": "2026-12-31T19:42:00+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 }
};

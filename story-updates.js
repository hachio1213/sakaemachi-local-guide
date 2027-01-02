// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2027-01-02 17:00確認36件＋17:17再確認で栄町酒場 うおらん追加、17:49反映時に失効済み焼肉酒場 よなや（17:30失効）を除き36件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-bar-orbe": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T01:22:40+09:00",
  "instagram": "https://www.instagram.com/barorbe_okinawa/"
 },
 "c-1fv1m38": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/masuo_gold/"
 },
 "c-e05pjc": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/koryourisakaba_raku/"
 },
 "c-cx0jj3": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/mandalay_shokudo/"
 },
 "c-cswksb": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T02:11:09+09:00",
  "instagram": "https://www.instagram.com/standsuehiro/"
 },
 "c-5w5ysg": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/urizun_okinawa/"
 },
 "c-t02a39": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-4s8inn": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-02T18:44:47+09:00",
  "instagram": "https://www.instagram.com/yakitonkinkan/"
 },
 "c-1o2c25w": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-2xh4z9": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-b89a6r": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-49w6cv": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-mmfxrv": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00"
 },
 "c-1p0mlor": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T03:45:35+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-1kg18qp": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/hachiroku_86_/"
 },
 "c-7euc6l": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-1j89fz2": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yakitori.efu/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-02T20:02:01+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-02T18:41:20+09:00"
 },
 "c-1fujiu7": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-y4lnv4": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/kohaku2f_naha/"
 },
 "c-1havyf6": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-02T20:34:20+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-2iq0qe": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-1v19hk": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-02T19:33:08+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-ipukz1": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-bdssbk": {
  "checkedAt": "2027-01-02T17:00:00+09:00",
  "expiresAt": "2027-01-03T05:00:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 },
 "c-uoran": {
  "checkedAt": "2027-01-02T17:17:00+09:00",
  "expiresAt": "2027-01-03T05:17:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 }
};

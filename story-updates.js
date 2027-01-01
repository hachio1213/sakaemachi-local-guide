// ストーリー更新バッジ用の確認記録。
// 公式Instagram・関係確認済みスタッフInstagramのストーリー更新を確認した店舗だけを記録する。
// instagram はリンク先にする共用／店舗アカウントのみ。スタッフ個人アカウントは情報源として使うがリンク先にしないため、スタッフ個人だけで確認できた店は instagram を持たせずリンクなしバッジにする。
// バッジは instagram のアカウントの https://www.instagram.com/stories/<アカウント名>/ へリンクする。公式兼用アカウントは共用としてリンク可。
// キーは店舗の reviewKey（venues.js）。expiresAt は投稿時刻+24時間を上限とし、タイムゾーン未明示の場合は確認時刻+12時間を上限とする。
// 2027-01-01 17:01確認57件。投稿時刻のタイムゾーンがコネクタ返却で明示されないため、expiresAtは確認時刻+12時間を上限とし、それより早い失効見込みのみ投稿時刻換算で短くした。
// バッジは確認時刻+24時間と expiresAt の早い方まで表示され、本日定休日・休店中の店を除き検索結果で上位に並ぶ。
// 更新手順は STORY-BADGE.md を参照。
window.STORY_UPDATES = {
 "c-bar-orbe": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T22:41:38+09:00",
  "instagram": "https://www.instagram.com/barorbe_okinawa/"
 },
 "c-1fv1m38": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T01:07:38+09:00",
  "instagram": "https://www.instagram.com/masuo_gold/"
 },
 "c-e05pjc": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/koryourisakaba_raku/"
 },
 "c-1v6w7kl": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T18:06:36+09:00",
  "instagram": "https://www.instagram.com/aracoya_sakaemati/"
 },
 "c-13gc99h": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T19:35:32+09:00",
  "instagram": "https://www.instagram.com/bistrogloire/"
 },
 "c-m0qikz": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T22:42:11+09:00",
  "instagram": "https://www.instagram.com/fuji.tacos/"
 },
 "c-jthdxr": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T22:42:11+09:00",
  "instagram": "https://www.instagram.com/fuji.tacos/"
 },
 "c-n0wx6e": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/fukuokaabantgarde/"
 },
 "c-p6dpl3": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T19:26:45+09:00",
  "instagram": "https://www.instagram.com/imakinome_okinawanfood/"
 },
 "c-da2pkh": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/jidoribincho_torigen/"
 },
 "c-cx0jj3": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/mandalay_shokudo/"
 },
 "c-muraasobi": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T17:17:13+09:00",
  "instagram": "https://www.instagram.com/okinawaaguporkshabushabu/"
 },
 "c-royalmm": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T00:03:47+09:00",
  "instagram": "https://www.instagram.com/royalmyanmarokinawa/"
 },
 "c-sakaemachi-lemon": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T18:43:57+09:00",
  "instagram": "https://www.instagram.com/sakaemachi_lemon/"
 },
 "c-noljhc": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T00:21:28+09:00",
  "instagram": "https://www.instagram.com/sakedokoro.nakachan/"
 },
 "c-wxx23t": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/uomaru.sakaemachi/"
 },
 "c-dashi26": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T20:54:14+09:00",
  "instagram": "https://www.instagram.com/dashi_dashi_okinawa/"
 },
 "c-t02a39": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/hiro_moonhop/"
 },
 "c-takusui": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T21:30:07+09:00",
  "instagram": "https://www.instagram.com/taku.sui/"
 },
 "c-d0wvxl": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T01:45:56+09:00",
  "instagram": "https://www.instagram.com/kitayasakaemati/"
 },
 "c-14ng50r": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/mosaic_naha/"
 },
 "c-gwxnw1": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T18:38:56+09:00",
  "instagram": "https://www.instagram.com/sakaagari_bakawarai/"
 },
 "c-22moe4": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/charusoba_sakaemachi/"
 },
 "c-1o2c25w": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/dancehallsakaba_thankyou/"
 },
 "c-2xh4z9": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T23:13:33+09:00",
  "instagram": "https://www.instagram.com/kushi.rock.you.sakaemachi/"
 },
 "c-1cbxkfm": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/momosuke_sakaemachi/"
 },
 "c-1dfi9dg": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/mora.sakaemachi0502/"
 },
 "c-b89a6r": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/yokazushi.sakaemachi/"
 },
 "c-49w6cv": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T19:17:23+09:00",
  "instagram": "https://www.instagram.com/kusawake_yasai/"
 },
 "c-1rfrxj5": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/laforesta0511/"
 },
 "c-1p0mlor": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/shibahama_whisky/"
 },
 "c-eb7z6x": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T21:29:38+09:00",
  "instagram": "https://www.instagram.com/tamayasakaemchi/"
 },
 "c-utadokoro-kenty": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T20:13:25+09:00",
  "instagram": "https://www.instagram.com/utadokoro_kenty_okinawa/"
 },
 "c-7euc6l": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/mujirushi_naha.syumai/"
 },
 "c-4j8l16": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T17:25:52+09:00",
  "instagram": "https://www.instagram.com/4banya_motsuyaki_motsuni/"
 },
 "c-asobidokoro-kenty": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/asobidokoro_kenty_okinawa/"
 },
 "c-monkey-kick": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T19:55:19+09:00",
  "instagram": "https://www.instagram.com/bar.monkeykick/"
 },
 "c-1jsnohe": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/bar_stereo/"
 },
 "c-1cp1yvr": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/suisei_okinawa/"
 },
 "c-kgg7xh": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/densuke.sakaemachi/"
 },
 "c-1fujiu7": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/fullcolor.honten/"
 },
 "c-1nbecbk": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T23:36:53+09:00",
  "instagram": "https://www.instagram.com/gajimaru_/"
 },
 "c-19ye1dr": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/hideya1997/"
 },
 "c-1havyf6": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T00:25:57+09:00",
  "instagram": "https://www.instagram.com/kurohige0501/"
 },
 "c-2iq0qe": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/pizza_marutoku_market/"
 },
 "c-sakaemachi-park": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T21:26:16+09:00",
  "instagram": "https://www.instagram.com/sakaemachipark/"
 },
 "c-shimamichi": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/shimamichi3/"
 },
 "c-1jxhnkr": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/stand_touhachi/"
 },
 "c-lexp4d": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/suisei_ura_okinawa/"
 },
 "c-1v19hk": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/taishuusakaba_yoriai/"
 },
 "c-ipukz1": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-01T22:54:08+09:00",
  "instagram": "https://www.instagram.com/tomokichi19783/"
 },
 "c-pw1zf3": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/tsuki_noshita/"
 },
 "c-tsuyonoheya": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T00:19:48+09:00",
  "instagram": "https://www.instagram.com/tsuyonoheya_karaoke_sakaemachi/"
 },
 "c-uoran": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/uoran_sakaemachi/"
 },
 "c-il20s3": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/winebarvinbang/"
 },
 "c-sv5hms": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/yakiniku_yonaya/"
 },
 "c-bdssbk": {
  "checkedAt": "2027-01-01T17:01:00+09:00",
  "expiresAt": "2027-01-02T05:01:00+09:00",
  "instagram": "https://www.instagram.com/yamanakaribiedi/"
 }
};

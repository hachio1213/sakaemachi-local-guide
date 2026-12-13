// 店舗データの編集ファイルです。
// smoking: "yes" / "no" / "unknown"
// payment: ["cash", "card", "qr", "electronic"]（不明なら []）
// hours: 表示する営業時間。不明なら空文字。
// 情報を店舗に直接確認してから smoking / payment を更新してください。
const STORES = [
 {name:"栄町大衆酒場 とりあえず",en:"Sakaemachi Taishu Sakaba Toriaezu",type:"Izakaya",address:"5-1-388 Asato, Naha, Okinawa 902-0067, Japan",hours:"17:00–01:00",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"Okinawa Bar Haisai 栄町市場店",en:"Okinawa Bar Haisai – Sakaemachi",type:"Izakaya",address:"388-114 Asato, Naha, Okinawa 902-0067, Japan",hours:"17:30–00:00",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"ひいき屋",en:"Hiikiya",type:"Seafood Izakaya",address:"379 Asato, Naha, Okinawa 902-0067, Japan",hours:"17:00–23:30（曜日差あり）",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"村遊び",en:"Murayubi",type:"Okinawan Izakaya",address:"379 Asato, Naha, Okinawa 902-0067, Japan",hours:"18:00–01:00（曜日差あり）",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"沖縄串カツ せんべろ家",en:"Okinawa Kushikatsu Senberoya",type:"Kushikatsu",address:"385 Asato, Naha, Okinawa 902-0067, Japan",hours:"17:30–23:30",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"栄町酒場うおらん",en:"Sakaemachi Sakaba Uoran",type:"Izakaya",address:"385 Asato, Naha, Okinawa 902-0067, Japan",hours:"17:00–00:00",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"AKATSUKI",en:"AKATSUKI",type:"Bar",address:"388-1 Asato, Naha, Okinawa 902-0067, Japan",hours:"18:00–00:00",hoursNote:true,smoking:"unknown",payment:[]},
 {name:"ロイヤルミャンマー",en:"Royal Myanmar",type:"Myanmar Restaurant",address:"384-5 Asato, Naha, Okinawa 902-0067, Japan",hours:"11:30–15:00 / 17:00–22:00（曜日差あり）",hoursNote:true,smoking:"unknown",payment:[]}
];
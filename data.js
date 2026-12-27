const FLOORS = [
  {id:"B", label:"Bodrum", img:"assets/plan_B.jpg"},
  {id:"Z", label:"Zemin", img:"assets/plan_Z.jpg"},
  {id:"kat1", label:"1. Kat", img:"assets/plan_kat1.jpg"},
  {id:"kat2", label:"2. Kat", img:"assets/plan_kat2.jpg"},
  {id:"cati", label:"Çatı", img:"assets/plan_cati.jpg"}
];
const WORKS = [
  {"id": "gorkem", "author": "Görkem Özçelik", "color": "#c0392b", "title": "Çatıdan Avluya", "place": "Çatı, +12.80", "points": [{"floor": "cati", "x": 25.7, "y": 37.4}], "tags": ["ölçek"], "poemImg": "assets/gorkem_siir.jpg", "video": "assets/gorkem_film.mp4", photos:[
      {src:"assets/gorkem_bulut.jpg", cap:"Bulutlu, yağışlı hava"},
      {src:"assets/gorkem_gunes.jpg", cap:"Açık hava, yan ışık"},
      {src:"assets/gorkem_minare.jpg", cap:"Minare ve cephe"},
      {src:"assets/gorkem_kolon.jpg", cap:"Eşik: kolonlar ve cam"}
    ]},
  {
    id:"muhammet", author:"Muhammet Emin Bozkır", color:"#1f7a5a",
    title:"Bir Eşik, Bir Nefes", place:"Avluya açılan cam kapı (iki katta işaretli)",
    points:[{"floor": "Z", "x": 16.4, "y": 36.9}],
    tags:["eşik","mola","sessizlik"],
    poemImg:"assets/muhammet_siir.jpg",
    photos:[
      {src:"assets/muhammet_foto1.jpg", cap:"Cam kapı"},
      {src:"assets/muhammet_foto2.jpg", cap:"Kapıdan avluya bakış"}
    ]
  },
  {
    id:"ekin", author:"Ekin Biçerler", color:"#2c6fb0",
    title:"Görebilmek", place:"Avlunun cama dönük yüzü",
    points:[{"floor": "Z", "x": 53.8, "y": 36.3}],
    tags:["su","kot farkı","ışık","yansıma"],
    poem:`Ses duvardan duvara çarpıp
kimsenin kulağında kalmıyor.

Kimse çizmemiş suyun gideceği yeri.
Yağmur yağınca kot farkı konuşuyor:
zeminde bir göl,
avluya kimsenin vermediği bir çizim gibi.

Camlar ışığı tutuyor, göle bırakıyor.
Camiye, yürüyüş yoluna dönük yüzü
en çok işte bu güzelleştiriyor.

Tasarım vardı belki,
görünce anladım ki
tasarım bakmaktan ibaret değildi.`,
    photos:[
      {src:"assets/ekin_foto1.jpg", cap:"Yağmurlu avlu"},
      {src:"assets/ekin_foto2.jpg", cap:"Minare ve cephe"}
    ],
    video:"assets/ekin_video.mp4"
  },
  {"id": "k0", "author": "Yusuf", "color": "#8e5bb5", "title": "Yusuf", "place": "Üretim yakında eklenecek", "points": [{"floor": "B", "x": 28.1, "y": 15.6}], "tags": []},
  {"id": "k1", "author": "Hasan", "color": "#c0605a", "title": "Hasan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 42.8, "y": 4.4}], "tags": []},
  {"id": "k2", "author": "Tahir", "color": "#3f8f7a", "title": "Tahir", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 55.5, "y": 11.8}], "tags": []},
  {"id": "k3", "author": "Sakine", "color": "#b07d1c", "title": "Sakine", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 32.4, "y": 15.9}], "tags": []},
  {"id": "k4", "author": "Meryem", "color": "#4a6fb3", "title": "Meryem", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 24.5, "y": 20.1}], "tags": []},
  {"id": "k5", "author": "Gamze Sude", "color": "#a4477a", "title": "Gamze Sude", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 10.0, "y": 23.4}, {"floor": "kat1", "x": 13.1, "y": 24.9}], "tags": []},
  {"id": "k6", "author": "Hilal", "color": "#6b7f2a", "title": "Hilal", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 17.0, "y": 24.7}, {"floor": "kat1", "x": 19.8, "y": 26.2}], "tags": []},
  {"id": "k7", "author": "Sammira", "color": "#2f7f9e", "title": "Sammira", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 22.8, "y": 32.8}], "tags": []},
  {"id": "k8", "author": "Gamze", "color": "#8e5bb5", "title": "Gamze", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 24.5, "y": 33.2}], "tags": []},
  {"id": "k9", "author": "İbrahim", "color": "#c0605a", "title": "İbrahim", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 32.7, "y": 34.1}], "tags": []},
  {"id": "k10", "author": "Kadir", "color": "#3f8f7a", "title": "Kadir", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 12.5, "y": 40.1}], "tags": []},
  {"id": "k11", "author": "Kaan", "color": "#b07d1c", "title": "Kaan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 31.8, "y": 39.9}], "tags": []},
  {"id": "k12", "author": "Müzdelife", "color": "#4a6fb3", "title": "Müzdelife", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 39.2, "y": 40.7}], "tags": []},
  {"id": "k13", "author": "Elif Sude", "color": "#a4477a", "title": "Elif Sude", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 45.1, "y": 38.7}], "tags": []},
  {"id": "k14", "author": "Nalan", "color": "#6b7f2a", "title": "Nalan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 14.9, "y": 44.7}], "tags": []},
  {"id": "k15", "author": "Aslı", "color": "#2f7f9e", "title": "Aslı", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 21.3, "y": 50.8}], "tags": []},
  {"id": "k16", "author": "Sude", "color": "#8e5bb5", "title": "Sude", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 51.0, "y": 41.8}], "tags": []},
  {"id": "k17", "author": "Ulaş", "color": "#c0605a", "title": "Ulaş", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 53.5, "y": 48.4}], "tags": []},
  {"id": "k18", "author": "Eylül", "color": "#3f8f7a", "title": "Eylül", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 52.6, "y": 49.2}], "tags": []},
  {"id": "k19", "author": "İpek", "color": "#b07d1c", "title": "İpek", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 47.7, "y": 25.2}], "tags": []},
  {"id": "k20", "author": "Ali Cemil", "color": "#4a6fb3", "title": "Ali Cemil", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 61.7, "y": 24.9}], "tags": []},
  {"id": "k21", "author": "Mediha", "color": "#a4477a", "title": "Mediha", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 66.3, "y": 27.5}], "tags": []},
  {"id": "k22", "author": "Serkan", "color": "#6b7f2a", "title": "Serkan", "place": "Üretim yakında eklenecek", "points": [{"floor": "Z", "x": 10.3, "y": 97.6}], "tags": []},
  {"id": "k23", "author": "Yeşim", "color": "#2f7f9e", "title": "Yeşim", "place": "Üretim yakında eklenecek", "points": [{"floor": "kat1", "x": 37.9, "y": 12.1}], "tags": []}
];

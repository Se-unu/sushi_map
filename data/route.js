/* 苏轼行迹：地点坐标与行程段
   编撰 · 月山
   mapPos 为各地点在《禹迹图》底图（3200×3276 高清拓本）上的百分比坐标，
   依据图上可见地名逐字锚定（東京/西京/鳳翔/眉州/黃州/廬山/潤州/揚州/蘇常湖杭
   /廣州/廉州/儋州/徐州/泗州/潁州/密山/定州等）；图上无字的小地名（岐亭、惠州、
   澄迈、桐庐、蕲水、湖口、渑池）则按邻近州府的地理关系推算。lng/lat 仅作注释，
   不再参与投影换算。 */

window.SUSHI_PLACES = {
  meishan:   { ancient: '眉山', modern: '四川眉山',   lng: 103.848, lat: 30.075,
               mapPos: [24.6, 52.9] },
  bianjing:  { ancient: '汴京', modern: '河南开封',   lng: 114.308, lat: 34.797,
               mapPos: [67.2, 29.1] },
  mianchi:   { ancient: '渑池', modern: '河南三门峡', lng: 111.762, lat: 34.767,
               mapPos: [60.5, 30.5] },
  fengxiang: { ancient: '凤翔', modern: '陕西凤翔',   lng: 107.400, lat: 34.522,
               mapPos: [38.5, 33.1] },
  hangzhou:  { ancient: '杭州', modern: '浙江杭州',   lng: 120.155, lat: 30.274,
               mapPos: [90.2, 50.8] },
  tonglu:    { ancient: '桐庐', modern: '浙江桐庐',   lng: 119.688, lat: 29.796,
               mapPos: [88.7, 52.5] },
  suzhou:    { ancient: '苏州', modern: '江苏苏州',   lng: 120.585, lat: 31.299,
               mapPos: [90.2, 46.0] },
  mizhou:    { ancient: '密州', modern: '山东诸城',   lng: 119.410, lat: 35.997,
               mapPos: [80.3, 23.9] },
  xuzhou:    { ancient: '徐州', modern: '江苏徐州',   lng: 117.185, lat: 34.262,
               mapPos: [78.2, 33.6] },
  huzhou:    { ancient: '湖州', modern: '浙江湖州',   lng: 120.087, lat: 30.894,
               mapPos: [88.9, 48.4] },
  huangzhou: { ancient: '黄州', modern: '湖北黄冈',   lng: 114.872, lat: 30.454,
               mapPos: [70.2, 45.3] },
  qishui:    { ancient: '蕲水', modern: '湖北浠水',   lng: 115.265, lat: 30.453,
               mapPos: [74.2, 46.5] },
  qiting:    { ancient: '岐亭', modern: '湖北麻城',   lng: 115.025, lat: 31.180,
               mapPos: [71.0, 44.2] },
  lushan:    { ancient: '庐山', modern: '江西九江',   lng: 115.993, lat: 29.711,
               mapPos: [76.6, 50.3] },
  hukou:     { ancient: '湖口', modern: '江西湖口',   lng: 116.220, lat: 29.739,
               mapPos: [78.6, 49.2] },
  huizhou:   { ancient: '惠州', modern: '广东惠州',   lng: 114.416, lat: 23.112,
               mapPos: [76.8, 81.8] },
  guangzhou: { ancient: '广州', modern: '广东广州',   lng: 113.264, lat: 23.129,
               mapPos: [71.9, 79.9] },
  danzhou:   { ancient: '儋州', modern: '海南儋州',   lng: 109.577, lat: 19.521,
               mapPos: [57.2, 92.8] },
  lianzhou:  { ancient: '廉州', modern: '广西合浦',   lng: 109.201, lat: 21.661,
               mapPos: [60.4, 87.0] },
  changzhou: { ancient: '常州', modern: '江苏常州',   lng: 119.974, lat: 31.811,
               mapPos: [88.5, 44.3] },
  sizhou:    { ancient: '泗州', modern: '江苏盱眙',   lng: 118.544, lat: 33.011,
               mapPos: [75.8, 34.6] },
  chengmai:  { ancient: '澄迈', modern: '海南澄迈',   lng: 110.007, lat: 19.738,
               mapPos: [58.5, 93.8] },
  zhenjiang: { ancient: '镇江', modern: '江苏镇江',   lng: 119.425, lat: 32.190,
               mapPos: [85.8, 42.6] },
  yingzhou:  { ancient: '颍州', modern: '安徽阜阳',   lng: 115.814, lat: 32.890,
               mapPos: [66.7, 33.9] },
  dingzhou:  { ancient: '定州', modern: '河北定州',   lng: 114.990, lat: 38.516,
               mapPos: [66.0, 13.6] },
  yangzhou:  { ancient: '扬州', modern: '江苏扬州',   lng: 119.413, lat: 32.394,
               mapPos: [85.5, 40.2] }
};

/* 行程段：y 年份，p 地点，e 事件 */
window.SUSHI_ROUTE = [
  { y: 1037, p: 'meishan',   e: '生于眉州眉山' },
  { y: 1057, p: 'bianjing',  e: '嘉祐二年进士及第' },
  { y: 1061, p: 'mianchi',   e: '赴凤翔任，过渑池' },
  { y: 1061, p: 'fengxiang', e: '签书凤翔府判官' },
  { y: 1065, p: 'bianjing',  e: '还朝，妻王弗卒' },
  { y: 1066, p: 'meishan',   e: '父丧归蜀守制' },
  { y: 1069, p: 'bianjing',  e: '还朝，监官告院' },
  { y: 1071, p: 'hangzhou',  e: '通判杭州' },
  { y: 1074, p: 'mizhou',    e: '知密州' },
  { y: 1077, p: 'xuzhou',    e: '知徐州' },
  { y: 1079, p: 'huzhou',    e: '知湖州，七月被捕' },
  { y: 1080, p: 'huangzhou', e: '贬黄州团练副使' },
  { y: 1084, p: 'lushan',    e: '量移汝州，游庐山' },
  { y: 1084, p: 'hukou',     e: '至湖口，游石钟山' },
  { y: 1085, p: 'changzhou', e: '居常州' },
  { y: 1086, p: 'bianjing',  e: '还朝，任中书舍人' },
  { y: 1089, p: 'hangzhou',  e: '知杭州' },
  { y: 1091, p: 'bianjing',  e: '召还，任翰林学士' },
  { y: 1092, p: 'yingzhou',  e: '知颍州' },
  { y: 1093, p: 'dingzhou',  e: '知定州' },
  { y: 1094, p: 'huizhou',   e: '贬惠州' },
  { y: 1097, p: 'danzhou',   e: '贬儋州' },
  { y: 1100, p: 'lianzhou',  e: '渡海北归，量移廉州' },
  { y: 1101, p: 'changzhou', e: '卒于常州' }
];

/* 大事记：时间轴上的朱砂标记 */
window.SUSHI_EVENTS = [
  { y: 1057, t: '进士及第' },
  { y: 1079, t: '乌台诗案' },
  { y: 1080, t: '贬黄州' },
  { y: 1094, t: '贬惠州' },
  { y: 1097, t: '贬儋州' },
  { y: 1101, t: '卒' }
];

export const dynasties = [
  {
    id: "shang", realm: "商（殷）", founder: "湯王", reading: "とうおう", founding: "紀元前1600年頃",
    peak: "紀元前13世紀頃", fact: "伝承では、湯王が夏の桀王を破り、商を開いたとされます。",
    portrait: "King_Tang_of_Shang.jpg", position: "35%", rivals: ["zhou", "qin", "han"],
  },
  {
    id: "zhou", realm: "西周", founder: "武王", reading: "ぶおう · 姫発", founding: "紀元前1046年頃",
    peak: "紀元前10世紀頃", fact: "武王は牧野の戦いで商を破りました。周は諸侯を各地に封じて勢力を広げました。",
    portrait: "King_Wu_of_Zhou.jpg", position: "29%", rivals: ["shang", "qin", "han"],
  },
  {
    id: "qin", realm: "秦", founder: "始皇帝", reading: "嬴政（えいせい）", founding: "紀元前221年",
    peak: "紀元前210年頃", fact: "秦王の嬴政は六国を滅ぼし、中国を統一して「皇帝」を名乗りました。",
    portrait: "QinShiHuang19century.jpg", position: "28%", rivals: ["han", "sui", "tang"],
  },
  {
    id: "han", realm: "前漢", founder: "劉邦", reading: "りゅうほう", founding: "紀元前202年",
    peak: "2年頃", fact: "秦の滅亡後、劉邦は項羽を破って皇帝となりました。のちに漢は西域にも勢力を伸ばしました。",
    portrait: "三才圖會_漢高祖劉邦相.jpg", position: "34%", rivals: ["qin", "ehan", "jin"],
  },
  {
    id: "ehan", realm: "後漢", founder: "劉秀", reading: "りゅうしゅう", founding: "25年",
    peak: "100年頃", fact: "劉秀（光武帝）は漢を再興し、洛陽を都としました。後漢はのちに西域で影響力を取り戻しました。",
    portrait: "Han_Guangwu_Di.jpg", position: "25%", rivals: ["han", "jin", "sui"],
  },
  {
    id: "jin", realm: "西晋", founder: "司馬炎", reading: "しばえん", founding: "265年",
    peak: "280年頃", fact: "司馬炎は魏から帝位を譲り受け、晋を建てました。280年に呉を滅ぼし、三国時代を終わらせました。",
    portrait: "Jin_Wu_Di.jpg", position: "22%", rivals: ["ehan", "sui", "song"],
  },
  {
    id: "sui", realm: "隋", founder: "楊堅", reading: "ようけん", founding: "581年",
    peak: "609年頃", fact: "楊堅（文帝）は北周から帝位を譲り受け、589年に陳を滅ぼして南北を統一しました。",
    portrait: "Sui_Wendi_Tang.jpg", position: "30%", rivals: ["jin", "tang", "qin"],
  },
  {
    id: "tang", realm: "唐", founder: "李淵", reading: "りえん", founding: "618年",
    peak: "661年頃", fact: "李淵（高祖）は隋の末期に挙兵し、長安を都として唐を建てました。唐は高宗の時代に中央アジアまで勢力を伸ばしました。",
    portrait: "TangGaozu.jpg", position: "12%", rivals: ["sui", "song", "ehan"],
  },
  {
    id: "song", realm: "北宋", founder: "趙匡胤", reading: "ちょうきょういん", founding: "960年",
    peak: "1110年代頃", fact: "趙匡胤（太祖）は後周から帝位を譲り受け、開封を都としました。南宋と区別するため北宋と呼ばれます。",
    portrait: "Song_Taizu.jpg", position: "21%", rivals: ["tang", "yuan", "ming"],
  },
  {
    id: "yuan", realm: "元", founder: "フビライ・ハン", reading: "クビライとも", founding: "1271年",
    peak: "1330年頃", fact: "モンゴル帝国の皇帝だったフビライが国号を「大元」と定めました。1279年に南宋を滅ぼしました。",
    portrait: "YuanEmperorAlbumKhubilaiPortrait.jpg", position: "34%", rivals: ["song", "ming", "qing"],
  },
  {
    id: "ming", realm: "明", founder: "朱元璋", reading: "しゅげんしょう", founding: "1368年",
    peak: "1415年頃", fact: "朱元璋（洪武帝）は南京で即位しました。永楽帝の時代には交趾（ベトナム北部）も一時支配しました。",
    portrait: "Portrait_assis_de_l'empereur_Ming_Taizu.jpg", position: "24%", rivals: ["song", "yuan", "qing"],
  },
  {
    id: "qing", realm: "清", founder: "ホンタイジ", reading: "皇太極", founding: "1636年",
    peak: "18世紀後半", fact: "ヌルハチが建てた後金を継いだホンタイジが、1636年に国号を「大清」と定めました。",
    portrait: "清人画皇太极朝服像轴_2418_x_3564.jpg", position: "11%", rivals: ["yuan", "ming", "song"],
  },
];

export const references = [
  ["中国の歴史地図（The Art and Images of China）", "https://www.ibiblio.org/chineseart/contents/atls/c04.htm"],
  ["中国史地図集（Wikimedia Commons）", "https://commons.wikimedia.org/wiki/Atlas_of_Chinese_History"],
  ["唐の最大版図を参照した資料（661年）", "https://commons.wikimedia.org/wiki/File:Tang_outline_map_with_contours,_661.svg"],
  ["商・西周の版図の参考資料（OER Project）", "https://www.oerproject.com/-/media/BHP/PDF/Unit7/BHP-717-Read--China-from-the-Shang-to-Han-630L.pdf"],
  ["前漢の最大版図（OER Project）", "https://www.oerproject.com/-/media/WHP/PDF/Era3/WHP-3-7-5-Read---Han-Dynasty---1160L.ashx"],
  ["Natural Earth（地形・海岸線・河川、パブリックドメイン）", "https://www.naturalearthdata.com/about/terms-of-use/"],
];

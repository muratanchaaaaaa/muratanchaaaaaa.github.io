/* SPARKS / DATA — 管理エディターから書き出し */
const characters = [
  {
    "first": "AKIHO",
    "last": "TAKARAGI",
    "name": "宝木 暁星",
    "quote": "「俺はお前とならなんでも出来そうって思ってるから！」",
    "description": "正義感に溢れる若き警察官。真っ直ぐな心と行動力を持ち、相棒と共に困難に立ち向かう。",
    "image": "images/akiho.png",
    "thumbnail": "",
    "color": "#e62600",
    "profile": {
      "年齢": "21歳",
      "職業": "警察官",
      "身長": "163cm",
      "好きなもの": "",
      "イメージソング": "",
      "イメージCV": "",
      "シナリオ": "傀逅",
      "HO": "なし"
    },
    "personality": {
      "MBTI": "ESFP",
      "アライメント": "Chaotic Good",
      "エニアグラム": "8w7",
      "アーキタイプ": "英雄",
      "道徳基盤": "ケア・公正",
      "性格考察": "明るく人懐こい、素直、頑固"
    },
    "statusMax": 20,
    "status": {
      "STR": 13,
      "CON": 13,
      "POW": 14,
      "DEX": 12,
      "APP": 15,
      "SIZ": 11,
      "INT": 9,
      "EDU": 15
    },
    "expressions": [
      {
        "name": "通常",
        "image": "images/akiho_defo.png"
      },
      {
        "name": "笑顔",
        "image": "images/akiho_egao.png"
      },
      {
        "name": "怒り",
        "image": "images/akiho_oko.png"
      }
    ],
    "costumes": [
      {
        "name": "私服01",
        "image": "images/akiho_sifuku01.png"
      },
      {
        "name": "水着01",
        "image": "images/akiho_mizugi01.png",
        "artScale": 1.25
      },
      {
        "name": "水着02",
        "image": "images/akiho_mizugi02.png",
        "artScale": 1.25
      },
      {
        "name": "私服02",
        "image": "images/akiho_sifuku02.png",
        "artScale": 0.65
      }
    ],
    "relationships": [
      {
        "name": "柏葉 曙光",
        "role": "相棒",
        "description": "一番一緒に戦いたい人。",
        "image": ""
      }
    ],
    "gallery": [
      {
        "name": "ディスプレイ",
        "image": "images/akiho_dis.jpg"
      },
      {
        "name": "通過4日目絵",
        "image": "images/kaiko_4nitime.jpg"
      },
      {
        "name": "セッション記念絵",
        "image": "images/kaiko_sankyu.jpg"
      }
    ],
    "secret": "",
    "world": "https://mutuu24.booth.pm/items/1705288\r\n\r\n関東某所、羽星市を舞台に渦巻く邪神復活を目論む活動と、その復活を阻もうとする者達。\r\n大切な人と幸せに暮らしていた貴方の日常は、ある日突然終わりを迎える。\r\n――貴方達はなぜ、闘うのですか？"
  },
  {
    "first": "KAI",
    "last": "KUSEKI",
    "name": "九石 櫂",
    "quote": "「良うない？ラッキーでストライクで、なんか縁起良さそでしょ」",
    "description": "穏やかな物腰の刑事。喪失を抱えつつ人の心に寄り添いながら、事件の真相を追う。",
    "image": "images/kai.png",
    "thumbnail": "",
    "color": "#124C67",
    "artScale": 1.1,
    "thumbBaseZoom": 1.75,
    "thumbZoom": 1.75,
    "thumbPosition": "0%",
    "thumbTop": 16,
    "thumbX": 12,
    "thumbY": -20,
    "profile": {
      "職業": "奈良県中央署捜査一課巡査部長",
      "シナリオ": "OTHELLO-The Dee of Nara-",
      "HO": "HO1 あなたは失った",
      "年齢": "34",
      "身長": "173"
    },
    "personality": {
      "MBTI": "INFJ",
      "アライメント": "Neutral Good",
      "エニアグラム": "2w1 / 9w1",
      "アーキタイプ": "賢者・養育者",
      "道徳基盤": "ケア・忠誠",
      "性格考察": "穏やかで親しみやすい物腰の裏に、静かで内省的な人格を持つ刑事。他者への配慮から場に応じた振る舞いを心掛けているが、対人交流による消耗は大きい。愛情深く、大切な人と過ごす時間に人生の喜びを見いだす。"
    },
    "statusMax": 20,
    "status": {
      "STR": 14,
      "CON": 13,
      "POW": 15,
      "DEX": 10,
      "APP": 14,
      "SIZ": 13,
      "INT": 17,
      "EDU": 16
    },
    "expressions": [
      {
        "name": "通常",
        "image": "images/kai_defo.png"
      },
      {
        "name": "通常たばこ",
        "image": "images/kai_defo_t.png"
      },
      {
        "name": "笑顔",
        "image": "images/kai_niko.png"
      }
    ],
    "costumes": [
      {
        "name": "02",
        "image": "images/kai_02.png",
        "artScale": 0.7
      }
    ],
    "relationships": [
      {
        "name": "桜庭 裕斗",
        "role": "相棒",
        "image": "",
        "description": "新たな相棒。相手自身の意思を尊重しながら、信頼を育んでいく。"
      }
    ],
    "gallery": [],
    "secret": "",
    "world": ""
  },
  {
    "first": "ERNEST",
    "last": "ARCLIGHT",
    "name": "アーネスト・アークライト",
    "quote": "「改めてお疲れ、よくやってくれたね。相棒」",
    "description": "人類防衛軍のパイロット。相棒と共に空を駆ける、朗らかで好奇心旺盛な青年。",
    "image": "images/ernest.png",
    "thumbnail": "",
    "color": "#4169E1",
    "profile": {
      "職業": "人類防衛軍火星支部所属パイロット",
      "シナリオ": "OVER STARS",
      "HO": "HO1 パイロット"
    },
    "personality": {
      "MBTI": "ENFP（仮）",
      "アライメント": "Neutral Good（仮）",
      "エニアグラム": "7w6（仮）",
      "アーキタイプ": "探求者",
      "道徳基盤": "ケア・自由",
      "性格考察": "朗らかで好奇心旺盛。未知との出会いを喜び、他者との共闘によって可能性が広がると考える。"
    },
    "statusMax": 20,
    "status": {
      "STR": 13,
      "CON": 9,
      "POW": 15,
      "DEX": 11,
      "APP": 15,
      "SIZ": 13,
      "INT": 15,
      "EDU": 15
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": "",
    "thumbBaseZoom": 1
  },
  {
    "first": "TSUBASA",
    "last": "IKARUGI",
    "name": "鵤木 翼",
    "quote": "「やってみろよ！！乗りこなしてやっからさあ！！」",
    "description": "火車の相棒と共に犯罪に立ち向かう熱血漢の白バイ警官。熱い心と正義に燃える。",
    "image": "images/TSUBASA.png",
    "thumbnail": "",
    "color": "#FF2800",
    "thumbBaseZoom": 1.44,
    "thumbZoom": 1.7,
    "thumbPosition": "0%",
    "thumbTop": 16,
    "profile": {
      "職業": "白バイ隊員",
      "シナリオ": "火車×ドライブ",
      "HO": "HO1 白バイ隊員",
      "身長": "177cm"
    },
    "personality": {
      "MBTI": "ESFP（仮）",
      "アライメント": "Lawful Good（仮）",
      "エニアグラム": "8w7（仮）",
      "アーキタイプ": "英雄",
      "道徳基盤": "ケア・公正",
      "性格考察": "豪快で威勢がよく、現場での実践を重視する。人を守るために交通ルールの意義を伝える熱血漢。"
    },
    "statusMax": 20,
    "status": {
      "STR": 16,
      "CON": 18,
      "POW": 13,
      "DEX": 17,
      "APP": 11,
      "SIZ": 14,
      "INT": 13,
      "EDU": 15
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": "",
    "thumbX": 11
  },
  {
    "first": "ARUTO",
    "last": "HITOTONOYA",
    "name": "神鳥谷 亜琉斗",
    "quote": "「待たせたなァ！！！こっから行くッスよ！！！」",
    "description": "約2mの身体で大太刀を振り回す刑事部捜査第一課の新人刑事。",
    "image": "images/aruto.png",
    "thumbnail": "",
    "color": "#EFD18B",
    "artScale": 1.1,
    "thumbBaseZoom": 1.75,
    "thumbZoom": 2.01,
    "thumbPosition": "0%",
    "thumbTop": 44,
    "profile": {
      "職業": "刑事部捜査第一課刑事",
      "シナリオ": "快刀乱魔",
      "HO": "HO2 鳥",
      "年齢": "22歳",
      "身長": "200cm",
      "好きなもの": "バスケ"
    },
    "personality": {
      "MBTI": "ESFP（仮）",
      "アライメント": "Lawful Good（仮）",
      "エニアグラム": "7w6（仮）",
      "アーキタイプ": "仲間・英雄",
      "道徳基盤": "ケア・忠誠",
      "性格考察": "明朗快活で素直な新人刑事。先輩への敬意と向上心を持ち、仲間への感謝を率直に伝える。"
    },
    "statusMax": 20,
    "status": {
      "STR": 21,
      "CON": 16,
      "POW": 16,
      "DEX": 4,
      "APP": 12,
      "SIZ": 18,
      "INT": 12,
      "EDU": 12
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": "",
    "thumbX": 8
  },
  {
    "first": "RAIKOU",
    "last": "UTHUNOMIYA",
    "name": "宇都宮 頼功",
    "quote": "「ばーっちりよ、こいつらならなんも心配ないね」",
    "description": "高い視座から仲間を鼓舞する、雷をまとったオールラウンダー",
    "image": "images/raikou.png",
    "thumbnail": "",
    "color": "#7fff00",
    "profile": {
      "職業": "怪事庁所属職員",
      "シナリオ": "東京ゴーストマティカ",
      "HO": "HO1 雷"
    },
    "personality": {
      "MBTI": "ENTJ（仮）",
      "アライメント": "Lawful Good（仮）",
      "エニアグラム": "3w2／1w2（候補）",
      "アーキタイプ": "支配者・英雄",
      "道徳基盤": "公正・忠誠・権威",
      "性格考察": "明朗で社交的な合理主義者。全体を俯瞰し、自分自身を含めた能力や役割を適切に活用することに誇りを持つ。"
    },
    "statusMax": 20,
    "status": {
      "STR": 15,
      "CON": 19,
      "POW": 19,
      "DEX": 19,
      "APP": 13,
      "SIZ": 14,
      "INT": 15,
      "EDU": 16
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": ""
  },
  {
    "first": "MEGURU",
    "last": "ITAGA",
    "name": "板荷 巡",
    "quote": "「だーいじょうぶです！！危ないことはやらないッスよ！マジでラッキー引き寄せるんで、なんとかなります！！」",
    "description": "自分の能力は分からないが、自分の目標は見失わない新人エージェント",
    "image": "images/meguru.png",
    "thumbnail": "",
    "color": "#CC4429",
    "profile": {
      "職業": "国際対異生物部隊エージェント",
      "シナリオ": "THESEUS",
      "HO": "HO3"
    },
    "personality": {
      "MBTI": "ENFP（仮）",
      "アライメント": "Chaotic Good（仮）",
      "エニアグラム": "7w6（仮）",
      "アーキタイプ": "英雄",
      "道徳基盤": "ケア・公正",
      "性格考察": "明るく感情豊か、結構生意気。合理的な判断だけでは諦められないものを、自らの意思で守ろうとする。"
    },
    "statusMax": 20,
    "status": {},
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": ""
  },
  {
    "first": "Matthias",
    "last": " von Alten",
    "name": "マティアス・フォン・アルテン",
    "quote": "「一緒に1つ1つ確認していこっか」",
    "description": "大きな体に優しさと包容力を持つ、ドーナツと妻を愛するFBI捜査官",
    "image": "images/masyu.png",
    "thumbnail": "",
    "color": "#e6bd45",
    "profile": {
      "職業": "FBI職員",
      "シナリオ": "Paranormal Crime",
      "HO": "HO5 信頼のおける人",
      "身長": "188cm",
      "好きなもの": "ドーナツ"
    },
    "personality": {
      "MBTI": "ENFJ（仮）",
      "アライメント": "Lawful Good（仮）",
      "エニアグラム": "9w8（仮）",
      "アーキタイプ": "養育者",
      "道徳基盤": "ケア・公正",
      "性格考察": "穏やかで包容力があり、仲間の長所を見抜くことに長ける。互いの意思を尊重しながら、必要な場面では率直に意見を伝える。"
    },
    "statusMax": 20,
    "status": {
      "STR": 13,
      "CON": 16,
      "POW": 14,
      "DEX": 8,
      "APP": 13,
      "SIZ": 15,
      "INT": 16,
      "EDU": 17
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": ""
  },
  {
    "first": "KANMA",
    "last": "KANADE",
    "name": "閑馬 奏",
    "quote": "「だって宗真、思い切りが良い所あるから…心配だよ…」",
    "description": "穏やかな笑みを称える、拝掌教の信者",
    "image": "images/kanade.png",
    "thumbnail": "",
    "color": "#522886",
    "profile": {
      "職業": "拝掌教信者",
      "シナリオ": "鰯と柊",
      "HO": "HO2 柊",
      "年齢": "23歳",
      "身長": "181cm"
    },
    "personality": {
      "MBTI": "ISFJ（仮）",
      "アライメント": "Lawful Evil（仮）",
      "エニアグラム": "6w5（仮）",
      "アーキタイプ": "献身者",
      "道徳基盤": "忠誠・権威",
      "性格考察": "穏やかな笑みを浮かべる信者。特定の相手への愛情と忠誠心が非常に深く、自分が信じるもののために力を尽くす。"
    },
    "statusMax": 20,
    "status": {
      "STR": 15,
      "CON": 14,
      "POW": 16,
      "DEX": 12,
      "APP": 12,
      "SIZ": 14,
      "INT": 14,
      "EDU": 13
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": "",
    "artScale": 1,
    "thumbBaseZoom": 1.56,
    "thumbZoom": 1.7,
    "thumbTop": 26
  },
  {
    "first": "MIKOTO",
    "last": "KUZU",
    "name": "葛生 尊",
    "quote": "「しかし、この場では貴方が一番知識をお持ちで、頼りになるのではないかと私は考えております。……このような最中ではありますが、ご同行いただきたい」",
    "description": "悲願を達成すべく人の命を奪い続けるサラリーマン",
    "image": "images/mikoto.png",
    "thumbnail": "",
    "color": "#691C1C",
    "profile": {
      "職業": "外資系サラリーマン",
      "シナリオ": "渡る世間は殺人鬼ばかり",
      "HO": "HO4 ねがう殺人鬼「大量殺人」"
    },
    "personality": {
      "MBTI": "INTJ（仮）",
      "アライメント": "Lawful Evil（仮）",
      "エニアグラム": "5w6（仮）",
      "アーキタイプ": "支配者",
      "道徳基盤": "自己規範・使命（独自分類）",
      "性格考察": "丁寧な言葉遣いと冷静な態度を保つ。目的志向が強く、自らの信念に基づいて合理的に行動する。"
    },
    "statusMax": 20,
    "status": {
      "STR": 14,
      "CON": 13,
      "POW": 16,
      "DEX": 13,
      "APP": 9,
      "SIZ": 14,
      "INT": 15,
      "EDU": 18
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": "",
    "thumbTop": 8
  },
  {
    "first": "MOMOZONO",
    "last": "Angelo TAIGA",
    "name": "桃園・A・大河",
    "quote": "「分かったよ。兄さんがこう言ってるならやってやる。しっかり払えよ」",
    "description": "コンプレックスを華やかな外見に隠す、クールな遺書屋の弟。兄を敬愛している。",
    "image": "images/taiga.png",
    "thumbnail": "",
    "color": "#1F5C99",
    "profile": {
      "職業": "遺書屋",
      "シナリオ": "ドロップアウトディスパイア",
      "HO": "HO1 届人",
      "年齢": "24",
      "身長": "182",
      "イメージCV": "岡本信彦",
      "イメージソング": "PEOPLE 1「銃の部品」"
    },
    "personality": {
      "MBTI": "INTP（仮）",
      "アライメント": "Neutral Evil（仮）",
      "エニアグラム": "5w4（仮）",
      "アーキタイプ": "探求者",
      "道徳基盤": "自由・個人的忠誠",
      "性格考察": "冷静で几帳面な観察者。物事の仕組みを理解することに喜びを見いだす。辛辣で自尊心が高い一方、兄への敬愛は深い。"
    },
    "statusMax": 20,
    "status": {
      "STR": 9,
      "CON": 11,
      "POW": 15,
      "DEX": 12,
      "APP": 12,
      "SIZ": 15,
      "INT": 17,
      "EDU": 15
    },
    "expressions": [],
    "costumes": [],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": ""
  },
  {
    "first": "HITOTONOYA",
    "last": "HITOTONOYA",
    "name": "神鳥谷 将嗣",
    "quote": "「ハハッ、なんだよ征太郎、今日のメシ。野菜デカすぎだろ、コレ」",
    "description": "自堕落で俗世間から離れている冴えないバツイチの元警察官",
    "image": "images/masashi.png",
    "thumbnail": "",
    "color": "#464c5d",
    "profile": {
      "年齢": "35",
      "職業": "土木作業員",
      "身長": "174",
      "シナリオ": "光彩奪目",
      "HO": "HO1 元警察官",
      "好きなもの": "温泉、美味しい食事、酒、征太郎と過ごす時間"
    },
    "personality": {
      "MBTI": "ISFP（仮）",
      "アライメント": "Neutral Good（仮・True Neutralも候補）",
      "エニアグラム": "9w8（仮）",
      "アーキタイプ": "養育者・庶民",
      "道徳基盤": "ケア・忠誠・自由",
      "性格考察": "無精で飾らず、普段は大らかで現実的。食事や温泉など身近な楽しみを愛する。征太郎には甘いが、生活や将来に関わることには保護者として責任を持つ。大切な日常が脅かされると強固な意志と実行力を発揮する。"
    },
    "statusMax": 20,
    "status": {
      "STR": 15,
      "CON": 14,
      "POW": 14,
      "DEX": 13,
      "APP": 11,
      "SIZ": 13,
      "INT": 13,
      "EDU": 17
    },
    "expressions": [],
    "costumes": [
      {
        "name": "セッション使用立ち絵",
        "image": "images/masashi_01.png",
        "artScale": 0.7
      },
      {
        "name": "継続01",
        "image": "images/masashi_02.png",
        "artScale": 0.7
      }
    ],
    "relationships": [
      {
        "name": "燕 征太郎",
        "role": "家族・養育してきた子",
        "description": "6年前から引き取り、共に生活している大切な家族。日頃は軽口を交わしながら、成長と将来を気に掛けている。",
        "image": ""
      }
    ],
    "gallery": [],
    "secret": "",
    "world": "",
    "thumbBaseZoom": 1.47,
    "thumbTop": 40,
    "thumbX": 0,
    "thumbZoom": 1.62,
    "thumbPosition": "1"
  },
  {
    "first": "ISSEI",
    "last": "SAIDO",
    "name": "道祖土 壱成",
    "quote": "「最後に立ってた奴が勝者だ！！」",
    "description": "犯罪組織に所属する、屈強な肉体を持つ元総合格闘家。",
    "image": "images/259_2.png",
    "thumbnail": "",
    "color": "#2E4D3B",
    "profile": {
      "年齢": "25",
      "職業": " 元総合格闘家",
      "身長": "180",
      "シナリオ": "かいぶつたちとマホラカルト",
      "HO": "HO3 鬼"
    },
    "personality": {
      "MBTI": "ISTP寄り",
      "アライメント": "Neutral寄り・善性を残す",
      "エニアグラム": "9w8 または 6w5",
      "アーキタイプ": "傷を負った戦士"
    },
    "statusMax": 20,
    "status": {
      "STR": 17,
      "CON": 18,
      "POW": 16,
      "DEX": 14,
      "APP": 12,
      "SIZ": 14,
      "INT": 9,
      "EDU": 16
    },
    "expressions": [],
    "costumes": [
      {
        "name": "継続立ち絵2",
        "image": "images/42_3.png",
        "artScale": 0.75
      }
    ],
    "relationships": [],
    "gallery": [],
    "secret": "",
    "world": "",
    "slug": "https://x.com/muratrpg/status/1978013300396097792?a=AyHD5VEUI5B9_ZDZHN4&s=20",
    "sheetId": "12044768",
    "artScale": 1
  },
];

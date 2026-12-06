/* ============================================================
   編集する場所：キャラクターデータ
   HTMLと同じフォルダに images フォルダを作成できます。
   image: 透過PNG推奨 / thumbnail: 空欄なら立ち絵を使用
   キャラ追加は { ... } をコピーして配列に追加するだけ。
   以下は仮のサンプルデータです。
   ============================================================ */
const characters = [
  {
    first:'AKIHO', last:'TAKARAGI', name:'宝木 暁星',
    quote:'「俺はお前とならなんでも出来そうって思ってるから！」',
    description:'正義感に溢れる若き警察官。真っ直ぐな心と行動力を持ち、相棒と共に困難に立ち向かう。',
    image:'akiho.png', thumbnail:'', color:'#e62600',
    profile:{
  '年齢':'21歳',
  '職業':'警察官',
  '身長':'163cm',
  '好きなもの':'',
  'イメージソング':'',
  'イメージCV':'',
  'シナリオ':'傀逅',
  'HO':'なし',
},
    personality:{
  'MBTI':'ESFP',
  'アライメント':'Chaotic Good',
  'エニアグラム':'8w7',
  'アーキタイプ':'英雄',
  '道徳基盤':'ケア・公正',
  '性格考察':'明るく人懐こい、素直、頑固',
},
    statusMax:20,
    status:{STR:13,CON:13,POW:14,DEX:12,APP:15,SIZ:11,INT:9,EDU:15},
  expressions:[
  {name:'通常',image:'akiho_defo.png'},
  {name:'笑顔',image:'akiho_egao.png'},
  {name:'怒り',image:'akiho_oko.png'},
],
costumes:[
  {name:'私服01',image:'akiho_sifuku01.png'},
],
    relationships:[{name:'柏葉 曙光',role:'相棒',description:'一番一緒に戦いたい人。',image:''}],
  gallery:[
  {name:'ディスプレイ',image:'akiho_dis.jpg'},
  {name:'合わせ立ち絵',image:'akiho_art01.png'},
  {name:'セッション記念絵',image:'akiho_art02.png'},
],
    secret:'',
secret:'',
world:`https://mutuu24.booth.pm/items/1705288

関東某所、羽星市を舞台に渦巻く邪神復活を目論む活動と、その復活を阻もうとする者達。
大切な人と幸せに暮らしていた貴方の日常は、ある日突然終わりを迎える。
――貴方達はなぜ、闘うのですか？`,
},
  {
    first:'KAI',last:'KUSEKI',name:'九石 櫂',
    quote:'「良うない？ラッキーでストライクで、なんか縁起良さそでしょ」',
    description:'穏やかな物腰の刑事。喪失を抱えつつ人の心に寄り添いながら、事件の真相を追う。',
image:'kai.png',
thumbnail:'',
color:'#124C67',
artScale:1.10,
thumbBaseZoom:1.75,
thumbZoom:1.75,
thumbPosition:'0%',
thumbTop:16,
thumbX:12,
thumbY:-20,
    profile:{'職業':'刑事','シナリオ':'OTHELLO-The Dee of Nara-','HO':'HO1 あなたは失った'},
    personality:{'MBTI':'ENFJ（仮）','アライメント':'Neutral Good（仮）','エニアグラム':'2w1（仮）'},
    statusMax:20,
    status:{STR:14,CON:13,POW:15,DEX:10,APP:14,SIZ:13,INT:17,EDU:16},
   expressions:[
  {name:'通常',image:'kai_defo.png'},
  {name:'通常たばこ',image:'kai_defo_t.png'},
{name:'笑顔',image:'kai_niko.png'},
],
costumes:[],relationships:[],gallery:[],secret:'',world:'',
  },
  {
    first:'ERNEST',last:'ARCLIGHT',name:'アーネスト・アークライト',
    quote:'「改めてお疲れ、よくやってくれたね。相棒」',
    description:'人類防衛軍のパイロット。相棒と共に空を駆ける、朗らかで好奇心旺盛な青年。',
    image:'ernest.png',thumbnail:'',color:'#4169E1',
    profile:{'職業':'パイロット','シナリオ':'OVER STARS','HO':'HO1 パイロット'},
    personality:{},
    statusMax:20,
    status:{STR:13,CON:9,POW:15,DEX:11,APP:15,SIZ:13,INT:15,EDU:15},
    expressions:[],costumes:[],relationships:[],gallery:[],secret:'',world:'',
  },
  {
    first:'TSUBASA',last:'IKARUGI',name:'鵤木 翼',
    quote:'「やってみろよ！！乗りこなしてやっからさあ！！」',
    description:'火車の相棒と共に犯罪に立ち向かう熱血漢の白バイ警官。熱い心と正義に燃える。',
    image:'TSUBASA.png',thumbnail:'',color:'#FF2800',
thumbBaseZoom:1.40,
thumbZoom:1.50,
thumbPosition:'0%',
thumbTop:14,
    profile:{'職業':'白バイ隊員','シナリオ':'火車×ドライブ','HO':'HO1 白バイ隊員'},
    personality:{},
    statusMax:20,
    status:{STR:16,CON:18,POW:13,DEX:17,APP:11,SIZ:14,INT:13,EDU:15},
    expressions:[],costumes:[],relationships:[],gallery:[],secret:'',world:'',
  },
　{
    first:'ARUTO',last:'HITOTONOYA',name:'神鳥谷 亜琉斗',
    quote:'「待たせたなァ！！！こっから行くッスよ！！！」',
    description:'約2mの身体で大太刀を振り回す刑事部捜査第一課の新人刑事。',
    image:'aruto.png',
    thumbnail:'',
    color:'#EFD18B',
    artScale:1.10,
thumbBaseZoom:1.75,
thumbZoom:1.85,
thumbPosition:'0%',
thumbTop:16,
    profile:{'職業':'刑事部捜査第一課刑事','シナリオ':'快刀乱魔','HO':'HO2 鳥'},
    personality:{},
    statusMax:20,
    status:{STR:15,CON:19,POW:19,DEX:19,APP:13,SIZ:14,INT:15,EDU:16},
    expressions:[],costumes:[],relationships:[],gallery:[],secret:'',world:'',
  },
  {
    first:'RAIKOU',last:'UTHUNOMIYA',name:'宇都宮 頼功',
    quote:'「ばーっちりよ、こいつらならなんも心配ないね」',
    description:'高い視座から仲間を鼓舞する、雷をまとったオールラウンダー',
    image:'raikou.png',thumbnail:'',color:'#7fff00',
    profile:{'職業':'怪事庁所属職員','シナリオ':'東京ゴーストマティカ','HO':'HO1 雷'},
    personality:{},
    statusMax:20,
    status:{STR:15,CON:19,POW:19,DEX:19,APP:13,SIZ:14,INT:15,EDU:16},
    expressions:[],costumes:[],relationships:[],gallery:[],secret:'',world:'',
  },
];
// HO は profile 内の「HO」に公開可能なハンドアウト名を入力。
// status は CoC 7版なら 0〜100 の数値、6版なら statusMax:20 を追加。
// secret はネタバレ本文。world はシナリオの公開可能な世界観説明。
// relationships: [{name:'名前',role:'関係',description:'説明',image:'画像パス'}]

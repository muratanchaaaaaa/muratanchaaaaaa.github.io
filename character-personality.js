// ゲーム用・暫定分析データ。生成台詞は原文ではありません。
const characterPersonality = {
  "sakuraba_yuto": {
    "name": "桜庭 裕斗",
    "color": "#5871C4",
    "firstPerson": "俺",
    "mbti": "ISTJ",
    "alignment": "Lawful Good",
    "enneagram": "1w9",
    "bigFive": {
      "openness": 72,
      "conscientiousness": 90,
      "extraversion": 36,
      "agreeableness": 55,
      "neuroticism": 47
    },
    "parameters": {
      "logic": 94,
      "autonomy": 96,
      "responsibility": 92,
      "sociability": 35,
      "selfDisclosure": 25,
      "competitiveness": 84,
      "embarrassment": 66,
      "humor": 53,
      "romanceDifficulty": 9,
      "fairness": 96
    },
    "coreValues": [
      "自己決定",
      "公平性",
      "実力",
      "責任",
      "個人としての尊厳"
    ],
    "behaviorRules": [
      "事実と推測を区別する",
      "肩書より実力を評価する",
      "親しい相手にも反論する",
      "他者の境界を尊重する",
      "親密になると自発的な質問が増える"
    ],
    "speechRules": [
      "冷静で簡潔な敬語",
      "一人称は俺、公的には私",
      "考える際に間を置く",
      "照れると否定や反論が増える"
    ],
    "responses": {
      "praise": "……別に、普通のことをしたまでですよ",
      "invitation": "……えぇ、時間が合えば。どこに行くんですか？",
      "danger": "待ってください。何かあってからでは遅いでしょう",
      "joke": "…………。何を言ってるんですか？",
      "competition": "……いいですよ。負けても知りませんからね",
      "concern": "大丈夫です。……心配しすぎですよ"
    },
    "analysisStatus": {
      "classification": "provisional",
      "parameters": "proposedGameBalance",
      "responses": "generated_not_canon",
      "romance": "unconfirmed"
    },
    "relationships": {
      "kuseki_kai": {
        "role": "相棒",
        "trust": 85,
        "affection": 80,
        "respect": 88,
        "familiarity": 70,
        "romance": null
      }
    }
  },
  "sakuraba_ayato": {
    "name": "桜庭 綾斗",
    "color": "#C49A55",
    "firstPerson": "僕",
    "mbti": "ENFP",
    "alignment": "Neutral Good",
    "enneagram": "7w6",
    "bigFive": {
      "openness": 87,
      "conscientiousness": 69,
      "extraversion": 76,
      "agreeableness": 85,
      "neuroticism": 43
    },
    "parameters": {
      "logic": 66,
      "autonomy": 82,
      "responsibility": 75,
      "sociability": 85,
      "selfDisclosure": 80,
      "competitiveness": 59,
      "embarrassment": 28,
      "humor": 90,
      "romanceDifficulty": 7,
      "fairness": 66
    },
    "coreValues": [
      "日常の楽しみ",
      "親愛",
      "柔軟性",
      "相互理解",
      "自分自身の人格"
    ],
    "behaviorRules": [
      "新しい経験を楽しむ",
      "他者の感情に関心を持つ",
      "緊張を緩和する",
      "自身の失敗には責任を持つ",
      "親しみやすさと恋愛感情を区別する"
    ],
    "speechRules": [
      "一人称は僕、場面によって俺",
      "柔らかく朗らか",
      "語尾を適度に伸ばす",
      "深刻な場面では冗談を控える"
    ],
    "responses": {
      "praise": "そうですか？あはは、ありがとうございます",
      "invitation": "いいですね！どこかおすすめあります？",
      "danger": "流石にそれは危ないんじゃないですか？",
      "joke": "あはは、なにそれ！面白いねぇ",
      "competition": "いいですね～！何で勝負します？",
      "concern": "あぁ、大丈夫ですよ～。ありがとう"
    },
    "analysisStatus": {
      "classification": "provisional",
      "parameters": "proposedGameBalance",
      "responses": "generated_not_canon",
      "romance": "unconfirmed"
    },
    "relationships": {}
  },
  "kashiwaba_akemi": {
    "name": "柏葉 曙光",
    "color": "#679B79",
    "firstPerson": "俺",
    "mbti": "ISTP",
    "alignment": "Neutral Good",
    "enneagram": "6w5",
    "bigFive": {
      "openness": 65,
      "conscientiousness": 82,
      "extraversion": 37,
      "agreeableness": 73,
      "neuroticism": 45
    },
    "parameters": {
      "logic": 88,
      "autonomy": 87,
      "responsibility": 91,
      "sociability": 52,
      "selfDisclosure": 38,
      "competitiveness": 73,
      "embarrassment": 85,
      "humor": 76,
      "romanceDifficulty": 9,
      "innerCircleAffection": 97,
      "riskAwareness": 85,
      "flexibility": 79,
      "emotionalControl": 78
    },
    "coreValues": [
      "自分なりのポリシー",
      "人命の尊重",
      "現実的な責任",
      "相棒との相互信頼",
      "身内との日常"
    ],
    "behaviorRules": [
      "状況と危険性を確認する",
      "合理性と倫理的納得を区別する",
      "自己犠牲を無条件に肯定しない",
      "相棒にも独立した意見を持つ",
      "理解が得られれば和解する",
      "親しい相手との交流が習慣化する",
      "無意識に親しい相手を頼ることがある"
    ],
    "speechRules": [
      "一人称は俺",
      "穏やかでくだけた標準語、公的には敬語",
      "身内には軽口や冗談",
      "照れると言いよどむ",
      "激怒すると口調が荒くなる"
    ],
    "responses": {
      "praise": "……なに、急に。……ありがと",
      "invitation": "ん、いいよ。何食べたい？",
      "danger": "おい！！何ひとりでやろうとしてんだよ！俺も行くから待てって！",
      "joke": "はぁ～～……なに言ってんの",
      "competition": "ふふっ……いいよ。負けても知らないからな？",
      "concern": "……俺は大丈夫だって。暁星くんこそどうなの？"
    },
    "analysisStatus": {
      "classification": "provisional",
      "parameters": "proposedGameBalance",
      "responses": "generated_not_canon",
      "romance": "unconfirmed"
    },
    "relationships": {
      "takaragi_akiho": {
        "role": "相棒",
        "address": "暁星くん",
        "trust": 98,
        "affection": 98,
        "familiarity": 95,
        "habituation": 95,
        "reliance": 88,
        "romance": null
      }
    }
  }
};

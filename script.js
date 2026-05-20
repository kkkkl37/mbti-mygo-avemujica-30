const characters = {
  tomori: {
    name: "高松灯",
    roman: "Tomori Takamatsu",
    group: "MyGO!!!!!",
    color: "#5272a8",
    tags: ["真诚内省", "慢热观察", "情绪细腻"],
    summary:
      "你很像灯：不一定最会抢话，但会认真感受每一句话的重量。你珍惜真实，也会在别人忽略的小地方停下来。",
    strength: "能捕捉到细微情绪，表达慢一点却很有穿透力，适合成为关系里让人安心的诚实坐标。",
    stress: "容易把问题收进心里反复想，越在意越不知道该怎么说出口。",
    advice: "不用等到语言完美才表达。先说一点点，也已经是在靠近了。"
  },
  anon: {
    name: "千早爱音",
    roman: "Anon Chihaya",
    group: "MyGO!!!!!",
    color: "#d66a7a",
    tags: ["社交启动", "会读空气", "明亮逞强"],
    summary:
      "你很像爱音：擅长把气氛先点亮，也会努力让自己看起来从容。你不是没有不安，只是更愿意先迈一步。",
    strength: "能主动连接人和人，遇到尴尬也会想办法把场面救回来，行动力比你想象中更可靠。",
    stress: "会担心自己不够好，偶尔用玩笑、忙碌或表现欲盖住真正的不安。",
    advice: "想被喜欢并不丢脸。把逞强变成真的之前，也可以让别人稍微帮你一下。"
  },
  rana: {
    name: "要乐奈",
    roman: "Rana Kaname",
    group: "MyGO!!!!!",
    color: "#67a36c",
    tags: ["本能自由", "直觉行动", "独特节奏"],
    summary:
      "你很像乐奈：不太喜欢被固定格式框住，常常凭感觉找到最舒服、也最有生命力的路线。",
    strength: "直觉敏锐，能在复杂局面里跳出惯性，用简单直接的方式碰到事情核心。",
    stress: "太多解释、规则和期待会让你想立刻抽离，别人也可能跟不上你的节奏。",
    advice: "自由不是完全不说明。给在意你的人留一点线索，你会更轻松。"
  },
  soyo: {
    name: "长崎爽世",
    roman: "Soyo Nagasaki",
    group: "MyGO!!!!!",
    color: "#b58a35",
    tags: ["体贴协调", "审美秩序", "关系敏感"],
    summary:
      "你很像爽世：会照顾气氛，也很在意关系是否稳定。你看起来温和，其实心里有一套清楚的秩序。",
    strength: "擅长发现谁不自在、哪里需要补位，能把凌乱的人际场面整理得更舒服。",
    stress: "当关系失控或预期落空时，容易把责任揽到自己身上，也容易忍着不说。",
    advice: "照顾别人之前，先确认你也在被照顾。温柔不需要靠硬撑来证明。"
  },
  taki: {
    name: "椎名立希",
    roman: "Taki Shiina",
    group: "MyGO!!!!!",
    color: "#596078",
    tags: ["直接可靠", "高标准", "保护欲"],
    summary:
      "你很像立希：说话直接，做事不喜欢拖泥带水。你在乎的人和事，会被你认真放在责任范围里。",
    strength: "执行力强，能在混乱时迅速抓重点，也愿意为了重要目标承担压力。",
    stress: "容易急，容易对自己和别人都太严格，担心松一点事情就会散掉。",
    advice: "你的认真很珍贵，但不是所有情绪都能靠效率解决。慢半拍也没关系。"
  },
  sakiko: {
    name: "丰川祥子",
    roman: "Sakiko Togawa",
    group: "Ave Mujica",
    color: "#3e5796",
    tags: ["目标感", "优雅掌控", "长期规划"],
    summary:
      "你很像祥子：有目标感，也在意事情呈现出来的完整度。你不只是想做好，还想做得漂亮。",
    strength: "能搭框架、定方向、维持品质，适合处理需要审美、策略和坚持的长期任务。",
    stress: "越重要的事越想自己扛，容易把脆弱藏在体面和控制感后面。",
    advice: "你不必每次都完美收场。偶尔承认需要支援，不会削弱你的光芒。"
  },
  mutsumi: {
    name: "若叶睦",
    roman: "Mutsumi Wakaba",
    group: "Ave Mujica",
    color: "#6f9b72",
    tags: ["安静稳定", "难被看透", "温柔留白"],
    summary:
      "你很像睦：安静、稳定，不会急着解释自己。你的存在感不是外放型，却会在细节里留下痕迹。",
    strength: "能长时间保持专注和陪伴，情绪不吵闹，但很真。你给人的安全感来自持续性。",
    stress: "容易沉默到让别人误会，也可能因为不擅长表达而被替你下结论。",
    advice: "不想说很多也可以。只要把最关键的一句说出来，就已经足够重要。"
  },
  umiri: {
    name: "八幡海铃",
    roman: "Umiri Yahata",
    group: "Ave Mujica",
    color: "#2e7b8f",
    tags: ["冷静专业", "现实判断", "高效补位"],
    summary:
      "你很像海铃：清醒、能干，习惯用现实条件判断问题。你不一定说很多，但交给你的事通常稳。",
    strength: "能快速评估成本和结果，在团队里补上最关键的执行环节，不轻易被情绪带跑。",
    stress: "太习惯保持理性，可能让别人误会你不在意，其实你只是把情绪放得很后。",
    advice: "效率之外也可以保留一点温度。偶尔说出在意，会让你的可靠更容易被接住。"
  },
  uika: {
    name: "三角初华",
    roman: "Uika Misumi",
    group: "Ave Mujica",
    color: "#d18b3a",
    tags: ["温柔理想", "共情表达", "光感气质"],
    summary:
      "你很像初华：温柔、会共情，也愿意把事情说得更有希望。你身上有一种让人愿意相信的亮度。",
    strength: "擅长鼓励和表达，能把复杂情绪转成别人听得懂、也愿意靠近的语言。",
    stress: "容易为了维持美好的样子而忽略自己的疲惫，习惯先照亮别人。",
    advice: "你也可以有不明亮的时候。被理解不是你的工作成果，而是你本来就值得。"
  },
  nyamu: {
    name: "祐天寺若麦",
    roman: "Nyamu Yutenji",
    group: "Ave Mujica",
    color: "#b7659f",
    tags: ["表现力", "潮流感", "自我经营"],
    summary:
      "你很像若麦：反应快，懂得展示自己，也很清楚什么能被看见。你会把生活经营成有记忆点的样子。",
    strength: "擅长抓住注意力、包装亮点和调动情绪，在需要表达和传播的场合很有优势。",
    stress: "容易把外界反馈看得太重，越想证明自己越难放松。",
    advice: "人气和价值不是同一件事。被看见很好，没被看见时你也没有变少。"
  }
};

const questions = [
  {
    meta: "空闲时间",
    text: "突然空出一整个下午，你最自然的反应是？",
    options: [
      ["找人约一下，顺便把气氛热起来", { anon: 3, nyamu: 1 }],
      ["安静待着，把最近的感受整理一下", { tomori: 3, mutsumi: 1 }],
      ["出门随便走，跟着感觉找到有趣的东西", { rana: 3, nyamu: 1 }],
      ["把之前拖着的事推进掉，心里会清爽", { taki: 2, umiri: 2 }]
    ]
  },
  {
    meta: "初次见面",
    text: "进入一个新圈子时，你更像哪一种？",
    options: [
      ["先主动搭话，尴尬总要有人打破嘛", { anon: 3, uika: 1 }],
      ["先观察大家的反应，再决定怎么加入", { soyo: 2, mutsumi: 2 }],
      ["直接说清楚自己能做什么、需要什么", { taki: 2, umiri: 2 }],
      ["看心情，舒服的话自然就会留下来", { rana: 3, nyamu: 1 }]
    ]
  },
  {
    meta: "计划变化",
    text: "原本说好的安排突然改变，你会更在意？",
    options: [
      ["新方案能不能成立，先把结构重排", { sakiko: 3, umiri: 1 }],
      ["大家会不会不舒服，先把情绪接住", { soyo: 2, uika: 2 }],
      ["问题不大，有趣就继续，没趣就换", { rana: 3, anon: 1 }],
      ["会慌一下，但马上想办法圆过去", { anon: 2, tomori: 2 }]
    ]
  },
  {
    meta: "被误解",
    text: "别人误会了你的意思，你通常会？",
    options: [
      ["立刻解释重点，不想让问题继续扩大", { taki: 3, umiri: 1 }],
      ["先笑着带过去，之后再看要不要说", { anon: 2, nyamu: 2 }],
      ["表面没事，心里会难过很久", { tomori: 3, mutsumi: 1 }],
      ["找一个更合适的时机认真谈清楚", { sakiko: 2, soyo: 2 }]
    ]
  },
  {
    meta: "送礼偏好",
    text: "给重要的人选礼物，你会优先考虑？",
    options: [
      ["实用、有质感，用得久才好", { umiri: 2, sakiko: 2 }],
      ["对方平时提过的小喜好", { soyo: 3, uika: 1 }],
      ["有点特别、不容易撞款的东西", { rana: 2, mutsumi: 2 }],
      ["可爱、上镜，一看就心情变好", { anon: 2, nyamu: 2 }]
    ]
  },
  {
    meta: "团队位置",
    text: "团队项目里，你最常承担的功能是？",
    options: [
      ["定目标、搭框架，保证方向不散", { sakiko: 3, taki: 1 }],
      ["协调大家，让没人被晾在一边", { anon: 2, soyo: 2 }],
      ["专注核心产出，少说废话多做事", { umiri: 2, rana: 2 }],
      ["捕捉细节，把没说出口的东西补上", { tomori: 2, uika: 2 }]
    ]
  },
  {
    meta: "压力反应",
    text: "压力很大的时候，你更可能变成？",
    options: [
      ["列清单、压时间线，让自己重新可控", { taki: 2, umiri: 2 }],
      ["装作没事，先不要让场面变沉", { anon: 2, soyo: 2 }],
      ["安静消化，不想马上解释", { tomori: 2, mutsumi: 2 }],
      ["找新的刺激或表达出口转移注意力", { nyamu: 2, rana: 2 }]
    ]
  },
  {
    meta: "安慰方式",
    text: "朋友明显低落时，你第一步会做什么？",
    options: [
      ["先陪着听，让对方不用马上振作", { tomori: 2, uika: 2 }],
      ["问清楚问题在哪里，能解决就解决", { taki: 2, umiri: 2 }],
      ["用轻松一点的话让空气别那么僵", { anon: 2, nyamu: 2 }],
      ["保持安静距离，但不会真的走远", { soyo: 1, mutsumi: 3 }]
    ]
  },
  {
    meta: "审美倾向",
    text: "你最容易被哪种风格吸引？",
    options: [
      ["干净、高级、细节有秩序", { sakiko: 2, soyo: 2 }],
      ["明亮、时髦、有一点吸睛感", { anon: 2, nyamu: 2 }],
      ["自然、随性、带一点不可预测", { rana: 3, mutsumi: 1 }],
      ["温柔、清透，看久了也舒服", { uika: 2, tomori: 2 }]
    ]
  },
  {
    meta: "争论现场",
    text: "大家意见不合时，你更倾向于？",
    options: [
      ["直接说重点，拖着只会更麻烦", { taki: 3, umiri: 1 }],
      ["先缓和气氛，再慢慢拆问题", { soyo: 2, uika: 2 }],
      ["不喜欢被规则压住，会提出别的可能", { rana: 2, anon: 2 }],
      ["不一定马上开口，但会记住每个人的反应", { tomori: 2, mutsumi: 2 }]
    ]
  },
  {
    meta: "被夸奖",
    text: "哪种称赞最能让你心里亮一下？",
    options: [
      ["你真的很可靠", { umiri: 2, taki: 2 }],
      ["你很有魅力，很会让人注意到", { anon: 2, nyamu: 2 }],
      ["你很真诚，让人觉得安心", { tomori: 2, uika: 2 }],
      ["你很有品位，完成度很高", { sakiko: 2, soyo: 2 }]
    ]
  },
  {
    meta: "陌生城市",
    text: "去一个陌生城市，你更想怎么探索？",
    options: [
      ["提前做攻略，把路线安排得漂亮", { sakiko: 2, soyo: 2 }],
      ["不设太多计划，走到哪里算哪里", { rana: 3, mutsumi: 1 }],
      ["找适合记录和分享的地方", { anon: 2, nyamu: 2 }],
      ["观察当地人怎么生活，慢慢感受", { tomori: 2, uika: 2 }]
    ]
  },
  {
    meta: "重要决定",
    text: "做重要决定时，最能说服你的是？",
    options: [
      ["现实条件和可执行性", { umiri: 3, taki: 1 }],
      ["长期目标和最终呈现", { sakiko: 3, soyo: 1 }],
      ["心里真正放不下的东西", { tomori: 2, uika: 2 }],
      ["这个决定会怎样影响关系", { soyo: 2, anon: 2 }]
    ]
  },
  {
    meta: "聊天节奏",
    text: "你的聊天风格更接近？",
    options: [
      ["反应快，会接梗，也会主动抛话题", { anon: 2, nyamu: 2 }],
      ["短句比较多，准确比热闹重要", { taki: 2, umiri: 2 }],
      ["慢一点，但说出来通常是真心话", { tomori: 2, mutsumi: 2 }],
      ["先铺垫好情绪，让对方更好接住", { soyo: 2, uika: 2 }]
    ]
  },
  {
    meta: "边界感",
    text: "被安排了不太想做的事，你会？",
    options: [
      ["直接说不，理由能说明就说明", { taki: 2, rana: 2 }],
      ["衡量成本和收益，再决定接不接", { sakiko: 2, umiri: 2 }],
      ["可能先答应，之后自己纠结", { soyo: 2, anon: 2 }],
      ["沉默变少，身体已经开始想逃开", { mutsumi: 2, tomori: 2 }]
    ]
  },
  {
    meta: "保存记忆",
    text: "你更常用什么方式保存重要时刻？",
    options: [
      ["文字、照片、聊天记录，怕以后忘记", { tomori: 2, anon: 2 }],
      ["保留一个小物件，看到就会想起来", { mutsumi: 2, soyo: 2 }],
      ["记录成果和高光时刻，方便回看", { sakiko: 2, nyamu: 2 }],
      ["不太刻意保存，记得住就记得住", { rana: 2, umiri: 2 }]
    ]
  },
  {
    meta: "朋友求助",
    text: "朋友说“我现在有点撑不住”，你会？",
    options: [
      ["马上回应，先让对方知道你在", { anon: 2, uika: 2 }],
      ["帮对方拆成几件能处理的小事", { taki: 2, umiri: 2 }],
      ["先问：你现在最难受的是哪一部分？", { tomori: 2, soyo: 2 }],
      ["不催对方说话，但会留下来陪着", { mutsumi: 2, rana: 2 }]
    ]
  },
  {
    meta: "做事节奏",
    text: "你的高效率通常来自哪里？",
    options: [
      ["最后冲刺，越紧张越能爆发", { taki: 2, nyamu: 2 }],
      ["稳定推进，每天都留一点余量", { umiri: 2, soyo: 2 }],
      ["灵感来了就很投入，不想被打断", { rana: 2, tomori: 2 }],
      ["先搭好框架，再把细节填进去", { sakiko: 2, uika: 2 }]
    ]
  },
  {
    meta: "存在位置",
    text: "在一群人里，你最舒服的位置是？",
    options: [
      ["中心附近，能自然参与也能被看到", { anon: 2, nyamu: 2 }],
      ["后方一点，能看清全局并掌控节奏", { sakiko: 2, umiri: 2 }],
      ["边缘位置，自在比热闹重要", { rana: 2, mutsumi: 2 }],
      ["靠近重要的人，不一定要被所有人看到", { tomori: 2, soyo: 1, uika: 1 }]
    ]
  },
  {
    meta: "规则感",
    text: "你对规则的态度更像？",
    options: [
      ["规则能保证质量，必要时要严格", { taki: 2, sakiko: 2 }],
      ["规则可以有，但要给人留余地", { anon: 2, uika: 2 }],
      ["别让规则压过真实感和乐趣", { rana: 2, nyamu: 2 }],
      ["会默默适应，但心里有自己的判断", { mutsumi: 2, soyo: 2 }]
    ]
  },
  {
    meta: "工作环境",
    text: "如果选择一个长期环境，你会偏向？",
    options: [
      ["专业、清楚、大家都知道标准在哪里", { umiri: 2, taki: 2 }],
      ["有审美、有名片感，做出来能被记住", { sakiko: 2, nyamu: 2 }],
      ["温暖、安全，可以慢慢说真话", { tomori: 2, uika: 2 }],
      ["弹性高，允许人保留自己的节奏", { rana: 2, anon: 2 }]
    ]
  },
  {
    meta: "犯错以后",
    text: "意识到自己犯错时，你的第一反应是？",
    options: [
      ["复盘哪里错了，下次直接改", { taki: 2, umiri: 2 }],
      ["先道歉，确认对方有没有受影响", { soyo: 2, uika: 2 }],
      ["嘴上有点慌，之后会想办法补救", { anon: 2, nyamu: 2 }],
      ["一个人记很久，反复想那一刻", { tomori: 2, mutsumi: 2 }]
    ]
  },
  {
    meta: "穿搭选择",
    text: "选日常穿搭时，你更想呈现？",
    options: [
      ["简洁、有质感，不需要太吵", { sakiko: 2, soyo: 2 }],
      ["有亮点，适合拍照也适合被记住", { anon: 2, nyamu: 2 }],
      ["舒服、特别，跟当天心情一致", { rana: 2, mutsumi: 2 }],
      ["温柔耐看，亲近但不随便", { uika: 2, tomori: 2 }]
    ]
  },
  {
    meta: "关系里的不安",
    text: "在关系里，你最怕哪一种感觉？",
    options: [
      ["被落下，明明在场却像没有位置", { anon: 2, tomori: 2 }],
      ["事情失控，自己再努力也拉不回来", { soyo: 2, sakiko: 2 }],
      ["被束缚，连呼吸和选择都不自由", { rana: 2, umiri: 2 }],
      ["被看不懂，别人替你决定你是谁", { mutsumi: 2, uika: 2 }]
    ]
  },
  {
    meta: "他人印象",
    text: "你希望别人最先记住你的哪一面？",
    options: [
      ["可靠，关键时候能顶上", { taki: 2, umiri: 2 }],
      ["有魅力，跟我在一起不会无聊", { anon: 2, nyamu: 2 }],
      ["温柔，能理解别人没说出口的部分", { uika: 2, soyo: 2 }],
      ["独特，有自己的深度和节奏", { tomori: 2, mutsumi: 2 }]
    ]
  },
  {
    meta: "信息过载",
    text: "信息太多、事情太杂时，你会怎么处理？",
    options: [
      ["先分类，找到优先级和结构", { sakiko: 2, umiri: 2 }],
      ["找人聊一聊，说出来就顺了", { anon: 2, uika: 2 }],
      ["关掉输入，给自己一点沉淀时间", { tomori: 2, mutsumi: 2 }],
      ["抓最有趣的部分先动起来", { rana: 2, nyamu: 2 }]
    ]
  },
  {
    meta: "表达喜欢",
    text: "你表达喜欢的方式更像？",
    options: [
      ["用行动照顾对方，少说但会做", { taki: 2, soyo: 2 }],
      ["直接夸、直接回应，让对方知道", { anon: 2, uika: 2 }],
      ["默默陪伴，不一定说得很漂亮", { tomori: 2, mutsumi: 2 }],
      ["给对方一个特别的体验或记忆点", { rana: 1, nyamu: 2, sakiko: 1 }]
    ]
  },
  {
    meta: "面对目标",
    text: "面对一个很想完成的目标，你会？",
    options: [
      ["既然决定了，就要做到足够好", { sakiko: 2, taki: 2 }],
      ["先看资源和效率，别浪费力气", { umiri: 3, soyo: 1 }],
      ["希望过程也舒服，不想牺牲所有感受", { uika: 2, tomori: 2 }],
      ["兴趣来了会很强，没兴趣就很难硬撑", { rana: 2, nyamu: 2 }]
    ]
  },
  {
    meta: "聚会之后",
    text: "聚会结束后，你通常会？",
    options: [
      ["继续发消息，关系要趁热接住", { anon: 2, nyamu: 2 }],
      ["回想刚才每个人的表情和细节", { tomori: 2, soyo: 2 }],
      ["需要独处充电，让自己恢复安静", { mutsumi: 2, rana: 2 }],
      ["总结哪些事该继续推进", { umiri: 2, sakiko: 2 }]
    ]
  },
  {
    meta: "一句话",
    text: "哪句话最像你内心的默认按钮？",
    options: [
      ["“我来让大家接上话吧。”", { anon: 2, soyo: 2 }],
      ["“要做就做得漂亮一点。”", { sakiko: 2, nyamu: 2 }],
      ["“真心的东西才是最重要的。”", { tomori: 2, uika: 2 }],
      ["“别浪费时间，先把关键的做了。”", { taki: 2, umiri: 2 }]
    ]
  }
];

const state = {
  current: 0,
  answers: Array(questions.length).fill(null)
};

const nodes = {
  quizView: document.querySelector("#quizView"),
  resultView: document.querySelector("#resultView"),
  questionCounter: document.querySelector("#questionCounter"),
  answeredCounter: document.querySelector("#answeredCounter"),
  progressBar: document.querySelector("#progressBar"),
  questionDots: document.querySelector("#questionDots"),
  questionMeta: document.querySelector("#questionMeta"),
  questionText: document.querySelector("#questionText"),
  options: document.querySelector("#options"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  quizStatus: document.querySelector("#quizStatus"),
  characterStrip: document.querySelector("#characterStrip"),
  resultViewNode: document.querySelector("#resultView"),
  resultMark: document.querySelector("#resultMark"),
  resultGroup: document.querySelector("#resultGroup"),
  resultName: document.querySelector("#resultName"),
  resultSummary: document.querySelector("#resultSummary"),
  resultTags: document.querySelector("#resultTags"),
  resultStrength: document.querySelector("#resultStrength"),
  resultStress: document.querySelector("#resultStress"),
  resultAdvice: document.querySelector("#resultAdvice"),
  scoreBars: document.querySelector("#scoreBars"),
  copyBtn: document.querySelector("#copyBtn"),
  restartBtn: document.querySelector("#restartBtn"),
  copyStatus: document.querySelector("#copyStatus")
};

function characterList() {
  return Object.entries(characters).map(([id, character]) => ({ id, ...character }));
}

function renderCharacterStrip() {
  nodes.characterStrip.innerHTML = characterList()
    .map(
      (character) => `
        <div class="character-pill" style="--character-color: ${character.color}">
          <span class="character-dot" aria-hidden="true"></span>
          <div>
            <strong>${character.name}</strong>
            <span>${character.group}</span>
          </div>
        </div>
      `
    )
    .join("");
}

function renderDots() {
  nodes.questionDots.innerHTML = questions
    .map((_, index) => {
      const classes = [
        "question-dot",
        index === state.current ? "is-current" : "",
        state.answers[index] !== null ? "is-answered" : ""
      ]
        .filter(Boolean)
        .join(" ");
      return `<button class="${classes}" type="button" data-index="${index}" aria-label="第 ${
        index + 1
      } 题"></button>`;
    })
    .join("");
}

function renderQuestion() {
  const question = questions[state.current];
  const answer = state.answers[state.current];
  const answeredCount = state.answers.filter((item) => item !== null).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  nodes.questionCounter.textContent = `${state.current + 1} / ${questions.length}`;
  nodes.answeredCounter.textContent = `已答 ${answeredCount}`;
  nodes.progressBar.style.width = `${progressPercent}%`;
  nodes.questionMeta.textContent = question.meta;
  nodes.questionText.textContent = question.text;
  nodes.prevBtn.disabled = state.current === 0;
  nodes.nextBtn.textContent = state.current === questions.length - 1 ? "查看结果" : "下一题";

  nodes.options.innerHTML = question.options
    .map(([label], index) => {
      const key = String.fromCharCode(65 + index);
      const selected = answer === index ? "is-selected" : "";
      return `
        <button class="option-btn ${selected}" type="button" data-option="${index}">
          <span class="option-key">${key}</span>
          <span class="option-text">${label}</span>
        </button>
      `;
    })
    .join("");

  renderDots();
}

function selectOption(index) {
  state.answers[state.current] = index;
  nodes.quizStatus.textContent = "";
  renderQuestion();
}

function goToQuestion(index) {
  state.current = Math.max(0, Math.min(index, questions.length - 1));
  renderQuestion();
}

function firstUnansweredIndex() {
  return state.answers.findIndex((answer) => answer === null);
}

function calculateScores() {
  const scores = Object.fromEntries(Object.keys(characters).map((id) => [id, 0]));

  state.answers.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) return;
    const weights = questions[questionIndex].options[answerIndex][1];
    Object.entries(weights).forEach(([id, value]) => {
      scores[id] += value;
    });
  });

  return Object.entries(scores)
    .map(([id, score]) => ({ id, score, ...characters[id] }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "zh-Hans-CN"));
}

function showResult() {
  const unanswered = firstUnansweredIndex();
  if (unanswered !== -1) {
    goToQuestion(unanswered);
    nodes.quizStatus.textContent = "还有题目没答完哦，先补上这一题。";
    return;
  }

  const ranking = calculateScores();
  const winner = ranking[0];
  const maxScore = Math.max(...ranking.map((item) => item.score), 1);

  nodes.quizView.hidden = true;
  nodes.resultView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  nodes.resultViewNode.style.setProperty("--result-color", winner.color);
  nodes.resultMark.style.setProperty("--result-color", winner.color);
  nodes.resultGroup.textContent = `${winner.group} · ${winner.roman}`;
  nodes.resultName.textContent = winner.name;
  nodes.resultSummary.textContent = winner.summary;
  nodes.resultTags.innerHTML = winner.tags.map((tag) => `<span>${tag}</span>`).join("");
  nodes.resultStrength.textContent = winner.strength;
  nodes.resultStress.textContent = winner.stress;
  nodes.resultAdvice.textContent = winner.advice;
  nodes.copyStatus.textContent = "";
  nodes.quizStatus.textContent = "";

  nodes.scoreBars.innerHTML = ranking
    .map((item) => {
      const percent = Math.round((item.score / maxScore) * 100);
      return `
        <div class="score-row">
          <span>${item.name}</span>
          <span class="score-track">
            <span class="score-fill" style="--bar-color: ${item.color}; width: ${percent}%"></span>
          </span>
          <span>${item.score}</span>
        </div>
      `;
    })
    .join("");
}

function restart() {
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  nodes.resultView.hidden = true;
  nodes.quizView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
  nodes.copyStatus.textContent = "";
  nodes.quizStatus.textContent = "";
  renderQuestion();
}

async function copyResult() {
  const [winner, second, third] = calculateScores();
  const text = `我的 MyGO!!!!! / Ave Mujica 气质测试结果：最像${winner.name}（${winner.group}）。相似光谱前三：${winner.name}、${second.name}、${third.name}。`;

  try {
    await navigator.clipboard.writeText(text);
    nodes.copyStatus.textContent = "结果已复制。";
  } catch {
    nodes.copyStatus.textContent = text;
  }
}

nodes.options.addEventListener("click", (event) => {
  const button = event.target.closest("[data-option]");
  if (!button) return;
  selectOption(Number(button.dataset.option));
});

nodes.questionDots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  goToQuestion(Number(button.dataset.index));
});

nodes.prevBtn.addEventListener("click", () => {
  goToQuestion(state.current - 1);
});

nodes.nextBtn.addEventListener("click", () => {
  if (state.current === questions.length - 1) {
    showResult();
    return;
  }
  goToQuestion(state.current + 1);
});

nodes.restartBtn.addEventListener("click", restart);
nodes.copyBtn.addEventListener("click", copyResult);

renderCharacterStrip();
renderQuestion();

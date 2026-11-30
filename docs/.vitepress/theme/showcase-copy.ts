/**
 * 首页功能演示（HomeChatShowcase.vue）的文案与演示图数据。
 *
 * 单独成文件，是为了让构建脚本也能读：config.mts 的 buildEnd 用它给各语言首页的
 * 原始 Markdown（/index.md 等，供 LLM 读取）补上功能介绍，transformHead 用它生成首页的结构化数据。
 * 这里只放纯数据，不要引入 vue / vitepress 的运行时。
 */
import manifest from './showcase-manifest.json'

export type Callout = {
  /** 标注指向的位置：距图片框顶部的像素（按 HomeChatShowcase.vue 的 IMAGE_WIDTH，即 340px 宽计算） */
  y: number
  text: string
}

/** 一问一答：用户发的指令与 Bot 回复的图 */
export type Step = {
  command: string
  /** 这一轮的「了解用法」链接；第二轮不填时沿用场景的 link */
  link?: string
  image: { src: string; full: string; alt: string; width: number; height: number }
  callouts?: Callout[]
}

export type Scene = Step & {
  key: string
  title: string
  desc: string
  link: string
  /** 同一场景里接着演示的第二轮（如 B50 之后和好友 PK） */
  then?: Step
}

export type Copy = {
  eyebrow: string
  title: string
  sub: string
  botName: string
  online: string
  /** 聊天窗标题栏的小标签，说明画面是演示 */
  demo: string
  inputPlaceholder: string
  viewFull: string
  learnMore: string
  /** 两轮场景里切到第二轮的按钮，只在开启减少动态效果时显示 */
  next: string
  /** 首屏预告态的提示语 */
  cue: string
  regionsLabel: string
  regions: string[]
  platformsLabel: string
  /** 预告态底部「多区服」卡片，入场后变成区服 / 平台标签 */
  regionTitle: string
  regionDesc: string
  scenes: Scene[]
}

/**
 * 演示图由插件仓库的 scripts/render_doc_showcase.py 用占位数据生成（--docs 直接拷到 public/images/showcase/）。
 * 每张图有全图 <key>.webp、聊天框用的截取图 <key>-showcase.webp 与预模糊海报 <key>-poster.webp，
 * 尺寸读脚本写的 showcase-manifest.json（--docs 拷到本目录），重新出图后这里不用改。
 *
 * 重新出图时文件名不变，地址一律带上 manifest 里的内容摘要（?v=）：否则浏览器 / CDN 缓存的旧图
 * 会配上新的宽高，比如截取图改长后，框按新高度排版、图还是旧的短图，下半截一片空白。
 */
export type ShotKey = 'b50' | 'pk50' | 'search' | 'rise' | 'practice' | 'grank' | 'plate' | 'scorelist'
type ShotFile = { file: string; width: number; height: number; hash: string }
export const SHOTS = manifest as unknown as Record<ShotKey, { full: ShotFile; showcase: ShotFile; poster: ShotFile }>

export const shotUrl = (f: ShotFile) => `/images/showcase/${f.file}?v=${f.hash}`

function shot(key: ShotKey, alt: string): NonNullable<Step['image']> {
  const { full, showcase } = SHOTS[key]
  return {
    src: shotUrl(showcase),
    full: shotUrl(full),
    alt,
    width: showcase.width,
    height: showcase.height,
  }
}

/**
 * 各图标注的纵向位置（340px 宽下，距图片顶部），各语言共用，文案见 COPY 里同序的 callouts。
 * 图是脚本出的，重新出图后版面有变动要跟着重量。落在图片框外的标注由导览（planTour）
 * 带着图片滚进来，所以按 y 升序排。
 */
const Y: Record<ShotKey, number[]> = {
  // B50 / PK50 也是整张图，导览滚到底部的 ANALYSIS 区
  b50: [30, 209, 330, 480, 600, 632, 664], // 顶板 / Rating 行 / B35 / B15 / 单曲 Rating 柱状图 / 评级等统计 / 能力雷达
  pk50: [61, 151, 349, 492, 540], // 总分与胜负 / B35 对比卡片 / B15 / 单曲 Rating 差 / 胜负曲数与平均达成率
  // 查歌是整张长图，靠导览逐块介绍：曲目信息 / 定数表 / 分数线 / 谱面结构 / 关联谱面 / 定数变化 / 别名 / 收藏品
  search: [100, 250, 410, 530, 628, 751, 852, 928],
  rise: [70, 165, 275, 314, 359, 395], // 当前 Rating / Rating 趋势 / 推荐理由标签 / 谱面雷达 / 目标评级与增量 / 新版本区
  practice: [68, 100, 132, 162, 275], // 练习维度与整体水平 / 谱型倾向雷达 / 难度范围 / 第一组组头 / 卡片底部的较预期
  grank: [90, 212, 445], // 自己那一行 / 群友各行 / 全群统计
  plate: [47, 142, 227], // 各难度进度 / 等级分组 / 封面上的评级
  scorelist: [50, 190], // 成绩分布 / 卡片区
}

function marks(key: ShotKey, texts: string[]): Callout[] {
  return texts.map((text, i) => ({ y: Y[key][i], text }))
}

export const PLATFORMS = ['QQ', 'Discord', 'LINE']

/**
 * 本模块替代了原先首页的 6 张功能卡片。定位是「私人助理 + 和好友互动」，主推的 5 个场景：
 * B50 与好友 PK / 查歌（谱面难点）/ 上分推荐与练习 / 排行榜 / 牌子进度与分数列表（除查歌、排行榜外各连播两轮）；
 * 「多区服全功能」放在下方的区服、平台标签里。
 */
export const COPY: Record<string, Copy> = {
  'zh-CN': {
    eyebrow: '核心功能',
    title: '下机就查，不服就 PK',
    sub: '该隐是你随时可用的 maimai 助理：私聊中复盘每一次推分、明确下一步的上分方向，群聊里与好友同榜比拼，用成绩说话。',
    botName: '该隐',
    online: '在线',
    demo: '演示',
    inputPlaceholder: '发送消息…',
    viewFull: '查看完整图',
    learnMore: '了解用法',
    next: '下一条',
    cue: '向下滑动，观看演示',
    regionsLabel: '区服',
    regions: ['国服', '日本服', '国际服'],
    platformsLabel: '平台',
    regionTitle: '多区服全功能',
    regionDesc: '国服、日本服、国际服使用同一套指令查询，切换区服只需发送 /切换服务器。',
    scenes: [
      {
        key: 'b50', title: 'B50 与好友 PK', desc: '生成 B50 并找出相对弱项，再约好友逐首 PK。',
        command: '/b50', link: '/commands/b50',
        image: shot('b50', 'McMai 生成的 B50 成绩图'),
        callouts: marks('b50', [
          '顶板：名牌、昵称与 Rating',
          'Rating 构成与近 30 天走势',
          '逐首显示达成率、单曲 Rating 与 DX 分',
          'B15：新版本曲目单独计入',
          '每首的单曲 Rating 柱状图',
          '评级、连击、同步、DX 星统计',
          '谱型倾向：各类谱面的相对表现与短板',
        ]),
        then: {
          command: '/pk50 #mochi', link: '/commands/b50#pk-b50',
          image: shot('pk50', 'McMai 生成的 PK50 对战图'),
          callouts: marks('pk50', [
            '双方 Rating 对比，胜负与分差',
            '同一首歌，双方成绩并排对比',
            '新版本 B15 同样逐首对比',
            '逐首 Rating 差：蓝领先，红落后',
            '胜负曲数与平均达成率对比',
          ]),
        },
      },
      {
        key: 'search', title: '查歌', desc: '除了定数，还标出谱面的主要难点与相近谱面。',
        command: '/查歌 潘多拉', link: '/commands/search',
        image: shot('search', 'McMai 生成的查歌结果图'),
        callouts: marks('search', [
          '曲目信息：曲师、BPM、收录版本',
          '各难度的结构定数与物量',
          '谱师与各评级可得的单曲 Rating',
          '谱面难点：九个维度的雷达与配置标签',
          '结构相近的关联谱面',
          '历代版本的定数变化',
          '这首歌的别名，查歌时都能用',
          '打这首歌可获得的收藏品',
        ]),
      },
      {
        key: 'rise', title: '上分推荐与针对练习', desc: '按你的谱型推荐上分目标与每日练习谱面。',
        command: '/上分 推荐', link: '/commands/tables#上分目标推荐',
        image: shot('rise', 'McMai 生成的上分推荐图'),
        callouts: marks('rise', [
          '当前 Rating，推荐谱面每日轮换',
          '近 30 天的 Rating 走势',
          '推荐理由，如「同定数中负荷较低」',
          '每张谱面的难点雷达与结构定数',
          '目标评级与达成后的 Rating 增量',
          '新版本同样推荐 3 个目标',
        ]),
        then: {
          command: '/练习', link: '/commands/analysis#练习推荐',
          image: shot('practice', 'McMai 生成的练习推荐图'),
          callouts: marks('practice', [
            '本次练习的能力与整体水平',
            '谱型倾向雷达，橙色为相对弱项',
            '难度范围按你的成绩自动估算',
            '按能力分组推荐练习谱面',
            '当前成绩与个人预期的差距',
          ]),
        },
      },
      {
        key: 'rank', title: '排行榜', desc: '三平台、三区服的玩家同榜排名，群内另有群榜。',
        command: '/群排行 潘多拉', link: '/commands/leaderboard',
        image: shot('grank', 'McMai 生成的群排行图'),
        callouts: marks('grank', ['你的名次单独高亮', '群友的达成率、DX 分与评级', '全群成绩分布与平均达成率']),
      },
      {
        key: 'plate', title: '牌子进度与成绩筛选', desc: '离下一块牌子还差哪些曲目，全部成绩可按条件筛选。',
        command: '/进度 丸将', link: '/commands/progress',
        image: shot('plate', 'McMai 生成的丸将完成表'),
        callouts: marks('plate', ['四个难度的完成进度', '按等级列出牌子要求的全部曲目', '每首的评级标在封面上']),
        then: {
          command: '/分数列表 14 fc', link: '/commands/progress#分数列表',
          image: shot('scorelist', 'McMai 生成的分数列表图'),
          callouts: marks('scorelist', ['评级 / 连击 / 同步 / DX 星分布', '符合条件的成绩，分页列出']),
        },
      },
    ],
  },
  'zh-TW': {
    eyebrow: '核心功能',
    title: '下機就查，不服就 PK',
    sub: '該隱是你隨時可用的 maimai 助理：私訊中回顧每一次推分、掌握下一步的上分方向，群組裡與好友同榜比拚，用成績說話。',
    botName: '該隱',
    online: '線上',
    demo: '示意',
    inputPlaceholder: '傳送訊息…',
    viewFull: '查看完整圖',
    learnMore: '了解用法',
    next: '下一則',
    cue: '向下滑動，觀看演示',
    regionsLabel: '區服',
    regions: ['大陸區', '日本區', '國際區'],
    platformsLabel: '平台',
    regionTitle: '多區服全功能',
    regionDesc: '大陸區、日本區、國際區使用同一套指令查詢，切換區服只需傳送 /切換伺服器。',
    scenes: [
      {
        key: 'b50', title: 'B50 與好友 PK', desc: '產生 B50 並找出相對弱項，再約好友逐首 PK。',
        command: '/b50', link: '/zh-TW/commands/b50',
        image: shot('b50', 'McMai 生成的 B50 成績圖'),
        callouts: marks('b50', [
          '頂板：名牌、暱稱與 Rating',
          'Rating 構成與近 30 天走勢',
          '逐首顯示達成率、單曲 Rating 與 DX 分數',
          'B15：新版本曲目單獨計入',
          '每首的單曲 Rating 柱狀圖',
          '評級、連擊、同步、DX 星統計',
          '譜型傾向：各類譜面的相對表現與弱項',
        ]),
        then: {
          command: '/pk50 #mochi', link: '/zh-TW/commands/b50#pk-b50',
          image: shot('pk50', 'McMai 生成的 PK50 對戰圖'),
          callouts: marks('pk50', [
            '雙方 Rating 對比，勝負與分差',
            '同一首歌，雙方成績並排對比',
            '新版本 B15 同樣逐首對比',
            '逐首 Rating 差：藍領先，紅落後',
            '勝負曲數與平均達成率對比',
          ]),
        },
      },
      {
        key: 'search', title: '查歌', desc: '除了定數，還標出譜面的主要難點與相近譜面。',
        command: '/查歌 潘朵拉悖論', link: '/zh-TW/commands/search',
        image: shot('search', 'McMai 生成的查歌結果圖'),
        callouts: marks('search', [
          '曲目資訊：曲師、BPM、收錄版本',
          '各難度的結構定數與物量',
          '譜師與各評級可得的單曲 Rating',
          '譜面難點：九個維度的雷達與配置標籤',
          '結構相近的關聯譜面',
          '歷代版本的定數變化',
          '這首歌的別名，查歌時都能用',
          '遊玩這首歌可獲得的收藏品',
        ]),
      },
      {
        key: 'rise', title: '上分推薦與針對練習', desc: '依你的譜型推薦上分目標與每日練習譜面。',
        command: '/上分 推薦', link: '/zh-TW/commands/tables#上分目標推薦',
        image: shot('rise', 'McMai 生成的上分推薦圖'),
        callouts: marks('rise', [
          '目前 Rating，推薦譜面每日輪換',
          '近 30 天的 Rating 走勢',
          '推薦理由，如「同定數中負荷較低」',
          '每張譜面的難點雷達與結構定數',
          '目標評級與達成後的 Rating 增量',
          '新版本同樣推薦 3 個目標',
        ]),
        then: {
          command: '/練習', link: '/zh-TW/commands/analysis#練習推薦',
          image: shot('practice', 'McMai 生成的練習推薦圖'),
          callouts: marks('practice', [
            '本次練習的能力與整體水準',
            '譜型傾向雷達，橘色為相對弱項',
            '難度範圍依你的成績自動估算',
            '依能力分組推薦練習譜面',
            '目前成績與個人預期的差距',
          ]),
        },
      },
      {
        key: 'rank', title: '排行榜', desc: '三平台、三區服的玩家同榜排名，群組內另有群組榜。',
        command: '/群排行 潘朵拉悖論', link: '/zh-TW/commands/leaderboard',
        image: shot('grank', 'McMai 生成的群組排行圖'),
        callouts: marks('grank', ['你的名次單獨標示', '成員的達成率、DX 分數與評級', '全群組成績分布與平均達成率']),
      },
      {
        key: 'plate', title: '牌子進度與成績篩選', desc: '離下一塊牌子還差哪些曲目，全部成績可依條件篩選。',
        command: '/進度 丸將', link: '/zh-TW/commands/progress',
        image: shot('plate', 'McMai 生成的丸將完成表'),
        callouts: marks('plate', ['四個難度的完成進度', '依等級列出牌子要求的全部曲目', '每首的評級標在封面上']),
        then: {
          command: '/分數列表 14 fc', link: '/zh-TW/commands/progress#分數列表',
          image: shot('scorelist', 'McMai 生成的分數列表圖'),
          callouts: marks('scorelist', ['評級 / 連擊 / 同步 / DX 星分布', '符合條件的成績，分頁列出']),
        },
      },
    ],
  },
  'en-US': {
    eyebrow: 'Features',
    title: 'Check scores. Challenge friends.',
    sub: 'Cain is your on-call maimai assistant: review every score push and plan your next Rating gain in private chat, then take on your friends in group rankings.',
    botName: 'Cain',
    online: 'Online',
    demo: 'Demo',
    inputPlaceholder: 'Message…',
    viewFull: 'View full image',
    learnMore: 'Learn how',
    next: 'Next',
    cue: 'Scroll to watch the demo',
    regionsLabel: 'Regions',
    regions: ['China', 'Japan', 'International'],
    platformsLabel: 'Platforms',
    regionTitle: 'Every Feature, Every Region',
    regionDesc: 'One set of commands works across the China, Japan, and International Servers. To switch servers, just send /switchserver.',
    scenes: [
      {
        key: 'b50', title: 'B50 & Friend PK', desc: 'Your B50 with weak spots, then a song-by-song PK.',
        command: '/b50', link: '/en/commands/b50',
        image: shot('b50', 'B50 result image generated by McMai'),
        callouts: marks('b50', [
          'Profile card: name plate, nickname & Rating',
          'Rating breakdown & 30-day trend',
          'Achievement, song Rating & DX score for every chart',
          'B15: top 15 new-version songs',
          'Song Rating of every chart',
          'Rank, combo, sync, DX stats',
          'Chart Affinity: relative performance and weak spots',
        ]),
        then: {
          command: '/pk50 #mochi', link: '/en/commands/b50#pk-b50',
          image: shot('pk50', 'PK50 battle image generated by McMai'),
          callouts: marks('pk50', [
            'Total Rating side by side: winner and gap',
            'Both players’ scores on each chart',
            'New-version B15, compared song by song',
            'Per-song gap: blue leads',
            'Wins & average achievement',
          ]),
        },
      },
      {
        key: 'search', title: 'Song Search', desc: 'Beyond the constant: what makes a chart hard.',
        command: '/search PP', link: '/en/commands/search',
        image: shot('search', 'Song search result generated by McMai'),
        callouts: marks('search', [
          'Song info: artist, BPM, version',
          'Structure constant & notes per difficulty',
          'Charter and song Rating at each rank',
          'Chart difficulty: nine-axis radar and pattern tags',
          'Charts with a similar structure',
          'Level constant across versions',
          'Aliases you can search by',
          'Collectibles this song unlocks',
        ]),
      },
      {
        key: 'rise', title: 'Rating Targets & Practice', desc: 'Rating targets and daily practice that fit your play.',
        command: '/risescore picks', link: '/en/commands/tables#rating-targets',
        image: shot('rise', 'Rating targets image generated by McMai'),
        callouts: marks('rise', [
          'Current Rating; picks rotate daily',
          'Rating trend over the last 30 days',
          'Why it was picked, e.g. lower load for its constant',
          'Difficulty radar and structure constant for each chart',
          'Target rank and the Rating it adds',
          '3 more targets from the new version',
        ]),
        then: {
          command: '/practice', link: '/en/commands/analysis#practice-picks',
          image: shot('practice', 'Practice picks image generated by McMai'),
          callouts: marks('practice', [
            'Skills to practice and overall level',
            'Affinity radar, weak spots in orange',
            'Difficulty range estimated from your scores',
            'Practice charts grouped by skill',
            'Score vs. your expected level',
          ]),
        },
      },
      {
        key: 'rank', title: 'Leaderboards', desc: 'One leaderboard for every platform and server.',
        command: '/grank PP', link: '/en/commands/leaderboard',
        image: shot('grank', 'Group ranking image generated by McMai'),
        callouts: marks('grank', ['Your own rank is highlighted', 'Each member’s achievement, DX score & rank', 'Group-wide rank breakdown and average']),
      },
      {
        key: 'plate', title: 'Plate Progress & Score Filters', desc: 'Songs left for your next plate, and filters for every score.',
        command: '/progress circle sss', link: '/en/commands/progress',
        image: shot('plate', 'Plate progress image generated by McMai'),
        callouts: marks('plate', ['Progress for each difficulty', 'Every song the plate requires, grouped by level', 'Each song’s rank shown on its jacket']),
        then: {
          command: '/scorelist 14 fc', link: '/en/commands/progress#score-list',
          image: shot('scorelist', 'Score list image generated by McMai'),
          callouts: marks('scorelist', ['Rank / combo / sync / DX star breakdown', 'Every matching score, page by page']),
        },
      },
    ],
  },
  'ja-JP': {
    eyebrow: '主な機能',
    title: 'スコアはすぐ確認、決着は PK で',
    sub: 'Cain は、いつでも呼べる maimai アシスタント。個別チャットではスコアの振り返りと次に狙う譜面の確認、グループではフレンドとランキングで勝負。',
    botName: 'Cain',
    online: 'オンライン',
    demo: 'デモ',
    inputPlaceholder: 'メッセージを入力…',
    viewFull: '全体を見る',
    learnMore: '使い方を見る',
    next: '次へ',
    cue: 'スクロールしてデモを再生',
    regionsLabel: 'サーバー',
    regions: ['中国版', '日本版', 'インターナショナル版'],
    platformsLabel: 'プラットフォーム',
    regionTitle: '全サーバー・全機能対応',
    regionDesc: '中国版・日本版・インターナショナル版を同じコマンドで照会でき、サーバーの切り替えは /鯖変更 を送るだけです。',
    scenes: [
      {
        key: 'b50', title: 'B50 とフレンド PK', desc: 'B50 で苦手を把握し、フレンドと 1 曲ずつ PK。',
        command: '/b50', link: '/ja/commands/b50',
        image: shot('b50', 'McMai が生成した B50 成績画像'),
        callouts: marks('b50', [
          'プロフィール：ネームプレート・ニックネーム・Rating',
          'Rating の内訳と直近 30 日の推移',
          '曲ごとの達成率・単曲 Rating・DX スコア',
          'B15：新曲枠の上位 15 曲',
          '曲ごとの単曲 Rating',
          '評価・コンボ・シンク・DX',
          '譜面傾向：譜面タイプ別の相対的な実力と苦手',
        ]),
        then: {
          command: '/pk50 #mochi', link: '/ja/commands/b50#pk-b50',
          image: shot('pk50', 'McMai が生成した PK50 対戦画像'),
          callouts: marks('pk50', [
            '合計 Rating の比較と勝敗',
            '同じ譜面のスコアを並べて比較',
            '新バージョン B15 も 1 曲ずつ比較',
            '曲ごとの Rating 差（青がリード）',
            '勝ち曲数と平均達成率の比較',
          ]),
        },
      },
      {
        key: 'search', title: '楽曲検索', desc: '定数だけでなく、譜面の難所と近い譜面も表示。',
        command: '/曲検索 パンドラパラドックス', link: '/ja/commands/search',
        image: shot('search', 'McMai が生成した楽曲検索の結果画像'),
        callouts: marks('search', [
          '楽曲情報：アーティスト・BPM・収録バージョン',
          '難易度ごとの構造定数とノーツ数',
          '譜面作者と評価ごとの単曲 Rating',
          '譜面の難所：9 軸のレーダーと配置タグ',
          '構造が近い関連譜面',
          'バージョンごとの定数推移',
          '検索に使えるエイリアス',
          'この曲で獲得できるコレクション',
        ]),
      },
      {
        key: 'rise', title: 'レート上げおすすめと練習', desc: '譜面傾向に合わせたレート上げ目標と練習譜面。',
        command: '/レート上げ おすすめ', link: '/ja/commands/tables#rating-targets',
        image: shot('rise', 'McMai が生成したレート上げおすすめ画像'),
        callouts: marks('rise', [
          '現在の Rating（推薦譜面は毎日入れ替わり）',
          '直近 30 日の Rating 推移',
          '推薦理由（例：「定数の割に負荷が低め」）',
          '譜面ごとの難所レーダーと構造定数',
          '目標評価と達成時の Rating 上昇量',
          '新バージョンからも 3 譜面を推薦',
        ]),
        then: {
          command: '/練習', link: '/ja/commands/analysis#練習おすすめ',
          image: shot('practice', 'McMai が生成した練習おすすめ画像'),
          callouts: marks('practice', [
            '練習する能力と全体レベル',
            '譜面傾向レーダー（苦手はオレンジ）',
            'スコアから推定した難易度範囲',
            '能力ごとのおすすめ練習譜面',
            '現在のスコアと個人予測との差',
          ]),
        },
      },
      {
        key: 'rank', title: 'ランキング', desc: 'プラットフォームもサーバーも越えて同じランキングで勝負。',
        command: '/グルラン パンドラパラドックス', link: '/ja/commands/leaderboard',
        image: shot('grank', 'McMai が生成したグループランキング画像'),
        callouts: marks('grank', ['自分の順位をハイライト表示', 'メンバーごとの達成率・DX スコア・評価', 'グループ全体の評価分布と平均達成率']),
      },
      {
        key: 'plate', title: 'プレート進捗とスコア絞り込み', desc: '次のプレートまでの残り曲と、全スコアの絞り込み。',
        command: '/進捗 丸将', link: '/ja/commands/progress',
        image: shot('plate', 'McMai が生成したプレート進捗画像'),
        callouts: marks('plate', ['難易度ごとの達成状況', 'プレート対象曲をレベル別に一覧', '各曲の評価をジャケット上に表示']),
        then: {
          command: '/スコアリスト 14 fc', link: '/ja/commands/progress#スコアリスト',
          image: shot('scorelist', 'McMai が生成したスコアリスト画像'),
          callouts: marks('scorelist', ['評価・コンボ・シンク・DX スター分布', '条件に合うスコアをページごとに一覧']),
        },
      },
    ],
  },
}

/**
 * 指令文档页里的示例图卡片（ShowcaseFigure.vue）的文案。演示图默认用日本服数据出图（脚本的 --server）。
 * label / note 用在卡片上；text 是给 LLM 的 md 里的图注，{command} 处换成指令。
 */
export const SHOT_CAPTION: Record<string, { label: string; note: string; text: string }> = {
  'zh-CN': {
    label: '结果示例',
    note: '日本服数据，图中随语言变化的文字以占位条示意。',
    text: '发送 {command} 的结果示例（日本服），图中随语言变化的文字以占位条示意。',
  },
  'zh-TW': {
    label: '結果示例',
    note: '日本區資料，圖中隨語言變化的文字以佔位條示意。',
    text: '傳送 {command} 的結果示例（日本區），圖中隨語言變化的文字以佔位條示意。',
  },
  'en-US': {
    label: 'Example result',
    note: 'Japan Server data. Language-dependent text is shown as placeholder bars.',
    text: 'Example result of {command} (Japan Server). Language-dependent text is shown as placeholder bars.',
  },
  'ja-JP': {
    label: '結果の例',
    note: '日本版のデータです。言語によって変わる文字はプレースホルダーのバーで示しています。',
    text: '{command} の結果例（日本版）。言語によって変わる文字はプレースホルダーのバーで示しています。',
  },
}

/** 某张演示图在该语言下的指令与 alt（取自上面的演示文案），以及全图与缩略图地址 */
export function findShot(lang: string, key: ShotKey) {
  const copy = COPY[lang] ?? COPY['en-US']
  const { full, showcase } = SHOTS[key]
  const src = shotUrl(full)
  const step = copy.scenes.flatMap((scene) => [scene, scene.then]).find((s) => s?.image.full === src)!
  return {
    command: step.command,
    alt: step.image.alt,
    viewFull: copy.viewFull,
    /** 全图：给 LLM 的 md 与点击放大 */
    src,
    width: full.width,
    height: full.height,
    /** 缩略图：用首页聊天框那张截取顶部的图，比全图小得多，首页看过的还能直接命中缓存 */
    thumb: shotUrl(showcase),
  }
}

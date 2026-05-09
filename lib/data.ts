export interface Case {
  id: string
  title: string
  subtitle: string
  category: 'short-drama' | 'industrial-viz' | 'ai-animation' | 'ar-interactive'
  categoryLabel: string
  image: string
  description: string
  clientNeed: string
  painPoint: string
  goal: string
  process: { title: string; description: string; image?: string }[]
  result: string
  testimonial: string
  metrics: { label: string; value: string }[]
  relatedIds: string[]
}

export interface Service {
  id: string
  icon: string
  title: string
  description: string
  process: string[]
  advantages: string[]
  caseIds: string[]
}

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  category: 'company' | 'industry' | 'project'
  categoryLabel: string
  image: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

export interface TimelineEvent {
  year: string
  title: string
  description: string
}

export interface ValueProp {
  id: string
  icon: string
  title: string
  description: string
}

export const cases: Case[] = [
  {
    id: 'case-1',
    title: '都市奇缘',
    subtitle: '都市情感短剧，全网播放量破亿',
    category: 'short-drama',
    categoryLabel: '短剧影视',
    image: 'https://picsum.photos/seed/case1/1920/1080',
    description: '一部讲述现代都市年轻人爱情与成长的精品短剧，以电影级画面质感赢得观众一致好评。',
    clientNeed: '客户希望打造一部能够引发年轻观众共鸣的都市情感短剧，提升品牌知名度。',
    painPoint: '市场上短剧质量参差不齐，如何在有限预算内实现电影级视觉效果是核心挑战。',
    goal: '制作 24 集精品短剧，全网播放量突破 1 亿，豆瓣评分 8.0+。',
    process: [
      { title: '剧本打磨', description: '邀请资深编剧团队，历时 3 个月打磨剧本，确保情节紧凑、人物立体。' },
      { title: '视觉设计', description: '定制专属色彩LUT，每一帧都经过调色师精心调校，营造独特的都市美学。' },
      { title: '拍摄执行', description: '采用 RED 摄影机搭配电影级镜头组，全程 4K 拍摄，确保画面细节。' },
      { title: '后期制作', description: 'DaVinci Resolve 调色 + 杜比全景声混音，打造沉浸式观影体验。' },
    ],
    result: '上线首周播放量突破 3000 万，全网总播放量 1.2 亿，豆瓣评分 8.3，成为年度口碑短剧。',
    testimonial: '高山远景团队的专业水准令人印象深刻，他们不仅理解我们的需求，更超越了我们的期望。',
    metrics: [
      { label: '全网播放量', value: '1.2亿' },
      { label: '豆瓣评分', value: '8.3' },
      { label: '制作周期', value: '4个月' },
    ],
    relatedIds: ['case-2', 'case-5'],
  },
  {
    id: 'case-2',
    title: '智能制造全景可视化',
    subtitle: '工业 4.0 数字孪生系统',
    category: 'industrial-viz',
    categoryLabel: '工业可视化',
    image: 'https://picsum.photos/seed/case2/1920/1080',
    description: '为大型制造企业打造的数字孪生可视化平台，实时监控产线运行状态。',
    clientNeed: '制造业客户需要一套能够实时监控和分析产线数据的可视化系统。',
    painPoint: '传统监控系统数据分散、界面陈旧，无法直观反映生产全貌。',
    goal: '构建一体化数字孪生平台，实现产线数据 3D 可视化，提升管理效率 30%。',
    process: [
      { title: '需求调研', description: '深入工厂实地考察，梳理数据采集点和展示需求。' },
      { title: '3D 建模', description: '基于 CAD 图纸构建高精度产线 3D 模型，还原真实生产环境。' },
      { title: '数据对接', description: '开发数据采集中间件，实时接入 MES、ERP 等系统数据。' },
      { title: '可视化开发', description: '基于 Three.js 开发交互式 3D 可视化界面，支持多端访问。' },
    ],
    result: '系统上线后，设备故障响应时间缩短 50%，管理效率提升 35%，获得客户高度评价。',
    testimonial: '这套可视化系统让我们第一次真正"看见"了整个工厂的运行状态，决策效率大幅提升。',
    metrics: [
      { label: '效率提升', value: '35%' },
      { label: '故障响应', value: '-50%' },
      { label: '数据接入点', value: '2000+' },
    ],
    relatedIds: ['case-1', 'case-3'],
  },
  {
    id: 'case-3',
    title: 'AI 生成艺术短片',
    subtitle: '探索人工智能与创意的边界',
    category: 'ai-animation',
    categoryLabel: 'AI 动画',
    image: 'https://picsum.photos/seed/case3/1920/1080',
    description: '结合 Stable Diffusion、Runway Gen-2 等 AI 工具创作的实验性艺术短片。',
    clientNeed: '艺术机构希望探索 AI 技术在视觉创作中的可能性，举办主题展览。',
    painPoint: 'AI 生成内容风格不统一、时序一致性差，难以形成连贯叙事。',
    goal: '创作一部 5 分钟 AI 艺术短片，在美术馆展出并引发行业讨论。',
    process: [
      { title: '概念设计', description: '与艺术家深度协作，确定视觉风格和叙事框架。' },
      { title: 'AI 训练', description: '基于客户提供的参考图训练 LoRA 模型，确保风格一致性。' },
      { title: '生成与筛选', description: '生成数千张素材，人工筛选并进行局部重绘修正。' },
      { title: '后期合成', description: 'AE 合成 + 人工补帧，确保画面流畅和叙事连贯。' },
    ],
    result: '短片在美术馆展出期间吸引超过 5 万观众，获得多家媒体报道，成为 AI 艺术领域标志性案例。',
    testimonial: '高山远景展现了 AI 与创意的完美融合，这部作品重新定义了我们对机器创造力的认知。',
    metrics: [
      { label: '展出观众', value: '5万+' },
      { label: '媒体曝光', value: '20+' },
      { label: '生成素材', value: '5000+' },
    ],
    relatedIds: ['case-2', 'case-4'],
  },
  {
    id: 'case-4',
    title: 'AR 品牌体验空间',
    subtitle: '沉浸式增强现实营销方案',
    category: 'ar-interactive',
    categoryLabel: 'AR 交互',
    image: 'https://picsum.photos/seed/case4/1920/1080',
    description: '为国际奢侈品牌打造的 AR 互动体验，用户通过手机即可与虚拟产品互动。',
    clientNeed: '奢侈品牌希望在门店和线上同时提供创新的产品体验方式。',
    painPoint: '传统产品展示方式难以传达品牌故事，用户参与度低。',
    goal: '开发 AR 体验应用，提升门店停留时间 40%，线上分享率翻倍。',
    process: [
      { title: '体验设计', description: '设计 5 个核心 AR 互动环节，覆盖产品展示、试用、定制等场景。' },
      { title: '3D 资产', description: '高精度产品建模，还原材质细节，确保 AR 中真实感。' },
      { title: '技术开发', description: '基于 ARKit/ARCore 开发跨平台应用，优化跟踪稳定性。' },
      { title: '落地运营', description: '门店部署 + 线上推广，收集用户反馈持续迭代。' },
    ],
    result: '门店平均停留时间提升 45%，社交媒体分享量增长 120%，带动当月销售额增长 15%。',
    testimonial: 'AR 体验让我们的客户以全新的方式认识品牌，这种创新正是我们需要的。',
    metrics: [
      { label: '停留提升', value: '45%' },
      { label: '分享增长', value: '120%' },
      { label: '销售带动', value: '15%' },
    ],
    relatedIds: ['case-3', 'case-5'],
  },
  {
    id: 'case-5',
    title: '古风悬疑短剧',
    subtitle: '历史与悬疑的完美融合',
    category: 'short-drama',
    categoryLabel: '短剧影视',
    image: 'https://picsum.photos/seed/case5/1920/1080',
    description: '以唐代为背景的悬疑探案短剧，精美的服化道和扣人心弦的剧情。',
    clientNeed: '视频平台希望推出差异化古装内容，吸引历史爱好者。',
    painPoint: '低成本古装剧普遍存在服化道粗糙、剧情拖沓的问题。',
    goal: '打造精品古装悬疑短剧，平台评分 9.0+，完播率 60%+。',
    process: [
      { title: '历史考据', description: '聘请历史顾问，确保服饰、道具、礼仪符合唐代史实。' },
      { title: '场景搭建', description: '实景 + 虚拟场景结合，用 LED 虚拟制片技术降低成本。' },
      { title: '动作设计', description: '专业武术指导设计打斗场面，兼具美感和真实感。' },
      { title: '音效设计', description: '原创古风配乐 + 精细拟音，营造沉浸式历史氛围。' },
    ],
    result: '平台评分 9.2，完播率 68%，成为平台年度最热播古装短剧。',
    testimonial: '制作水准远超预期，每一个细节都体现了团队的匠心精神。',
    metrics: [
      { label: '平台评分', value: '9.2' },
      { label: '完播率', value: '68%' },
      { label: '集均时长', value: '12min' },
    ],
    relatedIds: ['case-1', 'case-4'],
  },
  {
    id: 'case-6',
    title: '智慧城市数据可视化',
    subtitle: '城市运行的数字镜像',
    category: 'industrial-viz',
    categoryLabel: '工业可视化',
    image: 'https://picsum.photos/seed/case6/1920/1080',
    description: '为城市管理部门打造的城市大脑可视化系统，一屏掌握城市脉动。',
    clientNeed: '城市管理部门需要统一的数据可视化平台辅助决策。',
    painPoint: '各部门数据孤岛严重，缺乏统一视角和实时分析能力。',
    goal: '整合 20+ 部门数据，构建城市级可视化指挥平台。',
    process: [
      { title: '数据治理', description: '建立统一数据标准，打通各部门数据接口。' },
      { title: '视觉设计', description: '设计符合指挥调度场景的深色可视化界面。' },
      { title: '大屏开发', description: '适配多种分辨率，支持 8K 超高清大屏展示。' },
      { title: '预警系统', description: 'AI 异常检测 + 多级预警推送，实现主动式管理。' },
    ],
    result: '数据整合效率提升 60%，决策响应时间从小时级缩短至分钟级。',
    testimonial: '这个平台让城市管理有了"上帝视角"，是真正的大数据落地应用。',
    metrics: [
      { label: '整合部门', value: '20+' },
      { label: '数据节点', value: '10万+' },
      { label: '响应提升', value: '60%' },
    ],
    relatedIds: ['case-2', 'case-6'],
  },
]

export const services: Service[] = [
  {
    id: 'short-drama',
    icon: 'Film',
    title: '短剧影视',
    description: '从剧本创作到后期制作的全流程短剧生产服务，以电影级标准打造每一帧画面。',
    process: ['需求沟通', '剧本策划', '拍摄制作', '后期精剪', '发行推广'],
    advantages: ['电影级摄影团队', '4K/8K 全流程制作', '专业调色与音效', '多平台发行资源'],
    caseIds: ['case-1', 'case-5'],
  },
  {
    id: 'industrial-viz',
    icon: 'BarChart3',
    title: '工业可视化',
    description: '数字孪生、数据可视化大屏、3D 交互展示，让复杂数据一目了然。',
    process: ['需求调研', '数据梳理', '视觉设计', '技术开发', '部署运维'],
    advantages: ['Three.js/WebGL 专家', '实时数据对接', '跨平台适配', '7x24 运维支持'],
    caseIds: ['case-2', 'case-6'],
  },
  {
    id: 'ai-animation',
    icon: 'Sparkles',
    title: 'AI 动画',
    description: '融合 Stable Diffusion、Midjourney、Runway 等 AI 工具的创意动画制作服务。',
    process: ['创意构思', '风格训练', '素材生成', '人工精修', '合成输出'],
    advantages: ['自研 AI 工作流', '风格一致性控制', '成本降低 70%', '极速交付能力'],
    caseIds: ['case-3'],
  },
  {
    id: 'ar-interactive',
    icon: 'Glasses',
    title: 'AR 交互',
    description: '基于 ARKit、ARCore 的增强现实应用开发，打造虚实融合的品牌体验。',
    process: ['体验设计', '3D 建模', '技术开发', '测试优化', '上线运营'],
    advantages: ['跨平台 AR 引擎', '厘米级空间定位', '云端内容管理', '数据分析后台'],
    caseIds: ['case-4'],
  },
]

export const newsItems: NewsItem[] = [
  {
    id: 'news-1',
    title: '高山远景完成 A 轮融资，估值过亿',
    excerpt: '本轮融资由知名投资机构领投，资金将用于技术研发和团队扩张。',
    content: '高山远景传媒今日宣布完成 A 轮融资，融资金额数千万元，投后估值过亿。本轮融资由知名文化产业基金领投，多家机构跟投。\n\n公司创始人表示，本轮融资将主要用于三个方面：一是加大 AI 动画和 AR 交互技术的研发投入；二是扩充制作团队，引进更多电影级人才；三是拓展海外市场，将中国的短剧内容推向全球。\n\n截至目前，高山远景已累计制作短剧 50+ 部，工业可视化项目 30+ 个，服务客户涵盖互联网、制造、零售等多个行业。',
    date: '2024-03-15',
    category: 'company',
    categoryLabel: '公司新闻',
    image: 'https://picsum.photos/seed/news1/800/600',
  },
  {
    id: 'news-2',
    title: '短剧行业迎来黄金发展期，市场规模破千亿',
    excerpt: '据行业报告显示，2024 年中国短剧市场规模预计突破 1000 亿元。',
    content: '最新发布的《中国短剧行业发展报告》显示，2024 年短剧市场规模预计将达到 1200 亿元，同比增长 80%。短剧已成为继长视频、短视频之后的第三大视频内容形态。\n\n报告指出，短剧的成功在于其精准满足了用户碎片化时间的娱乐需求，同时为内容创作者提供了更短的变现周期。抖音、快手等平台的短剧播放量持续创新高，头部短剧的付费转化率可达 15%。\n\n行业专家建议，短剧制作方应注重内容质量，避免同质化竞争，在题材创新和制作水准上下功夫，才能实现长期可持续发展。',
    date: '2024-03-10',
    category: 'industry',
    categoryLabel: '行业资讯',
    image: 'https://picsum.photos/seed/news2/800/600',
  },
  {
    id: 'news-3',
    title: '《都市奇缘》荣获年度最佳短剧奖',
    excerpt: '在昨晚举行的网络视听盛典上，《都市奇缘》斩获三项大奖。',
    content: '在 2024 网络视听盛典上，由高山远景制作的短剧《都市奇缘》荣获年度最佳短剧、最佳导演、最佳摄影三项大奖，成为当晚最大赢家。\n\n评委会评价：《都市奇缘》以电影级的制作水准重新定义了短剧的品质天花板，证明了短剧同样可以承载深刻的情感表达和精美的视觉呈现。\n\n该剧自上线以来全网播放量已突破 1.2 亿，豆瓣评分 8.3，成为年度口碑与热度双丰收的短剧标杆作品。',
    date: '2024-02-28',
    category: 'project',
    categoryLabel: '项目进展',
    image: 'https://picsum.photos/seed/news3/800/600',
  },
  {
    id: 'news-4',
    title: '公司签约多位资深电影人，团队实力再升级',
    excerpt: '前 Hollywood 调色师、知名广告导演等重磅加入。',
    content: '高山远景今日宣布，前 Hollywood 资深调色师 Mark Chen、知名广告导演李薇、资深视效总监王磊等重磅人才正式加入团队。\n\nMark Chen 曾参与《星际穿越》《银翼杀手 2049》等好莱坞大片的调色工作，他的加入将大幅提升公司短剧和广告的视觉品质。\n\n创始人表示："优秀的内容需要优秀的人才。我们将持续引进业界顶尖人才，为客户提供更高水准的服务。"',
    date: '2024-02-15',
    category: 'company',
    categoryLabel: '公司新闻',
    image: 'https://picsum.photos/seed/news4/800/600',
  },
  {
    id: 'news-5',
    title: 'AI 动画技术取得突破性进展',
    excerpt: '自研工作流将 AI 动画制作效率提升 3 倍。',
    content: '高山远景技术团队宣布，经过半年的研发攻关，公司自研的 AI 动画工作流取得重大突破，制作效率较传统流程提升 300%，同时画面质量和风格一致性达到商业交付标准。\n\n该技术基于 Stable Diffusion、Runway Gen-2 等开源模型进行深度定制，结合了公司积累的数万张高质量训练素材，形成了独有的风格控制能力。\n\n目前该技术已应用于多个客户项目，获得一致好评。公司计划未来向行业开放部分工具和能力。',
    date: '2024-01-20',
    category: 'project',
    categoryLabel: '项目进展',
    image: 'https://picsum.photos/seed/news5/800/600',
  },
  {
    id: 'news-6',
    title: '工业可视化市场持续增长，数字化转型加速',
    excerpt: '预计 2025 年工业可视化市场规模将达到 500 亿元。',
    content: '根据最新市场研究数据，中国工业可视化市场规模在 2024 年达到 350 亿元，预计到 2025 年将突破 500 亿元。数字孪生、数据可视化大屏、3D 交互展示等应用场景需求旺盛。\n\n制造业数字化转型是主要驱动力，越来越多的企业意识到可视化技术在生产管理、设备监控、培训演练等方面的价值。\n\n高山远景作为工业可视化领域的领先服务商，已累计服务制造企业 50+ 家，项目覆盖汽车、电子、能源等多个行业。',
    date: '2024-01-10',
    category: 'industry',
    categoryLabel: '行业资讯',
    image: 'https://picsum.photos/seed/news6/800/600',
  },
]

export const teamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: '陈远明',
    role: '创始人 & CEO',
    bio: '前 Apple 视觉设计团队资深成员，12 年数字视觉领域经验，主导过多个亿级项目视觉体系设计。',
    image: 'https://picsum.photos/seed/team1/400/400',
  },
  {
    id: 'team-2',
    name: '林雨桐',
    role: '艺术总监',
    bio: '北京电影学院硕士，资深影视美术指导，参与过多部院线电影的美术设计工作。',
    image: 'https://picsum.photos/seed/team2/400/400',
  },
  {
    id: 'team-3',
    name: '张昊天',
    role: '技术总监',
    bio: '前阿里前端架构师，专注于 WebGL、Three.js 和大前端架构，拥有多项可视化技术专利。',
    image: 'https://picsum.photos/seed/team3/400/400',
  },
  {
    id: 'team-4',
    name: '王思琪',
    role: 'AI 实验室负责人',
    bio: '清华大学计算机博士，专注于生成式 AI 和计算机视觉，在 CVPR、ICCV 发表多篇论文。',
    image: 'https://picsum.photos/seed/team4/400/400',
  },
  {
    id: 'team-5',
    name: '刘子涵',
    role: '制作总监',
    bio: '前央视纪录片导演，20 年影视制作经验，作品曾获金鸡奖、白玉兰奖等多个奖项。',
    image: 'https://picsum.photos/seed/team5/400/400',
  },
  {
    id: 'team-6',
    name: '赵雪莹',
    role: 'AR 交互负责人',
    bio: '前 Magic Leap 交互设计师，专注于空间计算和增强现实体验设计，拥有多项国际设计大奖。',
    image: 'https://picsum.photos/seed/team6/400/400',
  },
]

export const timelineEvents: TimelineEvent[] = [
  { year: '2018', title: '公司成立', description: '高山远景传媒在北京成立，专注于高端影视制作。' },
  { year: '2019', title: '首支作品获奖', description: '制作的首部品牌广告片获得金投赏金奖。' },
  { year: '2020', title: '拓展可视化业务', description: '组建工业可视化团队，进入数字孪生领域。' },
  { year: '2021', title: 'AI 实验室成立', description: '成立 AI 动画实验室，探索生成式 AI 在创意领域的应用。' },
  { year: '2022', title: 'AR 业务线启动', description: '推出 AR 交互解决方案，服务多家国际品牌。' },
  { year: '2023', title: '短剧业务爆发', description: '制作的多部短剧全网播放量破亿，成为公司核心业务。' },
  { year: '2024', title: 'A 轮融资', description: '完成 A 轮融资，估值过亿，进入快速发展新阶段。' },
]

export const values: ValueProp[] = [
  {
    id: 'value-1',
    icon: 'Eye',
    title: '极致视觉',
    description: '每一帧画面都追求电影级品质，用视觉语言打动人心。',
  },
  {
    id: 'value-2',
    icon: 'Lightbulb',
    title: '创新驱动',
    description: '持续探索 AI、AR 等前沿技术，为客户创造差异化价值。',
  },
  {
    id: 'value-3',
    icon: 'Users',
    title: '团队协作',
    description: '导演、设计师、工程师紧密协作，确保创意完美落地。',
  },
  {
    id: 'value-4',
    icon: 'Target',
    title: '结果导向',
    description: '不仅交付作品，更关注作品为客户带来的实际商业价值。',
  },
]

export const partners = [
  'Apple', '华为', '腾讯', '阿里', '字节跳动', '小米', '蔚来', '大疆',
]

export const navLinks = [
  { href: '/', label: '首页' },
  { href: '/#cases', label: '案例展示' },
  { href: '/#services', label: '业务范围' },
  { href: '/#about', label: '关于我们' },
  { href: '/#news', label: '新闻动态' },
  { href: '/#contact', label: '联系我们' },
]

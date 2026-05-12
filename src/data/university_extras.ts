// ========== 高校端 扩展功能 模拟数据 ==========

// ---- 排班日历 ----

export interface ScheduleDay {
  date: string;
  dayOfWeek: string;
  volunteers: { id: number; name: string; status: '可派单' | '已排满' | '休假'; taskName?: string; timeSlot?: string }[];
}

export const weeklySchedule: ScheduleDay[] = [
  { date: '2025-05-12', dayOfWeek: '周一', volunteers: [
    { id: 1, name: '王同学', status: '可派单', timeSlot: '14:00-18:00' },
    { id: 2, name: '李同学', status: '已排满', taskName: '科普推文制作', timeSlot: '14:00-17:00' },
    { id: 4, name: '赵同学', status: '可派单', timeSlot: '15:00-19:00' },
  ]},
  { date: '2025-05-13', dayOfWeek: '周二', volunteers: [
    { id: 1, name: '王同学', status: '可派单', timeSlot: '14:00-18:00' },
    { id: 4, name: '赵同学', status: '已排满', taskName: '心理陪伴服务', timeSlot: '15:00-17:00' },
  ]},
  { date: '2025-05-14', dayOfWeek: '周三', volunteers: [
    { id: 1, name: '王同学', status: '可派单', timeSlot: '14:00-18:00' },
    { id: 2, name: '李同学', status: '可派单', timeSlot: '14:00-17:00' },
    { id: 4, name: '赵同学', status: '可派单', timeSlot: '15:00-19:00' },
  ]},
  { date: '2025-05-15', dayOfWeek: '周四', volunteers: [
    { id: 4, name: '赵同学', status: '已排满', taskName: '团辅助教', timeSlot: '15:00-17:00' },
  ]},
  { date: '2025-05-16', dayOfWeek: '周五', volunteers: [
    { id: 1, name: '王同学', status: '可派单', timeSlot: '14:00-18:00' },
    { id: 2, name: '李同学', status: '可派单', timeSlot: '14:00-17:00' },
  ]},
];

// ---- 心理陪伴效果评估 ----

export interface CompanionEvaluation {
  id: number;
  volunteerName: string;
  studentAlias: string;
  serviceDate: string;
  studentRating: number;
  studentFeedback: string;
  keyIndicators: {
    feelingHeard: number;    // 被倾听感 1-5
    helpfulness: number;     // 有帮助程度 1-5
    wouldContinue: boolean;  // 是否愿意继续
    moodAfter: '改善' | '不变' | '变差';
  };
  supervisorNote: string;
}

export const companionEvaluations: CompanionEvaluation[] = [
  {
    id: 1, volunteerName: '王同学', studentAlias: '学生A', serviceDate: '2025-05-06',
    studentRating: 4, studentFeedback: '感觉有人听我说，不那么孤单了。希望能继续。',
    keyIndicators: { feelingHeard: 4, helpfulness: 4, wouldContinue: true, moodAfter: '改善' },
    supervisorNote: '学生逐步建立信任，后续可尝试引导参加小组活动',
  },
  {
    id: 2, volunteerName: '赵同学', studentAlias: '学生B', serviceDate: '2025-05-05',
    studentRating: 5, studentFeedback: '姐姐很温柔，让我觉得住校也没那么难。我想继续和她聊。',
    keyIndicators: { feelingHeard: 5, helpfulness: 5, wouldContinue: true, moodAfter: '改善' },
    supervisorNote: '关系建立良好，学生社交退缩有所改善',
  },
  {
    id: 3, volunteerName: '李同学', studentAlias: '学生C', serviceDate: '2025-04-28',
    studentRating: 3, studentFeedback: '聊完好像没什么变化，可能我不太适合这个。',
    keyIndicators: { feelingHeard: 3, helpfulness: 2, wouldContinue: false, moodAfter: '不变' },
    supervisorNote: '学生匹配度待优化，可能需要同龄陪伴或有相似经历志愿者',
  },
  {
    id: 4, volunteerName: '王同学', studentAlias: '学生D', serviceDate: '2025-05-03',
    studentRating: 5, studentFeedback: '每次聊完都觉得自己被理解了，这周没有再一个人在宿舍哭了。',
    keyIndicators: { feelingHeard: 5, helpfulness: 5, wouldContinue: true, moodAfter: '改善' },
    supervisorNote: '效果显著，志愿者陪伴质量高。继续保持。',
  },
];

export interface EvaluationSummary {
  totalEvaluations: number;
  avgRating: number;
  feelingHeardAvg: number;
  helpfulnessAvg: number;
  continueRate: number;
  moodImproveRate: number;
  monthlyTrend: { month: string; avgRating: number; continueRate: number }[];
}

export const evaluationSummary: EvaluationSummary = {
  totalEvaluations: 28,
  avgRating: 4.3,
  feelingHeardAvg: 4.2,
  helpfulnessAvg: 4.1,
  continueRate: 82,
  moodImproveRate: 75,
  monthlyTrend: [
    { month: '3月', avgRating: 3.8, continueRate: 75 },
    { month: '4月', avgRating: 4.1, continueRate: 80 },
    { month: '5月', avgRating: 4.3, continueRate: 82 },
  ],
};

// ---- 科普内容模板库 ----

export interface ContentTemplate {
  id: number;
  title: string;
  category: string;
  format: '短视频脚本' | '图文推文' | '情景漫画' | '心理小贴士' | '情绪卡片';
  targetAudience: '初中生' | '高中生' | '全体学生' | '家长';
  structure: string[];
  sampleText: string;
  tips: string[];
  difficulty: '入门' | '进阶';
}

export const contentTemplates: ContentTemplate[] = [
  {
    id: 1, title: '考试减压模板', category: '学业压力', format: '图文推文', targetAudience: '全体学生',
    structure: ['标题（引起共鸣）', '一个学生考试焦虑的场景（50字）', '3个快速缓解方法（每个100字+插图）', '一句话鼓励收尾'],
    sampleText: '标题示例：《考试前一晚睡不着？这3个方法可以试试》',
    tips: ['使用第二人称"你"，减少说教感', '每个方法配一个简单步骤', '结尾强调"你不是一个人"'],
    difficulty: '入门',
  },
  {
    id: 2, title: '人际沟通卡片模板', category: '人际关系', format: '情绪卡片', targetAudience: '初中生',
    structure: ['卡片正面：一句话困境', '卡片反面：3个可尝试的回应方式', '底部小字：一句话鼓励'],
    sampleText: '正面："我想拒绝同学，但又怕伤感情" / 反面：尝试说"我这次可能帮不上，但下次可以"、先肯定再拒绝、提出替代方案',
    tips: ['用初中生熟悉的场景', '回应方式要具体可操作', '避免复杂的心理学名词'],
    difficulty: '入门',
  },
  {
    id: 3, title: '情绪管理短视频模板', category: '情绪管理', format: '短视频脚本', targetAudience: '全体学生',
    structure: ['0-5秒：提问引发共鸣', '5-25秒：核心方法演示', '25-55秒：3个步骤详解', '55-60秒：一句话总结+行动号召'],
    sampleText: '开场白："焦虑来的时候，是不是感觉心都要跳出来了？试试这个——4-6呼吸法。"',
    tips: ['前5秒决定是否继续看，必须快速抓人', '用动画/手绘而非真人出镜（更友好）', '每个视频只讲一个方法'],
    difficulty: '进阶',
  },
  {
    id: 4, title: '自我接纳小贴士模板', category: '自我成长', format: '心理小贴士', targetAudience: '高中生',
    structure: ['一句金句开头', '一个常见自我批评的例子', '换一个角度看这件事', '一个小行动建议'],
    sampleText: '金句："你不需要完美，你只需要真实。" / 例子：总觉得别人比自己优秀 / 换角度：每个人都有自己的节奏 / 行动：今天写下一件自己做得不错的事',
    tips: ['避免说教，用"可以"代替"应该"', '鼓励小行动而非大改变', '配温暖的插画'],
    difficulty: '入门',
  },
  {
    id: 5, title: '家长沟通指南模板', category: '亲子沟通', format: '图文推文', targetAudience: '家长',
    structure: ['家长常见困惑（共情开头）',
     '一个常见误区和后果', '建议的说法（具体话术）', '一条关键原则'],
    sampleText: '困惑：孩子不愿说话怎么办？/ 误区："你为什么不说话？"会让孩子更防御 / 建议说："我知道你可能不想聊，我就在旁边，想说话的时候随时找我。"',
    tips: ['用"我们"而不是"你"', '给出可直接使用的话术', '强调"不批评、不强迫"'],
    difficulty: '入门',
  },
];

export interface TemplateUsageRecord {
  id: number;
  templateName: string;
  contentTitle: string;
  author: string;
  createdAt: string;
  status: '撰写中' | '待审核' | '已发布';
  views: number;
}

export const templateUsageRecords: TemplateUsageRecord[] = [
  { id: 1, templateName: '情绪管理短视频模板', contentTitle: '焦虑来的时候怎么办', author: '李同学', createdAt: '2025-05-06', status: '已发布', views: 320 },
  { id: 2, templateName: '人际沟通卡片模板', contentTitle: '怎么拒绝别人又不伤关系', author: '王同学', createdAt: '2025-05-04', status: '已发布', views: 245 },
  { id: 3, templateName: '考试减压模板', contentTitle: '考试前一周的减压指南', author: '李同学', createdAt: '2025-05-08', status: '待审核', views: 0 },
];

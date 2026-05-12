// ========== 高校端 模拟数据 ==========

export interface VolunteerProfile {
  id: number;
  name: string;
  major: string;
  grade: string;
  status: '可派单' | '培训中' | '休假' | '已退出';
  completedHours: number;
  totalHours: number;
  rating: number;
  strengths: string[];
  availableTime: string;
  completedTrainings: string[];
  passedExam: boolean;
}

export const volunteers: VolunteerProfile[] = [
  {
    id: 1, name: '王同学', major: '应用心理学', grade: '大三',
    status: '可派单', completedHours: 45, totalHours: 120, rating: 4.8,
    strengths: ['情绪支持', '活动带领', '心理科普'],
    availableTime: '周一至周五 14:00-18:00',
    completedTrainings: ['未成年人保护伦理', '保密原则', '积极倾听', '危机信号识别'],
    passedExam: true,
  },
  {
    id: 2, name: '李同学', major: '心理学', grade: '大二',
    status: '可派单', completedHours: 28, totalHours: 80, rating: 4.5,
    strengths: ['心理科普写作', '问卷整理', '活动协助'],
    availableTime: '周三、周五 14:00-17:00',
    completedTrainings: ['未成年人保护伦理', '保密原则', '积极倾听'],
    passedExam: true,
  },
  {
    id: 3, name: '张同学', major: '应用心理学', grade: '大三',
    status: '培训中', completedHours: 12, totalHours: 60, rating: 0,
    strengths: ['团体协助', '陪伴支持'],
    availableTime: '周二、周四 14:00-17:00',
    completedTrainings: ['未成年人保护伦理'],
    passedExam: false,
  },
  {
    id: 4, name: '赵同学', major: '教育学', grade: '大四',
    status: '可派单', completedHours: 72, totalHours: 150, rating: 4.9,
    strengths: ['学业辅导', '成长陪伴', '团体带领'],
    availableTime: '周一至周四 15:00-19:00',
    completedTrainings: ['未成年人保护伦理', '保密原则', '积极倾听', '危机信号识别', '活动带领规范'],
    passedExam: true,
  },
];

export interface TrainingCourseItem {
  id: number;
  title: string;
  category: '伦理与边界' | '沟通技能' | '危机识别' | '活动带领' | '心理科普';
  duration: string;
  status: '必修' | '选修';
  completedCount: number;
  totalCount: number;
  chapters: { id: number; title: string; content: string }[];
}

export const trainingCourses: TrainingCourseItem[] = [
  {
    id: 1, title: '未成年人保护与服务伦理', category: '伦理与边界', duration: '60分钟', status: '必修',
    completedCount: 35, totalCount: 40,
    chapters: [
      { id: 1, title: '未成年人保护法要点', content: '了解未成年人保护相关法律法规，明确志愿服务中的法律责任。' },
      { id: 2, title: '服务伦理边界', content: '心理陪伴的边界：可以做和不能做的事。不进行诊断、不提供咨询、不承诺保密高危信息。' },
      { id: 3, title: '案例讨论', content: '通过真实案例讨论伦理困境和边界判断。' },
    ],
  },
  {
    id: 2, title: '保密原则与保密例外', category: '伦理与边界', duration: '45分钟', status: '必修',
    completedCount: 32, totalCount: 40,
    chapters: [
      { id: 1, title: '保密的重要性', content: '为什么保密是心理服务的基础。' },
      { id: 2, title: '保密例外情境', content: '什么情况下必须打破保密：自伤、自杀、伤害他人、被伤害风险。' },
      { id: 3, title: '如何告知学生', content: '在陪伴开始时用温和的方式让学生了解保密和例外。' },
    ],
  },
  {
    id: 3, title: '心理陪伴边界与技能', category: '沟通技能', duration: '50分钟', status: '必修',
    completedCount: 30, totalCount: 40,
    chapters: [
      { id: 1, title: '积极倾听技巧', content: '如何做到不打断、不评判、不急于给建议的倾听。' },
      { id: 2, title: '共情回应', content: '学习反映情感、验证感受、总结澄清等基本回应技巧。' },
      { id: 3, title: '陪伴边界', content: '陪伴不是咨询，不是交友。志愿者如何在保持温暖的同时守住专业边界。' },
    ],
  },
  {
    id: 4, title: '青少年心理困扰识别', category: '危机识别', duration: '40分钟', status: '必修',
    completedCount: 28, totalCount: 40,
    chapters: [
      { id: 1, title: '常见心理困扰', content: '了解焦虑、抑郁、学业压力、人际困扰、亲子冲突等常见问题的表现。' },
      { id: 2, title: '危机信号识别', content: '识别自伤、自杀意念、严重情绪崩溃、被欺凌等危险信号。' },
      { id: 3, title: '发现危机怎么办', content: '立即上报心理老师，不自行处理，不承诺保密。' },
    ],
  },
  {
    id: 5, title: '心理活动带领规范', category: '活动带领', duration: '45分钟', status: '选修',
    completedCount: 18, totalCount: 40,
    chapters: [
      { id: 1, title: '活动准备', content: '了解活动目的、流程、材料和注意事项。' },
      { id: 2, title: '现场角色', content: '志愿者的角色边界：协助签到、分组、材料发放、秩序维护，不独立带领治疗性团体。' },
      { id: 3, title: '观察与反馈', content: '如何在活动中观察学生参与情况，记录非敏感信息。' },
    ],
  },
];

export interface ServiceTaskItem {
  id: number;
  title: string;
  type: '心理科普内容制作' | '心理活动协助' | '团体辅导助教' | '心理陪伴服务' | '问卷反馈整理' | '家长课堂材料协助' | '社区心理活动支持';
  target: string;
  date: string;
  location: string;
  requiredVolunteers: number;
  assignedVolunteers: number;
  status: '招募中' | '已满' | '进行中' | '已完成';
  description: string;
  boundary: string;
  supervisor: string;
}

export const serviceTasks: ServiceTaskItem[] = [
  {
    id: 1, title: '考试减压团辅助教', type: '团体辅导助教',
    target: '高二年级学生', date: '2025-05-15', location: '延庆一中心理活动室',
    requiredVolunteers: 2, assignedVolunteers: 1, status: '招募中',
    description: '协助心理老师带领考试减压团体辅导，负责签到、分组、材料发放和活动观察。',
    boundary: '志愿者不独立带领团体，不处理学生个体心理问题。所有学生敏感表达需上报心理老师。',
    supervisor: '张老师（学校心理老师）',
  },
  {
    id: 2, title: '心理科普推文制作', type: '心理科普内容制作',
    target: '全校学生', date: '2025-05-20', location: '线上',
    requiredVolunteers: 3, assignedVolunteers: 2, status: '招募中',
    description: '制作"考前减压"主题的心理科普推文和60秒短视频，内容需经指导教师审核。',
    boundary: '所有内容需经高校指导教师或学校心理老师审核后发布。',
    supervisor: '刘老师（高校指导教师）',
  },
  {
    id: 3, title: '心理陪伴服务', type: '心理陪伴服务',
    target: '低风险学生', date: '长期', location: '线上/学校咨询室',
    requiredVolunteers: 4, assignedVolunteers: 3, status: '进行中',
    description: '为低风险学生提供固定时段的线上或线下心理陪伴，包括倾听、鼓励和资源引导。',
    boundary: '仅面向低风险学生。志愿者不进行心理诊断和咨询。如出现高危表达立即上报。',
    supervisor: '张老师（学校心理老师）+ 刘老师（高校指导教师）',
  },
  {
    id: 4, title: '心理健康月活动协助', type: '心理活动协助',
    target: '延庆一中全校', date: '2025-05-25', location: '延庆一中操场',
    requiredVolunteers: 6, assignedVolunteers: 4, status: '招募中',
    description: '协助心理健康月游园活动，负责各展位材料发放、小游戏带领和活动签到。',
    boundary: '志愿者在活动框架内工作，不超出活动范围的个体心理支持。',
    supervisor: '张老师（学校心理老师）',
  },
  {
    id: 5, title: '活动反馈问卷整理', type: '问卷反馈整理',
    target: '延庆一中全校', date: '2025-05-30', location: '线上',
    requiredVolunteers: 2, assignedVolunteers: 0, status: '招募中',
    description: '整理心理健康月活动后的满意度问卷和学生需求调查，统计数据和撰写摘要。',
    boundary: '志愿者仅接触脱敏后的统计数据，不接触学生个人心理档案。',
    supervisor: '刘老师（高校指导教师）',
  },
];

export interface CompanionRecord {
  id: number;
  volunteerName: string;
  studentAlias: string;
  date: string;
  duration: number;
  topic: string;
  studentExpression: string;
  supportMethod: string;
  riskFlagged: boolean;
  recommendToTeacher: boolean;
  needContinue: boolean;
  volunteerReflection: string;
  supervisorFeedback: string;
}

export const companionRecords: CompanionRecord[] = [
  {
    id: 1, volunteerName: '王同学', studentAlias: '学生A',
    date: '2025-05-06', duration: 30, topic: '学习压力与自我怀疑',
    studentExpression: '最近总觉得学不进去，看到别人都在进步自己却很焦虑。父母期望很高，但我不想让他们失望。',
    supportMethod: '倾听和共情，帮助学生梳理压力来源，引导其识别已有进步和可用资源。推荐了平台内的考试减压微课程。',
    riskFlagged: false, recommendToTeacher: false, needContinue: true,
    volunteerReflection: '学生有较强的自我觉察，需要更多鼓励和具体的学习计划支持。下次可以尝试行为激活。',
    supervisorFeedback: '处理得当。注意不要变成学业辅导，聚焦情绪支持。可尝试引导学生设置小目标。',
  },
  {
    id: 2, volunteerName: '赵同学', studentAlias: '学生B',
    date: '2025-05-05', duration: 25, topic: '孤独感与住校适应',
    studentExpression: '住校后感觉很孤独，同学们都有小圈子，我很难融进去。有时候一个人在宿舍哭。',
    supportMethod: '倾听，正常化住校适应期的困难，鼓励学生参加一次心理活动作为小目标。',
    riskFlagged: false, recommendToTeacher: false, needContinue: true,
    volunteerReflection: '学生的孤独感比较突出，但暂无明显危机。建议后续引导参与团体活动。',
    supervisorFeedback: '可以继续陪伴，同时关注学生是否有社交退缩加重。建议下次询问饮食和睡眠情况。',
  },
];

export interface ContentTask {
  id: number;
  title: string;
  type: '短视频' | '图文推文' | '情景漫画' | '心理小贴士' | '情绪卡片';
  assignedTo: string;
  deadline: string;
  status: '撰写中' | '待审核' | '已发布';
  preview: string;
  targetAudience: string;
}

export const contentItems: ContentTask[] = [
  {
    id: 1, title: '焦虑来的时候怎么办', type: '短视频', assignedTo: '李同学',
    deadline: '2025-05-12', status: '撰写中',
    preview: '用60秒动画介绍3种快速缓解焦虑的方法：4-6呼吸法、5-4-3-2-1稳定练习、情绪暂停按钮。',
    targetAudience: '初高中学生',
  },
  {
    id: 2, title: '怎么拒绝别人又不伤关系', type: '图文推文', assignedTo: '王同学',
    deadline: '2025-05-10', status: '待审核',
    preview: '介绍温和拒绝的三步法：先共情对方的请求，再表达自己的困难，最后提出替代方案。配4格情景漫画。',
    targetAudience: '初中生',
  },
  {
    id: 3, title: '睡前大脑停不下来怎么办', type: '心理小贴士', assignedTo: '李同学',
    deadline: '2025-05-08', status: '已发布',
    preview: '5条实用的睡前放松建议：写下烦恼清单、渐进式肌肉放松、4-6呼吸法、白噪音、30分钟不看屏幕。',
    targetAudience: '全体学生',
  },
];

export interface GrowthRecord {
  id: number;
  volunteerName: string;
  completedTasks: number;
  serviceHours: number;
  servedStudents: number;
  badges: { name: string; icon: string; earned: boolean }[];
  evaluations: { date: string; score: number; comment: string }[];
}

export const growthRecords: GrowthRecord[] = [
  {
    id: 1, volunteerName: '王同学',
    completedTasks: 15, serviceHours: 45, servedStudents: 12,
    badges: [
      { name: '首次服务', icon: 'Award', earned: true },
      { name: '30小时服务', icon: 'Star', earned: true },
      { name: '积极倾听认证', icon: 'Heart', earned: true },
      { name: '心理科普达人', icon: 'BookOpen', earned: true },
      { name: '危机识别先锋', icon: 'Shield', earned: false },
      { name: '100小时服务', icon: 'Trophy', earned: false },
    ],
    evaluations: [
      { date: '2025-04', score: 4.8, comment: '服务态度认真，倾听能力强，能较好处理陪伴边界' },
      { date: '2025-03', score: 4.5, comment: '首次参与服务，学习能力强，需要在活动带领方面继续积累' },
    ],
  },
  {
    id: 2, volunteerName: '赵同学',
    completedTasks: 24, serviceHours: 72, servedStudents: 18,
    badges: [
      { name: '首次服务', icon: 'Award', earned: true },
      { name: '30小时服务', icon: 'Star', earned: true },
      { name: '积极倾听认证', icon: 'Heart', earned: true },
      { name: '心理科普达人', icon: 'BookOpen', earned: true },
      { name: '危机识别先锋', icon: 'Shield', earned: true },
      { name: '100小时服务', icon: 'Trophy', earned: false },
    ],
    evaluations: [
      { date: '2025-04', score: 4.9, comment: '团体带领能力突出，能独立协助心理老师开展活动。督导反馈优秀。' },
    ],
  },
];

export interface SupervisorNote {
  id: number;
  volunteerName: string;
  date: string;
  type: '督导记录' | '考核评价' | '准入审核' | '边界提醒';
  content: string;
  actionRequired: boolean;
}

export const supervisorNotes: SupervisorNote[] = [
  {
    id: 1, volunteerName: '王同学', date: '2025-05-07', type: '督导记录',
    content: '在陪伴过程中展现出良好的共情能力，能准确反映学生情绪。需要注意：不要急于给建议，先充分倾听和确认学生的感受。继续保持。',
    actionRequired: false,
  },
  {
    id: 2, volunteerName: '李同学', date: '2025-05-05', type: '边界提醒',
    content: '提醒：在心理科普内容制作中，所有建议性内容必须引用专业来源或经审核。不要在推文中给出"你应该..."等指令性建议，改用"可以尝试..."等建议性表达。',
    actionRequired: true,
  },
  {
    id: 3, volunteerName: '张同学', date: '2025-05-03', type: '准入审核',
    content: '已完成伦理和保密培训，但危机识别情景测验未通过（案例2中未识别出自杀意念线索）。需重新学习和考核后再进入服务状态。',
    actionRequired: true,
  },
];

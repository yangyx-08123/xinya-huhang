import type { CaseType, CourseChapter, ManualStep, GrassrootsActivity, FollowUpTask } from '../types';

export const dashboardData = {
  totalTasks: 6,
  pendingReferrals: 2,
  keyObservations: 3,
  screeningTasks: 1,
  activities: 2,
  completedTasks: 12,
  pendingFeedback: 4
};

export const initialReportedTasks = [
  { id: 1, patientName: '张三', age: 56, from: '延庆镇卫生院', to: '延庆区精神病医院', reason: '抑郁症加重', status: '待签收', createTime: '2025-01-10 09:00', riskLevel: '高', doctorAdvice: '建议立即随访，密切观察情绪变化', deadline: '2025-01-12' },
  { id: 2, patientName: '李四', age: 32, from: '康庄镇卫生院', to: '延庆区精神病医院', reason: '焦虑症反复', status: '已签收', createTime: '2025-01-09 14:30', riskLevel: '中', doctorAdvice: '定期随访，建议心理疏导', deadline: '2025-01-15' },
  { id: 3, patientName: '王五', age: 45, from: '永宁镇卫生院', to: '延庆区精神病医院', reason: '长期失眠', status: '待签收', createTime: '2025-01-08 10:15', riskLevel: '中', doctorAdvice: '建议调整作息，必要时药物干预', deadline: '2025-01-13' },
  { id: 4, patientName: '赵六', age: 28, from: '八达岭镇卫生院', to: '延庆区精神病医院', reason: '强迫症', status: '已完成', createTime: '2025-01-07 16:45', riskLevel: '低', doctorAdvice: '认知行为治疗', deadline: '2025-01-10' },
  { id: 5, patientName: '孙七', age: 62, from: '旧县镇卫生院', to: '延庆区精神病医院', reason: '老年痴呆', status: '已完成', createTime: '2025-01-06 08:30', riskLevel: '高', doctorAdvice: '家属陪伴，药物治疗', deadline: '2025-01-09' }
];

export const initialReportedCases: CaseType[] = [
  { id: 1, name: '张三', age: 56, gender: '男', town: '延庆镇', channel: '社区发现', riskLevel: '高', status: '待评估', reportTime: '2025-01-09 10:30', symptoms: '情绪低落，有自杀倾向' },
  { id: 2, name: '李四', age: 32, gender: '女', town: '康庄镇', channel: '学校上报', riskLevel: '中', status: '已接收', reportTime: '2025-01-08 14:20', symptoms: '焦虑不安，无法入睡' },
  { id: 3, name: '王五', age: 45, gender: '男', town: '永宁镇', channel: '卫生院转诊', riskLevel: '中', status: '处理中', reportTime: '2025-01-07 09:15', symptoms: '长期失眠，情绪波动' }
];

export const initialPendingActivities: GrassrootsActivity[] = [
  { id: 1, name: '社区心理讲座', type: '社区活动', date: '2025-01-15', status: '待审批', location: '延庆镇社区服务中心', organizer: '延庆镇卫生院', targetGroup: '社区居民', purpose: '普及心理健康知识' },
  { id: 2, name: '学校心理健康宣教', type: '学校活动', date: '2025-01-20', status: '已审批', location: '康庄中学', organizer: '康庄镇卫生院', targetGroup: '中小学生', purpose: '帮助学生识别情绪问题' },
  { id: 3, name: '老年情绪关怀活动', type: '社区活动', date: '2025-01-25', status: '待审批', location: '永宁镇敬老院', organizer: '永宁镇卫生院', targetGroup: '老年人', purpose: '关怀老年心理健康' }
];

export const screeningTasks = [
  { id: 1, name: '延庆镇重点人群筛查', targetPopulation: '65岁以上老年人', total: 500, completed: 320, riskCount: 45, highRiskCount: 12, progress: 64, status: '进行中' },
  { id: 2, name: '康庄镇学生心理健康筛查', targetPopulation: '中小学生', total: 1200, completed: 1200, riskCount: 89, highRiskCount: 23, progress: 100, status: '已完成' },
  { id: 3, name: '永宁镇产后抑郁筛查', targetPopulation: '产后女性', total: 200, completed: 150, riskCount: 32, highRiskCount: 8, progress: 75, status: '进行中' }
];

export const followUpTasks: FollowUpTask[] = [
  { id: 1, patientName: '张三', age: 56, address: '延庆镇杏花村123号', riskLevel: '高', type: '上门随访', status: '待执行', keyObservations: ['情绪低落', '有自杀倾向'], lastVisit: '2025-01-05' },
  { id: 2, patientName: '李四', age: 32, address: '康庄镇新农村45号', riskLevel: '中', type: '电话随访', status: '已完成', keyObservations: ['焦虑不安', '失眠'], lastVisit: '2025-01-08' },
  { id: 3, patientName: '王五', age: 45, address: '永宁镇古城村67号', riskLevel: '中', type: '上门随访', status: '待执行', keyObservations: ['长期失眠', '情绪波动'], lastVisit: '2025-01-03' }
];

export const trainingCourses = [
  { id: 1, name: '常见心理问题识别', progress: 100, status: '已完成', duration: '2小时' },
  { id: 2, name: '危机信号观察要点', progress: 60, status: '学习中', duration: '1.5小时' },
  { id: 3, name: '标准上报流程', progress: 0, status: '未开始', duration: '1小时' },
  { id: 4, name: '沟通话术提示', progress: 0, status: '未开始', duration: '1.5小时' }
];

export const courseChapters: CourseChapter[] = [
  {
    id: 1,
    title: '第一章：常见心理问题识别基础',
    content: '在基层工作中，我们需要学会识别常见的心理问题表现。以下内容将帮助您掌握基本的观察要点。',
    duration: '15分钟',
    keyPoints: ['情绪低落超过2周需关注', '睡眠问题常是心理问题的早期信号', '社交退缩可能是抑郁表现', '情绪波动大需注意双相可能'],
    examples: [
      { title: '案例一：张先生的失眠', desc: '张先生，45岁，失眠3个月，伴有情绪低落，经评估后转介至延庆区精神病医院确诊为抑郁症。' },
      { title: '案例二：学生的焦虑', desc: '王某，女，17岁，学生，因升学压力出现失眠、紧张、注意力不集中，经心理疏导后好转。' }
    ]
  },
  {
    id: 2,
    title: '第二章：危机信号的观察要点',
    content: '危机信号是指可能预示自伤自杀或伤害他人风险的表现。及时识别危机信号至关重要。',
    duration: '20分钟',
    keyPoints: ['言语信号：直接/间接表达寻死念头', '行为信号：突然行为改变、赠送财物', '情绪信号：绝望感、无价值感', '生理信号：失眠、食欲改变'],
    examples: [
      { title: '危机信号识别', desc: '李阿姨，58岁，近期反复说"活着没意思"，将贵重物品送人，夜间失眠自言自语，经及时上报并干预，避免了悲剧发生。' }
    ]
  },
  {
    id: 3,
    title: '第三章：与家属沟通的注意事项',
    content: '与患者家属沟通需要技巧，既要获取必要信息，又要避免引起家属抵触情绪。',
    duration: '10分钟',
    keyPoints: ['保持中立，不给家属压力', '用开放式问题引导叙述', '注意保护患者隐私', '记录关键信息但不承诺结果'],
    examples: [
      { title: '沟通技巧示范', desc: '开场白："请您详细说说最近的情况，我们可以一起想办法。"避免："你怎么不早点带他来看病？"' }
    ]
  },
  {
    id: 4,
    title: '第四章：转介判断基础与流程',
    content: '了解什么情况需要转介，以及如何正确进行转介操作。',
    duration: '15分钟',
    keyPoints: ['高风险个案需立即转介', '基层无法处理的精神科问题', '家属要求或有伤害他人风险', '转介流程：评估→填表→联系→跟踪'],
    examples: [
      { title: '正确转介案例', desc: '王大爷，72岁，有自杀未遂史，近期拒绝进食，基层评估后立即启动转介流程，2小时内完成转介。' }
    ]
  }
];

export interface ManualItem {
  id: number;
  title: string;
  desc: string;
  steps?: ManualStep[];
  tips?: string[];
  examples?: { title: string; desc: string }[];
}

export const manualItems: ManualItem[] = [
  { id: 1, title: '个案上报流程', desc: '了解如何正确填写个案上报表', steps: [
      { step: 1, title: '发现异常情况', desc: '在日常工作中注意观察居民的情绪、行为变化。如发现持续情绪低落、行为异常、失眠焦虑等情况。', caution: '不要急于下结论，先观察记录' },
      { step: 2, title: '初步评估风险', desc: '根据观察到的表现，初步判断风险等级：高风险（有自伤自杀倾向）、中风险（需要关注）、低风险（暂无需紧急干预）。', caution: '非专业人员不做诊断，只做观察记录' },
      { step: 3, title: '收集基本信息', desc: '了解当事人的基本信息：姓名、年龄、性别、住址、联系方式，以及异常表现的具体描述。' },
      { step: 4, title: '填写上报表', desc: '登录基层协同系统，进入"基层个案上报"模块，填写完整的个案上报表。' },
      { step: 5, title: '提交并跟踪', desc: '提交上报表后，专业团队将在24小时内进行评估。您可以在"已上报记录"中查看处理状态。' }
    ],
    tips: ['信息越详细，评估越准确', '如实描述观察到的表现，不要加入主观判断', '留下有效的联系方式方便后续跟进'],
    examples: [
      { title: '正确上报示例', desc: '张三，男，45岁，近两周情绪持续低落，睡眠差（每晚睡3-4小时），近期有失眠和食欲下降，曾在家人面前说"活着没意思"。建议高风险关注。' },
      { title: '信息不全示例', desc: '王五，男，48岁，精神状态不好。这个描述太简单，缺少具体表现、时间、严重程度等信息。' }
    ]
  },
  { id: 2, title: '转介任务处理', desc: '签收、转派、反馈操作指南', steps: [
      { step: 1, title: '查看转介任务', desc: '在"转介协同与处置反馈"模块中查看待签收的转介任务，了解患者基本信息和转介原因。' },
      { step: 2, title: '签收任务', desc: '确认接收转介任务，填写签收意见，系统将通知医生端任务已接收。' },
      { step: 3, title: '执行处置', desc: '根据任务要求执行相应处置：联系家属、上门随访、协调社区资源、填写处置记录等。' },
      { step: 4, title: '反馈结果', desc: '完成处置后，填写处置反馈，包括处置过程、结果、下一步建议等，提交给医生端。' }
    ],
    tips: ['签收后应在规定时间内完成处置', '高风险任务需优先处理', '保持与医生端的沟通'],
    examples: [
      { title: '签收反馈示例', desc: '已签收任务，已联系患者家属，家属反映患者近期拒绝服药，计划明天上门随访评估。' }
    ]
  },
  { id: 3, title: '筛查执行规范', desc: '重点人群筛查操作标准', steps: [
      { step: 1, title: '接收筛查任务', desc: '在"协同筛查与重点人群摸排"模块查看分配的筛查任务，了解目标人群和完成时限。' },
      { step: 2, title: '制定筛查计划', desc: '根据任务要求和辖区实际情况，制定合理的筛查计划，安排时间和人员。' },
      { step: 3, title: '执行筛查', desc: '使用标准化筛查量表（如PHQ-9、GAD-7等）对目标人群进行评估，记录筛查结果。' },
      { step: 4, title: '汇总上报', desc: '完成筛查后，汇总筛查数据，对高风险人群标注并一键上报医生端。' }
    ],
    tips: ['筛查过程注意保护隐私', '高风险人群立即启动上报流程', '确保筛查数据准确无误'],
    examples: [
      { title: '高风险上报示例', desc: '李某，PHQ-9得分18分，提示重度抑郁，伴有自杀观念。已标注为高风险，一键上报至医生端。' }
    ]
  },
  { id: 4, title: '随访记录模板', desc: '各类随访场景记录模板', steps: [
      { step: 1, title: '上门随访', desc: '到患者家中进行面对面随访，观察患者生活环境，了解近期病情变化。' },
      { step: 2, title: '电话随访', desc: '通过电话了解患者情况，适用于行动不便或在外地的患者。' },
      { step: 3, title: '重点观察', desc: '随访时重点观察：情绪状态、睡眠饮食、服药情况、社会功能恢复情况。' },
      { step: 4, title: '记录反馈', desc: '详细记录随访情况，如有异常立即上报，预约下次随访时间。' }
    ],
    tips: ['高风险患者至少每周随访一次', '注意观察自杀风险征兆', '记录要客观真实'],
    examples: [
      { title: '随访记录示例', desc: '患者情绪稳定，睡眠改善（每晚6小时），按时服药，与家人关系良好，社会功能逐步恢复。下次随访时间：一周后。' }
    ]
  }
];

export const feedbackItems = [
  { id: 1, title: '张三随访反馈', type: '随访反馈', deadline: '今日', status: '待提交' },
  { id: 2, title: '李四走访记录', type: '走访记录', deadline: '明日', status: '待提交' },
  { id: 3, title: '王五处置结果', type: '处置反馈', deadline: '1月12日', status: '待提交' },
  { id: 4, title: '康庄中学筛查汇总', type: '筛查反馈', deadline: '1月15日', status: '处理中' }
];

export const highRiskScreeningList = [
  { name: '张三', age: 56, gender: '男', town: '延庆镇', score: 85, level: '高' },
  { name: '孙七', age: 62, gender: '男', town: '旧县镇', score: 78, level: '高' },
  { name: '周八', age: 45, gender: '女', town: '永宁镇', score: 72, level: '高' }
];

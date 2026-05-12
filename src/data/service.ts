// ========== 公共 Props 类型 ==========

export interface ServicePageProps {
  isElderMode: boolean;
  setCurrentPage: (page: string) => void;
  toggleElderMode: () => void;
}

export interface ServiceHomePageProps extends ServicePageProps {
  isSearching: boolean;
  setIsSearching: (v: boolean) => void;
  searchText: string;
  setSearchText: (v: string) => void;
}

// ========== 首页数据 ==========

// 模拟轮播图数据
export interface BannerItem {
  id: number;
  title: string;
  image: string;
  link: string;
}

export const bannerData: BannerItem[] = [
  {
    id: 1,
    title: '心理健康筛查',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mental%20health%20screening%20banner%20for%20hospital%20app&image_size=landscape_16_9',
    link: 'screening'
  },
  {
    id: 2,
    title: '心理咨询服务',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=psychological%20counseling%20service%20banner&image_size=landscape_16_9',
    link: 'counseling'
  },
  {
    id: 3,
    title: '家属支持计划',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=family%20support%20program%20banner&image_size=landscape_16_9',
    link: 'family'
  }
];

// 身份快捷入口图标名称映射（组件渲染时动态创建图标）
export interface IdentityEntry {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const identityEntries: IdentityEntry[] = [
  { id: 'student', name: '我是学生', icon: 'BookOpen', color: 'bg-blue-50/80 text-blue-600' },
  { id: 'parent', name: '我是家长', icon: 'User', color: 'bg-green-50/80 text-green-600' },
  { id: 'elderly', name: '我是老年人', icon: 'Clock', color: 'bg-amber-50/80 text-amber-600' },
  { id: 'family', name: '我是家属', icon: 'Heart', color: 'bg-rose-50/80 text-rose-600' },
  { id: 'help', name: '我需要帮助', icon: 'AlertCircle', color: 'bg-purple-50/80 text-purple-600' }
];

// 核心功能入口图标名称映射
export interface CoreFunction {
  id: string;
  name: string;
  icon: string;
  desc: string;
  color: string;
}

export const coreFunctions: CoreFunction[] = [
  { id: 'science', name: '心理科普', icon: 'BookOpen', desc: '了解心理健康知识', color: 'bg-teal-50/80' },
  { id: 'screening', name: '自助筛查', icon: 'Heart', desc: '评估心理状态', color: 'bg-blue-50/80' },
  { id: 'help', name: '一键求助', icon: 'Phone', desc: '紧急心理支持', color: 'bg-orange-50/80' },
  { id: 'appointment', name: '服务预约', icon: 'Calendar', desc: '预约心理咨询', color: 'bg-green-50/80' },
  { id: 'family', name: '家属代办', icon: 'User', desc: '为家人代办服务', color: 'bg-purple-50/80' },
  { id: 'followup', name: '随访提醒', icon: 'Clock', desc: '复诊与随访管理', color: 'bg-amber-50/80' },
  { id: 'checkin', name: '情绪打卡', icon: 'Star', desc: '记录每日情绪', color: 'bg-indigo-50/80' },
  { id: 'activity', name: '活动报名', icon: 'Gift', desc: '参与心理健康活动', color: 'bg-rose-50/80' },
  { id: 'my', name: '我的服务', icon: 'User', desc: '查看服务记录', color: 'bg-slate-50/80' }
];

// 重点人群专区
export interface KeyGroup {
  id: string;
  name: string;
  image: string;
}

export const keyGroups: KeyGroup[] = [
  { id: 'youth', name: '青少年支持', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=adolescent%20mental%20health%20support&image_size=square' },
  { id: 'family', name: '家庭/家长支持', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=family%20support%20services&image_size=square' },
  { id: 'elderly', name: '老年关怀', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elderly%20mental%20health%20care&image_size=square' },
  { id: 'high-risk', name: '高风险支持', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mental%20health%20crisis%20support&image_size=square' },
  { id: 'professional', name: '职业压力支持', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20stress%20management&image_size=square' },
  { id: 'special', name: '特殊支持', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=special%20needs%20mental%20health%20support&image_size=square' }
];

// 专题服务包图标名称映射
export interface ServicePackage {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
}

export const servicePackages: ServicePackage[] = [
  { id: 'sleep', name: '睡眠调节', desc: '改善睡眠质量', icon: 'Clock', color: 'bg-blue-50/80' },
  { id: 'stress', name: '压力管理', desc: '缓解生活压力', icon: 'Heart', color: 'bg-green-50/80' },
  { id: 'emotion', name: '情绪管理', desc: '调节负面情绪', icon: 'Star', color: 'bg-amber-50/80' },
  { id: 'communication', name: '亲子沟通', desc: '改善家庭关系', icon: 'MessageSquare', color: 'bg-purple-50/80' }
];

// 重点人群专区颜色映射
export const keyGroupColors: Record<string, string> = {
  youth: 'bg-blue-50/80',
  family: 'bg-green-50/80',
  elderly: 'bg-purple-50/80',
  'high-risk': 'bg-rose-50/80',
  professional: 'bg-orange-50/80',
  special: 'bg-indigo-50/80'
};

export const keyGroupIconColors: Record<string, string> = {
  youth: 'text-blue-500',
  family: 'text-green-500',
  elderly: 'text-purple-500',
  'high-risk': 'text-rose-500',
  professional: 'text-orange-500',
  special: 'text-indigo-500'
};

// ========== 筛查页面数据 ==========

export interface ScreeningType {
  id: string;
  name: string;
  desc: string;
}

export const screeningTypes: ScreeningType[] = [
  { id: 'emotion', name: '情绪状态', desc: '评估近期情绪变化' },
  { id: 'sleep', name: '睡眠状况', desc: '了解睡眠质量' },
  { id: 'stress', name: '压力水平', desc: '评估压力程度' },
  { id: 'parent', name: '亲子关系', desc: '改善家庭沟通' },
  { id: 'youth', name: '青少年心理困扰', desc: '关注青少年成长' },
  { id: 'elderly', name: '老年情绪问题', desc: '关爱老年人心理健康' }
];

// 筛查结果默认数据
export const screeningResultData = {
  score: 70,
  level: '良好',
  analysis: '您的情绪状态整体良好，建议继续保持积极的生活态度，定期进行情绪自我监测。'
};

// ========== 快速帮助页面数据 ==========

export interface QuickHelpSelfTest {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
}

export const quickHelpSelfTests: QuickHelpSelfTest[] = [
  { id: 'emotion', name: '情绪筛查', desc: '评估近期情绪', icon: '\u{1F60A}', color: 'bg-blue-50' },
  { id: 'sleep', name: '睡眠筛查', desc: '了解睡眠质量', icon: '\u{1F634}', color: 'bg-purple-50' },
  { id: 'stress', name: '压力筛查', desc: '评估压力水平', icon: '\u{1F4BC}', color: 'bg-green-50' }
];

// ========== 预约页面数据 ==========

export interface AppointmentType {
  id: string;
  name: string;
  desc: string;
}

export const appointmentTypes: AppointmentType[] = [
  { id: 'counseling', name: '心理咨询', desc: '专业心理辅导' },
  { id: 'clinic', name: '专科门诊', desc: '医生面对面咨询' },
  { id: 'activity', name: '社区活动', desc: '心理健康活动' },
  { id: 'family', name: '家属辅导', desc: '家庭支持服务' },
  { id: 'youth', name: '青少年服务', desc: '青少年心理支持' }
];

export interface AppointmentTimeOption {
  value: string;
  label: string;
}

export const appointmentTimeOptions: AppointmentTimeOption[] = [
  { value: '09:00', label: '09:00-10:00' },
  { value: '10:00', label: '10:00-11:00' },
  { value: '14:00', label: '14:00-15:00' },
  { value: '15:00', label: '15:00-16:00' },
  { value: '16:00', label: '16:00-17:00' }
];

// ========== 我的预约数据 ==========

export interface MyAppointmentItem {
  id: number;
  type: string;
  date: string;
  time: string;
  status: string;
}

export const myAppointmentsData: MyAppointmentItem[] = [
  { id: 1, type: '心理咨询', date: '2024-01-20', time: '10:00', status: '已预约' },
  { id: 2, type: '专科门诊', date: '2024-01-15', time: '14:00', status: '已完成' }
];

export interface AppointmentDetail {
  type: string;
  date: string;
  time: string;
  doctor: string;
  location: string;
  status: string;
}

export const appointmentDetailData: Record<string, AppointmentDetail> = {
  '1': { type: '心理咨询', date: '2024-01-20', time: '10:00', doctor: '张医生', location: '心理咨询室', status: '已预约' },
  '2': { type: '专科门诊', date: '2024-01-15', time: '14:00', doctor: '李医生', location: '门诊楼2楼', status: '已完成' }
};

// ========== 筛查记录数据 ==========

export interface MyScreeningItem {
  id: number;
  type: string;
  date: string;
  result: string;
}

export const myScreeningsData: MyScreeningItem[] = [
  { id: 1, type: '情绪状态', date: '2024-01-10', result: '良好' },
  { id: 2, type: '睡眠状况', date: '2024-01-05', result: '一般' }
];

export interface ScreeningDetail {
  type: string;
  date: string;
  score: number;
  result: string;
  advice: string;
}

export const screeningDetailData: Record<string, ScreeningDetail> = {
  '1': { type: '情绪状态', date: '2024-01-10', score: 70, result: '良好', advice: '您的情绪状态整体良好，建议继续保持积极的生活态度，定期进行情绪自我监测。' },
  '2': { type: '睡眠状况', date: '2024-01-05', score: 55, result: '一般', advice: '您的睡眠质量一般，建议保持规律的作息时间，睡前避免使用电子设备，适当进行放松训练。' }
};

// ========== 家属代办数据 ==========

export interface MyFamilyItem {
  id: number;
  type: string;
  date: string;
  status: string;
}

export const myFamilyData: MyFamilyItem[] = [
  { id: 1, type: '预约服务', date: '2024-01-18', status: '处理中' },
  { id: 2, type: '筛查评估', date: '2024-01-15', status: '已完成' }
];

export interface FamilyDetail {
  type: string;
  date: string;
  status: string;
  name: string;
  patient: string;
  relation: string;
  phone: string;
}

export const familyDetailData: Record<string, FamilyDetail> = {
  '1': { type: '预约服务', date: '2024-01-18', status: '处理中', name: '张三', patient: '张大爷', relation: '子女', phone: '138****1234' },
  '2': { type: '筛查评估', date: '2024-01-15', status: '已完成', name: '李四', patient: '李奶奶', relation: '孙女', phone: '139****5678' }
};

// ========== 我的页面菜单 ==========

export interface MyPageMenuItem {
  id: string;
  name: string;
  page: string;
}

export const myPageMenuItems: MyPageMenuItem[] = [
  { id: 'appointments', name: '我的预约', page: 'my-appointments' },
  { id: 'screenings', name: '筛查记录', page: 'my-screenings' },
  { id: 'followups', name: '随访提醒', page: 'followup' },
  { id: 'family', name: '家属代办', page: 'my-family' },
  { id: 'settings', name: '设置', page: 'settings' }
];

// ========== 青少年支持数据 ==========

export interface GroupIssueItem {
  id: string;
  name: string;
  desc: string;
  icon: string;
}

export const youthCommonIssues: GroupIssueItem[] = [
  { id: 'exam', name: '考前焦虑', desc: '考试前紧张不安、失眠', icon: '\u{1F4DD}' },
  { id: 'study', name: '学习效率下降', desc: '注意力不集中、记忆力差', icon: '\u{1F4DA}' },
  { id: 'peer', name: '同伴关系困扰', desc: '被孤立、校园人际压力', icon: '\u{1F46B}' },
  { id: 'family', name: '亲子冲突', desc: '和父母沟通困难、矛盾多', icon: '\u{1F3E0}' },
  { id: 'internet', name: '网络依赖预警', desc: '沉迷网络、影响生活学习', icon: '\u{1F4F1}' },
  { id: 'mood', name: '情绪波动', desc: '时而低落、时而暴躁', icon: '\u{1F3AD}' }
];

// ========== 家庭/家长支持数据 ==========

export const familyGroupCommonIssues: GroupIssueItem[] = [
  { id: 'communicate', name: '孩子不愿沟通', desc: '孩子沉默不语、拒绝交流', icon: '\u{1F4AC}' },
  { id: 'behavior', name: '行为变化注意', desc: '孩子作息紊乱、成绩下降', icon: '⚠️' },
  { id: 'exam', name: '考试压力支持', desc: '面对考试家长能做什么', icon: '\u{1F4DD}' },
  { id: 'conflict', name: '家庭冲突修复', desc: '冲突后如何与孩子和好', icon: '\u{1F91D}' },
  { id: 'study', name: '学习监督与支持', desc: '如何帮助孩子提高学习效率', icon: '\u{1F4DA}' },
  { id: 'internet', name: '网络使用管理', desc: '孩子沉迷网络怎么办', icon: '\u{1F4F1}' }
];

// ========== 老年关怀数据 ==========

export const elderlyCommonIssues: GroupIssueItem[] = [
  { id: 'lonely', name: '长期心情低落', desc: '孤独感、失落感怎么办', icon: '\u{1F614}' },
  { id: 'sleep', name: '睡眠问题', desc: '睡不好和情绪的关系', icon: '\u{1F634}' },
  { id: 'alone', name: '独居关注', desc: '独居老人需要关注什么', icon: '\u{1F3E0}' },
  { id: 'memory', name: '记忆力下降', desc: '这是正常的吗', icon: '\u{1F9E0}' },
  { id: 'health', name: '慢性病与情绪', desc: '身体不适影响心情', icon: '\u{1F48A}' },
  { id: 'family', name: '家庭陪伴', desc: '如何与家人沟通', icon: '\u{1F468}‍\u{1F469}‍\u{1F467}' }
];

// ========== 家属支持/高风险数据 ==========

export const highRiskCommonIssues: GroupIssueItem[] = [
  { id: 'appointment', name: '帮家人预约', desc: '如何帮家人预约门诊', icon: '\u{1F4C5}' },
  { id: 'info', name: '帮家人补充信息', desc: '如何完善家人的健康档案', icon: '\u{1F4DD}' },
  { id: 'communicate', name: '如何与家人沟通', desc: '和情绪低落的家人沟通技巧', icon: '\u{1F4AC}' },
  { id: 'revisit', name: '复诊前准备', desc: '陪家人复诊需要注意什么', icon: '\u{1F3E5}' },
  { id: 'followup', name: '随访配合', desc: '如何配合医院的随访工作', icon: '\u{1F4CB}' },
  { id: 'crisis', name: '危机信号识别', desc: '哪些表现需要警惕', icon: '⚠️' }
];

// ========== 特殊支持数据 ==========

export interface SpecialGroupItem {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
}

export const specialGroupItems: SpecialGroupItem[] = [
  { id: 'perinatal', name: '围产期及更年期支持', desc: '孕产期、更年期心理波动', icon: '\u{1F930}', color: 'bg-pink-100' },
  { id: 'children', name: '困境儿童支持', desc: '留守儿童、流浪儿童等', icon: '\u{1F476}', color: 'bg-orange-100' },
  { id: 'disability', name: '残疾人家庭支持', desc: '残障人士及家庭心理支持', icon: '♿', color: 'bg-blue-100' },
  { id: 'caregiver', name: '长期照护者支持', desc: '照护失能家人的心理支持', icon: '\u{1F4AA}', color: 'bg-green-100' },
  { id: 'resources', name: '资源链接', desc: '获取社会救助和帮扶', icon: '\u{1F517}', color: 'bg-purple-100' }
];

// ========== 科普页面数据 ==========

export interface ScienceCategory {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
}

export const scienceCategories: ScienceCategory[] = [
  { id: 'student', name: '学生心理', desc: '学业压力、情绪调节', icon: '\u{1F4DA}', color: 'bg-blue-50' },
  { id: 'exam', name: '考试焦虑', desc: '考前心理调适', icon: '\u{1F4DD}', color: 'bg-red-50' },
  { id: 'parent', name: '亲子家庭', desc: '沟通技巧、家庭关系', icon: '\u{1F468}‍\u{1F469}‍\u{1F467}', color: 'bg-green-50' },
  { id: 'elderly', name: '老年心理', desc: '情绪关怀、生活适应', icon: '\u{1F474}', color: 'bg-purple-50' },
  { id: 'sleep', name: '睡眠健康', desc: '睡眠障碍与调节', icon: '\u{1F634}', color: 'bg-indigo-50' },
  { id: 'care', name: '照护知识', desc: '家庭照护技巧', icon: '\u{1F48A}', color: 'bg-yellow-50' },
  { id: 'crisis', name: '危机应对', desc: '识别与求助', icon: '\u{1F198}', color: 'bg-orange-50' }
];

export interface ScienceDetail {
  title: string;
  content: string;
  tips: string[];
}

export const scienceDetailCategories: Record<string, ScienceDetail> = {
  student: {
    title: '学生情绪管理',
    content: '学生情绪管理是指学生通过各种方法和技巧，认识、理解和调节自己的情绪，以保持心理健康和良好的学习状态。\n\n1. 情绪识别：学会识别自己的情绪状态，如焦虑、抑郁、愤怒等。\n2. 情绪表达：通过适当的方式表达自己的情绪，如写日记、与朋友交流等。\n3. 情绪调节：使用深呼吸、冥想、运动等方法调节情绪。\n4. 认知重构：改变负面思维模式，培养积极的心态。\n5. 寻求支持：当情绪问题严重时，及时寻求专业帮助。',
    tips: ['保持规律的作息时间', '适当进行体育锻炼', '培养兴趣爱好', '建立良好的人际关系', '学会放松技巧']
  },
  exam: {
    title: '考试压力',
    content: '考试压力是学生在考试前和考试过程中常见的心理现象，适当的压力可以提高学习效率，但过度的压力会影响考试表现和身心健康。\n\n1. 压力来源：学业期望、竞争压力、自我要求等。\n2. 压力表现：失眠、焦虑、注意力不集中、身体不适等。\n3. 应对策略：制定合理的学习计划、适当休息、放松训练、积极的自我暗示等。\n4. 考前准备：充分复习、熟悉考试流程、调整心态。\n5. 考试中：保持冷静、合理分配时间、先易后难。',
    tips: ['提前准备，避免临时抱佛脚', '保持良好的作息习惯', '适当进行放松活动', '与他人交流分享压力', '树立正确的考试观念']
  },
  parent: {
    title: '亲子沟通',
    content: '亲子沟通是家庭关系的重要组成部分，良好的亲子沟通可以促进家庭和谐，帮助孩子健康成长。\n\n1. 沟通原则：尊重、理解、倾听、真诚。\n2. 沟通技巧：使用"我"语句表达感受、避免指责和批评、给予积极的反馈、创造良好的沟通环境。\n3. 倾听技巧：专注倾听、保持眼神接触、不打断、理解孩子的观点。\n4. 表达技巧：清晰表达自己的想法和感受、使用具体的例子、避免笼统的评价。\n5. 解决冲突：冷静处理、寻求共识、尊重彼此的意见。',
    tips: ['定期与孩子交流', '创造轻松愉快的沟通氛围', '尊重孩子的隐私和个人空间', '学会换位思考', '及时表扬和鼓励孩子']
  },
  elderly: {
    title: '老年抑郁识别',
    content: '老年抑郁是老年人常见的心理健康问题，由于生理变化、社会角色转变、孤独等因素，老年人更容易出现抑郁症状。\n\n1. 症状表现：情绪低落、兴趣减退、睡眠障碍、食欲变化、疲劳感、自我评价降低、自杀念头等。\n2. 风险因素：慢性疾病、丧偶、独居、社会隔离、经济困难等。\n3. 预防措施：保持社交活动、培养兴趣爱好、适当运动、保持健康的生活方式、定期体检。\n4. 干预方法：心理治疗、药物治疗、社会支持、家庭关怀。\n5. 照顾者建议：多陪伴、多倾听、鼓励参加社交活动、关注老人的情绪变化、及时寻求专业帮助。',
    tips: ['关注老人的情绪变化', '鼓励老人参加社交活动', '帮助老人保持健康的生活方式', '定期带老人体检', '营造温馨的家庭氛围']
  },
  sleep: {
    title: '睡眠调节',
    content: '良好的睡眠对身心健康至关重要，睡眠障碍会影响人的情绪、认知功能和身体健康。\n\n1. 睡眠的重要性：恢复体力、巩固记忆、调节情绪、增强免疫力。\n2. 常见的睡眠问题：失眠、打鼾、睡眠呼吸暂停、梦游等。\n3. 睡眠卫生：保持规律的作息时间、创造良好的睡眠环境、避免睡前刺激、适当运动。\n4. 改善睡眠的方法：放松训练、睡前仪式、调整饮食、避免咖啡因和酒精。\n5. 寻求帮助：如果睡眠问题严重，应及时寻求专业帮助。',
    tips: ['保持规律的作息时间', '创造安静、舒适的睡眠环境', '睡前避免使用电子设备', '适当进行体育锻炼', '避免睡前饮用咖啡和茶']
  },
  care: {
    title: '家庭照护',
    content: '家庭照护是指家庭成员对需要照顾的家人提供的各种支持和帮助，包括生活照顾、情感支持、健康管理等。\n\n1. 照护原则：尊重被照护者的尊严和自主权、提供全面的照顾、关注被照护者的需求和感受。\n2. 照护内容：生活起居照顾、饮食照顾、医疗照顾、情感支持、社会参与。\n3. 照护技巧：沟通技巧、观察技巧、应急处理技巧、自我照顾技巧。\n4. 照护者的自我照顾：合理安排时间、寻求支持、保持健康的生活方式、定期休息。\n5. 社会支持：利用社区资源、寻求专业帮助、加入照护者支持团体。',
    tips: ['制定合理的照护计划', '学习基本的照护技能', '关注被照护者的心理需求', '寻求社会支持', '照顾好自己的身心健康']
  },
  crisis: {
    title: '危机识别',
    content: '心理危机是指个体在面对重大生活事件或压力时，无法用常规的方法应对，导致心理失衡的状态。\n\n1. 危机信号：情绪极端变化、行为异常、言语暗示、社交退缩、自我伤害行为等。\n2. 危机类型：情感危机、学业危机、人际关系危机、健康危机等。\n3. 危机干预：保持冷静、建立信任关系、倾听和理解、提供支持、寻求专业帮助。\n4. 自我干预：识别自己的情绪状态、寻求支持、使用应对技巧、避免危险行为。\n5. 帮助他人：观察危机信号、主动关心、提供支持、鼓励寻求专业帮助。',
    tips: ['学习危机识别知识', '保持对周围人的关注', '建立良好的人际关系', '学会基本的危机干预技巧', '知道何时寻求专业帮助']
  }
};

// 科普推荐阅读
export interface ScienceArticle {
  title: string;
  tag: string;
  time: string;
}

export const scienceRecommendedArticles: ScienceArticle[] = [
  { title: '如何识别青少年的心理困扰', tag: '科普', time: '5分钟' },
  { title: '老年人睡眠问题的应对策略', tag: '睡眠', time: '4分钟' },
  { title: '家长如何与孩子有效沟通', tag: '家庭', time: '6分钟' }
];

// ========== 家属代办页面数据 ==========

export interface FamilyType {
  id: string;
  name: string;
  desc: string;
}

export const familyTypes: FamilyType[] = [
  { id: 'appointment', name: '预约服务', desc: '代家人预约医疗服务' },
  { id: 'screening', name: '筛查评估', desc: '代家人进行心理筛查' },
  { id: 'followup', name: '随访管理', desc: '代家人管理随访事项' },
  { id: 'consult', name: '咨询服务', desc: '代家人咨询专业问题' }
];

export const familyFormTypeMap: Record<string, { title: string; desc: string }> = {
  appointment: { title: '预约服务', desc: '代家人预约医疗服务' },
  screening: { title: '筛查评估', desc: '代家人进行心理筛查' },
  followup: { title: '随访管理', desc: '代家人管理随访事项' },
  consult: { title: '咨询服务', desc: '代家人咨询专业问题' }
};

export const familyRelationOptions = [
  { value: 'parent', label: '父母' },
  { value: 'child', label: '子女' },
  { value: 'spouse', label: '配偶' },
  { value: 'other', label: '其他亲属' }
];

// ========== 活动报名数据 ==========

export interface ActivityItem {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
}

export const activityList: ActivityItem[] = [
  { id: 1, name: '心理健康讲座', date: '2024-01-15', time: '19:00', location: '线上' },
  { id: 2, name: '亲子沟通工作坊', date: '2024-01-22', time: '14:00', location: '社区中心' }
];

export const activityFormData: Record<string, ActivityItem> = {
  '1': { id: 1, name: '心理健康讲座', date: '2024-01-15', time: '19:00', location: '线上' },
  '2': { id: 2, name: '亲子沟通工作坊', date: '2024-01-22', time: '14:00', location: '社区中心' }
};

export interface ActivitySuccessData {
  name: string;
  date: string;
  time: string;
}

export const activitySuccessData: Record<string, ActivitySuccessData> = {
  '1': { name: '心理健康讲座', date: '2024-01-15', time: '19:00' },
  '2': { name: '亲子沟通工作坊', date: '2024-01-22', time: '14:00' }
};

// ========== 情绪打卡数据 ==========

export interface CheckinEmotion {
  name: string;
  emoji: string;
  color: string;
}

export const checkinEmotions: CheckinEmotion[] = [
  { name: '开心', emoji: '\u{1F60A}', color: 'bg-yellow-100' },
  { name: '平静', emoji: '\u{1F610}', color: 'bg-blue-100' },
  { name: '焦虑', emoji: '\u{1F630}', color: 'bg-red-100' },
  { name: '难过', emoji: '\u{1F622}', color: 'bg-purple-100' },
  { name: '愤怒', emoji: '\u{1F620}', color: 'bg-orange-100' },
  { name: '疲惫', emoji: '\u{1F634}', color: 'bg-gray-100' }
];

export const checkinSleepQualityOptions = [
  { value: 'excellent', label: '很好' },
  { value: 'good', label: '良好' },
  { value: 'fair', label: '一般' },
  { value: 'poor', label: '较差' },
  { value: 'very-poor', label: '很差' }
];

export interface CheckinHistoryItem {
  date: string;
  emotion: string;
  note: string;
}

export const checkinHistoryData: CheckinHistoryItem[] = [
  { date: '2024-01-20', emotion: '开心', note: '今天完成了重要任务，心情很好' },
  { date: '2024-01-19', emotion: '平静', note: '普通的一天，没有特别的事情' },
  { date: '2024-01-18', emotion: '焦虑', note: '工作压力较大，有些担心' }
];

// ========== 随访提醒数据 ==========

export interface FollowupItem {
  id: number;
  name: string;
  date: string;
  time: string;
  status: string;
}

export const followupListData: FollowupItem[] = [
  { id: 1, name: '心理复诊', date: '2024-01-20', time: '14:00', status: '待随访' },
  { id: 2, name: '情绪评估', date: '2024-01-25', time: '10:00', status: '待随访' }
];

export interface FollowupDetail {
  name: string;
  date: string;
  time: string;
  doctor: string;
  location: string;
  notes: string;
}

export const followupDetailData: Record<string, FollowupDetail> = {
  '1': { name: '心理复诊', date: '2024-01-20', time: '14:00', doctor: '张医生', location: '门诊楼3楼', notes: '请携带既往病历资料' },
  '2': { name: '情绪评估', date: '2024-01-25', time: '10:00', doctor: '李医生', location: '心理评估室', notes: '请提前15分钟到达' }
};

// ========== 帮助/求助页面数据 ==========

export const helpMessageTypeOptions = [
  { value: 'emotion', label: '情绪问题' },
  { value: 'relationship', label: '人际关系' },
  { value: 'crisis', label: '危机干预' },
  { value: 'other', label: '其他问题' }
];

// ========== 诊所信息 ==========

export const clinicInfo = {
  name: '延庆区精神病医院',
  address: '北京市延庆区延庆镇东顺城街28号',
  phone: '010-69101234',
  hours: ['门诊时间：周一至周五 8:00-17:00', '周六 8:00-12:00'],
  transport: '可乘坐延庆1路、2路公交车到延庆镇政府站下车，步行5分钟即可到达。'
};

// ========== 搜索结果数据 ==========

export interface SearchResultService {
  name: string;
  path: string;
}

export const searchResultServices: SearchResultService[] = [
  { name: '心理健康自助筛查', path: 'screening' },
  { name: '心理咨询预约', path: 'appointment' },
  { name: '一键求助', path: 'help' }
];

export interface SearchResultArticle {
  title: string;
  desc: string;
  path: string;
}

export const searchResultArticles: SearchResultArticle[] = [
  { title: '如何保持良好的心态', desc: '学习一些简单的方法来维持心理健康', path: 'science' },
  { title: '睡眠与心理健康的关系', desc: '了解睡眠对心理健康的重要性', path: 'science' },
  { title: '应对焦虑的有效方法', desc: '掌握一些实用的焦虑缓解技巧', path: 'science' }
];

export interface SearchResultTopic {
  name: string;
  path: string;
}

export const searchResultTopics: SearchResultTopic[] = [
  { name: '青少年心理健康', path: 'group-youth' },
  { name: '家庭支持', path: 'group-family' },
  { name: '老年关怀', path: 'group-elderly' }
];

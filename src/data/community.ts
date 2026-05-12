// ========== 社区端 模拟数据 ==========

export interface CommunityTask {
  id: number;
  studentName: string;
  className: string;
  schoolName: string;
  taskType: string;
  assignedDate: string;
  deadline: string;
  status: '待接收' | '进行中' | '已完成';
  description: string;
  schoolRequest: string;
}

export const communityTasks: CommunityTask[] = [
  {
    id: 1, studentName: '小明', className: '高二(3)班', schoolName: '延庆一中',
    taskType: '家庭支持', assignedDate: '2025-05-08', deadline: '2025-05-15', status: '进行中',
    description: '学生近期情绪低落，家庭存在亲子冲突。需社区协助了解家庭环境并提供家庭教育支持。',
    schoolRequest: '请社区工作人员了解家庭实际情况，评估是否需要家庭教育指导或困难家庭支持。',
  },
  {
    id: 2, studentName: '小李', className: '初一(2)班', schoolName: '延庆二中',
    taskType: '属地跟进', assignedDate: '2025-05-05', deadline: '2025-05-12', status: '进行中',
    description: '学生长期缺勤，家长配合度低，学校多次联系未果。需社区协助联系家长了解情况。',
    schoolRequest: '请社区工作人员尝试上门了解学生缺勤原因和家长困难，提供必要支持资源。',
  },
  {
    id: 3, studentName: '小华', className: '高一(2)班', schoolName: '延庆一中',
    taskType: '返校支持', assignedDate: '2025-05-01', deadline: '2025-05-30', status: '已完成',
    description: '学生从医院治疗后返校，需社区协助持续家庭观察和资源链接。',
    schoolRequest: '请社区每周联系家长了解学生状态，如有需要推荐社区青少年活动。',
  },
];

export interface HomeVisitTask {
  id: number;
  studentName: string;
  address: string;
  assignedDate: string;
  visitDate: string;
  status: '待访' | '已安排' | '已完成';
  participants: string[];
  findings: {
    familyEnvironment: string;
    parentAttitude: string;
    parentChildRelation: string;
    mainDifficulties: string[];
    needsSupport: boolean;
    needsResources: boolean;
  };
  recommendations: string;
}

export const homeVisitTasks: HomeVisitTask[] = [
  {
    id: 1, studentName: '小李', address: '延庆镇东街38号',
    assignedDate: '2025-05-06', visitDate: '2025-05-09', status: '已安排',
    participants: ['社区工作者-赵主任', '网格员-李网格员'],
    findings: { familyEnvironment: '', parentAttitude: '', parentChildRelation: '', mainDifficulties: [], needsSupport: false, needsResources: false },
    recommendations: '',
  },
  {
    id: 2, studentName: '小明', address: '延庆镇西街12号',
    assignedDate: '2025-05-08', visitDate: '', status: '待访',
    participants: ['社区工作者-赵主任'],
    findings: { familyEnvironment: '', parentAttitude: '', parentChildRelation: '', mainDifficulties: [], needsSupport: false, needsResources: false },
    recommendations: '',
  },
];

export interface FamilyContactRecord {
  id: number;
  studentName: string;
  contactDate: string;
  contactMethod: '电话' | '线上' | '社区面谈';
  contacted: boolean;
  parentMainConcern: string;
  parentWillingness: string;
  familyStress: string;
  needsParentingCourse: boolean;
  needsActivityResource: boolean;
  nextContactDate: string;
}

export const familyContactRecords: FamilyContactRecord[] = [
  {
    id: 1, studentName: '小明', contactDate: '2025-05-08', contactMethod: '电话',
    contacted: true, parentMainConcern: '孩子最近不愿说话，和父亲关系紧张',
    parentWillingness: '愿意配合学校，但不知道怎么做',
    familyStress: '父亲工作压力大，回家后容易发脾气',
    needsParentingCourse: true, needsActivityResource: true,
    nextContactDate: '2025-05-15',
  },
  {
    id: 2, studentName: '小李', contactDate: '2025-05-06', contactMethod: '电话',
    contacted: false, parentMainConcern: '', parentWillingness: '',
    familyStress: '', needsParentingCourse: false, needsActivityResource: false,
    nextContactDate: '2025-05-09',
  },
  {
    id: 3, studentName: '小美', contactDate: '2025-05-04', contactMethod: '社区面谈',
    contacted: true, parentMainConcern: '孩子在学校被排挤，不愿上学',
    parentWillingness: '积极配合，希望获得更多支持',
    familyStress: '母亲独自照顾孩子，经济压力大',
    needsParentingCourse: true, needsActivityResource: true,
    nextContactDate: '2025-05-18',
  },
];

export interface CommunityResource {
  id: number;
  type: string;
  name: string;
  description: string;
  target: string;
  contact: string;
  available: boolean;
}

export const communityResources: CommunityResource[] = [
  { id: 1, type: '家庭教育', name: '家庭教育指导中心', description: '提供亲子沟通、家庭教育方法指导', target: '有亲子冲突或教育困惑的家庭', contact: '延庆区妇联', available: true },
  { id: 2, type: '亲子活动', name: '亲子沟通工作坊', description: '每月一次的亲子沟通主题活动', target: '亲子关系紧张的家庭', contact: '社区服务中心', available: true },
  { id: 3, type: '青少年活动', name: '青少年成长小组', description: '面向12-18岁青少年的情绪管理和社交技能小组', target: '社交退缩、情绪困扰的青少年', contact: '社区心理服务站', available: true },
  { id: 4, type: '困难支持', name: '困难家庭帮扶', description: '为经济困难或监护不足的家庭提供支持资源', target: '经济困难、单亲、隔代照料家庭', contact: '民政/社工站', available: true },
  { id: 5, type: '心理服务', name: '社区心理咨询', description: '每周三下午提供免费心理咨询', target: '有轻中度心理困扰的居民', contact: '社区卫生服务中心', available: true },
  { id: 6, type: '志愿服务', name: '社区志愿服务队', description: '组织社区志愿者参与青少年陪伴和活动支持', target: '需要陪伴和支持的青少年', contact: '社区居委会', available: true },
];

export interface KeyFamilyItem {
  id: number;
  studentName: string;
  familyType: string;
  riskFactors: string[];
  contactStatus: string;
  resourceLinked: string[];
  lastUpdate: string;
  nextAction: string;
}

export const keyFamilies: KeyFamilyItem[] = [
  {
    id: 1, studentName: '小明', familyType: '亲子冲突明显',
    riskFactors: ['父亲情绪管理困难', '亲子沟通中断', '母亲无力调解'],
    contactStatus: '已联系，家长愿意配合', resourceLinked: ['家庭教育指导', '亲子沟通课程'],
    lastUpdate: '2025-05-08', nextAction: '安排家庭教育指导师上门',
  },
  {
    id: 2, studentName: '小美', familyType: '单亲、经济困难',
    riskFactors: ['母亲独自抚养', '经济压力大', '学生被排挤后缺乏家庭支持'],
    contactStatus: '已建立定期联系', resourceLinked: ['困难家庭帮扶', '青少年成长小组', '社区心理咨询'],
    lastUpdate: '2025-05-04', nextAction: '跟进心理咨询预约情况',
  },
  {
    id: 3, studentName: '小李', familyType: '家长配合度低',
    riskFactors: ['家长对心理健康理解不足', '多次联系未果', '学生长期缺勤'],
    contactStatus: '尚未成功联系', resourceLinked: [],
    lastUpdate: '2025-05-06', nextAction: '安排家访并尝试多种联系方式',
  },
];

export interface CommunityActivity {
  id: number;
  title: string;
  type: string;
  date: string;
  location: string;
  targetGroup: string;
  participants: number;
  maxParticipants: number;
  status: string;
}

export const communityActivities: CommunityActivity[] = [
  { id: 1, title: '亲子沟通工作坊', type: '家庭支持', date: '2025-05-15', location: '社区服务中心', targetGroup: '学生家长', participants: 8, maxParticipants: 20, status: '报名中' },
  { id: 2, title: '青少年情绪管理小组', type: '青少年活动', date: '2025-05-18', location: '社区活动室', targetGroup: '12-18岁青少年', participants: 5, maxParticipants: 12, status: '报名中' },
  { id: 3, title: '家庭教育讲座', type: '家长课堂', date: '2025-05-20', location: '社区多功能厅', targetGroup: '学生家长', participants: 0, maxParticipants: 50, status: '筹备中' },
];

export interface CommunityFeedback {
  id: number;
  studentName: string;
  schoolName: string;
  date: string;
  content: string;
  type: string;
  status: '已反馈' | '待反馈';
}

export const communityFeedbacks: CommunityFeedback[] = [
  { id: 1, studentName: '小华', schoolName: '延庆一中', date: '2025-05-03', content: '家庭联系已建立，家长愿意配合。已推荐社区青少年活动。建议学校继续保持每周一次的心理老师面谈。', type: '家庭联系反馈', status: '已反馈' },
  { id: 2, studentName: '小明', schoolName: '延庆一中', date: '2025-05-08', content: '已通过电话联系家长，了解到家庭存在亲子冲突。已推荐家庭教育指导。建议学校关注学生和父亲的关系。', type: '家庭联系反馈', status: '已反馈' },
  { id: 3, studentName: '小李', schoolName: '延庆二中', date: '', content: '', type: '家访反馈', status: '待反馈' },
];

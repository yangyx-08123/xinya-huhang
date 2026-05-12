// ========== 社区端 扩展功能 模拟数据 ==========

// ---- 资源使用统计 ----

export interface ResourceUsageStat {
  resourceType: string;
  totalLinked: number;
  activeCount: number;
  successRate: number;
  avgDuration: string;
  topResources: { name: string; recommended: number; accepted: number; satisfaction: number }[];
}

export const resourceUsageStats: ResourceUsageStat = {
  resourceType: '全部',
  totalLinked: 45,
  activeCount: 28,
  successRate: 78,
  avgDuration: '3.2周',
  topResources: [
    { name: '家庭教育指导中心', recommended: 15, accepted: 12, satisfaction: 85 },
    { name: '青少年成长小组', recommended: 10, accepted: 8, satisfaction: 90 },
    { name: '亲子沟通工作坊', recommended: 8, accepted: 5, satisfaction: 82 },
    { name: '困难家庭帮扶', recommended: 5, accepted: 4, satisfaction: 88 },
    { name: '社区心理咨询', recommended: 4, accepted: 2, satisfaction: 95 },
  ],
};

export interface ResourceUsageRecord {
  id: number;
  studentName: string;
  resourceName: string;
  resourceType: string;
  linkedDate: string;
  status: '使用中' | '已完成' | '中断';
  feedback: string;
}

export const resourceUsageRecords: ResourceUsageRecord[] = [
  { id: 1, studentName: '小明', resourceName: '家庭教育指导中心', resourceType: '家庭教育', linkedDate: '2025-04-20', status: '使用中', feedback: '家长已参加2次指导，亲子沟通改善中' },
  { id: 2, studentName: '小美', resourceName: '青少年成长小组', resourceType: '青少年活动', linkedDate: '2025-04-15', status: '已完成', feedback: '学生参加完8次小组，社交状态明显改善' },
  { id: 3, studentName: '小李', resourceName: '社区心理咨询', resourceType: '心理服务', linkedDate: '2025-05-01', status: '使用中', feedback: '已预约3次咨询，家长反馈有帮助' },
  { id: 4, studentName: '小美', resourceName: '困难家庭帮扶', resourceType: '困难支持', linkedDate: '2025-04-18', status: '已完成', feedback: '家庭已获得经济补助和就业指导' },
  { id: 5, studentName: '小明', resourceName: '亲子沟通工作坊', resourceType: '亲子活动', linkedDate: '2025-05-05', status: '使用中', feedback: '家长参加1次，表示收获较大' },
];

// ---- 多家庭协同支持 ----

export interface GroupSupportPlan {
  id: number;
  name: string;
  issue: string;
  targetGroup: string;
  families: { studentName: string; className: string; familyType: string; status: string }[];
  tasks: { id: number; title: string; assignedTo: string; deadline: string; status: string }[];
  startDate: string;
  endDate: string;
  coordinator: string;
}

export const groupSupportPlans: GroupSupportPlan[] = [
  {
    id: 1, name: '留守儿童家庭支持计划', issue: '留守/隔代照料家庭，家长心理健康意识不足，亲子沟通缺失',
    targetGroup: '父母长期外出务工家庭',
    families: [
      { studentName: '小丽', className: '初二(4)班', familyType: '隔代照料', status: '已加入' },
      { studentName: '小军', className: '初一(3)班', familyType: '隔代照料', status: '已加入' },
      { studentName: '小秀', className: '初三(2)班', familyType: '单亲+外出务工', status: '待加入' },
    ],
    tasks: [
      { id: 1, title: '组织监护人座谈会', assignedTo: '赵主任', deadline: '2025-05-15', status: '待完成' },
      { id: 2, title: '联系在外务工父母（微信/电话）', assignedTo: '李网格员', deadline: '2025-05-12', status: '已完成' },
      { id: 3, title: '推荐社区青少年托管服务', assignedTo: '赵主任', deadline: '2025-05-20', status: '待完成' },
    ],
    startDate: '2025-05-01', endDate: '2025-06-30', coordinator: '赵主任',
  },
  {
    id: 2, name: '亲子冲突家庭联合支持', issue: '多个家庭反映亲子冲突明显，主要集中在学业压力和手机使用问题',
    targetGroup: '亲子冲突家庭',
    families: [
      { studentName: '小明', className: '高二(3)班', familyType: '亲子冲突明显', status: '已加入' },
      { studentName: '小强', className: '高一(2)班', familyType: '亲子沟通中断', status: '已加入' },
    ],
    tasks: [
      { id: 1, title: '开展亲子沟通工作坊', assignedTo: '赵主任', deadline: '2025-05-18', status: '待完成' },
      { id: 2, title: '推荐家庭教育指导师上门', assignedTo: '李网格员', deadline: '2025-05-14', status: '进行中' },
    ],
    startDate: '2025-05-05', endDate: '2025-06-15', coordinator: '赵主任',
  },
];

import {
  AlertTriangle, Users, FileText, Calendar,
  CheckCircle, Phone, MapPin
} from 'lucide-react';
import type { CaseType, GrassrootsActivity } from '../../types';

interface GrassrootsDashboardProps {
  dashboardData: {
    totalTasks: number;
    pendingReferrals: number;
    keyObservations: number;
    screeningTasks: number;
    activities: number;
    completedTasks: number;
    pendingFeedback: number;
  };
  reportedTasks: {
    id: number;
    patientName: string;
    age: number;
    from: string;
    to: string;
    reason: string;
    status: string;
    createTime: string;
    riskLevel: string;
    doctorAdvice: string;
    deadline: string;
  }[];
  reportedCases: CaseType[];
  screeningTasks: {
    id: number;
    name: string;
    targetPopulation: string;
    total: number;
    completed: number;
    riskCount: number;
    highRiskCount: number;
    progress: number;
    status: string;
  }[];
  pendingActivities: GrassrootsActivity[];
  feedbackItems: {
    id: number;
    title: string;
    type: string;
    deadline: string;
    status: string;
  }[];
  showSuccess: (message: string) => void;
  setActiveTab: (tab: string) => void;
  setSelectedReferral: (referral: {
    id: number;
    patientName: string;
    age: number;
    from: string;
    to: string;
    reason: string;
    createTime: string;
    status: string;
    riskLevel: string;
    doctorAdvice: string;
    deadline: string;
  }) => void;
  setShowReferralModal: (show: boolean) => void;
  setSelectedActivity: (activity: GrassrootsActivity) => void;
  setShowActivityDetailModal: (show: boolean) => void;
}

const GrassrootsDashboard: React.FC<GrassrootsDashboardProps> = ({
  dashboardData,
  reportedTasks,
  reportedCases,
  screeningTasks,
  pendingActivities,
  feedbackItems,
  showSuccess,
  setActiveTab,
  setSelectedReferral,
  setShowReferralModal,
  setSelectedActivity,
  setShowActivityDetailModal
}) => {
  return (
    <div className="space-y-6">
      {/* 欢迎提示 */}
      <div className="bg-gradient-to-r from-secondary to-blue-500 rounded-lg p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">王社工，您好！</h2>
            <p className="text-sm opacity-90 mt-1">今日是2025年1月10日，延庆镇基层协同工作台</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{dashboardData.totalTasks}</div>
            <div className="text-sm opacity-90">今日待办事项</div>
          </div>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-yellow-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => {
          setActiveTab('referral');
          showSuccess('已切换至转介协同模块');
        }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">待签收转介</div>
              <div className="text-2xl font-semibold text-yellow-600 mt-1">{dashboardData.pendingReferrals}</div>
            </div>
            <FileText size={32} className="text-yellow-200" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-red-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => {
          setActiveTab('followUp');
          showSuccess('已切换至移动随访模块');
        }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">重点观察对象</div>
              <div className="text-2xl font-semibold text-red-600 mt-1">{dashboardData.keyObservations}</div>
            </div>
            <AlertTriangle size={32} className="text-red-200" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-blue-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => {
          setActiveTab('screening');
          showSuccess('已切换至协同筛查模块');
        }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">本周筛查任务</div>
              <div className="text-2xl font-semibold text-blue-600 mt-1">{dashboardData.screeningTasks}</div>
            </div>
            <Users size={32} className="text-blue-200" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-purple-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => {
          setActiveTab('activity');
          showSuccess('已切换至宣教活动模块');
        }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">本月活动协作</div>
              <div className="text-2xl font-semibold text-purple-600 mt-1">{dashboardData.activities}</div>
            </div>
            <Calendar size={32} className="text-purple-200" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-green-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => {
          showSuccess('已刷新工作台数据');
        }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">本周完成</div>
              <div className="text-2xl font-semibold text-green-600 mt-1">{dashboardData.completedTasks}</div>
            </div>
            <CheckCircle size={32} className="text-green-200" />
          </div>
        </div>
      </div>

      {/* 待办事项和快捷入口 */}
      <div className="grid grid-cols-3 gap-6">
        {/* 待签收转介任务 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-gray-800">待签收转介任务</h4>
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">{reportedTasks.filter(r => r.status === '待签收').length} 项</span>
          </div>
          <div className="space-y-3">
            {reportedTasks.filter(r => r.status === '待签收').map(referral => (
              <div key={referral.id} className="p-3 bg-gray-50 rounded-md border border-gray-100 hover:border-secondary transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-gray-800">{referral.patientName} <span className="text-gray-500 text-sm">({referral.age}岁)</span></div>
                    <div className="text-sm text-gray-600 mt-1">{referral.from}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 rounded text-xs ${referral.riskLevel === '高' ? 'bg-red-100 text-red-800' : referral.riskLevel === '中' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                        {referral.riskLevel}风险
                      </span>
                      <span className="text-xs text-gray-500">截止: {referral.deadline}</span>
                    </div>
                  </div>
                  <button
                    className="bg-secondary text-white px-3 py-1 rounded text-sm hover:bg-secondary/90"
                    onClick={() => {
                      setSelectedReferral(referral);
                      setShowReferralModal(true);
                      showSuccess('转介详情已打开');
                    }}
                  >
                    签收
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 待反馈事项 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-gray-800">待反馈事项</h4>
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{dashboardData.pendingFeedback} 项</span>
          </div>
          <div className="space-y-3">
            {feedbackItems.map(item => (
              <div key={item.id} className="p-3 bg-gray-50 rounded-md border border-gray-100 hover:border-secondary transition-colors cursor-pointer" onClick={() => {
                setActiveTab(item.type.includes('随访') ? 'followUp' : item.type.includes('筛查') ? 'screening' : 'report');
                showSuccess(`已切换至${item.type}模块`);
              }}>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-gray-800">{item.title}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{item.type}</span>
                      <span className="text-xs text-gray-400">|</span>
                      <span className="text-xs text-gray-500">截止: {item.deadline}</span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs ${item.status === '待提交' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 重点个案提醒 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-gray-800">重点个案提醒</h4>
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">{reportedCases.filter(c => c.riskLevel === '高').length} 人</span>
          </div>
          <div className="space-y-3">
            {reportedCases.filter(c => c.riskLevel === '高').map(caseItem => (
              <div key={caseItem.id} className="p-3 bg-red-50 rounded-md border border-red-100">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-gray-800">{caseItem.name} <span className="text-gray-500 text-sm">({caseItem.age}岁/{caseItem.gender})</span></div>
                    <div className="text-sm text-gray-600 mt-1">{caseItem.town} | {caseItem.symptoms}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-xs">高风险</span>
                      <span className="text-xs text-gray-500">上报: {caseItem.reportTime}</span>
                    </div>
                  </div>
                  <button
                    className="text-red-600 hover:text-red-800"
                    onClick={() => {
                      setActiveTab('followUp');
                      showSuccess('已切换至移动随访模块');
                    }}
                  >
                    <Phone size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 筛查任务和活动安排 */}
      <div className="grid grid-cols-2 gap-6">
        {/* 筛查任务 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-gray-800">筛查任务</h4>
            <button
              className="text-secondary text-sm hover:underline"
              onClick={() => {
                setActiveTab('screening');
                showSuccess('已切换至协同筛查模块');
              }}
            >
              查看全部
            </button>
          </div>
          <div className="space-y-3">
            {screeningTasks.filter(t => t.status === '进行中').map(task => (
              <div key={task.id} className="p-3 bg-gray-50 rounded-md border border-gray-100 cursor-pointer hover:border-secondary transition-colors" onClick={() => {
                setActiveTab('screening');
                showSuccess(`已进入${task.name}任务详情`);
              }}>
                <div className="flex justify-between items-start mb-2">
                  <div className="font-medium text-gray-800">{task.name}</div>
                  <span className="text-xs text-gray-500">{task.targetPopulation}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600">应完成: {task.total}</span>
                  <span className="text-gray-600">已完成: <span className="text-green-600 font-medium">{task.completed}</span></span>
                  <span className="text-gray-600">高风险: <span className="text-red-600 font-medium">{task.highRiskCount}</span></span>
                </div>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-secondary rounded-full h-2 transition-all"
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">进度: {task.progress}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* 活动安排 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-gray-800">活动安排</h4>
            <button
              className="text-secondary text-sm hover:underline"
              onClick={() => {
                setActiveTab('activity');
                showSuccess('已切换至宣教活动模块');
              }}
            >
              查看全部
            </button>
          </div>
          <div className="space-y-3">
            {pendingActivities.slice(0, 3).map(activity => (
              <div key={activity.id} className="p-3 bg-gray-50 rounded-md border border-gray-100 hover:border-secondary transition-colors cursor-pointer" onClick={() => {
                setSelectedActivity(activity);
                setShowActivityDetailModal(true);
                showSuccess('活动详情已打开');
              }}>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium text-gray-800">{activity.name}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} /> {activity.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-gray-500">{activity.date}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${activity.status === '已审批' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {activity.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 所属区域概况 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">延庆镇区域概况</h4>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-md cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => showSuccess('辖区人口详情已加载')}>
            <div className="text-2xl font-semibold text-gray-800">12,580</div>
            <div className="text-sm text-gray-500">辖区人口</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-md cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => showSuccess('社区/村详情已加载')}>
            <div className="text-2xl font-semibold text-gray-800">8</div>
            <div className="text-sm text-gray-500">社区/村</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-md cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => {
            setActiveTab('screening');
            showSuccess('已进入重点关注对象管理');
          }}>
            <div className="text-2xl font-semibold text-yellow-600">156</div>
            <div className="text-sm text-gray-500">重点关注对象</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-md cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => {
            setActiveTab('followUp');
            showSuccess('已进入高风险对象管理');
          }}>
            <div className="text-2xl font-semibold text-red-600">23</div>
            <div className="text-sm text-gray-500">高风险人数</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrassrootsDashboard;

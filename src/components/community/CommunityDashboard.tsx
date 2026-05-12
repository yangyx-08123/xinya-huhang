import { Home, ClipboardList, Clock, CheckCircle, MapPin } from 'lucide-react';
import { communityTasks, homeVisitTasks } from '../../data/community';
import type { CommunityTask, HomeVisitTask } from '../../data/community';

interface CommunityDashboardProps {
  showSuccess: (message: string) => void;
}

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    '待接收': 'bg-yellow-100 text-yellow-800',
    '进行中': 'bg-blue-100 text-blue-800',
    '已完成': 'bg-green-100 text-green-800',
    '待访': 'bg-yellow-100 text-yellow-800',
    '已安排': 'bg-blue-100 text-blue-800',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
};

const CommunityDashboard = ({ showSuccess }: CommunityDashboardProps) => {
  const pendingTasks = communityTasks.filter((t) => t.status !== '已完成');
  const pendingVisits = homeVisitTasks.filter((t) => t.status !== '已完成');

  const stats = [
    { label: '待接收任务', value: communityTasks.filter((t) => t.status === '待接收').length, icon: Clock, color: 'bg-yellow-50 text-yellow-600' },
    { label: '进行中', value: communityTasks.filter((t) => t.status === '进行中').length, icon: ClipboardList, color: 'bg-blue-50 text-blue-600' },
    { label: '已完成', value: communityTasks.filter((t) => t.status === '已完成').length, icon: CheckCircle, color: 'bg-green-50 text-green-600' },
    { label: '待家访', value: homeVisitTasks.filter((t) => t.status === '待访').length, icon: MapPin, color: 'bg-amber-50 text-amber-600' },
  ];

  const quickActions = [
    { label: '接收新任务', message: '新任务已接收！' },
    { label: '安排家访', message: '家访已安排！' },
    { label: '联系家庭', message: '已跳转至家庭联系模块' },
    { label: '撰写反馈', message: '已跳转至反馈模块' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">属地工作台</h1>
          <p className="text-gray-500 mt-1">社区服务工作概览与快捷操作</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-teal-50 text-teal-600 rounded-full text-sm">
            <Home size={14} className="inline mr-1" />
            属地工作台
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => showSuccess(`查看: ${stat.label}`)}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">待处理属地任务</h2>
            <button onClick={() => showSuccess('查看全部属地任务')} className="text-sm text-teal-600 hover:underline">
              查看全部
            </button>
          </div>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2">学生姓名</th>
                <th className="pb-2">学校</th>
                <th className="pb-2">任务类型</th>
                <th className="pb-2">截止时间</th>
                <th className="pb-2">状态</th>
              </tr>
            </thead>
            <tbody>
              {pendingTasks.map((t: CommunityTask) => (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{t.studentName}</td>
                  <td className="py-2">{t.schoolName}</td>
                  <td className="py-2">{t.taskType}</td>
                  <td className="py-2">{t.deadline}</td>
                  <td className="py-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(t.status)}`}>{t.status}</span>
                  </td>
                </tr>
              ))}
              {pendingTasks.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-400">暂无待处理任务</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">待访家访任务</h2>
            <button onClick={() => showSuccess('查看全部家访任务')} className="text-sm text-teal-600 hover:underline">
              查看全部
            </button>
          </div>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2">学生姓名</th>
                <th className="pb-2">学校</th>
                <th className="pb-2">任务类型</th>
                <th className="pb-2">截止时间</th>
                <th className="pb-2">状态</th>
              </tr>
            </thead>
            <tbody>
              {pendingVisits.map((t: HomeVisitTask) => (
                <tr key={t.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{t.studentName}</td>
                  <td className="py-2">-</td>
                  <td className="py-2">家访</td>
                  <td className="py-2">{t.visitDate || '待定'}</td>
                  <td className="py-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(t.status)}`}>{t.status}</span>
                  </td>
                </tr>
              ))}
              {pendingVisits.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-400">暂无待访任务</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">快捷操作</h2>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => showSuccess(action.message)}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600 transition-colors text-sm"
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityDashboard;

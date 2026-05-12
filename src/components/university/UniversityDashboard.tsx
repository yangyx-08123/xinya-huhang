import { Users, ClipboardList, Clock, FileText } from 'lucide-react';
import { volunteers, serviceTasks, companionRecords, contentItems } from '../../data/university';
import type { VolunteerProfile, ServiceTaskItem, ContentTask } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityDashboard({ showSuccess }: Props) {
  const dispatchableCount = volunteers.filter((v: VolunteerProfile) => v.status === '可派单').length;
  const totalHoursThisMonth = volunteers.reduce((sum: number, v: VolunteerProfile) => sum + v.completedHours, 0);
  const pendingReviewCount = contentItems.filter((c: ContentTask) => c.status === '待审核').length;

  const recruitingTasks = serviceTasks.filter((t: ServiceTaskItem) => t.status === '招募中');
  const recentRecords = [...companionRecords].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-800">志愿服务工作台</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-4 gap-6">
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看志愿者列表')}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">志愿者总数</div>
              <div className="text-2xl font-semibold text-gray-800 mt-2">{volunteers.length}</div>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users size={20} className="text-blue-600" />
            </div>
          </div>
        </div>
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看可派单志愿者')}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">可派单志愿者</div>
              <div className="text-2xl font-semibold text-green-600 mt-2">{dispatchableCount}</div>
            </div>
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <ClipboardList size={20} className="text-green-600" />
            </div>
          </div>
        </div>
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看服务时长详情')}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">本月服务时长</div>
              <div className="text-2xl font-semibold text-primary mt-2">{totalHoursThisMonth}h</div>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Clock size={20} className="text-primary" />
            </div>
          </div>
        </div>
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看待审核内容')}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-500 text-sm">待审核内容</div>
              <div className="text-2xl font-semibold text-yellow-600 mt-2">{pendingReviewCount}</div>
            </div>
            <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
              <FileText size={20} className="text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* 待认领任务 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-md font-medium text-gray-800">待认领任务</h4>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{recruitingTasks.length}个</span>
          </div>
          <div className="space-y-3">
            {recruitingTasks.map(task => (
              <div
                key={task.id}
                className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                onClick={() => showSuccess(`查看任务详情：${task.title}`)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-800">{task.title}</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-800">{task.type}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {task.date} | {task.location} | {task.assignedVolunteers}/{task.requiredVolunteers}人
                </div>
              </div>
            ))}
            {recruitingTasks.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">暂无待认领任务</p>
            )}
          </div>
        </div>

        {/* 最近服务记录 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-md font-medium text-gray-800">最近服务记录</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">志愿者</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">学生</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">日期</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">时长</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-gray-600">主题</th>
                </tr>
              </thead>
              <tbody>
                {recentRecords.map(record => (
                  <tr
                    key={record.id}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                    onClick={() => showSuccess(`查看记录：${record.volunteerName} - ${record.studentAlias}`)}
                  >
                    <td className="py-2 px-3 text-sm text-gray-800">{record.volunteerName}</td>
                    <td className="py-2 px-3 text-sm text-gray-800">{record.studentAlias}</td>
                    <td className="py-2 px-3 text-sm text-gray-600">{record.date}</td>
                    <td className="py-2 px-3 text-sm text-gray-600">{record.duration}分钟</td>
                    <td className="py-2 px-3 text-sm text-gray-600">{record.topic}</td>
                  </tr>
                ))}
                {recentRecords.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-sm text-gray-500">暂无服务记录</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

import { MapPin, Users, UserCheck } from 'lucide-react';
import { serviceTasks } from '../../data/university';
import type { ServiceTaskItem } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityActivityAssist({ showSuccess }: Props) {
  const activityTasks = serviceTasks.filter((t: ServiceTaskItem) => t.type === '心理活动协助');

  const historyItems = [
    { id: 1, activityName: '校园心理游园会', date: '2025-04-15', volunteers: '王同学、赵同学', feedback: '志愿者组织有序，学生参与度高' },
    { id: 2, activityName: '心理健康讲座协助', date: '2025-03-22', volunteers: '李同学', feedback: '签到和材料分发工作完成良好' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">心理活动协助</h1>
      </div>

      {/* Current Tasks */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4">当前可申请的活动协助任务</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activityTasks.map((task: ServiceTaskItem) => (
            <div key={task.id} className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-medium text-gray-800">{task.title}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  task.status === '招募中' ? 'bg-orange-100 text-orange-800' :
                  task.status === '进行中' ? 'bg-blue-100 text-blue-800' :
                  'bg-green-100 text-green-800'
                }`}>{task.status}</span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
                <span className="flex items-center space-x-1">
                  <Users size={12} />
                  <span>对象：{task.target}</span>
                </span>
                <span>日期：{task.date}</span>
                <span className="flex items-center space-x-1">
                  <MapPin size={12} />
                  <span>{task.location}</span>
                </span>
                <span>需 {task.requiredVolunteers} 人 | 已分配 {task.assignedVolunteers} 人</span>
              </div>

              <p className="text-sm text-gray-600 mb-3">{task.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <UserCheck size={12} />
                  <span>督导：{task.supervisor}</span>
                </div>
                {task.status === '招募中' && (
                  <button
                    className="bg-primary text-white px-3 py-1 rounded-md text-xs hover:bg-primary/90"
                    onClick={() => showSuccess(`申请协助：${task.title}`)}
                  >
                    申请协助
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {activityTasks.length === 0 && (
          <p className="text-center text-gray-500 py-4">暂无心理活动协助任务</p>
        )}
      </div>

      {/* History */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4">已完成协助记录</h3>
        <div className="bg-white rounded-lg shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">活动名称</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">日期</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">参与志愿者</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">反馈</th>
                </tr>
              </thead>
              <tbody>
                {historyItems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b hover:bg-gray-50 cursor-pointer"
                    onClick={() => showSuccess(`查看详情：${item.activityName}`)}
                  >
                    <td className="py-3 px-4 text-sm text-gray-800">{item.activityName}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{item.date}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{item.volunteers}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{item.feedback}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

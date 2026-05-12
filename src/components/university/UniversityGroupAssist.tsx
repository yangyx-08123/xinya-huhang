import { MapPin, Users, UserCheck, AlertCircle } from 'lucide-react';
import { serviceTasks } from '../../data/university';
import type { ServiceTaskItem } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityGroupAssist({ showSuccess }: Props) {
  const groupTasks = serviceTasks.filter((t: ServiceTaskItem) => t.type === '团体辅导助教');

  const historyItems = [
    { id: 1, activityName: '社交技能团体辅导', date: '2025-04-10', volunteers: '赵同学', feedback: '协助得当，准备充分' },
    { id: 2, activityName: '情绪管理团体', date: '2025-03-18', volunteers: '王同学', feedback: '签到和材料准备良好，观察记录详细' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">团体辅导助教</h1>
      </div>

      {/* Current Tasks */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4">当前可申请的团体辅导助教任务</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groupTasks.map((task: ServiceTaskItem) => (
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

              {/* Boundary note - prominently displayed */}
              <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-3">
                <div className="flex items-start space-x-2">
                  <AlertCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-red-800">边界说明</p>
                    <p className="text-xs text-red-700 mt-1">{task.boundary}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <UserCheck size={12} />
                  <span>督导：{task.supervisor}</span>
                </div>
                {task.status === '招募中' && (
                  <button
                    className="bg-primary text-white px-3 py-1 rounded-md text-xs hover:bg-primary/90"
                    onClick={() => showSuccess(`申请助教：${task.title}`)}
                  >
                    申请助教
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {groupTasks.length === 0 && (
          <p className="text-center text-gray-500 py-4">暂无团体辅导助教任务</p>
        )}
      </div>

      {/* History */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4">已完成助教记录</h3>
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

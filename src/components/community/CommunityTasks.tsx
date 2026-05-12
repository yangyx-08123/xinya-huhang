import { useState } from 'react';
import { X } from 'lucide-react';
import { communityTasks } from '../../data/community';
import type { CommunityTask } from '../../data/community';

interface CommunityTasksProps {
  showSuccess: (message: string) => void;
}

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    '待接收': 'bg-yellow-100 text-yellow-800',
    '进行中': 'bg-blue-100 text-blue-800',
    '已完成': 'bg-green-100 text-green-800',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
};

const CommunityTasks = ({ showSuccess }: CommunityTasksProps) => {
  const [selectedTask, setSelectedTask] = useState<CommunityTask | null>(null);
  const [localTasks, setLocalTasks] = useState<CommunityTask[]>(communityTasks);

  const handleReceive = (task: CommunityTask) => {
    setLocalTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: '进行中' as const } : t))
    );
    showSuccess(`已接收任务: ${task.studentName}`);
  };

  const handleComplete = (task: CommunityTask) => {
    setLocalTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: '已完成' as const } : t))
    );
    showSuccess(`任务已完成: ${task.studentName}`);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">属地跟进任务</h1>
        <p className="text-gray-500 mt-1">查看和处理来自学校的属地协同任务</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-500">
              <th className="px-4 py-3">序号</th>
              <th className="px-4 py-3">学生姓名</th>
              <th className="px-4 py-3">学校</th>
              <th className="px-4 py-3">任务类型</th>
              <th className="px-4 py-3">指派日期</th>
              <th className="px-4 py-3">截止日期</th>
              <th className="px-4 py-3">状态</th>
              <th className="px-4 py-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {localTasks.map((task, idx) => (
              <tr
                key={task.id}
                className="border-b hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedTask(task)}
              >
                <td className="px-4 py-3">{idx + 1}</td>
                <td className="px-4 py-3 font-medium">{task.studentName}</td>
                <td className="px-4 py-3">{task.schoolName}</td>
                <td className="px-4 py-3">{task.taskType}</td>
                <td className="px-4 py-3">{task.assignedDate}</td>
                <td className="px-4 py-3">{task.deadline}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(task.status)}`}>
                    {task.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    {task.status === '待接收' && (
                      <button
                        onClick={() => handleReceive(task)}
                        className="px-3 py-1 bg-primary text-white rounded-md hover:bg-green-600 text-xs"
                      >
                        接收
                      </button>
                    )}
                    {task.status === '进行中' && (
                      <button
                        onClick={() => handleComplete(task)}
                        className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 text-xs"
                      >
                        完成
                      </button>
                    )}
                    {task.status === '已完成' && (
                      <span className="text-xs text-gray-400">已完成</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {localTasks.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-gray-400">
                  暂无属地跟进任务
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedTask && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {selectedTask.studentName} - 任务详情
              </h3>
              <button onClick={() => setSelectedTask(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-500">学校: </span>
                <span className="text-gray-800">{selectedTask.schoolName}</span>
              </div>
              <div>
                <span className="text-gray-500">任务类型: </span>
                <span className="text-gray-800">{selectedTask.taskType}</span>
              </div>
              <div>
                <span className="text-gray-500">指派日期: </span>
                <span className="text-gray-800">{selectedTask.assignedDate}</span>
              </div>
              <div>
                <span className="text-gray-500">截止日期: </span>
                <span className="text-gray-800">{selectedTask.deadline}</span>
              </div>
              <div>
                <span className="text-gray-500">状态: </span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(selectedTask.status)}`}>
                  {selectedTask.status}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">描述: </span>
                <p className="text-gray-800 bg-gray-50 p-3 rounded">{selectedTask.description}</p>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">学校需求: </span>
                <p className="text-gray-800 bg-gray-50 p-3 rounded">{selectedTask.schoolRequest}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2 justify-end">
              {selectedTask.status === '待接收' && (
                <button
                  onClick={() => {
                    handleReceive(selectedTask);
                    setSelectedTask(null);
                  }}
                  className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
                >
                  接收任务
                </button>
              )}
              {selectedTask.status === '进行中' && (
                <button
                  onClick={() => {
                    handleComplete(selectedTask);
                    setSelectedTask(null);
                  }}
                  className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                >
                  标记完成
                </button>
              )}
              <button
                onClick={() => setSelectedTask(null)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityTasks;

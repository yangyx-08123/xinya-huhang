import { CheckCircle, Clock } from 'lucide-react';
import { teacherTasks } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const TeacherTasks = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看全部协同任务')}>
        <div className="text-gray-500 text-sm">全部任务</div>
        <div className="text-2xl font-semibold text-gray-800 mt-1">{teacherTasks.length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看待完成任务')}>
        <div className="text-yellow-600 text-sm">待完成</div>
        <div className="text-2xl font-semibold text-yellow-600 mt-1">{teacherTasks.filter(t => t.status === '待完成').length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看已完成任务')}>
        <div className="text-green-600 text-sm">已完成</div>
        <div className="text-2xl font-semibold text-green-600 mt-1">{teacherTasks.filter(t => t.status === '已完成').length}</div>
      </div>
    </div>
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">协同任务列表</h4>
      <div className="space-y-3">
        {teacherTasks.map((task) => (
          <div key={task.id} className="flex items-center justify-between border rounded-lg p-4 hover:bg-gray-50">
            <div className="flex items-start space-x-3">
              <div className={`mt-0.5 ${task.status === '已完成' ? 'text-green-500' : 'text-yellow-500'}`}>
                {task.status === '已完成' ? <CheckCircle size={20} /> : <Clock size={20} />}
              </div>
              <div>
                <h5 className="font-medium text-gray-800">{task.title}</h5>
                <p className="text-sm text-gray-500 mt-0.5">{task.description}</p>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs text-gray-400">关联学生：{task.studentName}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{task.type}</span>
                  <span className="text-xs text-gray-400">截止：{task.deadline}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {task.status === '待完成' ? (
                <button className="bg-primary text-white px-3 py-1.5 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess(`任务"${task.title}"已完成`)}>标记完成</button>
              ) : (
                <span className="text-green-600 text-sm">已完成</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default TeacherTasks;

import { MessageSquare, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { studentReports, teacherTasks } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const TeacherDashboard = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="grid grid-cols-4 gap-4">
      {[
        { label: '本月上报', value: studentReports.length, color: 'text-blue-600', icon: AlertTriangle },
        { label: '已处理', value: studentReports.filter(r => r.status === '已完成' || r.status === '已联系家长').length, color: 'text-green-600', icon: CheckCircle },
        { label: '待处理', value: studentReports.filter(r => r.status === '待查看').length, color: 'text-yellow-600', icon: Clock },
        { label: '协同任务', value: teacherTasks.filter(t => t.status === '待完成').length, color: 'text-purple-600', icon: MessageSquare },
      ].map((item, i) => (
        <div key={i} className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => showSuccess(`查看${item.label}详情`)}>
          <div className="text-gray-500 text-sm">{item.label}</div>
          <div className={`text-2xl font-semibold mt-2 ${item.color}`}>{item.value}</div>
        </div>
      ))}
    </div>
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">最近上报记录</h4>
      <table className="min-w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 text-gray-600 font-medium">学生</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">班级</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">上报方式</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">紧急程度</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">时间</th>
          </tr>
        </thead>
        <tbody>
          {studentReports.slice(0, 5).map((r) => (
            <tr key={r.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-gray-800">{r.studentName}</td>
              <td className="py-3 px-4 text-gray-800">{r.className}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs ${r.reportMethod === '语音上报' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>{r.reportMethod}</span>
              </td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs ${r.urgency === '红色关注' ? 'bg-red-100 text-red-800' : r.urgency === '黄色关注' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{r.urgency}</span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-600">{r.status}</td>
              <td className="py-3 px-4 text-sm text-gray-500">{r.reportTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default TeacherDashboard;

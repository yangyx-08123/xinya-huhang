import { Eye } from 'lucide-react';
import { studentReports } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const statusSteps = ['待查看', '已查看', '已联系班主任', '已与学生谈话', '已联系家长', '已设置随访', '已完成'];

const TeacherProgress = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">上报处理进度</h4>
      <table className="min-w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 text-gray-600 font-medium">学生</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">班级</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">摘要</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">处理进度</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">心理老师反馈</th>
            <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
          </tr>
        </thead>
        <tbody>
          {studentReports.map((r) => {
            const stepIdx = statusSteps.indexOf(r.status);
            return (
              <tr key={r.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-800">{r.studentName}</td>
                <td className="py-3 px-4 text-gray-800">{r.className}</td>
                <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">{r.summary}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-1">
                    {statusSteps.map((step, i) => (
                      <div key={step} className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${i <= stepIdx ? (r.urgency === '红色关注' ? 'bg-red-500' : 'bg-primary') : 'bg-gray-300'}`}></div>
                        {i < statusSteps.length - 1 && <div className={`w-4 h-0.5 ${i < stepIdx ? (r.urgency === '红色关注' ? 'bg-red-500' : 'bg-primary') : 'bg-gray-300'}`}></div>}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">{r.status}</span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{r.counselorFeedback || '—'}</td>
                <td className="py-3 px-4">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => showSuccess(`查看 ${r.studentName} 上报详情`)}><Eye size={16} /></button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default TeacherProgress;

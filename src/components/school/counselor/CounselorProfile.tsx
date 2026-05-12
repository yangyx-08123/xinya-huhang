import { useState } from 'react';
import { Search } from 'lucide-react';
import { studentProfiles } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const CounselorProfile = ({ showSuccess }: Props) => {
  const [selectedStudent, setSelectedStudent] = useState(studentProfiles[0]);
  return (
    <div className="space-y-6">
      <div className="flex space-x-4">
        <div className="relative flex-1">
          <input type="text" placeholder="搜索学生姓名..." className="w-full pl-10 pr-4 py-2 border rounded-md" />
          <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
        </div>
      </div>
      <div className="flex space-x-6">
        <div className="w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-card p-4">
            <h4 className="text-sm font-medium text-gray-700 mb-3">学生列表</h4>
            {studentProfiles.map((s) => (
              <div key={s.id} className={`p-3 rounded-md cursor-pointer mb-1 ${selectedStudent.id === s.id ? 'bg-primary/10 border border-primary/30' : 'hover:bg-gray-50'}`} onClick={() => setSelectedStudent(s)}>
                <div className="font-medium text-sm text-gray-800">{s.name}</div>
                <div className="text-xs text-gray-500">{s.className} · {s.gender}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-lg shadow-card p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">{selectedStudent.name}</h3>
                <p className="text-sm text-gray-500">{selectedStudent.className} · {selectedStudent.gender} · 家庭联系人：{selectedStudent.familyContact}</p>
              </div>
              <button className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess('编辑档案')}>编辑档案</button>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-yellow-800"><strong>既往情况：</strong>{selectedStudent.history}</p>
            </div>
            <h4 className="text-md font-medium text-gray-800 mb-3">心理状态时间轴</h4>
            <div className="space-y-3">
              {selectedStudent.timeline.map((t, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${t.type === 'crisis' ? 'bg-red-500' : t.type === 'report' ? 'bg-yellow-500' : t.type === 'counseling' ? 'bg-blue-500' : 'bg-green-500'}`}></div>
                  <div>
                    <span className="text-xs text-gray-400">{t.date}</span>
                    <p className="text-sm text-gray-700">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
            <h4 className="text-md font-medium text-gray-800 mt-6 mb-3">测评记录</h4>
            <table className="min-w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 text-gray-600">日期</th><th className="text-left py-2 text-gray-600">量表</th><th className="text-left py-2 text-gray-600">得分</th><th className="text-left py-2 text-gray-600">等级</th></tr></thead>
              <tbody>
                {selectedStudent.assessments.map((a, i) => (
                  <tr key={i} className="border-b"><td className="py-2">{a.date}</td><td className="py-2">{a.type}</td><td className="py-2">{a.score}</td><td className="py-2"><span className={`px-2 py-0.5 rounded-full text-xs ${a.level.includes('中度') ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{a.level}</span></td></tr>
                ))}
              </tbody>
            </table>
            <h4 className="text-md font-medium text-gray-800 mt-6 mb-3">咨询记录</h4>
            {selectedStudent.counselingRecords.map((c, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3 mb-2">
                <p className="text-xs text-gray-400">{c.date} · {c.topic}</p>
                <p className="text-sm text-gray-700 mt-1">{c.summary}</p>
              </div>
            ))}
            <h4 className="text-md font-medium text-gray-800 mt-6 mb-3">随访记录</h4>
            {selectedStudent.followUpRecords.map((f, i) => (
              <div key={i} className="flex items-center justify-between border-b py-2">
                <div>
                  <span className="text-sm text-gray-800">{f.date} · {f.method} · {f.status}</span>
                  <p className="text-sm text-gray-600">{f.plan}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorProfile;

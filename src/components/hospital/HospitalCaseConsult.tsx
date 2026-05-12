import { useState } from 'react';
import { Plus, X, Video, Users, Calendar } from 'lucide-react';
import { caseConsultations } from '../../data/hospital';
import type { CaseConsultation } from '../../data/hospital';

interface Props {
  onShowSuccess: (msg: string) => void;
}

const statusBadge = (status: string) => {
  switch (status) {
    case '待安排':
      return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">待安排</span>;
    case '已安排':
      return <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">已安排</span>;
    case '已完成':
      return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">已完成</span>;
    default:
      return <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{status}</span>;
  }
};

const modeBadge = (mode: string) => {
  switch (mode) {
    case '线上':
      return (
        <span className="flex items-center space-x-1 px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-800">
          <Video size={12} />
          <span>线上</span>
        </span>
      );
    case '线下':
      return (
        <span className="flex items-center space-x-1 px-2 py-1 text-xs rounded-full bg-teal-100 text-teal-800">
          <Users size={12} />
          <span>线下</span>
        </span>
      );
    default:
      return <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{mode}</span>;
  }
};

const HospitalCaseConsult = ({ onShowSuccess }: Props) => {
  const [consultations, setConsultations] = useState<CaseConsultation[]>(caseConsultations);
  const [showNewModal, setShowNewModal] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    participants: '',
    date: '',
    mode: '线下' as '线上' | '线下',
    topics: '',
  });

  const resetForm = () => {
    setFormData({ studentName: '', participants: '', date: '', mode: '线下', topics: '' });
  };

  const handleSubmit = () => {
    if (!formData.studentName || !formData.date) {
      onShowSuccess('请填写必要的会商信息');
      return;
    }
    const newConsult: CaseConsultation = {
      id: consultations.length + 1,
      studentName: formData.studentName,
      schoolName: '',
      participants: formData.participants.split(',').map(p => p.trim()).filter(Boolean),
      date: formData.date,
      mode: formData.mode,
      status: '待安排',
      topics: formData.topics.split('\n').filter(Boolean),
      summary: '',
    };
    setConsultations([newConsult, ...consultations]);
    resetForm();
    setShowNewModal(false);
    onShowSuccess(`已为 ${formData.studentName} 新建会商预约`);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-800">个案会商预约</h3>
        <button
          className="flex items-center space-x-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
          onClick={() => setShowNewModal(true)}
        >
          <Plus size={16} />
          <span>新建会商</span>
        </button>
      </div>

      {/* Consultation cards */}
      <div className="grid grid-cols-1 gap-4">
        {consultations.map(c => (
          <div key={c.id} className="bg-white rounded-lg shadow-card p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-md font-medium text-gray-800">{c.studentName}</h4>
                  <span className="text-sm text-gray-500">{c.schoolName}</span>
                  {statusBadge(c.status)}
                  {modeBadge(c.mode)}
                </div>

                {/* Participants */}
                <div className="flex flex-wrap items-center space-x-2 mb-2">
                  <Users size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-500">参与人员：</span>
                  {c.participants.map((p, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded-full">
                      {p}
                    </span>
                  ))}
                </div>

                {/* Date */}
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-500">{c.date}</span>
                </div>

                {/* Topics */}
                {c.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {c.topics.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 text-xs bg-gray-50 text-gray-600 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New consultation modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-medium text-gray-800">新建个案会商</h3>
              <button className="text-gray-400 hover:text-gray-600" onClick={() => setShowNewModal(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">学生姓名</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入学生姓名"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">参与人员（逗号分隔）</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="例如：张老师, 王医生, 家长"
                  value={formData.participants}
                  onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">会商日期</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">会商方式</label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  value={formData.mode}
                  onChange={(e) => setFormData({ ...formData, mode: e.target.value as '线上' | '线下' })}
                >
                  <option value="线下">线下</option>
                  <option value="线上">线上</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">会商议题（每行一个）</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                  placeholder="请输入会商议题"
                  value={formData.topics}
                  onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 p-4 border-t bg-gray-50">
              <button
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                onClick={() => setShowNewModal(false)}
              >
                取消
              </button>
              <button
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={handleSubmit}
              >
                提交
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HospitalCaseConsult;

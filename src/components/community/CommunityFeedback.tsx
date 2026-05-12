import { useState } from 'react';
import { MessageSquare, Plus, X } from 'lucide-react';
import { communityFeedbacks } from '../../data/community';

interface CommunityFeedbackProps {
  showSuccess: (message: string) => void;
}

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    '已反馈': 'bg-green-100 text-green-800',
    '待反馈': 'bg-yellow-100 text-yellow-800',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
};

const truncate = (text: string, maxLen: number) =>
  text.length > maxLen ? text.slice(0, maxLen) + '...' : text;

const CommunityFeedback = ({ showSuccess }: CommunityFeedbackProps) => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    studentName: '',
    schoolName: '',
    type: '家庭联系反馈',
    content: '',
  });

  const openCreateModal = () => {
    setForm({ studentName: '', schoolName: '', type: '家庭联系反馈', content: '' });
    setShowModal(true);
  };

  const submitFeedback = () => {
    showSuccess(`反馈已提交: ${form.studentName}`);
    setShowModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <MessageSquare size={24} className="text-primary" />
            校社反馈记录
          </h1>
          <p className="text-gray-500 mt-1">管理与学校之间的双向反馈信息</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
        >
          <Plus size={16} />
          撰写反馈
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-500">
              <th className="px-4 py-3">学生姓名</th>
              <th className="px-4 py-3">学校</th>
              <th className="px-4 py-3">日期</th>
              <th className="px-4 py-3">反馈类型</th>
              <th className="px-4 py-3">内容摘要</th>
              <th className="px-4 py-3">状态</th>
            </tr>
          </thead>
          <tbody>
            {communityFeedbacks.map((fb) => (
              <tr key={fb.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{fb.studentName}</td>
                <td className="px-4 py-3">{fb.schoolName}</td>
                <td className="px-4 py-3">{fb.date || '-'}</td>
                <td className="px-4 py-3">{fb.type}</td>
                <td className="px-4 py-3 max-w-[240px]">{truncate(fb.content, 40)}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(fb.status)}`}>
                    {fb.status}
                  </span>
                </td>
              </tr>
            ))}
            {communityFeedbacks.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  暂无反馈记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Plus size={18} className="text-primary" />
                撰写反馈
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学生姓名</label>
                <input
                  type="text"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="输入学生姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学校</label>
                <input
                  type="text"
                  value={form.schoolName}
                  onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="输入学校名称"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">反馈类型</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  <option value="家庭联系反馈">家庭联系反馈</option>
                  <option value="家访反馈">家访反馈</option>
                  <option value="资源链接反馈">资源链接反馈</option>
                  <option value="活动参与反馈">活动参与反馈</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">反馈内容</label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  rows={5}
                  placeholder="请输入反馈内容..."
                />
              </div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                取消
              </button>
              <button
                onClick={submitFeedback}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
              >
                提交反馈
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityFeedback;

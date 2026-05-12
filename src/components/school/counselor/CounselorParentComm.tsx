import { useState } from 'react';
import { MessageSquare, Phone, Send } from 'lucide-react';
import { parentCommunications } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const CounselorParentComm = ({ showSuccess }: Props) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ studentName: '', method: '电话', topic: '', summary: '', followUpActions: '', nextContactDate: '' });
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-md font-medium text-gray-800">家校沟通记录</h4>
        <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => setShowForm(!showForm)}>
          <Phone size={16} /><span>新建沟通记录</span>
        </button>
      </div>
      {showForm && (
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">学生姓名</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">沟通方式</label>
              <select className="w-full px-3 py-2 border rounded-md" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
                {['电话', '面谈', '微信', '家访', '线上会议'].map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">沟通主题</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">沟通要点</label>
              <textarea className="w-full px-3 py-2 border rounded-md" rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">后续配合事项</label>
              <textarea className="w-full px-3 py-2 border rounded-md" rows={2} value={form.followUpActions} onChange={(e) => setForm({ ...form, followUpActions: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">下次跟进时间</label>
              <input type="date" className="w-full px-3 py-2 border rounded-md" value={form.nextContactDate} onChange={(e) => setForm({ ...form, nextContactDate: e.target.value })} />
            </div>
          </div>
          <button className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => { showSuccess('AI正在生成沟通纪要草稿，请审核后发送家长端确认'); setShowForm(false); }}><Send size={16} /><span>保存并发送家长确认</span></button>
        </div>
      )}
      {parentCommunications.map((comm) => (
        <div key={comm.id} className="bg-white rounded-lg shadow-card p-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2">
              <MessageSquare size={18} className="text-primary" />
              <span className="font-medium text-gray-800">{comm.studentName}</span>
              <span className="text-sm text-gray-500">{comm.className}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${comm.parentConfirmed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {comm.parentConfirmed ? '家长已确认' : '待家长确认'}
              </span>
            </div>
            <span className="text-xs text-gray-400">{comm.date} · {comm.method}</span>
          </div>
          <p className="text-sm text-gray-700 mt-2"><strong>主题：</strong>{comm.topic}</p>
          <p className="text-sm text-gray-600 mt-1">{comm.summary}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {comm.followUpActions.map((a, i) => <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs">{a}</span>)}
          </div>
          <div className="mt-2 text-xs text-gray-400">下次联系：{comm.nextContactDate} · 家长反馈：{comm.parentFeedback}</div>
        </div>
      ))}
    </div>
  );
};

export default CounselorParentComm;

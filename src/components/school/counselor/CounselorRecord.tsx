import { useState } from 'react';
import { FileText, Mic, Send } from 'lucide-react';
import { studentProfiles } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const CounselorRecord = ({ showSuccess }: Props) => {
  const [mode, setMode] = useState<'voice' | 'manual'>('manual');
  const [recordForm, setRecordForm] = useState({ studentName: '', topic: '', reason: '', concerns: '', actions: '', plan: '', hasRisk: false, needParentComm: false, needReferral: false, needFollowUp: false });
  return (
    <div className="space-y-6">
      <div className="flex space-x-2">
        <button className={`px-4 py-2 rounded-md ${mode === 'voice' ? 'bg-primary text-white' : 'bg-gray-200'}`} onClick={() => setMode('voice')}>
          <Mic size={16} className="inline mr-1" />AI语音整理
        </button>
        <button className={`px-4 py-2 rounded-md ${mode === 'manual' ? 'bg-primary text-white' : 'bg-gray-200'}`} onClick={() => setMode('manual')}>
          <FileText size={16} className="inline mr-1" />手动填写
        </button>
      </div>
      {mode === 'voice' ? (
        <div className="bg-white rounded-lg shadow-card p-6 text-center">
          <p className="text-gray-500 mb-4">在取得学生知情同意后，录制咨询过程。AI将自动转写并生成结构化记录草稿。</p>
          <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 hover:bg-primary/90" onClick={() => showSuccess('AI正在转写并生成咨询记录草稿...')}><Mic size={32} className="text-white" /></button>
          <p className="text-sm text-gray-400">点击开始录音</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-card p-6">
          <h4 className="text-md font-medium text-gray-800 mb-4">咨询记录填写</h4>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">学生姓名</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md" value={recordForm.studentName} onChange={(e) => setRecordForm({ ...recordForm, studentName: e.target.value })} placeholder="选择学生" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">咨询主题</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md" value={recordForm.topic} onChange={(e) => setRecordForm({ ...recordForm, topic: e.target.value })} placeholder="如：考试焦虑、亲子冲突" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">来访原因</label>
              <textarea className="w-full px-3 py-2 border rounded-md" rows={2} value={recordForm.reason} onChange={(e) => setRecordForm({ ...recordForm, reason: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">主要困扰</label>
              <textarea className="w-full px-3 py-2 border rounded-md" rows={3} value={recordForm.concerns} onChange={(e) => setRecordForm({ ...recordForm, concerns: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">已采取支持措施</label>
              <textarea className="w-full px-3 py-2 border rounded-md" rows={2} value={recordForm.actions} onChange={(e) => setRecordForm({ ...recordForm, actions: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-600 mb-1">后续计划</label>
              <textarea className="w-full px-3 py-2 border rounded-md" rows={2} value={recordForm.plan} onChange={(e) => setRecordForm({ ...recordForm, plan: e.target.value })} />
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mb-4">
            {[
              { key: 'hasRisk', label: '涉及风险信号' },
              { key: 'needParentComm', label: '需要家校沟通' },
              { key: 'needReferral', label: '需要转介' },
              { key: 'needFollowUp', label: '需要随访' },
            ].map((item) => (
              <label key={item.key} className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" checked={(recordForm as Record<string, unknown>)[item.key] as boolean} onChange={(e) => setRecordForm({ ...recordForm, [item.key]: e.target.checked })} />
                <span className="text-sm text-gray-600">{item.label}</span>
              </label>
            ))}
          </div>
          <button className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => showSuccess('咨询记录已保存，已存入学生心理档案')}><Send size={16} /><span>保存记录</span></button>
        </div>
      )}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">最近咨询记录</h4>
        {studentProfiles.flatMap(s => s.counselingRecords).map((r, i) => (
          <div key={i} className="border-b py-3">
            <p className="text-sm"><span className="text-gray-400">{r.date}</span> · <strong>{r.topic}</strong></p>
            <p className="text-sm text-gray-600 mt-1">{r.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CounselorRecord;

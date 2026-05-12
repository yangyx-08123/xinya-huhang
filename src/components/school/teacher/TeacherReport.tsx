import { useState } from 'react';
import { Mic, Send, AlertTriangle } from 'lucide-react';
import { studentReports } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const reportDimensions = [
  { key: 'emotions', label: '情绪表现', options: ['情绪低落', '焦虑紧张', '烦躁易怒', '哭泣', '情绪波动大'] },
  { key: 'behaviors', label: '行为变化', options: ['上课趴桌', '迟到早退', '作业拖延', '活动减少', '突然沉默'] },
  { key: 'relationships', label: '人际关系', options: ['与同学冲突', '被排挤', '独来独往', '被欺负或欺负他人'] },
  { key: 'learning', label: '学习状态', options: ['注意力下降', '成绩明显波动', '厌学', '考试前明显紧张'] },
  { key: 'physical', label: '躯体反应', options: ['头痛/胃痛', '疲惫', '睡眠不足', '频繁请假'] },
  { key: 'family', label: '家庭线索', options: ['亲子冲突', '家庭变故', '家长反馈异常'] },
  { key: 'highRisk', label: '高危信号', options: ['自伤言论', '自伤痕迹', '谈论死亡', '告别行为', '极端消极表达'] },
];

const TeacherReport = ({ showSuccess }: Props) => {
  const [reportMode, setReportMode] = useState<'voice' | 'manual'>('voice');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [manualForm, setManualForm] = useState({
    studentName: '', className: '', grade: '', observationPeriod: '近3天', note: '',
  });
  const [checkedItems, setCheckedItems] = useState<Record<string, string[]>>({});

  const toggleCheck = (dim: string, opt: string) => {
    setCheckedItems((prev) => {
      const current = prev[dim] || [];
      return { ...prev, [dim]: current.includes(opt) ? current.filter((o) => o !== opt) : [...current, opt] };
    });
  };

  const handleVoiceSubmit = () => {
    showSuccess('语音上报已提交，AI正在提取关键信息...');
    setVoiceText('');
    setIsRecording(false);
  };

  const handleManualSubmit = () => {
    showSuccess('观察表已提交，已推送至心理老师工作台');
    setManualForm({ studentName: '', className: '', grade: '', observationPeriod: '近3天', note: '' });
    setCheckedItems({});
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-2">
        <button className={`px-4 py-2 rounded-md ${reportMode === 'voice' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`} onClick={() => setReportMode('voice')}>
          <Mic size={16} className="inline mr-1" />AI语音上报
        </button>
        <button className={`px-4 py-2 rounded-md ${reportMode === 'manual' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`} onClick={() => setReportMode('manual')}>
          手动填写观察表
        </button>
      </div>

      {reportMode === 'voice' ? (
        <div className="bg-white rounded-lg shadow-card p-6">
          <h4 className="text-md font-medium text-gray-800 mb-4">AI语音上报</h4>
          <p className="text-sm text-gray-500 mb-4">选择学生后，长按语音按钮描述学生异常情况。AI将自动提取情绪表现、行为变化、人际关系、躯体反应和高危信号。</p>
          <div className="flex items-center space-x-4 mb-4">
            <select className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option>选择学生</option>
              <option>小明 — 高二(3)班</option>
              <option>小红 — 初二(1)班</option>
              <option>小刚 — 高二(3)班</option>
            </select>
          </div>
          <div className="flex items-center justify-center py-8 bg-gray-50 rounded-lg mb-4">
            <button
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-primary hover:bg-primary/90'}`}
              onMouseDown={() => setIsRecording(true)}
              onMouseUp={() => { setIsRecording(false); setVoiceText('小明最近上课总是趴着，不太和同学说话，昨天还说过"不想活了"。'); }}
            >
              <Mic size={36} className="text-white" />
            </button>
          </div>
          <p className="text-center text-sm text-gray-500 mb-4">按住按钮开始语音描述，松开结束</p>
          {voiceText && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800 mb-2"><strong>识别结果：</strong>{voiceText}</p>
              <div className="border-t border-blue-200 pt-2 mt-2">
                <p className="text-xs text-blue-600 mb-1"><strong>AI提取：</strong></p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">情绪表现：低落、消极表达</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">行为变化：上课趴着、交流减少</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">人际状态：不愿与同学交流</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs flex items-center gap-1"><AlertTriangle size={12} />高危信号："不想活了"等表达</span>
                </div>
                <p className="text-xs text-red-600 mt-2"><strong>建议关注等级：红色关注</strong></p>
              </div>
            </div>
          )}
          <button onClick={handleVoiceSubmit} disabled={!voiceText} className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 disabled:opacity-50 flex items-center space-x-2">
            <Send size={16} /><span>确认提交上报</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-card p-6">
          <h4 className="text-md font-medium text-gray-800 mb-4">手动填写观察表</h4>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">学生姓名</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value={manualForm.studentName} onChange={(e) => setManualForm({ ...manualForm, studentName: e.target.value })} placeholder="输入或选择学生" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">班级</label>
              <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value={manualForm.className} onChange={(e) => setManualForm({ ...manualForm, className: e.target.value })} placeholder="如：高二(3)班" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">观察时段</label>
              <select className="w-full px-3 py-2 border rounded-md" value={manualForm.observationPeriod} onChange={(e) => setManualForm({ ...manualForm, observationPeriod: e.target.value })}>
                {['近3天', '近1周', '近2周', '近1个月', '突发事件'].map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          {reportDimensions.map((dim) => (
            <div key={dim.key} className="mb-4">
              <label className="block text-sm font-medium text-gray-600 mb-2">{dim.label}</label>
              <div className="flex flex-wrap gap-2">
                {dim.options.map((opt) => (
                  <button
                    key={opt}
                    className={`px-3 py-1.5 rounded-full text-sm border ${(checkedItems[dim.key] || []).includes(opt) ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-300 hover:border-primary'}`}
                    onClick={() => toggleCheck(dim.key, opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">补充说明</label>
            <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={3} placeholder="可补充更详细的信息..." value={manualForm.note} onChange={(e) => setManualForm({ ...manualForm, note: e.target.value })} />
          </div>
          <button onClick={handleManualSubmit} className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90">确认提交</button>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">已提交上报记录</h4>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b"><th className="text-left py-2 px-3 text-gray-600">学生</th><th className="text-left py-2 px-3 text-gray-600">方式</th><th className="text-left py-2 px-3 text-gray-600">紧急程度</th><th className="text-left py-2 px-3 text-gray-600">状态</th><th className="text-left py-2 px-3 text-gray-600">时间</th></tr>
          </thead>
          <tbody>
            {studentReports.map((r) => (
              <tr key={r.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-3">{r.studentName}</td>
                <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-xs ${r.reportMethod === '语音上报' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>{r.reportMethod}</span></td>
                <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-xs ${r.urgency === '红色关注' ? 'bg-red-100 text-red-800' : r.urgency === '黄色关注' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{r.urgency}</span></td>
                <td className="py-2 px-3 text-sm text-gray-600">{r.status}</td>
                <td className="py-2 px-3 text-sm text-gray-500">{r.reportTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherReport;

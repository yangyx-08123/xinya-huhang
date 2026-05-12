import { Sparkles, FileText, Clock, AlertTriangle, CheckCircle, Eye } from 'lucide-react';
import { aiWorkSummary, aiGeneratedItems } from '../../../data/school_extras';

interface Props { showSuccess: (msg: string) => void }

const typeColors: Record<string, string> = {
  '咨询纪要': 'bg-blue-100 text-blue-800', '风险摘要': 'bg-red-100 text-red-800',
  '转介材料': 'bg-purple-100 text-purple-800', '活动方案': 'bg-green-100 text-green-800',
  '工作月报': 'bg-indigo-100 text-indigo-800', '沟通纪要': 'bg-yellow-100 text-yellow-800',
};

const CounselorAiAssistant = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-indigo-500 to-blue-600 rounded-lg p-6 text-white">
      <div className="flex items-center space-x-2 mb-3">
        <Sparkles size={24} />
        <h2 className="text-xl font-bold">AI 工作助手</h2>
      </div>
      <p className="text-white/80 text-sm">今日工作摘要 — {aiWorkSummary.date}</p>
    </div>

    <div className="grid grid-cols-5 gap-3">
      {[
        { label: '待处理预警', value: aiWorkSummary.pendingAlerts, color: 'text-red-600', icon: AlertTriangle },
        { label: '新增上报', value: aiWorkSummary.newReports, color: 'text-blue-600', icon: FileText },
        { label: '今日预约', value: aiWorkSummary.todayAppointments, color: 'text-purple-600', icon: Clock },
        { label: '随访到期', value: aiWorkSummary.followUpsDue, color: 'text-yellow-600', icon: Clock },
        { label: '超时未处理', value: aiWorkSummary.overdueItems, color: 'text-red-600', icon: AlertTriangle },
      ].map((item, i) => (
        <div key={i} className="bg-white rounded-lg shadow-card p-3 cursor-pointer hover:shadow-md" onClick={() => showSuccess(`查看${item.label}`)}>
          <div className="flex items-center space-x-1 text-gray-500 text-xs"><item.icon size={14} className={item.color} /><span>{item.label}</span></div>
          <div className={`text-xl font-semibold mt-1 ${item.color}`}>{item.value}</div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-3 flex items-center space-x-2">
          <AlertTriangle size={18} className="text-red-500" /><span>建议优先关注</span>
        </h4>
        <div className="space-y-2">
          {aiWorkSummary.suggestedFocus.map((item, i) => (
            <div key={i} className="flex items-start space-x-2 p-2 rounded bg-red-50">
              <span className="w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs mt-0.5">{i + 1}</span>
              <span className="text-sm text-red-800">{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-3">风险趋势摘要</h4>
        <div className="bg-blue-50 rounded p-3 mb-3">
          <p className="text-sm text-blue-800">{aiWorkSummary.recentRiskSummary}</p>
        </div>
        <div className="flex space-x-2">
          <span className="text-xs text-gray-500">待家长确认：{aiWorkSummary.pendingParentConfirmations}条</span>
          <span className="text-xs text-gray-500">超时项：{aiWorkSummary.overdueItems}条</span>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4 flex items-center space-x-2">
        <Sparkles size={18} className="text-indigo-500" /><span>AI 生成内容（待审核）</span>
      </h4>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 text-gray-600">类型</th>
            <th className="text-left py-3 px-4 text-gray-600">标题</th>
            <th className="text-left py-3 px-4 text-gray-600">关联学生</th>
            <th className="text-left py-3 px-4 text-gray-600">创建时间</th>
            <th className="text-left py-3 px-4 text-gray-600">状态</th>
            <th className="text-left py-3 px-4 text-gray-600">操作</th>
          </tr>
        </thead>
        <tbody>
          {aiGeneratedItems.map((item) => {
            return (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${typeColors[item.type]}`}>{item.type}</span>
                </td>
                <td className="py-3 px-4 text-gray-800">{item.title}</td>
                <td className="py-3 px-4 text-gray-600">{item.studentName}</td>
                <td className="py-3 px-4 text-gray-500">{item.createdAt}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${item.status === '已审核' ? 'bg-green-100 text-green-800' : item.status === '待审核' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>{item.status}</span>
                </td>
                <td className="py-3 px-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => showSuccess(`预览：${item.title}`)}><Eye size={14} /></button>
                  {item.status !== '已审核' && (
                    <button className="text-green-600 hover:text-green-800 text-xs" onClick={() => showSuccess(`${item.title} 已审核通过`)}><CheckCircle size={14} /></button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default CounselorAiAssistant;

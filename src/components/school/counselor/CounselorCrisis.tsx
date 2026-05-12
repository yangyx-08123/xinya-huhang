import { useState } from 'react';
import { Shield, CheckCircle, Circle, AlertTriangle } from 'lucide-react';
import { crisisDisposals } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const CounselorCrisis = ({ showSuccess }: Props) => {
  const [expandedId, setExpandedId] = useState<number | null>(1);
  return (
    <div className="space-y-6">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <AlertTriangle size={20} className="text-red-600" />
          <span className="font-medium text-red-800">危机处置流程卡</span>
        </div>
        <p className="text-sm text-red-600 mt-1">红色关注自动弹出流程卡，按步骤完成处置。所有操作留痕归档。</p>
      </div>
      {crisisDisposals.map((item) => (
        <div key={item.id} className="bg-white rounded-lg shadow-card p-6">
          <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}>
            <div>
              <div className="flex items-center space-x-2">
                <Shield size={20} className="text-red-500" />
                <span className="font-medium text-gray-800">{item.studentName}</span>
                <span className="text-sm text-gray-500">{item.className}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${item.status === '处置中' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>{item.status}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">触发来源：{item.triggerSource}</p>
              <p className="text-xs text-gray-400">触发时间：{item.triggerTime}</p>
            </div>
          </div>
          {expandedId === item.id && (
            <div className="space-y-2 mt-4">
              {item.steps.map((step) => (
                <div key={step.step} className={`flex items-center space-x-3 p-3 rounded-lg ${step.completed ? 'bg-green-50' : 'bg-gray-50'}`}>
                  {step.completed ? <CheckCircle size={18} className="text-green-500" /> : <Circle size={18} className="text-gray-400" />}
                  <div className="flex-1">
                    <span className={`text-sm ${step.completed ? 'text-green-700' : 'text-gray-600'}`}>{step.step}. {step.content}</span>
                  </div>
                  {!step.completed && (
                    <button className="text-sm text-primary hover:underline" onClick={() => showSuccess(`步骤${step.step}已标记完成`)}>标记完成</button>
                  )}
                </div>
              ))}
              <div className="flex space-x-3 mt-4 pt-4 border-t">
                <button className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess('危机处置记录已生成并归档')}>生成处置记录</button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm" onClick={() => showSuccess('已设置后续随访任务')}>设置随访任务</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CounselorCrisis;

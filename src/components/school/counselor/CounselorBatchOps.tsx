import { useState } from 'react';
import { Send, FileText, Clock, Bell } from 'lucide-react';
import { batchOperations } from '../../../data/school_extras';

interface Props { showSuccess: (msg: string) => void }

const opIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  '发送测评': Send, '导出档案': FileText, '设置随访': Clock, '发送通知': Bell,
};

const CounselorBatchOps = ({ showSuccess }: Props) => {
  const [selectedOp, setSelectedOp] = useState<string | null>(null);
  const [selectedScope, setSelectedScope] = useState('');
  return (
    <div className="space-y-6">
      <h4 className="text-md font-medium text-gray-800">批量操作</h4>
      <div className="grid grid-cols-2 gap-4">
        {batchOperations.map((op) => {
          const Icon = opIcons[op.type] || FileText;
          return (
            <div key={op.type} className="bg-white rounded-lg shadow-card p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg"><Icon size={20} className="text-primary" /></div>
                <div className="flex-1">
                  <h5 className="font-medium text-gray-800">{op.type}</h5>
                  <p className="text-sm text-gray-500 mt-1">{op.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {op.applicableTo.map((s) => <span key={s} className={`px-2 py-0.5 rounded text-xs cursor-pointer ${selectedScope === `${op.type}-${s}` ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`} onClick={() => { setSelectedOp(op.type); setSelectedScope(`${op.type}-${s}`); }}>{s}</span>)}
                  </div>
                  {selectedOp === op.type && (
                    <div className="mt-3 pt-3 border-t">
                      <button className="bg-primary text-white px-4 py-1.5 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess(`已发起批量${op.type}（${selectedScope.replace(`${op.type}-`, '')}），系统正在处理...`)}>
                        确认执行
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800"><strong>注意：</strong>批量操作仅用于同一类型、同一范围的学生群体。涉及敏感信息的批量导出需经管理员审批。</p>
      </div>
    </div>
  );
};

export default CounselorBatchOps;

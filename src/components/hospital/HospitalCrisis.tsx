import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Send } from 'lucide-react';
import { crisisCollaborations } from '../../data/hospital';

interface Props {
  onShowSuccess: (msg: string) => void;
}

const HospitalCrisis = ({ onShowSuccess }: Props) => {
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set([1]));
  const [adviceMap, setAdviceMap] = useState<Record<number, string>>({});

  const toggleExpand = (id: number) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleAddAdvice = (id: number) => {
    const advice = adviceMap[id]?.trim();
    if (!advice) {
      onShowSuccess('请输入建议内容');
      return;
    }
    onShowSuccess(`已添加协同建议：${advice.slice(0, 30)}${advice.length > 30 ? '...' : ''}`);
    setAdviceMap(prev => ({ ...prev, [id]: '' }));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-800">危机处置协同</h3>

      {/* Crisis collaboration list */}
      <div className="space-y-4">
        {crisisCollaborations.map(item => {
          const isExpanded = expandedIds.has(item.id);

          return (
            <div key={item.id} className="bg-white rounded-lg shadow-card p-4">
              {/* Header */}
              <div
                className="flex justify-between items-start cursor-pointer"
                onClick={() => toggleExpand(item.id)}
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-md font-medium text-gray-800">{item.studentName}</h4>
                    <span className="text-sm text-gray-500">{item.schoolName}</span>
                    <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                      {item.riskType}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      item.status === '协同中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">触发时间：{item.triggerTime}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              </div>

              {/* Expandable content */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t space-y-4">
                  {/* School actions */}
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">学校已采取措施</h5>
                    <div className="space-y-2 bg-gray-50 rounded p-3">
                      {item.schoolActions.map((action, i) => (
                        <div key={i} className="flex items-start space-x-2">
                          <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                          <span className="text-sm text-gray-700">{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hospital advice */}
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">医院处置建议</h5>
                    <p className="text-sm text-gray-700 bg-blue-50 rounded p-3 border border-blue-100">
                      {item.hospitalAdvice}
                    </p>
                  </div>

                  {/* Add advice */}
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">添加协同建议</h5>
                    <div className="space-y-2">
                      <textarea
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={3}
                        placeholder="请输入协同建议..."
                        value={adviceMap[item.id] ?? ''}
                        onChange={(e) =>
                          setAdviceMap(prev => ({ ...prev, [item.id]: e.target.value }))
                        }
                      />
                      <button
                        className="flex items-center space-x-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                        onClick={() => handleAddAdvice(item.id)}
                      >
                        <Send size={14} />
                        <span>提交建议</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HospitalCrisis;

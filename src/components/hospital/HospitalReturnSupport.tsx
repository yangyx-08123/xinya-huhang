import { useState } from 'react';
import { Plus, X, CheckCircle, Circle } from 'lucide-react';
import { returnSupportPlans } from '../../data/hospital';
import type { ReturnSupportPlan } from '../../data/hospital';

interface Props {
  onShowSuccess: (msg: string) => void;
}

const HospitalReturnSupport = ({ onShowSuccess }: Props) => {
  const [plans, setPlans] = useState<ReturnSupportPlan[]>(returnSupportPlans);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [showNewModal, setShowNewModal] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    schoolName: '',
    dischargeDate: '',
    returnDate: '',
    suggestions: '',
  });

  const toggleCheck = (planId: number, index: number) => {
    const key = `${planId}-${index}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const resetForm = () => {
    setFormData({ studentName: '', schoolName: '', dischargeDate: '', returnDate: '', suggestions: '' });
  };

  const handleSubmit = () => {
    if (!formData.studentName) {
      onShowSuccess('请填写学生姓名');
      return;
    }
    const suggestions = formData.suggestions
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    const newPlan: ReturnSupportPlan = {
      id: plans.length + 1,
      studentName: formData.studentName,
      schoolName: formData.schoolName,
      dischargeDate: formData.dischargeDate,
      returnDate: formData.returnDate,
      suggestions,
      schoolFollowUp: '',
    };
    setPlans([newPlan, ...plans]);
    resetForm();
    setShowNewModal(false);
    onShowSuccess(`已为 ${formData.studentName} 新建返校支持建议`);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-800">返校支持建议</h3>
        <button
          className="flex items-center space-x-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
          onClick={() => setShowNewModal(true)}
        >
          <Plus size={16} />
          <span>新建返校建议</span>
        </button>
      </div>

      {/* Support plan cards */}
      <div className="grid grid-cols-1 gap-4">
        {plans.map(plan => (
          <div key={plan.id} className="bg-white rounded-lg shadow-card p-4">
            <div className="mb-3">
              <div className="flex items-center space-x-3 mb-1">
                <h4 className="text-md font-medium text-gray-800">{plan.studentName}</h4>
                <span className="text-sm text-gray-500">{plan.schoolName}</span>
              </div>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span>出院日期：{plan.dischargeDate}</span>
                <span>返校日期：{plan.returnDate}</span>
              </div>
            </div>

            {/* Suggestions checklist */}
            <div className="space-y-2 bg-gray-50 rounded p-4">
              <h5 className="text-sm font-medium text-gray-700 mb-3">支持建议清单</h5>
              {plan.suggestions.map((suggestion, idx) => {
                const key = `${plan.id}-${idx}`;
                const checked = checkedItems[key] ?? false;
                return (
                  <div
                    key={idx}
                    className="flex items-start space-x-2 cursor-pointer"
                    onClick={() => toggleCheck(plan.id, idx)}
                  >
                    {checked ? (
                      <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                    ) : (
                      <Circle size={16} className="text-gray-300 mt-0.5 shrink-0" />
                    )}
                    <span className={`text-sm ${checked ? 'text-gray-500 line-through' : 'text-gray-700'}`}>
                      {idx + 1}. {suggestion}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* School follow-up */}
            {plan.schoolFollowUp && (
              <div className="mt-3 text-xs text-gray-500">
                <span className="font-medium">学校反馈：</span>
                {plan.schoolFollowUp}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* New plan modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-medium text-gray-800">新建返校支持建议</h3>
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
                <label className="block text-sm font-medium text-gray-600 mb-1">来源学校</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="请输入学校名称"
                  value={formData.schoolName}
                  onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">出院日期</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.dischargeDate}
                    onChange={(e) => setFormData({ ...formData, dischargeDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">返校日期</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.returnDate}
                    onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">支持建议（每行一条）</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={6}
                  placeholder="请输入支持建议，每行一条"
                  value={formData.suggestions}
                  onChange={(e) => setFormData({ ...formData, suggestions: e.target.value })}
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

export default HospitalReturnSupport;

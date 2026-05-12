import { Clock, Plus } from 'lucide-react';
import { followUpPlans } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const CounselorFollowUp = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h4 className="text-md font-medium text-gray-800">随访管理</h4>
      <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => showSuccess('打开新建随访计划')}>
        <Plus size={16} /><span>新建随访计划</span>
      </button>
    </div>
    <div className="grid grid-cols-3 gap-4">
      {[
        { label: '全部随访', value: followUpPlans.length, color: 'text-gray-800' },
        { label: '进行中', value: followUpPlans.filter(f => f.status === '进行中').length, color: 'text-blue-600' },
        { label: '本周待随访', value: 2, color: 'text-yellow-600' },
      ].map((item, i) => (
        <div key={i} className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess(`查看${item.label}`)}>
          <div className="text-gray-500 text-sm">{item.label}</div>
          <div className={`text-2xl font-semibold mt-2 ${item.color}`}>{item.value}</div>
        </div>
      ))}
    </div>
    {followUpPlans.map((plan) => (
      <div key={plan.id} className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Clock size={18} className="text-primary" />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-800">{plan.studentName}</span>
                <span className="text-sm text-gray-500">{plan.className}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${plan.status === '进行中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>{plan.status}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{plan.planType} · {plan.frequency} · 开始：{plan.startDate}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600"><strong>下次随访：</strong>{plan.nextDate}</div>
            <div className="text-xs text-gray-400 mt-1">最近记录：{plan.lastRecord}</div>
          </div>
        </div>
        <div className="flex space-x-2 mt-3 pt-3 border-t">
          <button className="text-sm text-primary hover:underline" onClick={() => showSuccess('记录随访结果')}>记录随访</button>
          <button className="text-sm text-gray-500 hover:underline" onClick={() => showSuccess('修改随访计划')}>修改计划</button>
        </div>
      </div>
    ))}
  </div>
);

export default CounselorFollowUp;

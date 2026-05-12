import { useState } from 'react';
import { Users, CheckCircle, Calendar, Clock, Plus, User } from 'lucide-react';
import { groupSupportPlans } from '../../data/community_extras';
import type { GroupSupportPlan } from '../../data/community_extras';

interface CommunityGroupSupportProps {
  showSuccess: (message: string) => void;
}

const statusBadge = (status: string) => {
  const colors: Record<string, string> = {
    '已完成': 'bg-green-50 text-green-700',
    '进行中': 'bg-teal-50 text-teal-700',
    '待完成': 'bg-amber-50 text-amber-700',
    '已加入': 'bg-teal-50 text-teal-700',
    '待加入': 'bg-amber-50 text-amber-700',
  };
  return colors[status] || 'bg-gray-50 text-gray-700';
};

const CommunityGroupSupport = ({
  showSuccess,
}: CommunityGroupSupportProps) => {
  const [plans] = useState<GroupSupportPlan[]>(groupSupportPlans);

  const handleMarkComplete = (planName: string, taskTitle: string) => {
    showSuccess(`任务 "${taskTitle}" 在计划 "${planName}" 中已标记为完成`);
  };

  const handleNewPlan = () => {
    showSuccess('新建协同计划功能已触发（模拟）');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Users size={24} className="text-primary" />
            多家庭协同支持
          </h1>
          <p className="text-gray-500 mt-1">管理多家庭协同支持计划与任务</p>
        </div>
        <button
          onClick={handleNewPlan}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600 text-sm transition-colors"
        >
          <Plus size={16} />
          新建协同计划
        </button>
      </div>

      {plans.map((plan) => (
        <div
          key={plan.id}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
        >
          {/* Plan Header */}
          <div className="mb-4 pb-4 border-b border-gray-100">
            <div className="flex items-start justify-between mb-2">
              <h2 className="text-lg font-semibold text-gray-800">
                {plan.name}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-xs bg-teal-50 text-teal-700">
                {plan.targetGroup}
              </span>
            </div>
            <p className="text-sm text-gray-500 mb-3">{plan.issue}</p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <User size={12} />
                协调人: {plan.coordinator}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {plan.startDate} ~ {plan.endDate}
              </span>
              <span className="flex items-center gap-1">
                <Users size={12} />
                {plan.families.length} 个家庭
              </span>
            </div>
          </div>

          {/* Families Table */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
              <Users size={14} />
              参与家庭
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-2 font-medium">学生姓名</th>
                    <th className="pb-2 font-medium">班级</th>
                    <th className="pb-2 font-medium">家庭类型</th>
                    <th className="pb-2 font-medium">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {plan.families.map((family, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-50"
                    >
                      <td className="py-2 font-medium text-gray-800">
                        {family.studentName}
                      </td>
                      <td className="py-2 text-gray-600">{family.className}</td>
                      <td className="py-2 text-gray-600">{family.familyType}</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(family.status)}`}
                        >
                          {family.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tasks Checklist */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
              <CheckCircle size={14} />
              协同任务
            </h3>
            <div className="space-y-2">
              {plan.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between bg-gray-50 rounded-lg p-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(task.status)}`}
                      >
                        {task.status}
                      </span>
                      <span className="font-medium text-gray-800 text-sm">
                        {task.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 ml-0">
                      <span className="flex items-center gap-1">
                        <User size={10} />
                        {task.assignedTo}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {task.deadline}
                      </span>
                    </div>
                  </div>
                  {task.status !== '已完成' && (
                    <button
                      onClick={() =>
                        handleMarkComplete(plan.name, task.title)
                      }
                      className="ml-3 flex items-center gap-1 px-3 py-1.5 bg-primary text-white rounded-md hover:bg-green-600 text-xs transition-colors whitespace-nowrap"
                    >
                      <CheckCircle size={12} />
                      标记完成
                    </button>
                  )}
                  {task.status === '已完成' && (
                    <span className="ml-3 flex items-center gap-1 text-xs text-green-600 whitespace-nowrap">
                      <CheckCircle size={12} />
                      已完成
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {plans.length === 0 && (
        <div className="text-center text-gray-400 py-12">
          暂无协同支持计划
        </div>
      )}
    </div>
  );
};

export default CommunityGroupSupport;

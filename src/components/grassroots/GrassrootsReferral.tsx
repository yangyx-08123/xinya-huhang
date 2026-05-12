import { Eye, CheckCircle } from 'lucide-react';

interface ReferralTask {
  id: number;
  patientName: string;
  age: number;
  from: string;
  to: string;
  reason: string;
  status: string;
  createTime: string;
  riskLevel: string;
  doctorAdvice: string;
  deadline: string;
}

interface GrassrootsReferralProps {
  reportedTasks: ReferralTask[];
  setSelectedReferral: (referral: ReferralTask) => void;
  setShowReferralModal: (show: boolean) => void;
  showSuccess: (message: string) => void;
}

const GrassrootsReferral: React.FC<GrassrootsReferralProps> = ({
  reportedTasks,
  setSelectedReferral,
  setShowReferralModal,
  showSuccess
}) => {
  return (
    <div className="space-y-6">
      {/* 转介任务统计 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-yellow-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('待签收任务详情已加载')}>
          <div className="text-gray-500 text-sm">待签收</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-1">{reportedTasks.filter(r => r.status === '待签收').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-blue-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('处理中任务详情已加载')}>
          <div className="text-gray-500 text-sm">处理中</div>
          <div className="text-2xl font-semibold text-blue-600 mt-1">{reportedTasks.filter(r => r.status === '已签收').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-green-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('已完成任务详情已加载')}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-1">{reportedTasks.filter(r => r.status === '已完成').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 border-l-4 border-red-500 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('高风险个案详情已加载')}>
          <div className="text-gray-500 text-sm">高风险个案</div>
          <div className="text-2xl font-semibold text-red-600 mt-1">{reportedTasks.filter(r => r.riskLevel === '高').length}</div>
        </div>
      </div>

      {/* 任务状态流转 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">任务状态说明</h4>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors" onClick={() => showSuccess('待签收状态说明已查看')}>
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <span className="text-yellow-800 font-medium">1</span>
            </div>
            <span className="text-sm text-gray-700">待签收</span>
          </div>
          <div className="text-gray-400">→</div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors" onClick={() => showSuccess('处理中状态说明已查看')}>
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-800 font-medium">2</span>
            </div>
            <span className="text-sm text-gray-700">处理中</span>
          </div>
          <div className="text-gray-400">→</div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors" onClick={() => showSuccess('待反馈状态说明已查看')}>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-800 font-medium">3</span>
            </div>
            <span className="text-sm text-gray-700">待反馈</span>
          </div>
          <div className="text-gray-400">→</div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors" onClick={() => showSuccess('已反馈状态说明已查看')}>
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-800 font-medium">4</span>
            </div>
            <span className="text-sm text-gray-700">已反馈</span>
          </div>
          <div className="text-gray-400">→</div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-secondary transition-colors" onClick={() => showSuccess('已完成状态说明已查看')}>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <CheckCircle size={16} className="text-gray-500" />
            </div>
            <span className="text-sm text-gray-700">已完成</span>
          </div>
        </div>
      </div>

      {/* 转介任务列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">转介任务列表</h4>
          <div className="flex items-center gap-2">
            <select className="px-3 py-1.5 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-secondary" onChange={() => showSuccess('筛选条件已更新')}>
              <option value="">全部状态</option>
              <option value="待签收">待签收</option>
              <option value="已签收">已签收</option>
              <option value="已完成">已完成</option>
            </select>
          </div>
        </div>
        <div className="space-y-4">
          {reportedTasks.map(referral => (
            <div key={referral.id} className="p-4 border border-gray-200 rounded-lg hover:border-secondary transition-colors cursor-pointer" onClick={() => {
              setSelectedReferral(referral);
              setShowReferralModal(true);
              showSuccess('转介详情已打开');
            }}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-medium text-gray-800">{referral.patientName}</span>
                    <span className="text-gray-500">({referral.age}岁)</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${referral.riskLevel === '高' ? 'bg-red-100 text-red-800' : referral.riskLevel === '中' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      {referral.riskLevel}风险
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs ${referral.status === '待签收' ? 'bg-yellow-100 text-yellow-800' : referral.status === '已签收' ? 'bg-blue-100 text-blue-800' : referral.status === '已完成' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {referral.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">来源机构:</span>
                      <span className="ml-2 text-gray-800">{referral.from}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">转介去向:</span>
                      <span className="ml-2 text-gray-800">{referral.to}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">要求完成:</span>
                      <span className="ml-2 text-gray-800">{referral.deadline}</span>
                    </div>
                  </div>
                  <div className="mt-2 text-sm">
                    <span className="text-gray-500">转介原因:</span>
                    <span className="ml-2 text-gray-800">{referral.reason}</span>
                  </div>
                  <div className="mt-2 p-2 bg-blue-50 rounded text-sm">
                    <span className="text-blue-700">医生建议: {referral.doctorAdvice}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="text-blue-600 hover:text-blue-800" onClick={(e) => {
                      e.stopPropagation();
                      setSelectedReferral(referral);
                      setShowReferralModal(true);
                      showSuccess('转介详情已打开');
                    }}
                  >
                    <Eye size={18} />
                  </button>
                  {referral.status === '待签收' && (
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600" onClick={(e) => {
                        e.stopPropagation();
                        setSelectedReferral(referral);
                        setShowReferralModal(true);
                        showSuccess('签收确认已打开');
                      }}
                    >
                      签收
                    </button>
                  )}
                  {referral.status === '已签收' && (
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600" onClick={(e) => {
                        e.stopPropagation();
                        setSelectedReferral(referral);
                        showSuccess('反馈功能已打开');
                      }}
                    >
                      反馈
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GrassrootsReferral;

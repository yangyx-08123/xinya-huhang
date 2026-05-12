import { useState } from 'react';
import { Eye, X, CheckCircle, AlertCircle, ArrowLeftCircle } from 'lucide-react';
import { referralReceives } from '../../data/hospital';
import type { ReferralReceiveItem } from '../../data/hospital';

interface Props {
  onShowSuccess: (msg: string) => void;
}

const urgencyBadge = (urgency: string) => {
  switch (urgency) {
    case '紧急':
      return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">紧急</span>;
    default:
      return <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">一般</span>;
  }
};

const statusBadge = (status: string) => {
  switch (status) {
    case '待接收':
      return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">待接收</span>;
    case '已接收':
      return <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">已接收</span>;
    case '已预约':
      return <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-800">已预约</span>;
    case '已接诊':
      return <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">已接诊</span>;
    case '已完成':
      return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">已完成</span>;
    default:
      return <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{status}</span>;
  }
};

const HospitalReferralReceive = ({ onShowSuccess }: Props) => {
  const [selectedItem, setSelectedItem] = useState<ReferralReceiveItem | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const openDetail = (item: ReferralReceiveItem) => {
    setSelectedItem(item);
    setShowDetailModal(true);
  };

  const closeDetail = () => {
    setShowDetailModal(false);
    setSelectedItem(null);
  };

  const handleAccept = () => {
    if (selectedItem) {
      onShowSuccess(`已接收 ${selectedItem.studentName} 的转介信息`);
      closeDetail();
    }
  };

  const handleReturn = () => {
    if (selectedItem) {
      onShowSuccess(`已退回 ${selectedItem.studentName} 的转介材料，要求补充`);
      closeDetail();
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-800">转介信息接收</h3>

      {/* List of referral cards */}
      <div className="space-y-4">
        {referralReceives.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-card p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-md font-medium text-gray-800">{item.studentName}</h4>
                  <span className="text-sm text-gray-500">{item.schoolName} · {item.className}</span>
                  {urgencyBadge(item.urgency)}
                  {statusBadge(item.status)}
                </div>
                <p className="text-sm text-gray-600">{item.reason}</p>
                <p className="text-xs text-gray-500 mt-1">{item.submitTime}</p>
              </div>
              <button
                className="ml-4 flex items-center space-x-1 px-3 py-2 text-sm text-primary border border-primary rounded-md hover:bg-primary hover:text-white transition-colors"
                onClick={() => openDetail(item)}
              >
                <Eye size={14} />
                <span>查看详情</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Modal header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-medium text-gray-800">
                {selectedItem.studentName} - 转介详情
              </h3>
              <button
                className="text-gray-400 hover:text-gray-600"
                onClick={closeDetail}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal body */}
            <div className="p-4 space-y-4">
              {/* Basic info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">学生姓名</label>
                  <p className="text-sm text-gray-800">{selectedItem.studentName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">班级</label>
                  <p className="text-sm text-gray-800">{selectedItem.className}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">来源学校</label>
                  <p className="text-sm text-gray-800">{selectedItem.schoolName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">提交时间</label>
                  <p className="text-sm text-gray-800">{selectedItem.submitTime}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">紧急程度</label>
                  <p className="text-sm">{urgencyBadge(selectedItem.urgency)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">状态</label>
                  <p className="text-sm">{statusBadge(selectedItem.status)}</p>
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">转介原因</label>
                <p className="text-sm text-gray-800 bg-gray-50 rounded p-3">{selectedItem.reason}</p>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">情况摘要</label>
                <p className="text-sm text-gray-800 bg-gray-50 rounded p-3">{selectedItem.summary}</p>
              </div>

              {/* Material checklist */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">转介材料清单</label>
                <div className="grid grid-cols-2 gap-2 bg-gray-50 rounded p-4">
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.basicInfo ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.basicInfo ? 'text-gray-800' : 'text-gray-400'}`}>
                      基本信息
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.riskDescription ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.riskDescription ? 'text-gray-800' : 'text-gray-400'}`}>
                      风险描述
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.teacherObservation ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.teacherObservation ? 'text-gray-800' : 'text-gray-400'}`}>
                      教师观察
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.parentObservation ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.parentObservation ? 'text-gray-800' : 'text-gray-400'}`}>
                      家长观察
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.counselorAssessment ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.counselorAssessment ? 'text-gray-800' : 'text-gray-400'}`}>
                      心理老师评估
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.schoolSupport ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.schoolSupport ? 'text-gray-800' : 'text-gray-400'}`}>
                      学校支持措施
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedItem.materials.parentComm ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <AlertCircle size={16} className="text-gray-300" />
                    )}
                    <span className={`text-sm ${selectedItem.materials.parentComm ? 'text-gray-800' : 'text-gray-400'}`}>
                      家长沟通记录
                    </span>
                  </div>
                </div>
              </div>

              {/* High risk flags */}
              {selectedItem.materials.highRiskFlags.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">高风险标志</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.materials.highRiskFlags.map((flag, i) => (
                      <span key={i} className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                        {flag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal footer */}
            <div className="flex justify-end space-x-3 p-4 border-t bg-gray-50">
              <button
                className="flex items-center space-x-1 px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                onClick={handleReturn}
              >
                <ArrowLeftCircle size={16} />
                <span>退回补充材料</span>
              </button>
              <button
                className="flex items-center space-x-1 px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary/90"
                onClick={handleAccept}
              >
                <CheckCircle size={16} />
                <span>接收</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HospitalReferralReceive;

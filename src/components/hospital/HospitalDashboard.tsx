import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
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

const HospitalDashboard = ({ onShowSuccess }: Props) => {
  const [selectedItem, setSelectedItem] = useState<ReferralReceiveItem | null>(null);
  const truncate = (text: string, max: number) =>
    text.length > max ? text.slice(0, max) + '...' : text;

  const recentReceives: ReferralReceiveItem[] = referralReceives;

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-800">转介工作台</h3>

      {/* Stats cards */}
      <div className="grid grid-cols-4 gap-6">
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => onShowSuccess('查看待接收转介')}
        >
          <div className="text-gray-500 text-sm">待接收</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">3</div>
        </div>
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => onShowSuccess('查看处理中转介')}
        >
          <div className="text-gray-500 text-sm">处理中</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">2</div>
        </div>
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => onShowSuccess('查看已完成转介')}
        >
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">12</div>
        </div>
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => onShowSuccess('查看紧急待处理转介')}
        >
          <div className="text-gray-500 text-sm">紧急待处理</div>
          <div className="text-2xl font-semibold text-red-600 mt-2">1</div>
        </div>
      </div>

      {/* Recent referral receives table */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">最近转介接收</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">序号</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">学生姓名</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">来源学校</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">转介原因</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">紧急程度</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">状态</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">时间</th>
              </tr>
            </thead>
            <tbody>
              {recentReceives.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  <td className="py-2 px-4 text-sm text-gray-800">{index + 1}</td>
                  <td className="py-2 px-4 text-sm font-medium text-gray-800">{item.studentName}</td>
                  <td className="py-2 px-4 text-sm text-gray-600">{item.schoolName}</td>
                  <td className="py-2 px-4 text-sm text-gray-600">{truncate(item.reason, 25)}</td>
                  <td className="py-2 px-4 text-sm">{urgencyBadge(item.urgency)}</td>
                  <td className="py-2 px-4 text-sm">{statusBadge(item.status)}</td>
                  <td className="py-2 px-4 text-sm text-gray-500">{item.submitTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedItem(null)}>
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[85vh] overflow-y-auto m-4" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-semibold text-gray-800">转介详情 — {selectedItem.studentName}</h3>
              <button onClick={() => setSelectedItem(null)} className="p-1 hover:bg-gray-100 rounded"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-sm text-gray-500">学生姓名：</span><span className="font-medium">{selectedItem.studentName}</span></div>
                <div><span className="text-sm text-gray-500">班级：</span><span>{selectedItem.className}</span></div>
                <div><span className="text-sm text-gray-500">来源学校：</span><span>{selectedItem.schoolName}</span></div>
                <div><span className="text-sm text-gray-500">提交时间：</span><span>{selectedItem.submitTime}</span></div>
                <div><span className="text-sm text-gray-500">紧急程度：</span>{urgencyBadge(selectedItem.urgency)}</div>
                <div><span className="text-sm text-gray-500">状态：</span>{statusBadge(selectedItem.status)}</div>
              </div>

              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-1">转介原因</h5>
                <p className="text-sm text-gray-600 bg-gray-50 rounded p-3">{selectedItem.reason}</p>
              </div>

              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-1">AI摘要</h5>
                <p className="text-sm text-gray-600 bg-blue-50 rounded p-3">{selectedItem.summary}</p>
              </div>

              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-2">转介材料清单</h5>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'basicInfo', label: '学生基本信息' },
                    { key: 'riskDescription', label: '风险表现描述' },
                    { key: 'teacherObservation', label: '班主任观察摘要' },
                    { key: 'parentObservation', label: '家长观察摘要' },
                    { key: 'counselorAssessment', label: '心理老师评估' },
                    { key: 'schoolSupport', label: '学校已采取支持措施' },
                    { key: 'parentComm', label: '家校沟通情况' },
                  ].map((m) => (
                    <div key={m.key} className="flex items-center space-x-2 text-sm">
                      {selectedItem.materials[m.key as keyof typeof selectedItem.materials] ? (
                        <CheckCircle size={16} className="text-green-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                      )}
                      <span className={selectedItem.materials[m.key as keyof typeof selectedItem.materials] ? 'text-gray-800' : 'text-gray-400'}>{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedItem.materials.highRiskFlags.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <h5 className="text-sm font-medium text-red-700 mb-1">高危标记</h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedItem.materials.highRiskFlags.map((f) => (
                      <span key={f} className="px-2 py-0.5 bg-red-100 text-red-800 rounded text-xs">{f}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-4 border-t">
                <button className="flex-1 bg-primary text-white py-2 rounded-md hover:bg-primary/90" onClick={() => { onShowSuccess('转介已接收'); setSelectedItem(null); }}>接收转介</button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-50" onClick={() => { onShowSuccess('已退回，需补充材料'); setSelectedItem(null); }}>退回补充材料</button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-50" onClick={() => setSelectedItem(null)}>关闭</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HospitalDashboard;

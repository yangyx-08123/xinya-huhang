import { FileText, CheckCircle, XCircle, Shield, Eye } from 'lucide-react';
import { exportRequests } from '../../../data/school_extras';

interface Props { showSuccess: (msg: string) => void }

const statusBadges: Record<string, string> = {
  '待审批': 'bg-yellow-100 text-yellow-800',
  '已批准': 'bg-green-100 text-green-800',
  '已拒绝': 'bg-red-100 text-red-800',
};

const AdminExportApproval = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h4 className="text-md font-medium text-gray-800">数据导出审批</h4>
      <button className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess('已提交数据导出申请')}>
        提交导出申请
      </button>
    </div>
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看全部申请')}>
        <div className="text-gray-500 text-sm">全部申请</div>
        <div className="text-2xl font-semibold mt-2">{exportRequests.length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看待审批')}>
        <div className="text-yellow-600 text-sm">待审批</div>
        <div className="text-2xl font-semibold text-yellow-600 mt-2">{exportRequests.filter(r => r.status === '待审批').length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看敏感数据申请')}>
        <div className="text-red-600 text-sm">含敏感数据</div>
        <div className="text-2xl font-semibold text-red-600 mt-2">{exportRequests.filter(r => r.sensitiveData).length}</div>
      </div>
    </div>
    {exportRequests.map((req) => (
      <div key={req.id} className={`bg-white rounded-lg shadow-card p-4 border-l-4 ${req.sensitiveData ? 'border-red-500' : req.status === '待审批' ? 'border-yellow-500' : req.status === '已批准' ? 'border-green-500' : 'border-gray-400'}`}>
        <div className="flex justify-between items-start">
          <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg ${req.sensitiveData ? 'bg-red-100' : 'bg-gray-100'}`}>
              {req.sensitiveData ? <Shield size={18} className="text-red-500" /> : <FileText size={18} className="text-gray-500" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-800">{req.exportType}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadges[req.status]}`}>{req.status}</span>
                {req.sensitiveData && <span className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-800">含敏感数据</span>}
              </div>
              <p className="text-sm text-gray-600 mt-1">申请人：{req.applicant}（{req.role}）· 范围：{req.scope}</p>
              <p className="text-sm text-gray-500 mt-1">原因：{req.reason}</p>
              <p className="text-xs text-gray-400 mt-1">申请时间：{req.requestTime} {req.approver && `· 审批人：${req.approver}`}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            {req.status === '待审批' && (
              <>
                <button className="bg-green-500 text-white px-3 py-1.5 rounded-md text-sm hover:bg-green-600 flex items-center space-x-1" onClick={() => showSuccess(`已批准 ${req.applicant} 的 ${req.exportType} 申请`)}>
                  <CheckCircle size={14} /> <span>批准</span>
                </button>
                <button className="border border-red-300 text-red-600 px-3 py-1.5 rounded-md text-sm hover:bg-red-50 flex items-center space-x-1" onClick={() => showSuccess(`已拒绝 ${req.exportType} 申请`)}>
                  <XCircle size={14} /> <span>拒绝</span>
                </button>
              </>
            )}
            <button className="text-blue-600 hover:text-blue-800" onClick={() => showSuccess(`查看 ${req.exportType} 详情`)}><Eye size={16} /></button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default AdminExportApproval;

import { Share2, FileText, CheckCircle, Clock } from 'lucide-react';
import { counselorReferrals } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const statusColors: Record<string, string> = {
  '待授权': 'bg-yellow-100 text-yellow-800',
  '已授权': 'bg-blue-100 text-blue-800',
  '已提交': 'bg-purple-100 text-purple-800',
  '已接收': 'bg-green-100 text-green-800',
  '已完成': 'bg-green-200 text-green-900',
};

const CounselorReferral = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <p className="text-sm text-blue-800"><strong>转介流程：</strong>心理老师发起 → 家长授权 → 生成转介单 → 提交医院端 → 医院反馈接收状态 → 学校持续随访</p>
    </div>
    {counselorReferrals.map((ref) => (
      <div key={ref.id} className="bg-white rounded-lg shadow-card p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center space-x-2">
              <Share2 size={20} className="text-primary" />
              <span className="font-medium text-gray-800 text-lg">{ref.studentName}</span>
              <span className="text-sm text-gray-500">{ref.className}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[ref.status]}`}>{ref.status}</span>
            </div>
          </div>
          <span className="text-xs text-gray-400">提交时间：{ref.submitTime}</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <h5 className="text-sm font-medium text-gray-700 mb-2">转介原因</h5>
          <p className="text-sm text-gray-600">{ref.reason}</p>
        </div>
        <div className="mb-4">
          <h5 className="text-sm font-medium text-gray-700 mb-2">目标机构：{ref.targetHospital}</h5>
          <div className="flex items-center space-x-2">
            <span className={`text-sm ${ref.parentAuthorized ? 'text-green-600' : 'text-yellow-600'}`}>
              {ref.parentAuthorized ? <CheckCircle size={14} className="inline mr-1" /> : <Clock size={14} className="inline mr-1" />}
              {ref.parentAuthorized ? '家长已授权' : '等待家长授权'}
            </span>
          </div>
        </div>
        <div>
          <h5 className="text-sm font-medium text-gray-700 mb-2">转介材料清单</h5>
          <div className="flex flex-wrap gap-2">
            {ref.materials.map((m) => <span key={m} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs flex items-center space-x-1"><FileText size={12} /><span>{m}</span></span>)}
          </div>
        </div>
        <div className="flex space-x-3 mt-4 pt-4 border-t">
          <button className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess('AI正在生成转介材料草稿...')}>生成转介材料</button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm" onClick={() => showSuccess('已发送至家长端待授权')}>发送家长授权</button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm" onClick={() => showSuccess('已提交至医院端')}>提交医院端</button>
        </div>
      </div>
    ))}
  </div>
);

export default CounselorReferral;

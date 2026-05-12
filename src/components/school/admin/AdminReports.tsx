import { FileText, Download } from 'lucide-react';

interface Props { showSuccess: (msg: string) => void }

const reportTypes = [
  { id: 1, name: '月度工作报告', desc: '本月心理健康工作数据汇总、咨询情况、班主任上报、家校沟通、活动开展和随访情况', icon: FileText },
  { id: 2, name: '学期心理健康工作总结', desc: '本学期心理工作全面总结，包括测评、咨询、团辅、转介、家校协同和重点工作', icon: FileText },
  { id: 3, name: '心理健康月活动总结', desc: '心理健康月活动参与情况、反馈统计和效果评估', icon: FileText },
  { id: 4, name: '重点学生随访情况汇总', desc: '红色/黄色关注学生随访情况、状态变化和支持效果', icon: FileText },
  { id: 5, name: '家校协同情况报告', desc: '家校沟通次数、家长确认率、家长课堂参与和家庭观察完成情况', icon: FileText },
  { id: 6, name: '班主任上报与处理情况报告', desc: '班主任上报数量、处理进度、超时情况和心理老师响应时间', icon: FileText },
];

const AdminReports = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <p className="text-sm text-blue-800"><strong>AI辅助报告生成：</strong>系统自动汇总平台数据，生成结构化报告草稿（含数据统计、图表和文字说明）。心理老师审核后可导出Word/PDF。</p>
    </div>
    <div className="grid grid-cols-2 gap-4">
      {reportTypes.map((r) => (
        <div key={r.id} className="bg-white rounded-lg shadow-card p-4 hover:shadow-md transition-shadow">
          <div className="flex items-start space-x-3">
            <FileText size={24} className="text-primary mt-1" />
            <div className="flex-1">
              <h5 className="font-medium text-gray-800">{r.name}</h5>
              <p className="text-sm text-gray-500 mt-1">{r.desc}</p>
              <div className="flex space-x-2 mt-3">
                <button className="bg-primary text-white px-3 py-1.5 rounded-md text-sm hover:bg-primary/90 flex items-center space-x-1" onClick={() => showSuccess(`AI正在生成${r.name}草稿...`)}>
                  <Download size={14} /><span>AI生成草稿</span>
                </button>
                <button className="border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md text-sm" onClick={() => showSuccess('报告已导出为PDF')}>导出PDF</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default AdminReports;

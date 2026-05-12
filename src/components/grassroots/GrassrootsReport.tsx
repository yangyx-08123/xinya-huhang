import { AlertTriangle, Plus, Eye, Edit } from 'lucide-react';
import type { CaseType } from '../../types';

interface ReportFormState {
  name: string;
  gender: string;
  age: string;
  town: string;
  channel: string;
  symptoms: string;
  duration: string;
  riskLevel: string;
  emergencyContact: string;
  emergencyPhone: string;
  remark: string;
}

interface GrassrootsReportProps {
  reportedCases: CaseType[];
  reportForm: ReportFormState;
  reportFormErrors: {[key: string]: string};
  setReportForm: (form: ReportFormState) => void;
  setReportFormErrors: (errors: {[key: string]: string}) => void;
  setShowCaseFormModal: (show: boolean) => void;
  setSelectedCase: (caseItem: CaseType | null) => void;
  setShowCaseDetailModal: (show: boolean) => void;
  showSuccess: (message: string) => void;
}

const GrassrootsReport: React.FC<GrassrootsReportProps> = ({
  reportedCases,
  setReportForm,
  setReportFormErrors,
  setShowCaseFormModal,
  setSelectedCase,
  setShowCaseDetailModal,
  showSuccess,
}) => {
  return (
    <div className="space-y-6">
      {/* 上报说明 */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="text-blue-500 mt-0.5" size={20} />
          <div>
            <h4 className="font-medium text-blue-800">如何正确上报个案？</h4>
            <p className="text-sm text-blue-700 mt-1">当您发现居民存在心理异常表现时（如情绪低落、行为异常、失眠焦虑等），请及时填写此表单上报。上报后，专业团队将在24小时内进行评估和处理。</p>
          </div>
        </div>
      </div>

      {/* 上报表单 */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-medium text-gray-800">新增个案上报</h4>
          <button
            className="bg-secondary text-white px-4 py-2 rounded-md hover:bg-secondary/90 flex items-center gap-2"
            onClick={() => {
              setReportForm({name: '', gender: '男', age: '', town: '延庆镇', channel: '社区发现', symptoms: '', duration: '', riskLevel: '中', emergencyContact: '', emergencyPhone: '', remark: ''});
              setReportFormErrors({});
              setShowCaseFormModal(true);
              showSuccess('上报表单已打开');
            }}
          >
            <Plus size={16} />
            <span>填写上报表</span>
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <button
            className="p-4 border-2 border-secondary border-dashed rounded-lg hover:bg-secondary hover:bg-opacity-5 transition-colors cursor-pointer"
            onClick={() => {
              setReportForm({name: '', gender: '男', age: '', town: '延庆镇', channel: '社区发现', symptoms: '', duration: '', riskLevel: '中', emergencyContact: '', emergencyPhone: '', remark: ''});
              setReportFormErrors({});
              setShowCaseFormModal(true);
              showSuccess('上报表单已打开');
            }}
          >
            <div className="text-secondary font-medium">+ 新增个案</div>
            <div className="text-sm text-gray-500 mt-1">点击填写个案上报表</div>
          </button>
        </div>
      </div>

      {/* 已上报记录 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">已上报记录</h4>
          <div className="flex items-center gap-2">
            <select className="px-3 py-1.5 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-secondary" onChange={() => showSuccess('筛选条件已更新')}>
              <option value="">全部状态</option>
              <option value="已上报">已上报</option>
              <option value="处理中">处理中</option>
              <option value="已处理">已处理</option>
            </select>
            <select className="px-3 py-1.5 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-secondary" onChange={() => showSuccess('筛选条件已更新')}>
              <option value="">全部风险</option>
              <option value="高">高风险</option>
              <option value="中">中风险</option>
              <option value="低">低风险</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">年龄</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">性别</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">所属乡镇</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">发现渠道</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">风险等级</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">上报时间</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {reportedCases.map((caseItem, index) => (
                <tr key={caseItem.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-800 font-medium">{caseItem.name}</td>
                  <td className="py-3 px-4 text-gray-800">{caseItem.age}</td>
                  <td className="py-3 px-4 text-gray-800">{caseItem.gender}</td>
                  <td className="py-3 px-4 text-gray-800">{caseItem.town}</td>
                  <td className="py-3 px-4 text-gray-800">{caseItem.channel}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${caseItem.riskLevel === '高' ? 'bg-red-100 text-red-800' : caseItem.riskLevel === '中' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      {caseItem.riskLevel}风险
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${caseItem.status === '已处理' ? 'bg-green-100 text-green-800' : caseItem.status === '处理中' || caseItem.status === '已接收' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {caseItem.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-800">{caseItem.reportTime}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => {
                          setSelectedCase(caseItem);
                          setShowCaseDetailModal(true);
                          showSuccess('个案详情已打开');
                        }}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="text-secondary hover:text-secondary/80"
                        onClick={() => showSuccess('转介申请已提交至延庆区精神病医院')}
                      >
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GrassrootsReport;

import React from 'react';
import { Plus, Eye, Edit, CheckCircle, ChevronRight } from 'lucide-react';
import type { Assessment } from '../../types';

interface Props {
  assessments: Assessment[];
  onShowSuccess: (message: string) => void;
  setShowAssessmentForm: (show: boolean) => void;
  setShowReferralForm: (show: boolean) => void;
  onNewAssessment?: () => void;
}

const DoctorAssessment: React.FC<Props> = ({
  assessments,
  onShowSuccess,
  setShowAssessmentForm,
  setShowReferralForm,
}) => {
  return (
    <div className="space-y-4">
      {/* 评估统计 */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看待评估案例');
        }}>
          <div className="text-gray-500 text-sm">待评估</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">12</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看处理中案例');
        }}>
          <div className="text-gray-500 text-sm">处理中</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">8</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看已完成案例');
        }}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">45</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看全部评估');
        }}>
          <div className="text-gray-500 text-sm">总评估数</div>
          <div className="text-2xl font-semibold text-gray-800 mt-2">65</div>
        </div>
      </div>

      {/* 评估详情与分流 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">分级评估与精准分流</h4>
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => {
            setShowAssessmentForm(true);
            onShowSuccess('打开新增评估表单');
          }}>
            <Plus size={16} />
            <span>新增评估</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：评估信息 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">居民信息</h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">姓名：</span>
                    <span className="text-sm text-gray-800">张三</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">年龄：</span>
                    <span className="text-sm text-gray-800">32岁</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">性别：</span>
                    <span className="text-sm text-gray-800">男</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">地址：</span>
                    <span className="text-sm text-gray-800">延庆区延庆镇</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">评估信息</h5>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">评估日期：</span>
                    <span className="text-sm text-gray-800">2025-01-10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">评估医生：</span>
                    <span className="text-sm text-gray-800">张医生</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">评估方式：</span>
                    <span className="text-sm text-gray-800">量表评估</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 中间：风险评估 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">风险等级评估</h5>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>系统建议风险等级</span>
                      <span className="font-medium text-red-600">高风险</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">人工校正风险等级</label>
                    <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="高">高风险</option>
                      <option value="中">中风险</option>
                      <option value="低">低风险</option>
                      <option value="正常">正常</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">评估得分</label>
                    <div className="text-2xl font-semibold text-gray-800">85</div>
                    <div className="text-xs text-gray-500 mt-1">PHQ-9量表得分</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：服务路径推荐 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">服务路径推荐</h5>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 p-2 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors" onClick={() => {
                    setShowReferralForm(true);
                    onShowSuccess('选择转介至延庆区精神病医院');
                  }}>
                    <CheckCircle size={16} className="text-blue-600" />
                    <span className="text-sm">转介至延庆区精神病医院</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onShowSuccess('选择定期心理疏导')}>
                    <CheckCircle size={16} className="text-gray-400" />
                    <span className="text-sm">定期心理疏导</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onShowSuccess('选择家属协同干预')}>
                    <CheckCircle size={16} className="text-gray-400" />
                    <span className="text-sm">家属协同干预</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors" onClick={() => onShowSuccess('选择24小时热线支持')}>
                    <CheckCircle size={16} className="text-gray-400" />
                    <span className="text-sm">24小时热线支持</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">可派发任务</h5>
                <div className="space-y-2">
                  <button className="w-full flex justify-between items-center p-2 border rounded-md hover:bg-gray-50" onClick={() => {
                    setShowReferralForm(true);
                    onShowSuccess('发起转介任务');
                  }}>
                    <span className="text-sm">发起转介</span>
                    <ChevronRight size={16} />
                  </button>
                  <button className="w-full flex justify-between items-center p-2 border rounded-md hover:bg-gray-50" onClick={() => {
                    onShowSuccess('安排随访任务');
                  }}>
                    <span className="text-sm">安排随访</span>
                    <ChevronRight size={16} />
                  </button>
                  <button className="w-full flex justify-between items-center p-2 border rounded-md hover:bg-gray-50" onClick={() => {
                    onShowSuccess('预约门诊');
                  }}>
                    <span className="text-sm">预约门诊</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 评估列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">评估列表</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">居民姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">评估得分</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">风险等级</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">建议措施</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {assessments.map((assessment, index) => (
                <tr key={assessment.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-800">{assessment.patient}</td>
                  <td className="py-3 px-4 text-gray-800">{assessment.score}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${assessment.level === '重度' ? 'bg-red-100 text-red-800' : assessment.level === '中度' ? 'bg-yellow-100 text-yellow-800' : assessment.level === '轻度' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {assessment.level}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-800">{assessment.suggestion}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${assessment.status === '待处理' ? 'bg-yellow-100 text-yellow-800' : assessment.status === '处理中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {assessment.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800" onClick={() => alert('查看评估详情')}><Eye size={16} /></button>
                    <button className="text-green-600 hover:text-green-800" onClick={() => alert('编辑评估记录')}><Edit size={16} /></button>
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

export default DoctorAssessment;

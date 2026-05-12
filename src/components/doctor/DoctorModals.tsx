import React from 'react';
import { XCircle, AlertCircle } from 'lucide-react';
import type { PatientDetail } from '../../types';

// ========== AddProfileModal ==========
interface AddProfileModalProps {
  show: boolean;
  onClose: () => void;
  onShowSuccess: (message: string) => void;
}

export const AddProfileModal: React.FC<AddProfileModalProps> = ({ show, onClose, onShowSuccess }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">新增居民档案</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => {
              onClose();
              onShowSuccess('已取消新增档案');
            }}
          >
            <XCircle size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">姓名 *</label>
              <input type="text" placeholder="请输入居民姓名" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">性别</label>
              <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">请选择</option>
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">年龄</label>
              <input type="number" placeholder="请输入年龄" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
              <input type="text" placeholder="请输入联系电话" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">地址</label>
            <input type="text" placeholder="请输入地址" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">家属联系人</label>
            <input type="text" placeholder="请输入家属姓名" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">家属电话</label>
            <input type="text" placeholder="请输入家属电话" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">风险标签</label>
            <div className="flex flex-wrap gap-2">
              {['抑郁倾向', '焦虑倾向', '失眠', '自杀风险', '家庭矛盾', '学业压力', '工作压力', '社会隔离'].map(tag => (
                <label key={tag} className="flex items-center space-x-1 px-3 py-1 border rounded-full cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="form-checkbox" />
                  <span className="text-sm">{tag}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">来源渠道</label>
            <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">请选择</option>
              <option value="社区">社区筛查</option>
              <option value="学校">学校上报</option>
              <option value="卫生院">乡镇卫生院</option>
              <option value="热线">心理热线</option>
              <option value="医院">医院转介</option>
              <option value="自主">自主求助</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={() => {
                onClose();
                onShowSuccess('已取消新增档案');
              }}
            >
              取消
            </button>
            <button
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
              onClick={() => {
                onClose();
                onShowSuccess('档案创建成功');
              }}
            >
              提交创建
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== AddAssessmentModal ==========
interface AddAssessmentModalProps {
  show: boolean;
  onClose: () => void;
  onShowSuccess: (message: string) => void;
}

export const AddAssessmentModal: React.FC<AddAssessmentModalProps> = ({ show, onClose, onShowSuccess }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">新增评估</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => {
              onClose();
              onShowSuccess('已取消新增评估');
            }}
          >
            <XCircle size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">居民姓名 *</label>
            <input type="text" placeholder="请输入居民姓名" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">年龄</label>
              <input type="number" placeholder="请输入年龄" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">性别</label>
              <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">请选择</option>
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">评估量表</label>
            <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">请选择</option>
              <option value="PHQ-9">PHQ-9（抑郁症筛查）</option>
              <option value="GAD-7">GAD-7（焦虑症筛查）</option>
              <option value="SDS">SDS（抑郁自评量表）</option>
              <option value="SAS">SAS（焦虑自评量表）</option>
              <option value="SCL-90">SCL-90（症状自评量表）</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">评估得分</label>
            <input type="number" placeholder="请输入评估得分" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">主要症状描述</label>
            <textarea placeholder="请描述主要症状" rows={3} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">风险等级判断</label>
            <div className="flex space-x-4">
              {['高风险', '中风险', '低风险', '正常'].map(level => (
                <label key={level} className="flex items-center space-x-1 cursor-pointer">
                  <input type="radio" name="riskLevel" className="form-radio" />
                  <span className="text-sm">{level}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={() => {
                onClose();
                onShowSuccess('已取消新增评估');
              }}
            >
              取消
            </button>
            <button
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
              onClick={() => {
                onClose();
                onShowSuccess('评估创建成功');
              }}
            >
              提交评估
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== AddCrisisModal ==========
interface AddCrisisModalProps {
  show: boolean;
  onClose: () => void;
  onShowSuccess: (message: string) => void;
}

export const AddCrisisModal: React.FC<AddCrisisModalProps> = ({ show, onClose, onShowSuccess }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">新增危机记录</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => {
              onClose();
              onShowSuccess('已取消新增记录');
            }}
          >
            <XCircle size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">来电人姓名 *</label>
            <input type="text" placeholder="请输入来电人姓名" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
              <input type="text" placeholder="请输入联系电话" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">来电时间</label>
              <input type="datetime-local" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">危机等级</label>
            <div className="flex space-x-4">
              {['一级（紧急）', '二级（高风险）', '三级（中风险）', '四级（低风险）'].map(level => (
                <label key={level} className="flex items-center space-x-1 cursor-pointer">
                  <input type="radio" name="crisisLevel" className="form-radio" />
                  <span className="text-sm">{level}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">危机类型</label>
            <div className="flex flex-wrap gap-2">
              {['自杀倾向', '自残行为', '暴力倾向', '严重抑郁', '焦虑发作', '家庭矛盾', '其他'].map(type => (
                <label key={type} className="flex items-center space-x-1 px-3 py-1 border rounded-full cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="form-checkbox" />
                  <span className="text-sm">{type}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">情况描述</label>
            <textarea placeholder="请详细描述来电内容" rows={4} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">紧急处置措施</label>
            <textarea placeholder="请输入已采取的紧急措施" rows={2} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={() => {
                onClose();
                onShowSuccess('已取消新增记录');
              }}
            >
              取消
            </button>
            <button
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              onClick={() => {
                onClose();
                onShowSuccess('危机记录创建成功');
              }}
            >
              提交记录
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== AddReferralModal ==========
interface AddReferralModalProps {
  show: boolean;
  onClose: () => void;
  onShowSuccess: (message: string) => void;
}

export const AddReferralModal: React.FC<AddReferralModalProps> = ({ show, onClose, onShowSuccess }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">新增转介</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => {
              onClose();
              onShowSuccess('已取消新增转介');
            }}
          >
            <XCircle size={20} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">居民姓名 *</label>
              <input type="text" placeholder="请输入居民姓名" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
              <input type="text" placeholder="请输入联系电话" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">转介来源</label>
              <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">请选择</option>
                <option value="社区">基层社区</option>
                <option value="学校">高校心理中心</option>
                <option value="卫生院">乡镇卫生院</option>
                <option value="其他">其他</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">转介去向</label>
              <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">请选择</option>
                <option value="延庆区精神病医院">延庆区精神病医院</option>
                <option value="首都医科大学附属北京安定医院">首都医科大学附属北京安定医院</option>
                <option value="北京大学第六医院">北京大学第六医院</option>
                <option value="北京回龙观医院">北京回龙观医院</option>
                <option value="其他">其他</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">转介原因 *</label>
            <textarea placeholder="请输入转介原因" rows={3} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">附加信息</label>
            <textarea placeholder="请输入附加信息" rows={2} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">风险等级</label>
            <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">请选择</option>
              <option value="低">低风险</option>
              <option value="中">中风险</option>
              <option value="高">高风险</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={() => {
                onClose();
                onShowSuccess('已取消新增转介');
              }}
            >
              取消
            </button>
            <button
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
              onClick={() => {
                onClose();
                onShowSuccess('转介创建成功');
              }}
            >
              提交转介
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== PatientDetailModal ==========
interface PatientDetailModalProps {
  show: boolean;
  patient: PatientDetail | null;
  onClose: () => void;
  onShowSuccess: (message: string) => void;
}

export const PatientDetailModal: React.FC<PatientDetailModalProps> = ({ show, patient, onClose, onShowSuccess }) => {
  if (!show || !patient) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[80vh] overflow-y-auto">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">居民心理档案详情</h3>
          <button
            className="text-gray-500 hover:text-gray-700"
            onClick={() => {
              onClose();
              onShowSuccess('已关闭档案详情');
            }}
          >
            <XCircle size={20} />
          </button>
        </div>
        <div className="p-6 space-y-6">
          {/* 基本信息 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">基本信息</h5>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">姓名</div>
                <div className="text-gray-800">{patient.name}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">年龄</div>
                <div className="text-gray-800">{patient.age}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">性别</div>
                <div className="text-gray-800">{patient.gender}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">地址</div>
                <div className="text-gray-800">{patient.address}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">联系电话</div>
                <div className="text-gray-800">{patient.phone}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-600 mb-1">家属联系人</div>
                <div className="text-gray-800">{patient.familyContact}</div>
              </div>
            </div>
          </div>

          {/* 风险等级与标签 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">风险等级与标签</h5>
            <div className="flex items-center space-x-4">
              <div>
                <span className="text-sm font-medium text-gray-600">风险等级：</span>
                <span className={`inline-block px-3 py-1 rounded-full text-sm ${patient.riskLevel === '高' ? 'bg-red-100 text-red-800' : patient.riskLevel === '中' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                  {patient.riskLevel}风险
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-gray-600">风险标签：</span>
                {patient.riskTags.map((tag: string, index: number) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 情绪趋势 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">情绪趋势</h5>
            <div className="h-40 bg-gray-50 rounded-md p-4">
              <div className="flex items-end justify-around h-full">
                {patient.moodTrend.map((value: number, index: number) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="w-4 bg-primary rounded-t-md" style={{ height: `${value * 0.4}px` }}></div>
                    <span className="text-xs text-gray-500 mt-2">{index + 1}周</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 筛查记录 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">筛查记录</h5>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">筛查日期</th>
                    <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">得分</th>
                    <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">风险等级</th>
                    <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">建议措施</th>
                  </tr>
                </thead>
                <tbody>
                  {patient.screeningRecords.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-4 text-sm text-gray-800">{record.date}</td>
                      <td className="py-2 px-4 text-sm text-gray-800">{record.score}</td>
                      <td className="py-2 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${record.level === '重度' ? 'bg-red-100 text-red-800' : record.level === '中度' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                          {record.level}
                        </span>
                      </td>
                      <td className="py-2 px-4 text-sm text-gray-800">{record.suggestion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 热线记录 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">热线记录</h5>
            <div className="space-y-3">
              {patient.hotlineRecords.map((record) => (
                <div key={record.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">{record.date}</div>
                    <span className={`px-2 py-1 rounded-full text-xs ${record.status === '已转介' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {record.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{record.issue}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 转介记录 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">转介记录</h5>
            <div className="space-y-3">
              {patient.referralRecords.map((record) => (
                <div key={record.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">{record.date}</div>
                    <span className={`px-2 py-1 rounded-full text-xs ${record.status === '已接收' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {record.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">从 {record.from} 转至 {record.to}</div>
                  <div className="text-sm text-gray-600 mt-1">原因：{record.reason}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 随访时间轴 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">随访时间轴</h5>
            <div className="space-y-4">
              {patient.followUpRecords.map((record, index) => (
                <div key={record.id} className="flex">
                  <div className="mr-4">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                    {index < patient.followUpRecords.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-300 ml-1.5"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div className="text-sm font-medium">{record.date}</div>
                      <div className="text-sm text-gray-500">{record.staff}</div>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{record.content}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 反馈信息 */}
          <div className="grid grid-cols-2 gap-6">
            {/* 家属协同信息 */}
            <div>
              <h5 className="text-md font-medium text-gray-800 mb-4">家属协同信息</h5>
              <div className="space-y-3">
                {patient.familyFeedback.map((feedback) => (
                  <div key={feedback.id} className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex justify-between">
                      <div className="text-sm font-medium">{feedback.date}</div>
                      <div className="text-sm text-gray-500">{feedback.from}</div>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{feedback.content}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 基层反馈 */}
            <div>
              <h5 className="text-md font-medium text-gray-800 mb-4">基层反馈</h5>
              <div className="space-y-3">
                {patient.communityFeedback.map((feedback) => (
                  <div key={feedback.id} className="p-3 bg-green-50 rounded-lg">
                    <div className="flex justify-between">
                      <div className="text-sm font-medium">{feedback.date}</div>
                      <div className="text-sm text-gray-500">{feedback.from}</div>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{feedback.content}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 重点提醒 */}
          <div>
            <h5 className="text-md font-medium text-gray-800 mb-4">重点提醒</h5>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <ul className="space-y-2">
                {patient.keyReminders.map((reminder: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <AlertCircle size={16} className="text-yellow-600 mt-0.5" />
                    <span className="text-sm text-gray-700">{reminder}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex justify-end space-x-3">
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
              取消
            </button>
            <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90">
              编辑档案
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              发起随访
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

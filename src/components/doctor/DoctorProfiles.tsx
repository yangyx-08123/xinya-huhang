import React from 'react';
import { Plus, Eye, Edit, Trash2 } from 'lucide-react';
import type { Resident, PatientDetail } from '../../types';

interface Props {
  residents: Resident[];
  onShowSuccess: (message: string) => void;
  showAddProfileForm: boolean;
  setShowAddProfileForm: (show: boolean) => void;
  selectedPatient: PatientDetail | null;
  setSelectedPatient: (patient: PatientDetail | null) => void;
  showPatientModal: boolean;
  setShowPatientModal: (show: boolean) => void;
  residentDetail: PatientDetail;
  onSearch?: () => void;
  onAddProfile?: () => void;
  onEditProfile?: (resident: Resident) => void;
  onDeleteProfile?: (resident: Resident) => void;
  onViewDetail?: (resident: Resident) => void;
}

const DoctorProfiles: React.FC<Props> = ({
  residents,
  onShowSuccess,
  setShowAddProfileForm,
  setSelectedPatient,
  setShowPatientModal,
  residentDetail,
}) => {
  return (
    <div className="space-y-4">
      {/* 筛选栏 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">居民姓名</label>
            <input
              type="text"
              placeholder="请输入居民姓名"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">年龄范围</label>
            <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">全部</option>
              <option value="0-18">0-18岁</option>
              <option value="19-30">19-30岁</option>
              <option value="31-50">31-50岁</option>
              <option value="51+">51岁以上</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">风险等级</label>
            <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">全部</option>
              <option value="高">高风险</option>
              <option value="中">中风险</option>
              <option value="低">低风险</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1">状态</label>
            <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
              <option value="">全部</option>
              <option value="待评估">待评估</option>
              <option value="处理中">处理中</option>
              <option value="已分派">已分派</option>
              <option value="随访中">随访中</option>
              <option value="已结案">已结案</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90" onClick={() => onShowSuccess('搜索完成')}>
              搜索
            </button>
          </div>
        </div>
      </div>

      {/* 居民列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">居民心理档案列表</h4>
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => {
            setShowAddProfileForm(true);
            onShowSuccess('打开新增档案表单');
          }}>
            <Plus size={16} />
            <span>新增档案</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">居民姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">性别</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">年龄</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">地址</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">风险等级</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">最后随访</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {residents.map((resident, index) => (
                <tr key={resident.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-800">{resident.name}</td>
                  <td className="py-3 px-4 text-gray-800">{resident.gender}</td>
                  <td className="py-3 px-4 text-gray-800">{resident.age}</td>
                  <td className="py-3 px-4 text-gray-800">{resident.address}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${resident.riskLevel === '高' ? 'bg-red-100 text-red-800' : resident.riskLevel === '中' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      {resident.riskLevel}风险
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${resident.status === '待评估' ? 'bg-yellow-100 text-yellow-800' : resident.status === '处理中' ? 'bg-blue-100 text-blue-800' : resident.status === '已分派' ? 'bg-purple-100 text-purple-800' : resident.status === '随访中' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {resident.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-800">{resident.lastVisit}</td>
                  <td className="py-3 px-4 flex space-x-2">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      onClick={() => {
                        setSelectedPatient({...residentDetail, id: resident.id, name: resident.name, age: resident.age, gender: resident.gender, address: resident.address, riskLevel: resident.riskLevel, status: resident.status});
                        setShowPatientModal(true);
                        onShowSuccess('档案详情已打开');
                      }}
                    >
                      <Eye size={16} />
                    </button>
                    <button className="text-green-600 hover:text-green-800" onClick={() => {
                      setSelectedPatient({...residentDetail, id: resident.id, name: resident.name, age: resident.age, gender: resident.gender, address: resident.address, riskLevel: resident.riskLevel, status: resident.status});
                      setShowPatientModal(true);
                      onShowSuccess('开始编辑档案');
                    }}><Edit size={16} /></button>
                    <button className="text-red-600 hover:text-red-600" onClick={() => {
                      if (confirm('确定要删除该档案吗？')) {
                        onShowSuccess('档案已删除');
                      }
                    }}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="text-gray-600">共 {residents.length} 条记录</span>
          <div className="flex space-x-1">
            <button className="px-3 py-1 border rounded-md text-gray-600 hover:bg-gray-100" onClick={() => alert('已是第一页')}>上一页</button>
            <button className="px-3 py-1 border rounded-md bg-primary text-white">1</button>
            <button className="px-3 py-1 border rounded-md text-gray-600 hover:bg-gray-100" onClick={() => alert('跳转到第2页')}>2</button>
            <button className="px-3 py-1 border rounded-md text-gray-600 hover:bg-gray-100" onClick={() => alert('跳转到第2页')}>下一页</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfiles;

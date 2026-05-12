import { Users, DoorOpen, Building2, Link, GraduationCap } from 'lucide-react';
import { schoolResources } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const typeIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  '心理老师': Users,
  '咨询室': DoorOpen,
  '合作医院': Building2,
  '社区资源': Link,
  '高校志愿者': GraduationCap,
};

const AdminResources = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h4 className="text-md font-medium text-gray-800">学校心理资源管理</h4>
      <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90" onClick={() => showSuccess('添加新资源')}>添加资源</button>
    </div>
    <div className="grid grid-cols-2 gap-4">
      {schoolResources.map((res) => {
        const Icon = typeIcons[res.type] || Users;
        return (
          <div key={res.id} className="bg-white rounded-lg shadow-card p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Icon size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-gray-800">{res.name}</h5>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${res.status === '可用' || res.status === '可预约' || res.status === '合作中' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>{res.status}</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">
                  <span className={`px-2 py-0.5 rounded text-xs ${res.type === '心理老师' ? 'bg-blue-100 text-blue-800' : res.type === '咨询室' ? 'bg-purple-100 text-purple-800' : res.type === '合作医院' ? 'bg-red-100 text-red-800' : res.type === '社区资源' ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'}`}>{res.type}</span>
                </p>
                <p className="text-sm text-gray-600 mt-2">{res.details}</p>
                <div className="flex space-x-2 mt-3">
                  <button className="text-sm text-primary hover:underline" onClick={() => showSuccess(`编辑${res.name}`)}>编辑</button>
                  <button className="text-sm text-gray-500 hover:underline" onClick={() => showSuccess(`查看${res.name}使用记录`)}>使用记录</button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default AdminResources;

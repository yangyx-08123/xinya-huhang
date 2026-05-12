import { Plus, Eye, Edit, FileText, MapPin, Calendar, Users } from 'lucide-react';
import type { GrassrootsActivity as GrassrootsActivityType } from '../../types';

interface ActivityFormState {
  name: string;
  type: string;
  date: string;
  location: string;
  organizer: string;
  targetCount: string;
  targetGroup: string;
  purpose: string;
  description: string;
  contactPerson: string;
  contactPhone: string;
}

interface GrassrootsActivityProps {
  pendingActivities: GrassrootsActivityType[];
  setActivityForm: (form: ActivityFormState) => void;
  setActivityFormErrors: (errors: {[key: string]: string}) => void;
  setShowActivityFormModal: (show: boolean) => void;
  setSelectedActivity: (activity: GrassrootsActivityType) => void;
  setShowActivityDetailModal: (show: boolean) => void;
  showSuccess: (message: string) => void;
}

const GrassrootsActivity: React.FC<GrassrootsActivityProps> = ({
  pendingActivities,
  setActivityForm,
  setActivityFormErrors,
  setShowActivityFormModal,
  setSelectedActivity,
  setShowActivityDetailModal,
  showSuccess
}) => {
  return (
    <div className="space-y-6">
      {/* 活动统计 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('本月活动详情已加载')}>
          <div className="text-gray-500 text-sm">本月活动</div>
          <div className="text-2xl font-semibold text-purple-600 mt-1">{pendingActivities.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('待审批活动详情已加载')}>
          <div className="text-gray-500 text-sm">待审批</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-1">{pendingActivities.filter(a => a.status === '待审批').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('已审批活动详情已加载')}>
          <div className="text-gray-500 text-sm">已审批</div>
          <div className="text-2xl font-semibold text-green-600 mt-1">{pendingActivities.filter(a => a.status === '已审批').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('累计参与详情已加载')}>
          <div className="text-gray-500 text-sm">累计参与</div>
          <div className="text-2xl font-semibold text-gray-800 mt-1">1,250</div>
        </div>
      </div>

      {/* 活动列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">活动列表</h4>
          <button
            className="bg-secondary text-white px-4 py-2 rounded-md hover:bg-secondary/90 flex items-center gap-2"
            onClick={() => {
              setActivityForm({name: '', type: '社区活动', date: '', location: '', organizer: '延庆镇卫生院', targetCount: '', targetGroup: '', purpose: '', description: '', contactPerson: '', contactPhone: ''});
              setActivityFormErrors({});
              setShowActivityFormModal(true);
              showSuccess('活动申请表单已打开');
            }}
          >
            <Plus size={16} />
            <span>申请活动</span>
          </button>
        </div>
        <div className="space-y-4">
          {pendingActivities.map(activity => (
            <div
              key={activity.id}
              className="p-4 border border-gray-200 rounded-lg hover:border-secondary transition-colors cursor-pointer"
              onClick={() => {
                setSelectedActivity(activity);
                setShowActivityDetailModal(true);
                showSuccess('活动详情已打开');
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h5 className="font-medium text-gray-800">{activity.name}</h5>
                    <span className="px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-800">{activity.type}</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${activity.status === '已审批' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {activity.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={14} />
                      <span>{activity.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={14} />
                      <span>{activity.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users size={14} />
                      <span>主办: {activity.organizer}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={(e) => {
                    e.stopPropagation();
                    setSelectedActivity(activity);
                    setShowActivityDetailModal(true);
                    showSuccess('活动详情已打开');
                  }}><Eye size={18} /></button>
                  {activity.status === '待审批' && (
                    <button className="text-gray-400 hover:text-gray-600" onClick={(e) => {
                      e.stopPropagation();
                      showSuccess('活动编辑功能已打开');
                    }}><Edit size={18} /></button>
                  )}
                  {activity.status === '已审批' && (
                    <button className="text-green-600 hover:text-green-800" onClick={(e) => {
                      e.stopPropagation();
                      showSuccess('活动反馈功能已打开');
                    }}><FileText size={18} /></button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GrassrootsActivity;

import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import Sidebar from '../components/ui/Sidebar';
import SuccessToast from '../components/ui/SuccessToast';
import CommunityDashboard from '../components/community/CommunityDashboard';
import CommunityTasks from '../components/community/CommunityTasks';
import CommunityHomeVisit from '../components/community/CommunityHomeVisit';
import CommunityFamilyContact from '../components/community/CommunityFamilyContact';
import CommunityResources from '../components/community/CommunityResources';
import CommunityKeyFamilies from '../components/community/CommunityKeyFamilies';
import CommunityActivities from '../components/community/CommunityActivities';
import CommunityFeedback from '../components/community/CommunityFeedback';
import CommunityResourceStats from '../components/community/CommunityResourceStats';
import CommunityGroupSupport from '../components/community/CommunityGroupSupport';
import { useAuthStore } from '../store/auth';

const sidebarItems = [
  { key: 'dashboard', label: '属地工作台', icon: 'Home' },
  { key: 'tasks', label: '属地跟进任务', icon: 'ClipboardList' },
  { key: 'homeVisit', label: '家访任务管理', icon: 'MapPin' },
  { key: 'familyContact', label: '家庭联系与支持', icon: 'Phone' },
  { key: 'resources', label: '社区资源匹配', icon: 'Link' },
  { key: 'keyFamilies', label: '重点家庭支持', icon: 'Heart' },
  { key: 'activities', label: '社区活动管理', icon: 'Calendar' },
  { key: 'feedback', label: '校社反馈记录', icon: 'MessageSquare' },
  { key: 'resourceStats', label: '资源使用统计', icon: 'BarChart3' },
  { key: 'groupSupport', label: '多家庭协同', icon: 'Users' },
];

const tabTitles: Record<string, string> = {
  dashboard: '属地工作台',
  tasks: '属地跟进任务',
  homeVisit: '家访任务管理',
  familyContact: '家庭联系与支持',
  resources: '社区资源匹配',
  keyFamilies: '重点家庭支持',
  activities: '社区活动管理',
  feedback: '校社反馈记录',
  resourceStats: '资源使用统计',
  groupSupport: '多家庭协同',
};

const CommunityService = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const showSuccess = (message: string) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  return (
    <div className="flex flex-1 h-full">
      {successMessage && (
        <SuccessToast message={successMessage} onClose={() => setSuccessMessage(null)} />
      )}

      <Sidebar
        items={sidebarItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        portLabel="社区端"
        onLogout={() => useAuthStore.getState().logout()}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-800">
            {tabTitles[activeTab] || activeTab}
          </h3>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索任务、学生..."
                className="pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            <button className="p-2 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium">赵</span>
              </div>
              <span className="text-sm text-gray-700">赵主任</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <CommunityDashboard showSuccess={showSuccess} />
          )}
          {activeTab === 'tasks' && (
            <CommunityTasks showSuccess={showSuccess} />
          )}
          {activeTab === 'homeVisit' && (
            <CommunityHomeVisit showSuccess={showSuccess} />
          )}
          {activeTab === 'familyContact' && (
            <CommunityFamilyContact showSuccess={showSuccess} />
          )}
          {activeTab === 'resources' && (
            <CommunityResources showSuccess={showSuccess} />
          )}
          {activeTab === 'keyFamilies' && (
            <CommunityKeyFamilies showSuccess={showSuccess} />
          )}
          {activeTab === 'activities' && (
            <CommunityActivities showSuccess={showSuccess} />
          )}
          {activeTab === 'feedback' && (
            <CommunityFeedback showSuccess={showSuccess} />
          )}
          {activeTab === 'resourceStats' && (
            <CommunityResourceStats showSuccess={showSuccess} />
          )}
          {activeTab === 'groupSupport' && (
            <CommunityGroupSupport showSuccess={showSuccess} />
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityService;

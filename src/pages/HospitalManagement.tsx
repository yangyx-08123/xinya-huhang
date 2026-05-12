import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import Sidebar from '../components/ui/Sidebar';
import SuccessToast from '../components/ui/SuccessToast';
import HospitalDashboard from '../components/hospital/HospitalDashboard';
import HospitalReferralReceive from '../components/hospital/HospitalReferralReceive';
import HospitalReferralTickets from '../components/hospital/HospitalReferralTickets';
import HospitalCaseConsult from '../components/hospital/HospitalCaseConsult';
import HospitalCrisis from '../components/hospital/HospitalCrisis';
import HospitalReturnSupport from '../components/hospital/HospitalReturnSupport';
import HospitalResources from '../components/hospital/HospitalResources';
import HospitalSchedule from '../components/hospital/HospitalSchedule';
import HospitalStats from '../components/hospital/HospitalStats';
import { useAuthStore } from '../store/auth';

const sidebarItems = [
  { key: 'dashboard', label: '转介工作台', icon: 'Home' },
  { key: 'referralReceive', label: '转介信息接收', icon: 'Mail' },
  { key: 'referralTickets', label: '转介工单管理', icon: 'FileText' },
  { key: 'caseConsult', label: '个案会商预约', icon: 'Video' },
  { key: 'crisis', label: '危机处置协同', icon: 'AlertTriangle' },
  { key: 'returnSupport', label: '返校支持建议', icon: 'Heart' },
  { key: 'resources', label: '医校协同资源库', icon: 'BookOpen' },
  { key: 'schedule', label: '专家排班表', icon: 'Calendar' },
  { key: 'stats', label: '转介统计分析', icon: 'BarChart3' },
];

const tabTitles: Record<string, string> = {
  dashboard: '转介工作台',
  referralReceive: '转介信息接收',
  referralTickets: '转介工单管理',
  caseConsult: '个案会商预约',
  crisis: '危机处置协同',
  returnSupport: '返校支持建议',
  resources: '医校协同资源库',
  schedule: '专家排班表',
  stats: '转介统计分析',
};

const HospitalManagement = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const showSuccess = (msg: string) => setSuccessMessage(msg);

  return (
    <div className="flex flex-1 h-full">
      {/* Toast */}
      {successMessage && (
        <SuccessToast message={successMessage} onClose={() => setSuccessMessage(null)} />
      )}

      {/* Sidebar */}
      <Sidebar
        items={sidebarItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        portLabel="医院端"
        onLogout={() => useAuthStore.getState().logout()}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Tab title bar */}
        <div className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-800">
            {tabTitles[activeTab] || activeTab}
          </h3>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索转介、工单..."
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
                <span className="text-xs font-medium">王</span>
              </div>
              <span className="text-sm text-gray-700">王医生</span>
            </div>
          </div>
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && (
            <HospitalDashboard onShowSuccess={showSuccess} />
          )}
          {activeTab === 'referralReceive' && (
            <HospitalReferralReceive onShowSuccess={showSuccess} />
          )}
          {activeTab === 'referralTickets' && (
            <HospitalReferralTickets onShowSuccess={showSuccess} />
          )}
          {activeTab === 'caseConsult' && (
            <HospitalCaseConsult onShowSuccess={showSuccess} />
          )}
          {activeTab === 'crisis' && (
            <HospitalCrisis onShowSuccess={showSuccess} />
          )}
          {activeTab === 'returnSupport' && (
            <HospitalReturnSupport onShowSuccess={showSuccess} />
          )}
          {activeTab === 'resources' && (
            <HospitalResources onShowSuccess={showSuccess} />
          )}
          {activeTab === 'schedule' && (
            <HospitalSchedule showSuccess={showSuccess} />
          )}
          {activeTab === 'stats' && (
            <HospitalStats showSuccess={showSuccess} />
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalManagement;

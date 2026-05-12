import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import Sidebar from '../components/ui/Sidebar';
import SuccessToast from '../components/ui/SuccessToast';
import UniversityDashboard from '../components/university/UniversityDashboard';
import UniversityVolunteers from '../components/university/UniversityVolunteers';
import UniversityTraining from '../components/university/UniversityTraining';
import UniversityTasks from '../components/university/UniversityTasks';
import UniversityCompanion from '../components/university/UniversityCompanion';
import UniversityCompanionRecord from '../components/university/UniversityCompanionRecord';
import UniversityContent from '../components/university/UniversityContent';
import UniversityActivityAssist from '../components/university/UniversityActivityAssist';
import UniversityGroupAssist from '../components/university/UniversityGroupAssist';
import UniversitySurvey from '../components/university/UniversitySurvey';
import UniversityGrowth from '../components/university/UniversityGrowth';
import UniversitySupervisor from '../components/university/UniversitySupervisor';
import UniversityScheduleCalendar from '../components/university/UniversityScheduleCalendar';
import UniversityEvaluation from '../components/university/UniversityEvaluation';
import UniversityTemplates from '../components/university/UniversityTemplates';
import { useAuthStore } from '../store/auth';

const sidebarItems = [
  { key: 'dashboard', label: '志愿服务工作台', icon: 'Home' },
  { key: 'volunteers', label: '志愿者信息管理', icon: 'Users' },
  { key: 'training', label: '培训与准入考核', icon: 'BookOpen' },
  { key: 'tasks', label: '服务任务认领', icon: 'ClipboardList' },
  { key: 'companion', label: '心理陪伴服务', icon: 'Heart' },
  { key: 'companionRecord', label: '陪伴记录与督导', icon: 'FileText' },
  { key: 'content', label: '心理科普内容制作', icon: 'FileText' },
  { key: 'activityAssist', label: '心理活动协助', icon: 'Calendar' },
  { key: 'groupAssist', label: '团体辅导助教', icon: 'Users' },
  { key: 'survey', label: '问卷反馈与数据整理', icon: 'FileCheck' },
  { key: 'growth', label: '服务时长与成长记录', icon: 'Award' },
  { key: 'supervisor', label: '指导教师督导', icon: 'UserCheck' },
  { key: 'schedule', label: '排班日历', icon: 'Calendar' },
  { key: 'evaluation', label: '陪伴效果评估', icon: 'BarChart3' },
  { key: 'templates', label: '科普模板库', icon: 'Layers' },
];

const tabTitles: Record<string, string> = {
  dashboard: '志愿服务工作台',
  volunteers: '志愿者信息管理',
  training: '培训与准入考核',
  tasks: '服务任务认领与派单',
  companion: '心理陪伴服务',
  companionRecord: '心理陪伴记录与督导',
  content: '心理科普内容制作',
  activityAssist: '心理活动协助',
  groupAssist: '团体辅导助教',
  survey: '问卷反馈与数据整理',
  growth: '服务时长与成长记录',
  supervisor: '指导教师督导',
  schedule: '志愿服务排班日历',
  evaluation: '心理陪伴效果评估',
  templates: '科普内容模板库',
};

const UniversityService = () => {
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
        portLabel="高校端"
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
                placeholder="搜索任务、志愿者..."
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
              <span className="text-sm text-gray-700">王同学</span>
            </div>
          </div>
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dashboard' && (
            <UniversityDashboard showSuccess={showSuccess} />
          )}
          {activeTab === 'volunteers' && (
            <UniversityVolunteers showSuccess={showSuccess} />
          )}
          {activeTab === 'training' && (
            <UniversityTraining showSuccess={showSuccess} />
          )}
          {activeTab === 'tasks' && (
            <UniversityTasks showSuccess={showSuccess} />
          )}
          {activeTab === 'companion' && (
            <UniversityCompanion showSuccess={showSuccess} />
          )}
          {activeTab === 'companionRecord' && (
            <UniversityCompanionRecord showSuccess={showSuccess} />
          )}
          {activeTab === 'content' && (
            <UniversityContent showSuccess={showSuccess} />
          )}
          {activeTab === 'activityAssist' && (
            <UniversityActivityAssist showSuccess={showSuccess} />
          )}
          {activeTab === 'groupAssist' && (
            <UniversityGroupAssist showSuccess={showSuccess} />
          )}
          {activeTab === 'survey' && (
            <UniversitySurvey showSuccess={showSuccess} />
          )}
          {activeTab === 'growth' && (
            <UniversityGrowth showSuccess={showSuccess} />
          )}
          {activeTab === 'supervisor' && (
            <UniversitySupervisor showSuccess={showSuccess} />
          )}
          {activeTab === 'schedule' && (
            <UniversityScheduleCalendar showSuccess={showSuccess} />
          )}
          {activeTab === 'evaluation' && (
            <UniversityEvaluation showSuccess={showSuccess} />
          )}
          {activeTab === 'templates' && (
            <UniversityTemplates showSuccess={showSuccess} />
          )}
        </div>
      </div>
    </div>
  );
};

export default UniversityService;

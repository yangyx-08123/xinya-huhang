import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import Sidebar from '../components/ui/Sidebar';
import SuccessToast from '../components/ui/SuccessToast';
import TeacherDashboard from '../components/school/teacher/TeacherDashboard';
import TeacherReport from '../components/school/teacher/TeacherReport';
import TeacherProgress from '../components/school/teacher/TeacherProgress';
import TeacherClassOverview from '../components/school/teacher/TeacherClassOverview';
import TeacherTasks from '../components/school/teacher/TeacherTasks';
import CounselorDashboard from '../components/school/counselor/CounselorDashboard';
import CounselorProfile from '../components/school/counselor/CounselorProfile';
import CounselorAppointment from '../components/school/counselor/CounselorAppointment';
import CounselorRecord from '../components/school/counselor/CounselorRecord';
import CounselorCrisis from '../components/school/counselor/CounselorCrisis';
import CounselorParentComm from '../components/school/counselor/CounselorParentComm';
import CounselorReferral from '../components/school/counselor/CounselorReferral';
import CounselorFollowUp from '../components/school/counselor/CounselorFollowUp';
import CounselorActivity from '../components/school/counselor/CounselorActivity';
import CounselorAssessment from '../components/school/counselor/CounselorAssessment';
import AdminDashboard from '../components/school/admin/AdminDashboard';
import AdminReports from '../components/school/admin/AdminReports';
import AdminAlerts from '../components/school/admin/AdminAlerts';
import AdminPermissions from '../components/school/admin/AdminPermissions';
import AdminResources from '../components/school/admin/AdminResources';
import AdminExportApproval from '../components/school/admin/AdminExportApproval';
import AdminClassRanking from '../components/school/admin/AdminClassRanking';
import CounselorAiAssistant from '../components/school/counselor/CounselorAiAssistant';
import CounselorBatchOps from '../components/school/counselor/CounselorBatchOps';
import { useAuthStore } from '../store/auth';

const teacherSidebarItems = [
  { key: 'dashboard', label: '综合工作台', icon: 'Home' },
  { key: 'report', label: '异常观察上报', icon: 'AlertTriangle' },
  { key: 'progress', label: '处理进度查看', icon: 'Clock' },
  { key: 'classOverview', label: '班级状态概览', icon: 'BarChart3' },
  { key: 'tasks', label: '协同任务', icon: 'CheckSquare' },
];

const counselorSidebarItems = [
  { key: 'dashboard', label: '风险看板', icon: 'AlertTriangle' },
  { key: 'profile', label: '学生心理档案', icon: 'User' },
  { key: 'assessment', label: '心理测评', icon: 'FileCheck' },
  { key: 'appointment', label: '咨询预约管理', icon: 'Calendar' },
  { key: 'record', label: '咨询记录整理', icon: 'FileText' },
  { key: 'crisis', label: '危机处置', icon: 'Shield' },
  { key: 'parentComm', label: '家校沟通', icon: 'MessageSquare' },
  { key: 'referral', label: '转介建议', icon: 'Share2' },
  { key: 'followUp', label: '随访管理', icon: 'Clock' },
  { key: 'activity', label: '心理活动管理', icon: 'Users' },
  { key: 'aiAssistant', label: 'AI工作助手', icon: 'Sparkles' },
  { key: 'batchOps', label: '批量操作', icon: 'Layers' },
];

const adminSidebarItems = [
  { key: 'dashboard', label: '数据驾驶舱', icon: 'BarChart3' },
  { key: 'reports', label: '工作报告生成', icon: 'FileText' },
  { key: 'alerts', label: '重点工作提醒', icon: 'Bell' },
  { key: 'permissions', label: '权限与安全管理', icon: 'Shield' },
  { key: 'resources', label: '心理资源管理', icon: 'Settings' },
  { key: 'exportApproval', label: '数据导出审批', icon: 'Download' },
  { key: 'classRanking', label: '班级综合排行', icon: 'BarChart3' },
];

const tabTitles: Record<string, string> = {
  dashboard: '综合工作台',
  report: '异常观察上报',
  progress: '处理进度查看',
  classOverview: '班级状态概览',
  tasks: '协同任务',
  profile: '学生心理档案',
  assessment: '心理测评管理',
  appointment: '咨询预约管理',
  record: '咨询记录整理',
  crisis: '危机处置',
  parentComm: '家校沟通',
  referral: '转介建议与医院协同',
  followUp: '随访管理',
  activity: '心理活动管理',
  reports: '工作报告生成',
  alerts: '重点工作提醒',
  permissions: '权限与安全管理',
  resources: '心理资源管理',
  aiAssistant: 'AI工作助手',
  batchOps: '批量操作',
  exportApproval: '数据导出审批',
  classRanking: '班级综合排行',
};

const roleLabels: Record<string, string> = {
  teacher: '班主任端',
  counselor: '心理老师端',
  admin: '学校管理端',
};

const SchoolManagement = () => {
  const [schoolRole, setSchoolRole] = useState<'teacher' | 'counselor' | 'admin'>('teacher');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const sidebarItems =
    schoolRole === 'teacher' ? teacherSidebarItems :
    schoolRole === 'counselor' ? counselorSidebarItems :
    adminSidebarItems;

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
        portLabel="学校端"
        onLogout={() => useAuthStore.getState().logout()}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white shadow-sm p-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-medium text-gray-800">
              {schoolRole === 'teacher' ? '班主任端' : schoolRole === 'counselor' ? '心理老师端' : '学校管理端'} — {(activeTab === 'dashboard' ? (schoolRole === 'teacher' ? '综合工作台' : schoolRole === 'counselor' ? '风险看板' : '数据驾驶舱') : tabTitles[activeTab]) || activeTab}
            </h3>
          </div>
          <div className="flex items-center space-x-4">
            {/* Role switcher buttons */}
            <div className="flex rounded-lg overflow-hidden border border-gray-200 mr-4">
              {(['teacher', 'counselor', 'admin'] as const).map((role) => (
                <button
                  key={role}
                  className={`px-3 py-1.5 text-sm ${schoolRole === role ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                  onClick={() => { setSchoolRole(role); setActiveTab('dashboard'); }}
                >
                  {roleLabels[role]}
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="搜索学生、任务..."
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
                <span className="text-xs font-medium">张</span>
              </div>
              <span className="text-sm text-gray-700">张老师</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Teacher tabs */}
          {schoolRole === 'teacher' && activeTab === 'dashboard' && (
            <TeacherDashboard showSuccess={showSuccess} />
          )}
          {schoolRole === 'teacher' && activeTab === 'report' && (
            <TeacherReport showSuccess={showSuccess} />
          )}
          {schoolRole === 'teacher' && activeTab === 'progress' && (
            <TeacherProgress showSuccess={showSuccess} />
          )}
          {schoolRole === 'teacher' && activeTab === 'classOverview' && (
            <TeacherClassOverview />
          )}
          {schoolRole === 'teacher' && activeTab === 'tasks' && (
            <TeacherTasks showSuccess={showSuccess} />
          )}

          {/* Counselor tabs */}
          {schoolRole === 'counselor' && activeTab === 'dashboard' && (
            <CounselorDashboard showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'profile' && (
            <CounselorProfile showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'assessment' && (
            <CounselorAssessment showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'appointment' && (
            <CounselorAppointment showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'record' && (
            <CounselorRecord showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'crisis' && (
            <CounselorCrisis showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'parentComm' && (
            <CounselorParentComm showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'referral' && (
            <CounselorReferral showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'followUp' && (
            <CounselorFollowUp showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'activity' && (
            <CounselorActivity showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'aiAssistant' && (
            <CounselorAiAssistant showSuccess={showSuccess} />
          )}
          {schoolRole === 'counselor' && activeTab === 'batchOps' && (
            <CounselorBatchOps showSuccess={showSuccess} />
          )}

          {/* Admin tabs */}
          {schoolRole === 'admin' && activeTab === 'dashboard' && (
            <AdminDashboard showSuccess={showSuccess} />
          )}
          {schoolRole === 'admin' && activeTab === 'reports' && (
            <AdminReports showSuccess={showSuccess} />
          )}
          {schoolRole === 'admin' && activeTab === 'alerts' && (
            <AdminAlerts showSuccess={showSuccess} />
          )}
          {schoolRole === 'admin' && activeTab === 'permissions' && (
            <AdminPermissions showSuccess={showSuccess} />
          )}
          {schoolRole === 'admin' && activeTab === 'resources' && (
            <AdminResources showSuccess={showSuccess} />
          )}
          {schoolRole === 'admin' && activeTab === 'exportApproval' && (
            <AdminExportApproval showSuccess={showSuccess} />
          )}
          {schoolRole === 'admin' && activeTab === 'classRanking' && (
            <AdminClassRanking showSuccess={showSuccess} />
          )}
        </div>
      </div>
    </div>
  );
};

export default SchoolManagement;

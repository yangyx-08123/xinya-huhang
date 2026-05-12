import { AlertTriangle, Eye, MapPin, Phone } from 'lucide-react';
import type { FollowUpTask } from '../../types';

interface FollowUpFormState {
  visitType: string;
  mood: string;
  sleep: string;
  appetite: string;
  medication: string;
  sideEffects: string;
  socialFunction: string;
  mainConcern: string;
  nextPlan: string;
  isUrgent: boolean;
}

interface UrgentReportFormState {
  name: string;
  age: string;
  gender: string;
  location: string;
  situation: string;
  urgentLevel: string;
  contact: string;
  phone: string;
}

interface GrassrootsFollowUpProps {
  followUpTasks: FollowUpTask[];
  setUrgentReportForm: (form: UrgentReportFormState) => void;
  setShowUrgentReportModal: (show: boolean) => void;
  setSelectedFollowUpTask: (task: FollowUpTask | null) => void;
  setFollowUpForm: (form: FollowUpFormState) => void;
  setShowFollowUpFormModal: (show: boolean) => void;
  showSuccess: (message: string) => void;
}

const GrassrootsFollowUp: React.FC<GrassrootsFollowUpProps> = ({
  followUpTasks,
  setUrgentReportForm,
  setShowUrgentReportModal,
  setSelectedFollowUpTask,
  setFollowUpForm,
  setShowFollowUpFormModal,
  showSuccess
}) => {
  return (
    <div className="space-y-6">
      {/* 今日随访统计 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('今日任务详情已加载')}>
          <div className="text-gray-500 text-sm">今日任务</div>
          <div className="text-2xl font-semibold text-gray-800 mt-1">{followUpTasks.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('待执行任务详情已加载')}>
          <div className="text-gray-500 text-sm">待执行</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-1">{followUpTasks.filter(t => t.status === '待执行').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('已完成任务详情已加载')}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-1">{followUpTasks.filter(t => t.status === '已完成').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('高风险任务详情已加载')}>
          <div className="text-gray-500 text-sm">高风险</div>
          <div className="text-2xl font-semibold text-red-600 mt-1">{followUpTasks.filter(t => t.riskLevel === '高').length}</div>
        </div>
      </div>

      {/* 今日随访清单 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">今日随访清单</h4>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 flex items-center gap-2"
            onClick={() => {
              setUrgentReportForm({name: '', age: '', gender: '男', location: '', situation: '', urgentLevel: '高', contact: '', phone: ''});
              setShowUrgentReportModal(true);
              showSuccess('异常快速上报表单已打开');
            }}
          >
            <AlertTriangle size={16} />
            <span>异常快速上报</span>
          </button>
        </div>
        <div className="space-y-4">
          {followUpTasks.map(task => (
            <div key={task.id} className={`p-4 border rounded-lg ${task.riskLevel === '高' ? 'border-red-200 bg-red-50' : 'border-gray-200'} hover:border-secondary transition-colors cursor-pointer`} onClick={() => {
              showSuccess('随访任务详情已打开');
            }}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-medium text-gray-800">{task.patientName}</span>
                    <span className="text-gray-500">({task.age}岁)</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${task.riskLevel === '高' ? 'bg-red-100 text-red-800' : task.riskLevel === '中' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      {task.riskLevel}风险
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs ${task.status === '已完成' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={14} />
                      <span>{task.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone size={14} />
                      <span>{task.type}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <span className="text-sm text-gray-500">重点观察: </span>
                    {task.keyObservations.map((obs, idx) => (
                      <span key={idx} className="inline-block px-2 py-0.5 bg-orange-100 text-orange-800 text-xs rounded mr-1">
                        {obs}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 text-sm text-gray-500">
                    上次随访: {task.lastVisit}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={(e) => {
                    e.stopPropagation();
                    showSuccess('随访任务详情已查看');
                  }}><Eye size={18} /></button>
                  {task.status === '待执行' && (
                    <>
                      <button className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600" onClick={(e) => {
                        e.stopPropagation();
                        showSuccess('已签到，开始执行随访任务');
                      }}>
                        签到
                      </button>
                      <button
                        className="bg-secondary text-white px-3 py-1 rounded text-sm hover:bg-secondary/90"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFollowUpTask(task);
                          setFollowUpForm({
                            visitType: task.type,
                            mood: '情绪稳定',
                            sleep: '正常',
                            appetite: '正常',
                            medication: '按时服药',
                            sideEffects: '无',
                            socialFunction: '正常',
                            mainConcern: '',
                            nextPlan: '',
                            isUrgent: false
                          });
                          setShowFollowUpFormModal(true);
                          showSuccess('随访记录表单已打开');
                        }}
                      >
                        开始随访
                      </button>
                    </>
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

export default GrassrootsFollowUp;

import { Calendar, Users, Plus } from 'lucide-react';
import { counselorActivities } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const CounselorActivity = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h4 className="text-md font-medium text-gray-800">团体辅导与心理活动管理</h4>
      <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => showSuccess('打开新建活动')}>
        <Plus size={16} /><span>发布活动</span>
      </button>
    </div>
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看全部活动')}>
        <div className="text-gray-500 text-sm">全部活动</div>
        <div className="text-2xl font-semibold mt-2">{counselorActivities.length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看报名中活动')}>
        <div className="text-blue-600 text-sm">报名中</div>
        <div className="text-2xl font-semibold text-blue-600 mt-2">{counselorActivities.filter(a => a.status === '报名中').length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看筹备中活动')}>
        <div className="text-yellow-600 text-sm">筹备中</div>
        <div className="text-2xl font-semibold text-yellow-600 mt-2">{counselorActivities.filter(a => a.status === '筹备中').length}</div>
      </div>
    </div>
    {counselorActivities.map((act) => (
      <div key={act.id} className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-start">
          <div className="flex items-start space-x-3">
            <Calendar size={20} className="text-primary mt-1" />
            <div>
              <h5 className="font-medium text-gray-800">{act.title}</h5>
              <div className="flex items-center space-x-2 mt-1">
                <span className="px-2 py-0.5 bg-purple-100 text-purple-800 rounded text-xs">{act.type}</span>
                <span className={`px-2 py-0.5 rounded text-xs ${act.status === '报名中' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{act.status}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{act.date} · {act.location} · 面向{act.targetGroup}</p>
              <div className="flex items-center space-x-1 mt-1 text-sm text-gray-500">
                <Users size={14} />
                <span>{act.maxParticipants > 0 ? `${act.participants}/${act.maxParticipants}人` : '不限人数'}</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="text-sm text-primary hover:underline" onClick={() => showSuccess(`查看${act.title}报名详情`)}>查看报名</button>
            {act.feedback && <button className="text-sm text-gray-500 hover:underline" onClick={() => showSuccess(`查看${act.title}反馈`)}>活动反馈</button>}
          </div>
        </div>
      </div>
    ))}
    <div className="bg-blue-50 rounded-lg p-4">
      <p className="text-sm text-blue-800"><strong>AI辅助：</strong>系统可根据班级压力源分布和学生需求，推荐活动主题并生成活动方案草稿、反馈问卷和活动总结。</p>
      <button className="mt-2 bg-secondary text-white px-4 py-2 rounded-md text-sm hover:bg-secondary/90" onClick={() => showSuccess('AI正在生成活动方案建议...')}>AI推荐活动主题</button>
    </div>
  </div>
);

export default CounselorActivity;

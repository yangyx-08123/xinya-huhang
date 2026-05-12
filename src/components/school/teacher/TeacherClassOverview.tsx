import { BarChart3, Users, Activity } from 'lucide-react';
import { classOverviews } from '../../../data/school';

const TeacherClassOverview = () => (
  <div className="space-y-6">
    {classOverviews.map((cls) => (
      <div key={cls.className} className="bg-white rounded-lg shadow-card p-6">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-medium text-gray-800">{cls.className} — 班级心理状态概览</h4>
          <span className="text-sm text-gray-500">更新于今日</span>
        </div>
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-blue-600 mb-1"><Users size={16} /><span className="text-sm">学生总数</span></div>
            <div className="text-2xl font-semibold text-blue-700">{cls.totalStudents}</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-green-600 mb-1"><Activity size={16} /><span className="text-sm">情绪确认率</span></div>
            <div className="text-2xl font-semibold text-green-700">{cls.emotionCheckinRate}%</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-purple-600 mb-1"><Users size={16} /><span className="text-sm">活动参与率</span></div>
            <div className="text-2xl font-semibold text-purple-700">{cls.activityParticipation}%</div>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-yellow-600 mb-1"><BarChart3 size={16} /><span className="text-sm">待观察人数</span></div>
            <div className="text-2xl font-semibold text-yellow-700">{cls.pendingObservations}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-3">主要压力源分布</h5>
            <div className="space-y-2">
              {cls.mainStressors.map((s) => (
                <div key={s.type} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{s.type}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${(s.count / cls.totalStudents) * 100}%` }}></div>
                    </div>
                    <span className="text-sm text-gray-500 w-8 text-right">{s.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-3">AI建议</h5>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-blue-800">建议班会主题：<strong>{cls.suggestedTheme}</strong></p>
              <p className="text-xs text-blue-600 mt-2">根据班级压力源分布和近期上报情况，建议本月开展相关主题班会和心理活动。</p>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default TeacherClassOverview;

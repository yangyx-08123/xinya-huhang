import { Trophy, TrendingUp, TrendingDown } from 'lucide-react';
import { classRankings } from '../../../data/school_extras';

interface Props { showSuccess: (msg: string) => void }

const AdminClassRanking = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <h4 className="text-md font-medium text-gray-800">班级心理工作综合排行</h4>
    <div className="bg-white rounded-lg shadow-card p-4">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 text-gray-600">排名</th>
              <th className="text-left py-3 px-4 text-gray-600">班级</th>
              <th className="text-left py-3 px-4 text-gray-600">班主任</th>
              <th className="text-left py-3 px-4 text-gray-600">情绪确认率</th>
              <th className="text-left py-3 px-4 text-gray-600">活动参与率</th>
              <th className="text-left py-3 px-4 text-gray-600">上报率</th>
              <th className="text-left py-3 px-4 text-gray-600">风险率</th>
              <th className="text-left py-3 px-4 text-gray-600">综合评分</th>
            </tr>
          </thead>
          <tbody>
            {classRankings.map((cls) => (
              <tr key={cls.rank} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => showSuccess(`查看 ${cls.className} 详情`)}>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-1">
                    {cls.rank === 1 ? <Trophy size={16} className="text-yellow-500" /> :
                     cls.rank === 2 ? <Trophy size={16} className="text-gray-400" /> :
                     cls.rank === 3 ? <Trophy size={16} className="text-orange-400" /> :
                     <span className="text-sm text-gray-500">{cls.rank}</span>}
                  </div>
                </td>
                <td className="py-3 px-4 font-medium text-gray-800">{cls.className}</td>
                <td className="py-3 px-4 text-gray-600">{cls.teacher}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${cls.emotionCheckinRate >= 85 ? 'bg-green-500' : cls.emotionCheckinRate >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${cls.emotionCheckinRate}%` }}></div>
                    </div>
                    <span className="text-sm">{cls.emotionCheckinRate}%</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className={`h-2 rounded-full ${cls.activityParticipation >= 75 ? 'bg-green-500' : cls.activityParticipation >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${cls.activityParticipation}%` }}></div>
                    </div>
                    <span className="text-sm">{cls.activityParticipation}%</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-sm">{cls.reportRate}次</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${cls.riskRate > 4 ? 'bg-red-100 text-red-800' : cls.riskRate > 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                    {cls.riskRate}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-1">
                    <span className={`text-sm font-semibold ${cls.overallScore >= 85 ? 'text-green-600' : cls.overallScore >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {cls.overallScore}
                    </span>
                    {cls.overallScore >= 80 ? <TrendingUp size={14} className="text-green-500" /> : <TrendingDown size={14} className="text-red-500" />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default AdminClassRanking;

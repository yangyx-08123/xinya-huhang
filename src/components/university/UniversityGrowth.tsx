import { Trophy, Award, Star, Heart, BookOpen, Shield } from 'lucide-react';
import { growthRecords } from '../../data/university';
import type { GrowthRecord } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Award, Star, Heart, BookOpen, Shield, Trophy,
};

export default function UniversityGrowth({ showSuccess }: Props) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">服务时长与成长记录</h1>

      {/* Growth Record Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {growthRecords.map((record: GrowthRecord) => (
          <div
            key={record.id}
            className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
            onClick={() => showSuccess(`查看成长记录：${record.volunteerName}`)}
          >
            <h3 className="font-medium text-gray-800 mb-4">{record.volunteerName}</h3>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-2 bg-gray-50 rounded-md">
                <div className="text-lg font-bold text-primary">{record.completedTasks}</div>
                <div className="text-xs text-gray-500">完成任务</div>
              </div>
              <div className="text-center p-2 bg-gray-50 rounded-md">
                <div className="text-lg font-bold text-primary">{record.serviceHours}</div>
                <div className="text-xs text-gray-500">服务时长(h)</div>
              </div>
              <div className="text-center p-2 bg-gray-50 rounded-md">
                <div className="text-lg font-bold text-primary">{record.servedStudents}</div>
                <div className="text-xs text-gray-500">服务学生</div>
              </div>
            </div>

            {/* Progress bar for next badge */}
            {record.serviceHours < 100 && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">距离100小时徽章</span>
                  <span className="text-primary font-medium">{record.serviceHours}/100h</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full"
                    style={{ width: `${Math.min((record.serviceHours / 100) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Badges */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">徽章</h4>
              <div className="flex flex-wrap gap-2">
                {record.badges.map((badge, idx) => {
                  const IconComp = iconMap[badge.icon] || Award;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                        badge.earned
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <IconComp size={12} className={badge.earned ? 'text-yellow-600' : 'text-gray-400'} />
                      <span>{badge.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Evaluations */}
            {record.evaluations.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">评估记录</h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-xs">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-1 px-2 font-medium text-gray-500">日期</th>
                        <th className="text-left py-1 px-2 font-medium text-gray-500">评分</th>
                        <th className="text-left py-1 px-2 font-medium text-gray-500">评价</th>
                      </tr>
                    </thead>
                    <tbody>
                      {record.evaluations.map((evaluation, idx) => (
                        <tr key={idx} className="border-b">
                          <td className="py-1 px-2 text-gray-600">{evaluation.date}</td>
                          <td className="py-1 px-2">
                            <span className="font-medium text-primary">{evaluation.score}</span>
                          </td>
                          <td className="py-1 px-2 text-gray-600">{evaluation.comment}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {growthRecords.length === 0 && (
        <p className="text-center text-gray-500 py-8">暂无成长记录</p>
      )}
    </div>
  );
}

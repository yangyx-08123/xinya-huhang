import { BarChart3, TrendingUp, Link, Calendar } from 'lucide-react';
import { resourceUsageStats, resourceUsageRecords } from '../../data/community_extras';
import type { ResourceUsageStat } from '../../data/community_extras';

interface CommunityResourceStatsProps {
  showSuccess: (message: string) => void;
}

const StatCard = ({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
    <div className="flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  </div>
);

const CommunityResourceStats = ({
  showSuccess,
}: CommunityResourceStatsProps) => {
  const stats: ResourceUsageStat = resourceUsageStats;

  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      '使用中': 'bg-teal-50 text-teal-700',
      '已完成': 'bg-green-50 text-green-700',
      '中断': 'bg-red-50 text-red-700',
    };
    return colors[status] || 'bg-gray-50 text-gray-700';
  };

  const getSatisfactionColor = (value: number) => {
    if (value >= 90) return 'bg-green-500';
    if (value >= 80) return 'bg-teal-500';
    if (value >= 70) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <BarChart3 size={24} className="text-primary" />
          资源使用统计
        </h1>
        <p className="text-gray-500 mt-1">查看社区资源链接与使用情况</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Link size={20} className="text-white" />}
          label="总链接"
          value={stats.totalLinked}
          color="bg-primary"
        />
        <StatCard
          icon={<TrendingUp size={20} className="text-white" />}
          label="活跃中"
          value={stats.activeCount}
          color="bg-secondary"
        />
        <StatCard
          icon={<BarChart3 size={20} className="text-white" />}
          label="成功率"
          value={`${stats.successRate}%`}
          color="bg-accent"
        />
        <StatCard
          icon={<Calendar size={20} className="text-white" />}
          label="平均周期"
          value={stats.avgDuration}
          color="bg-purple-500"
        />
      </div>

      {/* Resource Ranking Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">资源使用排行</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">排名</th>
                <th className="pb-3 font-medium">资源名称</th>
                <th className="pb-3 font-medium">推荐次数</th>
                <th className="pb-3 font-medium">接受次数</th>
                <th className="pb-3 font-medium">满意度</th>
              </tr>
            </thead>
            <tbody>
              {stats.topResources.map((resource, index) => (
                <tr
                  key={resource.name}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() =>
                    showSuccess(`查看资源 "${resource.name}" 详情`)
                  }
                >
                  <td className="py-3">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold ${
                        index < 3
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {index + 1}
                    </span>
                  </td>
                  <td className="py-3 font-medium text-gray-800">
                    {resource.name}
                  </td>
                  <td className="py-3 text-gray-600">{resource.recommended}</td>
                  <td className="py-3 text-gray-600">{resource.accepted}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${getSatisfactionColor(
                            resource.satisfaction
                          )}`}
                          style={{ width: `${resource.satisfaction}%` }}
                        />
                      </div>
                      <span className="text-gray-600 text-xs">
                        {resource.satisfaction}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Usage Records Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          最近使用记录
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">学生</th>
                <th className="pb-3 font-medium">资源名称</th>
                <th className="pb-3 font-medium">类型</th>
                <th className="pb-3 font-medium">链接日期</th>
                <th className="pb-3 font-medium">状态</th>
                <th className="pb-3 font-medium">反馈</th>
              </tr>
            </thead>
            <tbody>
              {resourceUsageRecords.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() =>
                    showSuccess(
                      `查看 ${record.studentName} 的资源使用记录详情`
                    )
                  }
                >
                  <td className="py-3 font-medium text-gray-800">
                    {record.studentName}
                  </td>
                  <td className="py-3 text-gray-700">{record.resourceName}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600">
                      {record.resourceType}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500">{record.linkedDate}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(record.status)}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-500 max-w-xs truncate">
                    {record.feedback}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CommunityResourceStats;

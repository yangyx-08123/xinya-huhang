import { BarChart3, TrendingUp, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { referralStats } from '../../data/hospital_extras';

interface Props {
  showSuccess: (msg: string) => void;
}

const HospitalStats = ({ showSuccess }: Props) => {
  const maxSchoolCount = Math.max(...referralStats.bySchool.map((s) => s.count));
  const maxReasonCount = Math.max(...referralStats.byReason.map((r) => r.count));
  const maxUrgencyCount = Math.max(...referralStats.byUrgency.map((u) => u.count));

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-800">转介统计分析</h3>

      {/* Row 1: Stats cards */}
      <div className="grid grid-cols-5 gap-4">
        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看本月接收详情')}
        >
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <BarChart3 size={16} />
            <span>本月接收</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-primary">
              {referralStats.totalThisMonth}
            </span>
            <span className="text-xs text-green-600">
              ↑{referralStats.totalGrowth}%
            </span>
          </div>
        </div>

        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看响应时间详情')}
        >
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Clock size={16} />
            <span>平均响应时间</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-semibold text-blue-600">
              {referralStats.avgResponseTime}
            </span>
          </div>
        </div>

        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看完成率详情')}
        >
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <CheckCircle size={16} />
            <span>完成率</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-semibold text-green-600">
              {referralStats.completionRate}%
            </span>
          </div>
        </div>

        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看活跃学校详情')}
        >
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <TrendingUp size={16} />
            <span>活跃学校数</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-semibold text-purple-600">
              {referralStats.bySchool.length}
            </span>
          </div>
        </div>

        <div
          className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
          onClick={() => showSuccess('查看待处理详情')}
        >
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <AlertCircle size={16} />
            <span>待处理数</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-semibold text-red-600">
              {referralStats.byStatus.find((s) => s.status === '待接收')?.count || 0}
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Two panels side by side */}
      <div className="grid grid-cols-2 gap-6">
        {/* Left: 按来源学校 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">按来源学校</h4>
          <div className="space-y-3">
            {referralStats.bySchool.map((item) => (
              <div key={item.school} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-28 flex-shrink-0 truncate">
                  {item.school}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all"
                    style={{ width: `${(item.count / maxSchoolCount) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 w-6 text-right">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 按转介原因 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">按转介原因</h4>
          <div className="space-y-3">
            {referralStats.byReason.map((item) => (
              <div key={item.reason} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-36 flex-shrink-0 truncate">
                  {item.reason}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-secondary h-full rounded-full transition-all"
                    style={{ width: `${(item.count / maxReasonCount) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 w-6 text-right">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: 按紧急性 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">按紧急性</h4>
        <div className="space-y-3">
          {referralStats.byUrgency.map((item) => (
            <div key={item.level} className="flex items-center gap-3">
              <span className="text-sm text-gray-600 w-16 flex-shrink-0">{item.level}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-8 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all`}
                  style={{
                    width: `${(item.count / maxUrgencyCount) * 100}%`,
                    backgroundColor: item.color.replace('bg-', ''),
                  }}
                />
              </div>
              <span className="text-sm font-medium text-gray-700 w-6 text-right">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 4: 月度趋势 table */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">月度趋势</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">月份</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">接收</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">完成</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">待处理</th>
              </tr>
            </thead>
            <tbody>
              {referralStats.monthlyTrend.map((row) => (
                <tr key={row.month} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4 text-sm font-medium text-gray-800">{row.month}</td>
                  <td className="py-2 px-4 text-sm text-blue-600">{row.received}</td>
                  <td className="py-2 px-4 text-sm text-green-600">{row.completed}</td>
                  <td className="py-2 px-4 text-sm text-yellow-600">{row.pending}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 5: 按状态分布 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">按状态分布</h4>
        <div className="flex flex-wrap gap-3">
          {referralStats.byStatus.map((item) => {
            let chipClass = 'bg-gray-100 text-gray-700';
            if (item.status === '已完成') chipClass = 'bg-green-100 text-green-800';
            else if (item.status === '进行中') chipClass = 'bg-blue-100 text-blue-800';
            else if (item.status === '待接收') chipClass = 'bg-yellow-100 text-yellow-800';
            else if (item.status === '已退回') chipClass = 'bg-red-100 text-red-800';

            return (
              <div
                key={item.status}
                className={`px-4 py-2 rounded-full text-sm font-medium ${chipClass} cursor-pointer hover:opacity-80 transition-opacity`}
                onClick={() => showSuccess(`查看 ${item.status} 转介列表`)}
              >
                {item.status} ({item.count})
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HospitalStats;

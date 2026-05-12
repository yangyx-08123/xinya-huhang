import { Users, FileText, Phone, Activity, AlertTriangle } from 'lucide-react';
import { adminDashboardData } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const AdminDashboard = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="grid grid-cols-5 gap-4">
      {[
        { label: '学生总数', value: adminDashboardData.totalStudents, icon: Users, color: 'text-blue-600' },
        { label: '测评完成率', value: `${adminDashboardData.assessmentCompletionRate}%`, icon: FileText, color: 'text-green-600' },
        { label: '咨询人次', value: adminDashboardData.counselingCount, icon: Phone, color: 'text-purple-600' },
        { label: '活动次数', value: adminDashboardData.activityCount, icon: Activity, color: 'text-indigo-600' },
        { label: '高风险待处理', value: adminDashboardData.pendingHighRiskCases, icon: AlertTriangle, color: 'text-red-600' },
      ].map((item, i) => (
        <div key={i} className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess(`查看${item.label}详情`)}>
          <div className="flex items-center space-x-2"><item.icon size={18} className={item.color} /><span className="text-gray-500 text-sm">{item.label}</span></div>
          <div className={`text-2xl font-semibold mt-2 ${item.color}`}>{item.value}</div>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">风险等级分布</h4>
        <div className="space-y-3">
          {adminDashboardData.riskDistribution.map((r) => (
            <div key={r.level} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{r.level}</span>
              <div className="flex items-center space-x-2">
                <div className="w-40 bg-gray-200 rounded-full h-3">
                  <div className={`${r.color} h-3 rounded-full`} style={{ width: `${(r.count / adminDashboardData.totalStudents) * 100}%` }}></div>
                </div>
                <span className="text-sm font-medium">{r.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">分年级对比</h4>
        <table className="min-w-full text-sm">
          <thead><tr className="border-b"><th className="text-left py-2 text-gray-600">年级</th><th className="text-left py-2 text-gray-600">风险率</th><th className="text-left py-2 text-gray-600">情绪确认率</th></tr></thead>
          <tbody>
            {adminDashboardData.gradeComparison.map((g) => (
              <tr key={g.grade} className="border-b">
                <td className="py-2">{g.grade}</td>
                <td className="py-2"><span className={`px-2 py-0.5 rounded-full text-xs ${g.riskRate > 4 ? 'bg-red-100 text-red-800' : g.riskRate > 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{g.riskRate}%</span></td>
                <td className="py-2">{g.checkinRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">月度趋势</h4>
        <table className="min-w-full text-sm">
          <thead><tr className="border-b"><th className="text-left py-2 text-gray-600">月份</th><th className="text-left py-2 text-gray-600">咨询</th><th className="text-left py-2 text-gray-600">上报</th><th className="text-left py-2 text-gray-600">随访</th></tr></thead>
          <tbody>
            {adminDashboardData.monthlyTrend.map((m) => (
              <tr key={m.month} className="border-b"><td className="py-2">{m.month}</td><td className="py-2">{m.counseling}</td><td className="py-2">{m.reports}</td><td className="py-2">{m.followUps}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">压力源分布</h4>
        <div className="space-y-2">
          {adminDashboardData.stressorDistribution.map((s) => (
            <div key={s.type} className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{s.type}</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2"><div className="bg-primary h-2 rounded-full" style={{ width: `${(s.count / 320) * 100}%` }}></div></div>
                <span className="text-sm text-gray-500">{s.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;

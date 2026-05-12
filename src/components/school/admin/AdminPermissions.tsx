import { Shield, Eye } from 'lucide-react';

interface Props { showSuccess: (msg: string) => void }

const roles = [
  { role: '班主任', scope: '本班上报记录、处理进度、协同任务', color: 'bg-blue-100 text-blue-800' },
  { role: '心理老师', scope: '学生心理档案、风险看板、咨询记录、随访与转介', color: 'bg-purple-100 text-purple-800' },
  { role: '学校管理者', scope: '汇总数据、工作进度、报告材料', color: 'bg-green-100 text-green-800' },
  { role: '家长', scope: '状态概览、家校沟通、家庭观察、授权与随访', color: 'bg-yellow-100 text-yellow-800' },
  { role: '医院/社区协同人员', scope: '授权范围内的必要转介或属地任务信息', color: 'bg-red-100 text-red-800' },
  { role: '高校志愿者', scope: '活动任务、服务记录、脱敏反馈，不查看个体档案', color: 'bg-indigo-100 text-indigo-800' },
];

const accessLogs = [
  { id: 1, user: '张老师', role: '心理老师', action: '查看学生档案', target: '小明', time: '2025-05-08 15:30' },
  { id: 2, user: '王老师', role: '班主任', action: '查看上报进度', target: '本班学生', time: '2025-05-08 14:20' },
  { id: 3, user: '李校长', role: '学校管理者', action: '导出月报', target: '全校数据', time: '2025-05-08 10:00' },
];

const AdminPermissions = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="bg-white rounded-lg shadow-card p-6">
      <h4 className="text-md font-medium text-gray-800 mb-4">角色权限设置</h4>
      <div className="space-y-3">
        {roles.map((r) => (
          <div key={r.role} className="flex items-center justify-between border rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Shield size={20} className="text-primary" />
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${r.color}`}>{r.role}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">可见范围：{r.scope}</p>
              </div>
            </div>
            <button className="text-sm text-primary hover:underline" onClick={() => showSuccess(`编辑${r.role}权限`)}>编辑权限</button>
          </div>
        ))}
      </div>
    </div>
    <div className="bg-white rounded-lg shadow-card p-6">
      <h4 className="text-md font-medium text-gray-800 mb-4">敏感信息访问日志</h4>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b"><th className="text-left py-3 px-4 text-gray-600">时间</th><th className="text-left py-3 px-4 text-gray-600">用户</th><th className="text-left py-3 px-4 text-gray-600">角色</th><th className="text-left py-3 px-4 text-gray-600">操作</th><th className="text-left py-3 px-4 text-gray-600">目标</th><th className="text-left py-3 px-4 text-gray-600">查看</th></tr>
        </thead>
        <tbody>
          {accessLogs.map((log) => (
            <tr key={log.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-gray-500">{log.time}</td>
              <td className="py-3 px-4">{log.user}</td>
              <td className="py-3 px-4"><span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">{log.role}</span></td>
              <td className="py-3 px-4">{log.action}</td>
              <td className="py-3 px-4 text-gray-600">{log.target}</td>
              <td className="py-3 px-4"><button className="text-blue-600 hover:text-blue-800" onClick={() => showSuccess(`查看访问记录详情`)}><Eye size={14} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default AdminPermissions;

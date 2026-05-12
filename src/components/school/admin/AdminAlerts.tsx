import { Bell, Clock, AlertTriangle } from 'lucide-react';
import { pendingAlerts } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const AdminAlerts = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看全部提醒')}>
        <div className="text-gray-500 text-sm">全部提醒</div>
        <div className="text-2xl font-semibold mt-2">{pendingAlerts.length}</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看超时提醒')}>
        <div className="flex items-center space-x-2 text-red-600 text-sm"><AlertTriangle size={14} /><span>超时未处理</span></div>
        <div className="text-2xl font-semibold text-red-600 mt-2">{pendingAlerts.filter(a => a.overdue).length}</div>
      </div>
    </div>
    {pendingAlerts.map((alert) => (
      <div key={alert.id} className={`bg-white rounded-lg shadow-card p-4 border-l-4 ${alert.overdue ? 'border-red-500' : 'border-yellow-500'}`}>
        <div className="flex justify-between items-start">
          <div className="flex items-start space-x-3">
            {alert.overdue ? <AlertTriangle size={20} className="text-red-500 mt-0.5" /> : <Bell size={20} className="text-yellow-500 mt-0.5" />}
            <div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-0.5 rounded-full text-xs ${alert.urgency === '高' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{alert.urgency}优先级</span>
                <span className="text-sm text-gray-500">{alert.type}</span>
              </div>
              <h5 className="font-medium text-gray-800 mt-1">{alert.title}</h5>
              <div className="flex items-center space-x-1 text-xs text-gray-400 mt-1">
                <Clock size={12} /><span>{alert.time}</span>
                {alert.overdue && <span className="text-red-500 ml-2">已超时</span>}
              </div>
            </div>
          </div>
          <button className="text-primary text-sm hover:underline" onClick={() => showSuccess(`处理：${alert.title}`)}>立即处理</button>
        </div>
      </div>
    ))}
  </div>
);

export default AdminAlerts;

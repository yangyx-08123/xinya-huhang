import { Calendar, CheckCircle, XCircle, Eye } from 'lucide-react';
import { counselingAppointments } from '../../../data/school';

interface Props { showSuccess: (msg: string) => void }

const statusBadge: Record<string, string> = {
  '待确认': 'bg-yellow-100 text-yellow-800',
  '已确认': 'bg-blue-100 text-blue-800',
  '已取消': 'bg-gray-100 text-gray-600',
  '已完成': 'bg-green-100 text-green-800',
};

const CounselorAppointment = ({ showSuccess }: Props) => (
  <div className="space-y-6">
    <div className="grid grid-cols-4 gap-4">
      {[
        { label: '全部预约', value: counselingAppointments.length },
        { label: '待确认', value: counselingAppointments.filter(a => a.status === '待确认').length },
        { label: '已确认', value: counselingAppointments.filter(a => a.status === '已确认').length },
        { label: '已完成', value: counselingAppointments.filter(a => a.status === '已完成').length },
      ].map((item, i) => (
        <div key={i} className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md" onClick={() => showSuccess(`查看${item.label}`)}>
          <div className="text-gray-500 text-sm">{item.label}</div>
          <div className="text-2xl font-semibold text-gray-800 mt-2">{item.value}</div>
        </div>
      ))}
    </div>
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">咨询预约列表</h4>
      <div className="space-y-3">
        {counselingAppointments.map((appt) => (
          <div key={appt.id} className="border rounded-lg p-4 hover:bg-gray-50 flex justify-between items-center">
            <div className="flex items-start space-x-3">
              <Calendar size={20} className="text-primary mt-1" />
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-gray-800">{appt.studentName}</span>
                  <span className="text-sm text-gray-500">{appt.className}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge[appt.status]}`}>{appt.status}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">主题：{appt.topic} · 紧急程度：{appt.urgency}</p>
                <p className="text-sm text-gray-500">期望时间：{appt.preferredTime}</p>
                <div className="bg-blue-50 rounded p-2 mt-2">
                  <p className="text-xs text-blue-700"><strong>AI摘要：</strong>{appt.aiSummary}</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              {appt.status === '待确认' && (
                <>
                  <button className="bg-primary text-white px-3 py-1.5 rounded-md text-sm hover:bg-primary/90" onClick={() => showSuccess(`已确认${appt.studentName}的预约`)}><CheckCircle size={14} className="inline mr-1" />确认</button>
                  <button className="border border-gray-300 text-gray-600 px-3 py-1.5 rounded-md text-sm hover:bg-gray-50" onClick={() => showSuccess('已取消预约')}><XCircle size={14} className="inline mr-1" />取消</button>
                </>
              )}
              <button className="text-blue-600 hover:text-blue-800" onClick={() => { showSuccess(`查看${appt.studentName}详情`); }}><Eye size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default CounselorAppointment;

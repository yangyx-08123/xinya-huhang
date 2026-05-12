import { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { referralTickets } from '../../data/hospital';
import type { ReferralTicket } from '../../data/hospital';

interface Props {
  onShowSuccess: (msg: string) => void;
}

const statusBadge = (status: string) => {
  switch (status) {
    case '待接收':
      return <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">待接收</span>;
    case '需补充材料':
      return <span className="px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-800">需补充材料</span>;
    case '已接收':
      return <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">已接收</span>;
    case '已预约':
      return <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-800">已预约</span>;
    case '已接诊':
      return <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">已接诊</span>;
    case '建议学校随访':
      return <span className="px-2 py-1 text-xs rounded-full bg-teal-100 text-teal-800">建议学校随访</span>;
    case '建议专业评估':
      return <span className="px-2 py-1 text-xs rounded-full bg-cyan-100 text-cyan-800">建议专业评估</span>;
    case '已结束':
      return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">已结束</span>;
    default:
      return <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{status}</span>;
  }
};

const allStatuses = ['待接收', '需补充材料', '已接收', '已预约', '已接诊', '建议学校随访', '建议专业评估', '已结束'];

const HospitalReferralTickets = ({ onShowSuccess }: Props) => {
  const [tickets, setTickets] = useState<ReferralTicket[]>(referralTickets);
  const [selectedTicket, setSelectedTicket] = useState<ReferralTicket | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const openDetail = (ticket: ReferralTicket) => {
    setSelectedTicket(ticket);
    setShowDetailModal(true);
  };

  const closeDetail = () => {
    setShowDetailModal(false);
    setSelectedTicket(null);
  };

  const handleStatusChange = (ticketId: number, newStatus: string) => {
    setTickets(prev =>
      prev.map(t => (t.id === ticketId ? { ...t, status: newStatus as ReferralTicket['status'] } : t))
    );
    const ticket = tickets.find(t => t.id === ticketId);
    onShowSuccess(`${ticket?.studentName ?? ''} 的状态已更新为"${newStatus}"`);
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket(prev => prev ? { ...prev, status: newStatus as ReferralTicket['status'] } : null);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-800">转介工单管理</h3>

      {/* Tickets table */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">序号</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">学生姓名</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">来源学校</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">接收时间</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">状态</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">接诊医生</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">截止时间</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket, index) => (
                <tr key={ticket.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4 text-sm text-gray-800">{index + 1}</td>
                  <td className="py-2 px-4 text-sm font-medium text-gray-800">{ticket.studentName}</td>
                  <td className="py-2 px-4 text-sm text-gray-600">{ticket.schoolName}</td>
                  <td className="py-2 px-4 text-sm text-gray-600">{ticket.receiveTime}</td>
                  <td className="py-2 px-4 text-sm">
                    <select
                      className="border border-gray-200 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                      value={ticket.status}
                      onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {allStatuses.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2 px-4 text-sm text-gray-600">{ticket.assignedDoctor}</td>
                  <td className="py-2 px-4 text-sm text-gray-600">{ticket.deadline}</td>
                  <td className="py-2 px-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <button
                        className="flex items-center space-x-1 px-2 py-1 text-xs text-primary border border-primary rounded hover:bg-primary hover:text-white transition-colors"
                        onClick={() => openDetail(ticket)}
                      >
                        <Eye size={12} />
                        <span>查看</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-medium text-gray-800">
                {selectedTicket.studentName} - 工单详情
              </h3>
              <button className="text-gray-400 hover:text-gray-600" onClick={closeDetail}>
                <X size={20} />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">学生姓名</label>
                  <p className="text-sm text-gray-800">{selectedTicket.studentName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">来源学校</label>
                  <p className="text-sm text-gray-800">{selectedTicket.schoolName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">接收时间</label>
                  <p className="text-sm text-gray-800">{selectedTicket.receiveTime}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">截止时间</label>
                  <p className="text-sm text-gray-800">{selectedTicket.deadline}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">状态</label>
                  <p className="text-sm">{statusBadge(selectedTicket.status)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">接诊医生</label>
                  <p className="text-sm text-gray-800">{selectedTicket.assignedDoctor}</p>
                </div>
              </div>

              {selectedTicket.notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">备注</label>
                  <p className="text-sm text-gray-800 bg-gray-50 rounded p-3">{selectedTicket.notes}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end p-4 border-t bg-gray-50">
              <button
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => {
                  onShowSuccess(`已更新 ${selectedTicket.studentName} 的工单`);
                  closeDetail();
                }}
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HospitalReferralTickets;

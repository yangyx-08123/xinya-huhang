import { useState } from 'react';
import { X, Star, Plus } from 'lucide-react';
import { volunteers } from '../../data/university';
import type { VolunteerProfile } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityVolunteers({ showSuccess }: Props) {
  const [selectedVolunteer, setSelectedVolunteer] = useState<VolunteerProfile | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      '可派单': 'bg-green-100 text-green-800',
      '培训中': 'bg-yellow-100 text-yellow-800',
      '休假': 'bg-gray-100 text-gray-800',
      '已退出': 'bg-red-100 text-red-800',
    };
    return `text-xs px-2 py-1 rounded-full ${map[status] || 'bg-gray-100 text-gray-800'}`;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          className={i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
        />
      );
    }
    return <div className="flex items-center space-x-0.5">{stars}</div>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">志愿者信息管理</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={16} />
          <span>新增志愿者</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">姓名</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">专业</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">年级</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">状态</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">已完成时长</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">评分</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">擅长方向</th>
              </tr>
            </thead>
            <tbody>
              {volunteers.map((v) => (
                <tr
                  key={v.id}
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => {
                    setSelectedVolunteer(v);
                    setShowDetailModal(true);
                  }}
                >
                  <td className="py-3 px-4 text-sm font-medium text-gray-800">{v.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{v.major}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{v.grade}</td>
                  <td className="py-3 px-4">
                    <span className={statusBadge(v.status)}>{v.status}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{v.completedHours}h</td>
                  <td className="py-3 px-4">{renderStars(v.rating)}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {v.strengths.map((s) => (
                        <span key={s} className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">志愿者详情</h3>
              <button
                onClick={() => { setShowDetailModal(false); setSelectedVolunteer(null); }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <h4 className="text-lg font-bold text-gray-800">{selectedVolunteer.name}</h4>
                <p className="text-sm text-gray-500">{selectedVolunteer.major} | {selectedVolunteer.grade}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-gray-500">状态</span>
                  <p><span className={statusBadge(selectedVolunteer.status)}>{selectedVolunteer.status}</span></p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">评分</span>
                  <p className="text-sm font-medium text-gray-800">{selectedVolunteer.rating} / 5.0</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">已完成时长</span>
                  <p className="text-sm font-medium text-gray-800">{selectedVolunteer.completedHours} / {selectedVolunteer.totalHours} 小时</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">可用时间</span>
                  <p className="text-sm text-gray-800">{selectedVolunteer.availableTime}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-500">是否通过考核</span>
                  <p className="text-sm font-medium text-gray-800">
                    {selectedVolunteer.passedExam ? (
                      <span className="text-green-600">已通过</span>
                    ) : (
                      <span className="text-red-600">未通过</span>
                    )}
                  </p>
                </div>
              </div>

              <div>
                <span className="text-xs text-gray-500 block mb-2">擅���方向</span>
                <div className="flex flex-wrap gap-1">
                  {selectedVolunteer.strengths.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs text-gray-500 block mb-2">已完成培训</span>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  {selectedVolunteer.completedTrainings.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Volunteer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">新增志愿者</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                <input type="text" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="请输入姓名" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">专业</label>
                <input type="text" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="请输入专业" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">年级</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>大一</option>
                  <option>大二</option>
                  <option>大三</option>
                  <option>大四</option>
                  <option>研究生</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">可用时间</label>
                <input type="text" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="如：周一至周五 14:00-18:00" />
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => { setShowAddModal(false); showSuccess('志愿者添加成功！'); }}
              >
                确认添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

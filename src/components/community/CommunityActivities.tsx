import { useState } from 'react';
import { Calendar, MapPin, Users, Plus, X } from 'lucide-react';
import { communityActivities } from '../../data/community';
import type { CommunityActivity } from '../../data/community';

interface CommunityActivitiesProps {
  showSuccess: (message: string) => void;
}

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    '报名中': 'bg-blue-100 text-blue-800',
    '筹备中': 'bg-yellow-100 text-yellow-800',
    '进行中': 'bg-green-100 text-green-800',
    '已结束': 'bg-gray-100 text-gray-800',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
};

const typeBadge = (type: string) => {
  const map: Record<string, string> = {
    '家庭支持': 'bg-purple-50 text-purple-700',
    '青少年活动': 'bg-teal-50 text-teal-700',
    '家长课堂': 'bg-amber-50 text-amber-700',
  };
  return map[type] || 'bg-gray-50 text-gray-700';
};

const CommunityActivities = ({ showSuccess }: CommunityActivitiesProps) => {
  const [selectedActivity, setSelectedActivity] = useState<CommunityActivity | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    type: '家庭支持',
    date: '',
    location: '',
    targetGroup: '',
    maxParticipants: 20,
  });

  const openCreateModal = () => {
    setForm({ title: '', type: '家庭支持', date: '', location: '', targetGroup: '', maxParticipants: 20 });
    setShowModal(true);
  };

  const submitActivity = () => {
    showSuccess(`活动已创建: ${form.title}`);
    setShowModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">社区活动管理</h1>
          <p className="text-gray-500 mt-1">组织和管理社区支持活动</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
        >
          <Plus size={16} />
          新建活动
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {communityActivities.map((activity) => (
          <div
            key={activity.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => {
              setSelectedActivity(activity);
              showSuccess(`查看活动详情: ${activity.title}`);
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`px-2 py-0.5 rounded-full text-xs ${typeBadge(activity.type)}`}>
                {activity.type}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(activity.status)}`}>
                {activity.status}
              </span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-3">{activity.title}</h3>
            <div className="space-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Calendar size={14} />
                <span>{activity.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                <span>{activity.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={14} />
                <span>
                  {activity.targetGroup} | {activity.participants}/{activity.maxParticipants}人
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedActivity && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{selectedActivity.title}</h3>
              <button onClick={() => setSelectedActivity(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-gray-500">类型: </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${typeBadge(selectedActivity.type)}`}>
                    {selectedActivity.type}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">状态: </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(selectedActivity.status)}`}>
                    {selectedActivity.status}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">日期: </span>
                  <span className="text-gray-800">{selectedActivity.date}</span>
                </div>
                <div>
                  <span className="text-gray-500">地点: </span>
                  <span className="text-gray-800">{selectedActivity.location}</span>
                </div>
                <div>
                  <span className="text-gray-500">目标群体: </span>
                  <span className="text-gray-800">{selectedActivity.targetGroup}</span>
                </div>
                <div>
                  <span className="text-gray-500">参与人数: </span>
                  <span className="text-gray-800">{selectedActivity.participants}/{selectedActivity.maxParticipants}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedActivity(null)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Plus size={18} className="text-primary" />
                新建活动
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">活动标题</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="输入活动标题"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">活动类型</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  <option value="家庭支持">家庭支持</option>
                  <option value="青少年活动">青少年活动</option>
                  <option value="家长课堂">家长课堂</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">地点</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="活动地点"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">目标群体</label>
                <input
                  type="text"
                  value={form.targetGroup}
                  onChange={(e) => setForm({ ...form, targetGroup: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="如: 学生家长"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">人数上限</label>
                <input
                  type="number"
                  value={form.maxParticipants}
                  onChange={(e) => setForm({ ...form, maxParticipants: Number(e.target.value) })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                取消
              </button>
              <button
                onClick={submitActivity}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
              >
                创建活动
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityActivities;

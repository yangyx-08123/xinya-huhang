import { useState } from 'react';
import { MapPin, Users, UserCheck } from 'lucide-react';
import { serviceTasks } from '../../data/university';
import type { ServiceTaskItem } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

type FilterStatus = '全部' | '招募中' | '进行中' | '已完成';

export default function UniversityTasks({ showSuccess }: Props) {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('全部');

  const typeBadgeColor = (type: string) => {
    if (type.includes('陪伴')) return 'bg-green-100 text-green-800';
    if (type.includes('科普')) return 'bg-blue-100 text-blue-800';
    if (type.includes('活动')) return 'bg-purple-100 text-purple-800';
    if (type.includes('团体')) return 'bg-indigo-100 text-indigo-800';
    if (type.includes('问卷')) return 'bg-orange-100 text-orange-800';
    return 'bg-gray-100 text-gray-800';
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      '招募中': 'bg-orange-100 text-orange-800',
      '已满': 'bg-gray-100 text-gray-800',
      '进行中': 'bg-blue-100 text-blue-800',
      '已完成': 'bg-green-100 text-green-800',
    };
    return `text-xs px-2 py-1 rounded-full ${map[status] || 'bg-gray-100 text-gray-800'}`;
  };

  const filteredTasks = statusFilter === '全部'
    ? serviceTasks
    : serviceTasks.filter((t: ServiceTaskItem) => t.status === statusFilter);

  const filterTabs: FilterStatus[] = ['全部', '招募中', '进行中', '已完成'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">服务任务认领与派单</h1>

      {/* Filter Tabs */}
      <div className="flex space-x-2">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-md text-sm ${
              statusFilter === tab ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setStatusFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Task Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTasks.map((task) => (
          <div key={task.id} className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-medium text-gray-800">{task.title}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${typeBadgeColor(task.type)}`}>{task.type}</span>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
              <span className="flex items-center space-x-1">
                <Users size={12} />
                <span>对象：{task.target}</span>
              </span>
              <span>日期：{task.date}</span>
              <span className="flex items-center space-x-1">
                <MapPin size={12} />
                <span>{task.location}</span>
              </span>
              <span>需 {task.requiredVolunteers} 人 | 已分配 {task.assignedVolunteers} 人</span>
            </div>

            <p className="text-sm text-gray-600 mb-3">{task.description}</p>

            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-2 mb-3">
              <p className="text-xs text-yellow-800">
                <span className="font-medium">边界说明：</span>{task.boundary}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <UserCheck size={12} />
                <span>督导：{task.supervisor}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={statusBadge(task.status)}>{task.status}</span>
                {task.status === '招募中' && (
                  <button
                    className="bg-primary text-white px-3 py-1 rounded-md text-xs hover:bg-primary/90"
                    onClick={() => showSuccess(`认领任务：${task.title}`)}
                  >
                    认领任务
                  </button>
                )}
                {(task.status === '招募中' || task.status === '进行中') && (
                  <button
                    className="bg-secondary text-white px-3 py-1 rounded-md text-xs hover:bg-secondary/90"
                    onClick={() => showSuccess(`派单：${task.title}`)}
                  >
                    派单
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <p className="text-center text-gray-500 py-8">暂无匹配的任务</p>
      )}
    </div>
  );
}

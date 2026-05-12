import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { supervisorNotes } from '../../data/university';
import type { SupervisorNote } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversitySupervisor({ showSuccess }: Props) {
  const [showNewNoteModal, setShowNewNoteModal] = useState(false);

  const typeBadge = (type: string) => {
    const map: Record<string, string> = {
      '督导记录': 'bg-blue-100 text-blue-800',
      '考核评价': 'bg-green-100 text-green-800',
      '准入审核': 'bg-yellow-100 text-yellow-800',
      '边界提醒': 'bg-red-100 text-red-800',
    };
    return `text-xs px-2 py-1 rounded-full ${map[type] || 'bg-gray-100 text-gray-800'}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">指导教师督导</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2"
          onClick={() => setShowNewNoteModal(true)}
        >
          <Plus size={16} />
          <span>新建督导记录</span>
        </button>
      </div>

      {/* Supervisor Note Cards */}
      <div className="grid grid-cols-1 gap-4">
        {supervisorNotes.map((note: SupervisorNote) => (
          <div
            key={note.id}
            className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
            onClick={() => showSuccess(`查看督导记录：${note.volunteerName}`)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium text-gray-800">{note.volunteerName}</h3>
                <p className="text-xs text-gray-500">{note.date}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={typeBadge(note.type)}>{note.type}</span>
                {note.actionRequired && (
                  <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">待处理</span>
                )}
              </div>
            </div>

            <p className="text-sm text-gray-600">{note.content}</p>

            {note.actionRequired && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <span className="text-xs text-red-600 font-medium">需要采取行动</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {supervisorNotes.length === 0 && (
        <p className="text-center text-gray-500 py-8">暂无督导记录</p>
      )}

      {/* New Note Modal */}
      {showNewNoteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">新建督导记录</h3>
              <button onClick={() => setShowNewNoteModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">选择志愿者</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>王同学</option>
                  <option>李同学</option>
                  <option>张同学</option>
                  <option>赵同学</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">记录类型</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>督导记录</option>
                  <option>考核评价</option>
                  <option>准入审核</option>
                  <option>边界提醒</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">内容</label>
                <textarea
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={5}
                  placeholder="请输入督导记录内容..."
                ></textarea>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => { setShowNewNoteModal(false); showSuccess('督导记录创建成功！'); }}
              >
                确认创建
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

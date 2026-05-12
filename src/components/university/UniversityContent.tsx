import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { contentItems } from '../../data/university';
import type { ContentTask } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityContent({ showSuccess }: Props) {
  const [selectedContent, setSelectedContent] = useState<ContentTask | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showNewContentModal, setShowNewContentModal] = useState(false);

  const typeBadge = (type: string) => {
    const map: Record<string, string> = {
      '短视频': 'bg-purple-100 text-purple-800',
      '图文推文': 'bg-blue-100 text-blue-800',
      '情景漫画': 'bg-pink-100 text-pink-800',
      '心理小贴士': 'bg-green-100 text-green-800',
      '情绪卡片': 'bg-orange-100 text-orange-800',
    };
    return `text-xs px-2 py-1 rounded-full ${map[type] || 'bg-gray-100 text-gray-800'}`;
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      '撰写中': 'bg-yellow-100 text-yellow-800',
      '待审核': 'bg-blue-100 text-blue-800',
      '已发布': 'bg-green-100 text-green-800',
    };
    return `text-xs px-2 py-1 rounded-full ${map[status] || 'bg-gray-100 text-gray-800'}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">心理科普内容制作</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2"
          onClick={() => setShowNewContentModal(true)}
        >
          <Plus size={16} />
          <span>新建内容</span>
        </button>
      </div>

      {/* Content Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">标题</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">类型</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">负责人</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">截止日期</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">状态</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody>
              {contentItems.map((item: ContentTask) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-800">{item.title}</td>
                  <td className="py-3 px-4">
                    <span className={typeBadge(item.type)}>{item.type}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{item.assignedTo}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{item.deadline}</td>
                  <td className="py-3 px-4">
                    <span className={statusBadge(item.status)}>{item.status}</span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      className="text-primary text-sm hover:underline"
                      onClick={() => {
                        setSelectedContent(item);
                        setShowPreviewModal(true);
                      }}
                    >
                      预览
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreviewModal && selectedContent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">内容预览</h3>
              <button
                onClick={() => { setShowPreviewModal(false); setSelectedContent(null); }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <h4 className="text-lg font-bold text-gray-800">{selectedContent.title}</h4>
                <div className="flex items-center space-x-2 mt-2">
                  <span className={typeBadge(selectedContent.type)}>{selectedContent.type}</span>
                  <span className={statusBadge(selectedContent.status)}>{selectedContent.status}</span>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                负责人：{selectedContent.assignedTo} | 截止日期：{selectedContent.deadline}
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">目标受众</h4>
                <p className="text-sm text-gray-600">{selectedContent.targetAudience}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">内容预览</h4>
                <p className="text-sm text-gray-600 bg-gray-50 rounded-md p-3">{selectedContent.preview}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Content Modal */}
      {showNewContentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">新建心理科普内容</h3>
              <button onClick={() => setShowNewContentModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">标题</label>
                <input type="text" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="请输入内容标题" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">类型</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>短视频</option>
                  <option>图文推文</option>
                  <option>情景漫画</option>
                  <option>心理小贴士</option>
                  <option>情绪卡片</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">截止日期</label>
                <input type="date" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">内容预览文本</label>
                <textarea
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                  placeholder="请输入内容概要..."
                ></textarea>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => { setShowNewContentModal(false); showSuccess('内容创建成功！'); }}
              >
                创建内容
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

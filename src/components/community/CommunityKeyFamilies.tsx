import { useState } from 'react';
import { Heart, AlertTriangle, Tag, Clock, Edit3, X, Brain } from 'lucide-react';
import { keyFamilies } from '../../data/community';
import type { KeyFamilyItem } from '../../data/community';

interface CommunityKeyFamiliesProps {
  showSuccess: (message: string) => void;
}

const CommunityKeyFamilies = ({ showSuccess }: CommunityKeyFamiliesProps) => {
  const [selectedFamily, setSelectedFamily] = useState<KeyFamilyItem | null>(null);
  const [updateForm, setUpdateForm] = useState({ contactStatus: '', nextAction: '' });

  const openUpdateModal = (family: KeyFamilyItem) => {
    setSelectedFamily(family);
    setUpdateForm({ contactStatus: family.contactStatus, nextAction: family.nextAction });
  };

  const handleUpdate = () => {
    showSuccess(`已更新 ${selectedFamily?.studentName} 的支持状态`);
    setSelectedFamily(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Heart size={24} className="text-red-500" />
          重点家庭支持清单
        </h1>
        <p className="text-gray-500 mt-1">系统化管理需要重点关注和支持的家庭</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {keyFamilies.map((family) => (
          <div
            key={family.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800">{family.studentName}</h3>
              <span className="px-2 py-0.5 rounded-full text-xs bg-amber-50 text-amber-700">
                {family.familyType}
              </span>
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                <AlertTriangle size={14} className="text-red-400" />
                <span>风险因素</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {family.riskFactors.map((rf, i) => (
                  <span key={i} className="px-2 py-0.5 bg-red-50 text-red-700 rounded text-xs">
                    {rf}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
                <Tag size={14} className="text-teal-500" />
                <span>已链接资源</span>
              </div>
              {family.resourceLinked.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {family.resourceLinked.map((r, i) => (
                    <span key={i} className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded text-xs">
                      {r}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-gray-400">暂无链接资源</span>
              )}
            </div>

            <div className="mb-3">
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
                <Brain size={14} className="text-purple-500" />
                <span>联系状态</span>
              </div>
              <p className="text-sm text-gray-700">{family.contactStatus}</p>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                最近更新: {family.lastUpdate}
              </span>
            </div>

            <button
              onClick={() => openUpdateModal(family)}
              className="w-full flex items-center justify-center gap-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600 text-sm"
            >
              <Edit3 size={14} />
              更新状态
            </button>
          </div>
        ))}
      </div>

      {selectedFamily && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Heart size={18} className="text-red-500" />
                更新 {selectedFamily.studentName} 的支持状态
              </h3>
              <button onClick={() => setSelectedFamily(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">家庭类型</label>
                <p className="text-sm text-gray-500">{selectedFamily.familyType}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">联系状态</label>
                <input
                  type="text"
                  value={updateForm.contactStatus}
                  onChange={(e) => setUpdateForm({ ...updateForm, contactStatus: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">下一步行动</label>
                <textarea
                  value={updateForm.nextAction}
                  onChange={(e) => setUpdateForm({ ...updateForm, nextAction: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  rows={3}
                />
              </div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button
                onClick={() => setSelectedFamily(null)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                取消
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
              >
                保存更新
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityKeyFamilies;

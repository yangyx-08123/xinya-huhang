import { useState } from 'react';
import { Link, Phone, Users, CheckCircle } from 'lucide-react';
import { communityResources } from '../../data/community';

interface CommunityResourcesProps {
  showSuccess: (message: string) => void;
}

const filterTypes = ['全部', '家庭教育', '亲子活动', '青少年活动', '困难支持', '心理服务', '志愿服务'];

const CommunityResources = ({ showSuccess }: CommunityResourcesProps) => {
  const [activeFilter, setActiveFilter] = useState('全部');

  const filtered =
    activeFilter === '全部'
      ? communityResources
      : communityResources.filter((r) => r.type === activeFilter);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">社区资源匹配</h1>
        <p className="text-gray-500 mt-1">浏览和推荐社区支持资源</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {filterTypes.map((type) => (
          <button
            key={type}
            onClick={() => setActiveFilter(type)}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              activeFilter === type
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((resource) => (
          <div
            key={resource.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="px-2 py-0.5 rounded-full text-xs bg-teal-50 text-teal-700">
                {resource.type}
              </span>
              {resource.available ? (
                <span className="flex items-center gap-1 text-xs text-green-600">
                  <CheckCircle size={12} />
                  可用
                </span>
              ) : (
                <span className="text-xs text-red-500">暂不可用</span>
              )}
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{resource.name}</h3>
            <p className="text-sm text-gray-500 mb-3">{resource.description}</p>
            <div className="space-y-1 text-xs text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <Users size={12} />
                <span>目标群体: {resource.target}</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone size={12} />
                <span>联系: {resource.contact}</span>
              </div>
            </div>
            <button
              onClick={() => showSuccess(`已推荐资源 "${resource.name}" 给对应学生`)}
              className="w-full flex items-center justify-center gap-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600 text-sm"
            >
              <Link size={14} />
              推荐给学生
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center text-gray-400 py-8">该分类暂无资源</div>
        )}
      </div>
    </div>
  );
};

export default CommunityResources;

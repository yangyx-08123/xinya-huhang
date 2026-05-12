import { useState } from 'react';
import { Phone, ExternalLink, BookOpen } from 'lucide-react';
import { hospitalResources } from '../../data/hospital';

interface Props {
  onShowSuccess: (msg: string) => void;
}

const filterTabs = [
  { key: '全部', label: '全部' },
  { key: '合作机构', label: '合作机构' },
  { key: '专家资源', label: '专家资源' },
  { key: '热线资源', label: '热线资源' },
  { key: '流程指引', label: '流程指引' },
  { key: '科普资源', label: '科普资源' },
];

const typeIcon = (type: string) => {
  switch (type) {
    case '合作机构':
      return <BookOpen size={18} className="text-blue-500" />;
    case '专家资源':
      return <BookOpen size={18} className="text-purple-500" />;
    case '热线资源':
      return <Phone size={18} className="text-red-500" />;
    case '流程指引':
      return <BookOpen size={18} className="text-teal-500" />;
    case '科普资源':
      return <ExternalLink size={18} className="text-green-500" />;
    default:
      return <BookOpen size={18} className="text-gray-500" />;
  }
};

const HospitalResources = ({ onShowSuccess }: Props) => {
  const [activeFilter, setActiveFilter] = useState('全部');

  const filteredResources =
    activeFilter === '全部'
      ? hospitalResources
      : hospitalResources.filter(r => r.type === activeFilter);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-800">医校协同资源库</h3>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {filterTabs.map(tab => (
          <button
            key={tab.key}
            className={`px-4 py-2 rounded-md text-sm transition-colors ${
              activeFilter === tab.key
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => setActiveFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Resource cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map(resource => (
          <div
            key={resource.id}
            className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
            onClick={() => onShowSuccess(`查看资源：${resource.name}`)}
          >
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                {typeIcon(resource.type)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-800 mb-1">{resource.name}</h4>
                <p className="text-xs text-gray-600 mb-2 line-clamp-2">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{resource.contact}</span>
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full ${
                      resource.available
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {resource.available ? '可用' : '暂不可用'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center text-gray-500 py-8">暂无该类型的资源</div>
      )}
    </div>
  );
};

export default HospitalResources;

import { useState } from 'react';
import { BookOpen, Users, Layers, FileText } from 'lucide-react';
import { contentTemplates, templateUsageRecords } from '../../data/university_extras';
import type { ContentTemplate, TemplateUsageRecord } from '../../data/university_extras';

interface Props {
  showSuccess: (msg: string) => void;
}

const categories = ['全部', '学业压力', '人际关系', '情绪管理', '自我成长', '亲子沟通'];

function getDifficultyBadge(difficulty: string) {
  if (difficulty === '入门') return 'bg-green-100 text-green-700 border-green-200';
  return 'bg-blue-100 text-blue-700 border-blue-200';
}

function getFormatBadgeColor(format: string) {
  const map: Record<string, string> = {
    '短视频脚本': 'bg-purple-100 text-purple-700',
    '图文推文': 'bg-amber-100 text-amber-700',
    '情景漫画': 'bg-pink-100 text-pink-700',
    '心理小贴士': 'bg-teal-100 text-teal-700',
    '情绪卡片': 'bg-indigo-100 text-indigo-700',
  };
  return map[format] || 'bg-gray-100 text-gray-700';
}

function getStatusBadge(status: string) {
  if (status === '已发布') return 'bg-green-100 text-green-700';
  if (status === '待审核') return 'bg-amber-100 text-amber-700';
  return 'bg-blue-100 text-blue-700';
}

export default function UniversityTemplates({ showSuccess }: Props) {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredTemplates = activeCategory === '全部'
    ? contentTemplates
    : contentTemplates.filter((t: ContentTemplate) => t.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">科普内容模板库</h1>
          <p className="text-sm text-gray-500 mt-1">标准化科普内容创作模板，提升内容产出效率与质量</p>
        </div>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 text-sm flex items-center space-x-2"
          onClick={() => showSuccess('新建模板功能已启动')}
        >
          <FileText size={14} />
          <span>新建模板</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'bg-primary text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredTemplates.map((template: ContentTemplate) => {
          const isExpanded = expandedId === template.id;

          return (
            <div
              key={template.id}
              className="bg-white rounded-lg shadow-card overflow-hidden transition-all duration-200"
            >
              {/* Card Header */}
              <div
                className="p-5 cursor-pointer"
                onClick={() => setExpandedId(isExpanded ? null : template.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 leading-tight flex-1">{template.title}</h3>
                  <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                    {isExpanded ? '收起' : '展开'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getFormatBadgeColor(template.format)}`}>
                    {template.format}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getDifficultyBadge(template.difficulty)}`}>
                    {template.difficulty}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 flex items-center space-x-1">
                    <Users size={10} />
                    <span>{template.targetAudience}</span>
                  </span>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
                  {/* Structure */}
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">内容结构</h4>
                    <ol className="list-decimal list-inside space-y-1">
                      {template.structure.map((item: string, idx: number) => (
                        <li key={idx} className="text-sm text-gray-700">{item}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Sample Text */}
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">示例文本</h4>
                    <blockquote className="bg-gray-50 border-l-4 border-gray-300 pl-4 py-3 rounded-r-md text-sm text-gray-600 italic">
                      "{template.sampleText}"
                    </blockquote>
                  </div>

                  {/* Tips */}
                  <div>
                    <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">使用提示</h4>
                    <ul className="space-y-1">
                      {template.tips.map((tip: string, idx: number) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start space-x-2">
                          <span className="text-primary mt-1 flex-shrink-0">&#8226;</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Use Template Button */}
                  <button
                    className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 text-sm flex items-center justify-center space-x-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      showSuccess(`已选择模板: ${template.title}`);
                    }}
                  >
                    <Layers size={14} />
                    <span>使用此模板</span>
                  </button>
                </div>
              )}

              {/* Compact Use Button when collapsed */}
              {!isExpanded && (
                <div className="px-5 pb-4">
                  <button
                    className="w-full border border-primary text-primary px-4 py-2 rounded-md hover:bg-primary hover:text-white transition-colors text-sm flex items-center justify-center space-x-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      showSuccess(`已选择模板: ${template.title}`);
                    }}
                  >
                    <Layers size={14} />
                    <span>使用此模板</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Template Usage Records */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="p-4 border-b flex items-center space-x-2">
          <BookOpen size={18} className="text-primary" />
          <h3 className="font-medium text-gray-800">模板使用记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">模板名称</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">内容标题</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">作者</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">创建时间</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">状态</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">浏览量</th>
              </tr>
            </thead>
            <tbody>
              {templateUsageRecords.map((record: TemplateUsageRecord) => (
                <tr
                  key={record.id}
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => showSuccess(`查看内容: ${record.contentTitle}`)}
                >
                  <td className="py-3 px-4 text-sm text-gray-800">{record.templateName}</td>
                  <td className="py-3 px-4 text-sm font-medium text-gray-800">{record.contentTitle}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{record.author}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{record.createdAt}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(record.status)}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users size={12} className="text-gray-400" />
                      <span>{record.views}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

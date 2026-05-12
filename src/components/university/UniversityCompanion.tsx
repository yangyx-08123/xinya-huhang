import { useState } from 'react';
import { ChevronDown, ChevronUp, AlertCircle, Heart } from 'lucide-react';
import { companionRecords } from '../../data/university';
import type { CompanionRecord } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityCompanion({ showSuccess }: Props) {
  const [showBoundary, setShowBoundary] = useState(false);
  const [showMatchForm, setShowMatchForm] = useState(false);

  const canDoList = [
    '倾听学生的感受和困扰',
    '表达共情和理解',
    '给予积极鼓励',
    '帮助学生梳理感受',
    '引导学生了解校内心理资源',
    '鼓励学生预约心理老师',
    '记录陪伴摘要（不含敏感信息）',
  ];

  const cannotDoList = [
    '进行心理诊断',
    '提供个体心理咨询',
    '进行危机干预',
    '解释心理测评结果',
    '处理高危问题（自杀、自伤等）',
    '私下添加学生联系方式',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">心理陪伴服务</h1>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
        <AlertCircle size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-blue-800">
          心理陪伴不是心理咨询。志愿者在培训和督导下进行支持性倾听、情绪陪伴和资源引导。
        </p>
      </div>

      {/* Boundary Section */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <button
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50"
          onClick={() => setShowBoundary(!showBoundary)}
        >
          <h3 className="font-medium text-gray-800 flex items-center space-x-2">
            <AlertCircle size={18} className="text-yellow-600" />
            <span>边界说明</span>
          </h3>
          {showBoundary ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
        </button>
        {showBoundary && (
          <div className="p-4 border-t grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-green-700 mb-3 flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>志愿者可以做的事</span>
              </h4>
              <ul className="space-y-2">
                {canDoList.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-start space-x-2">
                    <span className="text-green-500 mt-1">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-red-700 mb-3 flex items-center space-x-1">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                <span>志愿者不可以做的事</span>
              </h4>
              <ul className="space-y-2">
                {cannotDoList.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-start space-x-2">
                    <span className="text-red-500 mt-1">&#10007;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Companion Records Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-medium text-gray-800">陪伴服务记录</h3>
          <button
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 text-sm flex items-center space-x-2"
            onClick={() => setShowMatchForm(true)}
          >
            <Heart size={14} />
            <span>匹配学生</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">志愿者</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">学生</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">日期</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">时长</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">主题</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">风险标记</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">继续陪伴</th>
              </tr>
            </thead>
            <tbody>
              {companionRecords.map((record: CompanionRecord) => (
                <tr
                  key={record.id}
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => showSuccess(`查看陪伴记录：${record.volunteerName} - ${record.studentAlias}`)}
                >
                  <td className="py-3 px-4 text-sm text-gray-800">{record.volunteerName}</td>
                  <td className="py-3 px-4 text-sm text-gray-800">{record.studentAlias}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{record.date}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{record.duration}分钟</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{record.topic}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${record.riskFlagged ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                      {record.riskFlagged ? '已标记' : '正常'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${record.needContinue ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-600'}`}>
                      {record.needContinue ? '是' : '否'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Match Student Modal */}
      {showMatchForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800">匹配学生</h3>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">匹配目的</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>心理陪伴</option>
                  <option>学业支持</option>
                  <option>社交陪伴</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学生需求描述</label>
                <textarea
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  placeholder="请描述学生的情况和需求..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">优先匹配条件</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>性别匹配</option>
                  <option>专业匹配</option>
                  <option>可用时间匹配</option>
                  <option>无需特殊匹配</option>
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => { setShowMatchForm(false); showSuccess('学生匹配成功！'); }}
              >
                确认匹配
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { companionRecords } from '../../data/university';
import type { CompanionRecord } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityCompanionRecord({ showSuccess }: Props) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [volunteerFilter, setVolunteerFilter] = useState<string>('全部');

  const volunteerNames = Array.from(new Set(companionRecords.map((r: CompanionRecord) => r.volunteerName)));
  const filteredRecords = volunteerFilter === '全部'
    ? companionRecords
    : companionRecords.filter((r: CompanionRecord) => r.volunteerName === volunteerFilter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">心理陪伴记录与督导</h1>
      </div>

      {/* Volunteer Filter */}
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-600">筛选志愿者：</span>
        <select
          className="border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          value={volunteerFilter}
          onChange={(e) => setVolunteerFilter(e.target.value)}
        >
          <option value="全部">全部</option>
          {volunteerNames.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      {/* Records */}
      <div className="space-y-4">
        {filteredRecords.map((record: CompanionRecord) => (
          <div key={record.id} className="bg-white rounded-lg shadow-card overflow-hidden">
            {/* Card Header */}
            <div
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50"
              onClick={() => {
                setExpandedId(expandedId === record.id ? null : record.id);
                showSuccess(`查看记录：${record.volunteerName} - ${record.studentAlias}`);
              }}
            >
              <div className="flex items-center space-x-4">
                <div>
                  <h3 className="font-medium text-gray-800">{record.volunteerName}</h3>
                  <p className="text-xs text-gray-500">学生：{record.studentAlias}</p>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="text-sm text-gray-600">{record.date}</div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="text-sm text-gray-600">{record.duration}分钟</div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">{record.topic}</span>
                {record.riskFlagged && (
                  <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800 flex items-center space-x-1">
                    <AlertCircle size={12} />
                    <span>风险标记</span>
                  </span>
                )}
                {expandedId === record.id ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
              </div>
            </div>

            {/* Expanded Content */}
            {expandedId === record.id && (
              <div className="p-4 border-t space-y-4">
                {/* Risk Alert */}
                {record.riskFlagged && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2">
                    <AlertCircle size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-red-800">风险标记提醒</p>
                      <p className="text-xs text-red-700 mt-1">该次陪伴记录被标记为有风险，需重点关注并尽快与督导沟通。</p>
                    </div>
                  </div>
                )}

                {/* Student Expression */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">学生表述</h4>
                  <blockquote className="border-l-4 border-gray-300 pl-4 py-2 text-sm text-gray-600 italic bg-gray-50 rounded-r-md">
                    {record.studentExpression}
                  </blockquote>
                </div>

                {/* Support Method */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">支持方式</h4>
                  <p className="text-sm text-gray-600">{record.supportMethod}</p>
                </div>

                {/* Volunteer Reflection */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">志愿者反思</h4>
                  <p className="text-sm text-gray-600 italic">{record.volunteerReflection}</p>
                </div>

                {/* Supervisor Feedback */}
                <div className="bg-blue-50 rounded-lg p-3">
                  <h4 className="text-sm font-medium text-blue-800 mb-1">督导反馈</h4>
                  <p className="text-sm text-blue-700">{record.supervisorFeedback}</p>
                </div>

                {/* Tags */}
                <div className="flex space-x-2">
                  {record.needContinue && (
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">需继续陪伴</span>
                  )}
                  {record.recommendToTeacher && (
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">建议转介心理老师</span>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <p className="text-center text-gray-500 py-8">暂无匹配的陪伴记录</p>
      )}
    </div>
  );
}

import { Star, TrendingUp, Heart, ThumbsUp, Smile, BarChart3 } from 'lucide-react';
import { companionEvaluations, evaluationSummary } from '../../data/university_extras';
import type { CompanionEvaluation } from '../../data/university_extras';

interface Props {
  showSuccess: (msg: string) => void;
}

function renderStars(rating: number) {
  const filled = '★'.repeat(rating);
  const empty = '☆'.repeat(5 - rating);
  return (
    <span className="text-amber-500 font-medium tracking-wide">
      {filled}
      <span className="text-gray-300">{empty}</span>
    </span>
  );
}

function getMoodBadge(mood: string) {
  if (mood === '改善') return 'bg-green-100 text-green-800';
  if (mood === '不变') return 'bg-gray-100 text-gray-600';
  return 'bg-red-100 text-red-700';
}

const statCards = [
  { label: '总评估数', value: evaluationSummary.totalEvaluations, unit: '次', icon: BarChart3, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: '平均评分', value: evaluationSummary.avgRating, unit: '', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: '被倾听感', value: evaluationSummary.feelingHeardAvg, unit: '/5', icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50' },
  { label: '有帮助度', value: evaluationSummary.helpfulnessAvg, unit: '/5', icon: ThumbsUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: '愿意继续率', value: evaluationSummary.continueRate, unit: '%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
  { label: '情绪改善率', value: evaluationSummary.moodImproveRate, unit: '%', icon: Smile, color: 'text-teal-600', bg: 'bg-teal-50' },
];

export default function UniversityEvaluation({ showSuccess }: Props) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">心理陪伴效果评估</h1>
        <p className="text-sm text-gray-500 mt-1">综合评价陪伴服务效果，持续优化服务质量</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="bg-white rounded-lg shadow-card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">{card.label}</span>
                <div className={`w-8 h-8 rounded-full ${card.bg} flex items-center justify-center`}>
                  <Icon size={14} className={card.color} />
                </div>
              </div>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-bold text-gray-800">{card.value}</span>
                {card.unit && <span className="text-sm text-gray-500">{card.unit}</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Monthly Trend Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="font-medium text-gray-800 flex items-center space-x-2">
            <TrendingUp size={18} className="text-primary" />
            <span>月度趋势</span>
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">月份</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">平均评分</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">愿意继续率</th>
              </tr>
            </thead>
            <tbody>
              {evaluationSummary.monthlyTrend.map((item, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-800">{item.month}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-amber-500 h-2 rounded-full"
                          style={{ width: `${(item.avgRating / 5) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{item.avgRating}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${item.continueRate}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{item.continueRate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Evaluation Cards */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4 flex items-center space-x-2">
          <Star size={18} className="text-amber-500" />
          <span>最近评估记录</span>
        </h3>
        <div className="space-y-4">
          {companionEvaluations.map((record: CompanionEvaluation) => (
            <div
              key={record.id}
              className="bg-white rounded-lg shadow-card p-5 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => showSuccess(`查看 ${record.volunteerName} 对 ${record.studentAlias} 的评估详情`)}
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{record.volunteerName.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-800">{record.volunteerName}</span>
                      <span className="text-xs text-gray-400">-</span>
                      <span className="text-sm text-gray-600">{record.studentAlias}</span>
                    </div>
                    <span className="text-xs text-gray-400">{record.serviceDate}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    {renderStars(record.studentRating)}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${getMoodBadge(record.keyIndicators.moodAfter)}`}>
                    {record.keyIndicators.moodAfter}
                  </span>
                </div>
              </div>

              {/* Student Feedback */}
              <blockquote className="border-l-4 border-gray-300 pl-4 italic text-sm text-gray-600 mb-4">
                "{record.studentFeedback}"
              </blockquote>

              {/* Key Indicators */}
              <div className="flex flex-wrap gap-3 mb-4">
                <div className="flex items-center space-x-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                  <span>被倾听感:</span>
                  <span className="font-medium">{record.keyIndicators.feelingHeard}/5</span>
                </div>
                <div className="flex items-center space-x-1 text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full">
                  <span>有帮助度:</span>
                  <span className="font-medium">{record.keyIndicators.helpfulness}/5</span>
                </div>
                <div className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full ${record.keyIndicators.wouldContinue ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  <span>愿意继续:</span>
                  <span className="font-medium">{record.keyIndicators.wouldContinue ? '是' : '否'}</span>
                </div>
              </div>

              {/* Supervisor Note */}
              <div className="bg-blue-50 border border-blue-100 rounded-md px-4 py-3">
                <div className="flex items-start space-x-2">
                  <span className="text-xs text-blue-500 font-medium flex-shrink-0">督导意见</span>
                  <p className="text-sm text-blue-800">{record.supervisorNote}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

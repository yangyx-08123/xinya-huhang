import { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { riskOverviewCards, sourceDistribution, assessmentResultSummary, enhancedStudentList } from '../../../data/school_extras';
import type { EnhancedStudentItem } from '../../../data/school_extras';

interface Props { showSuccess: (msg: string) => void }

const riskLevelBadge: Record<string, string> = {
  '红色关注': 'bg-red-100 text-red-800 border-red-300',
  '橙色关注': 'bg-orange-100 text-orange-800 border-orange-300',
  '黄色关注': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  '绿色正常': 'bg-green-100 text-green-800 border-green-300',
};

const statusBadge: Record<string, string> = {
  '待处理': 'bg-red-100 text-red-800',
  '待主动了解': 'bg-orange-100 text-orange-800',
  '待查看': 'bg-yellow-100 text-yellow-800',
  '处理中': 'bg-blue-100 text-blue-800',
  '已处理': 'bg-green-100 text-green-800',
};

const sourceColors: Record<string, string> = {
  '智能手表': 'bg-indigo-100 text-indigo-800',
  '心理测评': 'bg-blue-100 text-blue-800',
  '班主任': 'bg-green-100 text-green-800',
  '家长': 'bg-yellow-100 text-yellow-800',
  'SOS': 'bg-red-100 text-red-800',
  '树洞': 'bg-purple-100 text-purple-800',
  '小程序': 'bg-cyan-100 text-cyan-800',
  '同伴守护': 'bg-purple-100 text-purple-800',
};

const CounselorDashboard = ({ showSuccess }: Props) => {
  const [riskFilter, setRiskFilter] = useState('全部');
  const [sourceFilter, setSourceFilter] = useState('全部');
  const [selectedStudent, setSelectedStudent] = useState<EnhancedStudentItem | null>(null);

  let filteredStudents = enhancedStudentList;
  if (riskFilter !== '全部' && riskFilter !== '待处理' && riskFilter !== '已处理' && riskFilter !== '超时') {
    filteredStudents = filteredStudents.filter(s => s.riskLevel === riskFilter);
  }
  if (riskFilter === '待处理') filteredStudents = filteredStudents.filter(s => s.status === '待处理' || s.status === '待主动了解' || s.status === '待查看');
  if (riskFilter === '已处理') filteredStudents = filteredStudents.filter(s => s.status === '已处理');
  if (sourceFilter !== '全部') {
    filteredStudents = filteredStudents.filter(s =>
      s.sources.some(src => sourceColors[src] !== undefined && src.includes(sourceFilter.replace('树洞/同伴守护', '树洞').replace('SOS/高危条目', 'SOS')))
    );
  }

  const riskFilters = ['全部', '红色关注', '橙色关注', '黄色关注', '待处理', '已处理', '超时'];
  const sourceFilters = ['全部', '智能手表', '心理测评', '班主任上报', '家长观察', '树洞/同伴守护', 'SOS/高危条目'];

  return (
    <div className="space-y-6">
      {/* Risk overview cards */}
      <div className="grid grid-cols-6 gap-3">
        {riskOverviewCards.map((card) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const IconComp = (Icons as any)[card.icon];
          return (
            <div key={card.label} className="bg-white rounded-lg shadow-card p-3 cursor-pointer hover:shadow-md transition-shadow" onClick={() => showSuccess(`筛选：${card.label}`)}>
              <div className="flex items-center space-x-1 text-gray-500 text-xs mb-1">
                {IconComp && <IconComp size={12} className={card.color} />}
                <span className="truncate">{card.label}</span>
              </div>
              <div className={`text-xl font-semibold ${card.color}`}>{card.value}<span className="text-sm text-gray-400 font-normal">人</span></div>
            </div>
          );
        })}
      </div>

      {/* Source distribution */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h5 className="text-sm font-medium text-gray-700 mb-3">关注来源分布</h5>
        <div className="flex items-center space-x-1">
          {sourceDistribution.map((s) => (
            <div key={s.source} className="flex-1 cursor-pointer hover:opacity-80" onClick={() => showSuccess(`筛选来源：${s.source}`)}>
              <div className={`${s.color} rounded-md h-1.5 mb-1`} style={{ width: `${Math.max((s.count / 12) * 100, 5)}%` }}></div>
              <div className="text-xs text-gray-500 truncate">{s.source}</div>
              <div className="text-xs font-medium text-gray-700">{s.count}人</div>
            </div>
          ))}
        </div>
      </div>

      {/* Assessment overview + filters */}
      <div className="flex space-x-4">
        <div className="bg-white rounded-lg shadow-card p-4 flex-1">
          <h5 className="text-sm font-medium text-gray-700 mb-3">本月测评概况</h5>
          <div className="flex items-center space-x-4">
            <div className="text-center"><div className="text-lg font-semibold text-blue-600">{assessmentResultSummary.completionRate}%</div><div className="text-xs text-gray-500">完成率</div></div>
            <div className="text-gray-300">|</div>
            <div className="text-center"><div className="text-lg font-semibold text-gray-600">{assessmentResultSummary.incompleteCount}人</div><div className="text-xs text-gray-500">未完成</div></div>
            <div className="text-gray-300">|</div>
            <div className="text-center"><div className="text-lg font-semibold text-yellow-600">{assessmentResultSummary.midConcern}人</div><div className="text-xs text-gray-500">中等关注</div></div>
            <div className="text-gray-300">|</div>
            <div className="text-center"><div className="text-lg font-semibold text-orange-600">{assessmentResultSummary.highConcern}人</div><div className="text-xs text-gray-500">高关注</div></div>
            <div className="text-gray-300">|</div>
            <div className="text-center"><div className="text-lg font-semibold text-red-600">{assessmentResultSummary.highRiskFlag}人</div><div className="text-xs text-gray-500">高危条目</div></div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-1 flex-wrap gap-1">
            <span className="text-xs text-gray-500 mr-1">风险：</span>
            {riskFilters.map((f) => (
              <button key={f} className={`px-2.5 py-1 rounded-full text-xs border ${riskFilter === f ? 'bg-primary text-white border-primary' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`} onClick={() => setRiskFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="border-l border-gray-200 pl-4 flex items-center space-x-1 flex-wrap gap-1">
            <span className="text-xs text-gray-500 mr-1">来源：</span>
            {sourceFilters.map((f) => (
              <button key={f} className={`px-2.5 py-1 rounded-full text-xs border ${sourceFilter === f ? 'bg-primary text-white border-primary' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`} onClick={() => setSourceFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Student list */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h5 className="text-sm font-medium text-gray-700 mb-3">
          关注学生列表
          <span className="text-xs text-gray-400 ml-2">共 {filteredStudents.length} 人</span>
        </h5>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs text-gray-500">
                <th className="py-2 px-3">学生</th>
                <th className="py-2 px-3">班级</th>
                <th className="py-2 px-3">关注等级</th>
                <th className="py-2 px-3">关注来源</th>
                <th className="py-2 px-3">触发指标</th>
                <th className="py-2 px-3">持续</th>
                <th className="py-2 px-3">状态</th>
                <th className="py-2 px-3">更新时间</th>
                <th className="py-2 px-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s) => (
                <tr key={s.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-3 font-medium text-gray-800">{s.studentName}</td>
                  <td className="py-2 px-3 text-gray-600">{s.className}</td>
                  <td className="py-2 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs border ${riskLevelBadge[s.riskLevel]}`}>{s.riskLevel}</span>
                  </td>
                  <td className="py-2 px-3">
                    <div className="flex flex-wrap gap-0.5">
                      {s.sources.map((src) => <span key={src} className={`px-1.5 py-0.5 rounded text-xs ${sourceColors[src] || 'bg-gray-100 text-gray-600'}`}>{src}</span>)}
                    </div>
                  </td>
                  <td className="py-2 px-3 text-xs text-gray-500 max-w-40 truncate">{s.triggerIndicators}</td>
                  <td className="py-2 px-3 text-center text-gray-600">{s.durationDays}天</td>
                  <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge[s.status]}`}>{s.status}</span></td>
                  <td className="py-2 px-3 text-xs text-gray-400">{s.updatedAt}</td>
                  <td className="py-2 px-3">
                    <button className="text-primary hover:underline text-xs flex items-center space-x-0.5" onClick={() => setSelectedStudent(s)}>
                      <span>查看</span><ChevronRight size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail drawer */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50" onClick={() => setSelectedStudent(null)}>
          <div className="bg-white w-full max-w-lg h-full overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-800 text-lg">{selectedStudent.studentName}</span>
                  <span className="text-sm text-gray-500">{selectedStudent.className}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs border ${riskLevelBadge[selectedStudent.riskLevel]}`}>{selectedStudent.riskLevel}</span>
                </div>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="p-1 hover:bg-gray-100 rounded"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {/* Clues by source */}
              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-2">多源线索</h5>
                <div className="space-y-3">
                  {selectedStudent.details.watchClues.length > 0 && (
                    <div className="border-l-2 border-indigo-400 pl-3">
                      <span className="text-xs font-medium text-indigo-600">智能手表端</span>
                      {selectedStudent.details.watchClues.map((c, i) => <p key={i} className="text-xs text-gray-600 mt-1">{c}</p>)}
                    </div>
                  )}
                  {selectedStudent.details.miniProgramClues.length > 0 && (
                    <div className="border-l-2 border-cyan-400 pl-3">
                      <span className="text-xs font-medium text-cyan-600">小程序端</span>
                      {selectedStudent.details.miniProgramClues.map((c, i) => <p key={i} className="text-xs text-gray-600 mt-1">{c}</p>)}
                    </div>
                  )}
                  {selectedStudent.details.assessmentClues.length > 0 && (
                    <div className="border-l-2 border-blue-400 pl-3">
                      <span className="text-xs font-medium text-blue-600">测评系统</span>
                      {selectedStudent.details.assessmentClues.map((c, i) => <p key={i} className="text-xs text-gray-600 mt-1">{c}</p>)}
                    </div>
                  )}
                  {selectedStudent.details.teacherClues.length > 0 && (
                    <div className="border-l-2 border-green-400 pl-3">
                      <span className="text-xs font-medium text-green-600">班主任端</span>
                      {selectedStudent.details.teacherClues.map((c, i) => <p key={i} className="text-xs text-gray-600 mt-1">{c}</p>)}
                    </div>
                  )}
                  {selectedStudent.details.parentClues.length > 0 && (
                    <div className="border-l-2 border-yellow-400 pl-3">
                      <span className="text-xs font-medium text-yellow-600">家长端</span>
                      {selectedStudent.details.parentClues.map((c, i) => <p key={i} className="text-xs text-gray-600 mt-1">{c}</p>)}
                    </div>
                  )}
                </div>
              </div>

              {/* AI Summary */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="text-sm font-medium text-blue-700 mb-1">AI摘要</h5>
                <p className="text-sm text-blue-800">{selectedStudent.details.aiSummary}</p>
              </div>

              {/* Suggested actions */}
              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-2">建议操作</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.details.suggestedActions.map((action) => (
                    <button key={action} className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-full text-sm hover:bg-gray-50" onClick={() => showSuccess(`执行：${action}`)}>
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Boundary note */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
        <p className="text-xs text-gray-500">
          本看板仅用于汇总学生状态变化线索和辅助心理老师分级处理，不作为心理诊断依据。最终判断和处置由心理老师结合学生谈话、心理测评、班主任观察和家长反馈综合完成。
        </p>
      </div>
    </div>
  );
};

export default CounselorDashboard;

import { useState } from 'react';
import { Send, Search, Eye, TrendingUp, TrendingDown } from 'lucide-react';
import { assessmentTasks, assessmentResultSummary, studentAssessmentRecords, availableScales } from '../../../data/school_extras';

interface Props { showSuccess: (msg: string) => void }

const CounselorAssessment = ({ showSuccess }: Props) => {
  const [selectedTaskId, setSelectedTaskId] = useState(1);
  const [resultView, setResultView] = useState<'overview' | 'individual'>('overview');
  const selectedTask = assessmentTasks.find(t => t.id === selectedTaskId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-md font-medium text-gray-800">心理测评下发与结果管理</h4>
        <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2 text-sm" onClick={() => showSuccess('创建新测评任务')}>
          <Send size={16} /><span>创建新测评</span>
        </button>
      </div>

      {/* Current tasks */}
      <div className="grid grid-cols-2 gap-4">
        {assessmentTasks.map((task) => (
          <div key={task.id} className={`bg-white rounded-lg shadow-card p-4 cursor-pointer border-2 transition-colors ${selectedTaskId === task.id ? 'border-primary' : 'border-transparent hover:border-gray-200'}`} onClick={() => { setSelectedTaskId(task.id); setResultView('overview'); }}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h5 className="font-medium text-gray-800">{task.name}</h5>
                <p className="text-xs text-gray-500 mt-0.5">{task.targetName} · {task.scales.join(' + ')}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs ${task.status === '进行中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>{task.status}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">截止：{task.deadline}</span>
              <span className="text-gray-600">{task.completedStudents}/{task.totalStudents}人完成</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: `${(task.completedStudents / task.totalStudents) * 100}%` }}></div>
            </div>
            <p className="text-xs text-gray-400 mt-1">完成率：{Math.round((task.completedStudents / task.totalStudents) * 100)}%</p>
          </div>
        ))}
      </div>

      {selectedTask && (
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h5 className="font-medium text-gray-800">{selectedTask.name}</h5>
              <p className="text-sm text-gray-500">{selectedTask.targetName} · {selectedTask.scales.join('、')} · 截止{selectedTask.deadline}</p>
            </div>
            <div className="flex space-x-2">
              <button className={`px-3 py-1.5 rounded-md text-sm ${resultView === 'overview' ? 'bg-primary text-white' : 'border border-gray-300 text-gray-600'}`} onClick={() => setResultView('overview')}>群体结果</button>
              <button className={`px-3 py-1.5 rounded-md text-sm ${resultView === 'individual' ? 'bg-primary text-white' : 'border border-gray-300 text-gray-600'}`} onClick={() => setResultView('individual')}>个体结果</button>
            </div>
          </div>

          {resultView === 'overview' ? (
            <div className="space-y-4">
              {/* Completion stats */}
              <div className="grid grid-cols-5 gap-3">
                <div className="bg-blue-50 rounded-lg p-3 text-center cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看未完成人员')}>
                  <div className="text-lg font-semibold text-blue-700">{assessmentResultSummary.completionRate}%</div>
                  <div className="text-xs text-blue-600 mt-1">完成率</div>
                </div>
                <div className="bg-yellow-50 rounded-lg p-3 text-center cursor-pointer hover:shadow-md" onClick={() => showSuccess('一键提醒未完成学生')}>
                  <div className="text-lg font-semibold text-yellow-700">{assessmentResultSummary.incompleteCount}人</div>
                  <div className="text-xs text-yellow-600 mt-1">未完成</div>
                </div>
                <div className="bg-yellow-50 rounded-lg p-3 text-center cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看黄色关注学生')}>
                  <div className="text-lg font-semibold text-yellow-700">{assessmentResultSummary.midConcern}人</div>
                  <div className="text-xs text-yellow-600 mt-1">中等关注</div>
                </div>
                <div className="bg-orange-50 rounded-lg p-3 text-center cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看橙色关注学生')}>
                  <div className="text-lg font-semibold text-orange-700">{assessmentResultSummary.highConcern}人</div>
                  <div className="text-xs text-orange-600 mt-1">高关注</div>
                </div>
                <div className="bg-red-50 rounded-lg p-3 text-center cursor-pointer hover:shadow-md" onClick={() => showSuccess('查看高危条目详情')}>
                  <div className="text-lg font-semibold text-red-700">{assessmentResultSummary.highRiskFlag}人</div>
                  <div className="text-xs text-red-600 mt-1">高危条目</div>
                </div>
              </div>

              {/* Scale comparison */}
              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-3">各量表结果概览</h5>
                <div className="grid grid-cols-2 gap-3">
                  {assessmentResultSummary.byScale.map((s) => (
                    <div key={s.name} className="border rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-sm text-gray-800">{s.name}</span>
                        <span className="text-xs text-gray-400">关注率 {s.concernRate}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">平均得分：{s.avgScore}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-800">
                  ⚠ 测评未完成属于任务提醒，不直接等同于心理风险。中等关注→黄色关注，高关注→橙色关注，高危条目→红色关注。
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="relative mb-4">
                <input type="text" placeholder="搜索学生姓名..." className="w-full pl-10 pr-4 py-2 border rounded-md text-sm" />
                <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
              </div>
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-3 text-gray-600">学生</th>
                    <th className="text-left py-2 px-3 text-gray-600">量表</th>
                    <th className="text-left py-2 px-3 text-gray-600">日期</th>
                    <th className="text-left py-2 px-3 text-gray-600">得分</th>
                    <th className="text-left py-2 px-3 text-gray-600">等级</th>
                    <th className="text-left py-2 px-3 text-gray-600">趋势</th>
                    <th className="text-left py-2 px-3 text-gray-600">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {studentAssessmentRecords.map((r) => (
                    <tr key={r.id} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3">
                        <span className="font-medium text-gray-800">{r.studentName}</span>
                        <span className="text-xs text-gray-400 ml-1">{r.className}</span>
                      </td>
                      <td className="py-2 px-3 text-gray-600">{r.scale}</td>
                      <td className="py-2 px-3 text-gray-500">{r.date}</td>
                      <td className="py-2 px-3">
                        <div className="flex items-center space-x-1">
                          <span className="font-medium">{r.score}</span>
                          <span className="text-xs text-gray-400">(前次：{r.previousScore})</span>
                        </div>
                      </td>
                      <td className="py-2 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          r.level.includes('中度') || r.level.includes('高关注') ? 'bg-yellow-100 text-yellow-800' :
                          r.level.includes('轻度') || r.level.includes('低') ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-600'
                        }`}>{r.level}</span>
                      </td>
                      <td className="py-2 px-3">
                        {r.trend === 'up' ? <TrendingUp size={16} className="text-red-500" /> :
                         r.trend === 'down' ? <TrendingDown size={16} className="text-green-500" /> :
                         <span className="text-gray-400">—</span>}
                      </td>
                      <td className="py-2 px-3">
                        <button className="text-blue-600 hover:text-blue-800" onClick={() => showSuccess(`查看${r.studentName}测评详情`)}><Eye size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Scale library */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">可用量表库</h4>
        <div className="grid grid-cols-3 gap-3">
          {availableScales.map((scale) => (
            <div key={scale.id} className="border rounded-lg p-3 hover:border-primary transition-colors cursor-pointer" onClick={() => showSuccess(`选择量表：${scale.name}`)}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm text-gray-800">{scale.name}</span>
                <span className="text-xs text-gray-400">{scale.itemCount}题</span>
              </div>
              <p className="text-xs text-gray-500">{scale.fullName}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{scale.purpose}</span>
                <span className="text-xs text-gray-400">约{scale.estimatedTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Boundary notice */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
        <p className="text-xs text-gray-500">
          心理测评结果主要由心理老师查看。班主任端可查看完成率和协同任务，不直接查看学生具体题目答案。涉及高危条目的结果必须由心理老师人工审核。
        </p>
      </div>
    </div>
  );
};

export default CounselorAssessment;

import { useState } from 'react';
import { X, Plus, FileText } from 'lucide-react';
import { serviceTasks } from '../../data/university';
import type { ServiceTaskItem } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversitySurvey({ showSuccess }: Props) {
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const surveyTasks = serviceTasks.filter((t: ServiceTaskItem) => t.type === '问卷反馈整理');

  const completedItems = [
    { id: 1, name: '心理健康月活动反馈整理', date: '2025-04-28', volunteers: '李同学', summary: '共收集问卷320份，满意度92%' },
    { id: 2, name: '学生心理需求调研', date: '2025-03-15', volunteers: '王同学', summary: '共收集问卷200份，压力来源前三：学业、人际、家庭' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">问卷反馈与数据整理</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2"
          onClick={() => setShowNewTaskModal(true)}
        >
          <Plus size={16} />
          <span>新建整理任务</span>
        </button>
      </div>

      {/* Current Tasks */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4">待完成的问卷整理任务</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {surveyTasks.map((task: ServiceTaskItem) => (
            <div key={task.id} className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-medium text-gray-800">{task.title}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  task.status === '招募中' ? 'bg-orange-100 text-orange-800' :
                  task.status === '进行中' ? 'bg-blue-100 text-blue-800' :
                  'bg-green-100 text-green-800'
                }`}>{task.status}</span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 mb-3">
                <span>对象：{task.target}</span>
                <span>日期：{task.date}</span>
                <span>需 {task.requiredVolunteers} 人 | 已分配 {task.assignedVolunteers} 人</span>
              </div>

              <p className="text-sm text-gray-600 mb-3">{task.description}</p>

              <button
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 text-sm w-full"
                onClick={() => setShowSubmitModal(true)}
              >
                <FileText size={14} className="inline mr-1" />
                提交整理结果
              </button>
            </div>
          ))}
        </div>
        {surveyTasks.length === 0 && (
          <p className="text-center text-gray-500 py-4">暂无待完成的问卷整理任务</p>
        )}
      </div>

      {/* History */}
      <div>
        <h3 className="font-medium text-gray-800 mb-4">已完成整理记录</h3>
        <div className="space-y-4">
          {completedItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
              onClick={() => showSuccess(`查看详情：${item.name}`)}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-gray-800">{item.name}</h4>
                <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">已完成</span>
              </div>
              <div className="text-xs text-gray-500 mb-2">日期：{item.date} | 参与：{item.volunteers}</div>
              <p className="text-sm text-gray-600">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* New Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">新建整理任务</h3>
              <button onClick={() => setShowNewTaskModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">活动名称</label>
                <input type="text" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="请输入活动名称" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">数据来源</label>
                <select className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>活动满意度问卷</option>
                  <option>学生心理需求调查</option>
                  <option>风险评估筛查数据</option>
                  <option>其他</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">截止日期</label>
                <input type="date" className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => { setShowNewTaskModal(false); showSuccess('整理任务创建成功！'); }}
              >
                创建任务
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Result Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">提交整理结果</h3>
              <button onClick={() => setShowSubmitModal(false)} className="p-1 hover:bg-gray-100 rounded">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">整理摘要</label>
                <textarea
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                  placeholder="请输入数据整理的摘要和统计结果..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">上传文件</label>
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
                  <FileText size={32} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 mb-1">点击或拖拽文件到此处上传</p>
                  <p className="text-xs text-gray-400">支持 Excel、PDF、Word 格式</p>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                className="w-full bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90"
                onClick={() => { setShowSubmitModal(false); showSuccess('整理结果提交成功！'); }}
              >
                提交结果
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

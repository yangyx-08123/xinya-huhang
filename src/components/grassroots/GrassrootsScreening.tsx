import { Plus, Eye, FileCheck } from 'lucide-react';

interface ScreeningTask {
  id: number;
  name: string;
  targetPopulation: string;
  total: number;
  completed: number;
  riskCount: number;
  highRiskCount: number;
  progress: number;
  status: string;
}

interface HighRiskPerson {
  name: string;
  age: number;
  gender: string;
  town: string;
  score: number;
  level: string;
}

interface GrassrootsScreeningProps {
  screeningTasks: ScreeningTask[];
  highRiskList: HighRiskPerson[];
  showSuccess: (message: string) => void;
}

const GrassrootsScreening: React.FC<GrassrootsScreeningProps> = ({
  screeningTasks,
  highRiskList,
  showSuccess
}) => {
  return (
    <div className="space-y-6">
      {/* 任务统计 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('进行中任务详情已加载')}>
          <div className="text-gray-500 text-sm">进行中任务</div>
          <div className="text-2xl font-semibold text-blue-600 mt-1">{screeningTasks.filter(t => t.status === '进行中').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('已完成任务详情已加载')}>
          <div className="text-gray-500 text-sm">已完成任务</div>
          <div className="text-2xl font-semibold text-green-600 mt-1">{screeningTasks.filter(t => t.status === '已完成').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('累计筛查人数详情已加载')}>
          <div className="text-gray-500 text-sm">累计筛查人数</div>
          <div className="text-2xl font-semibold text-gray-800 mt-1">{screeningTasks.reduce((sum, t) => sum + t.completed, 0)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => {
          showSuccess('高风险人群详情已加载');
        }}>
          <div className="text-gray-500 text-sm">发现高风险人数</div>
          <div className="text-2xl font-semibold text-red-600 mt-1">{screeningTasks.reduce((sum, t) => sum + t.highRiskCount, 0)}</div>
        </div>
      </div>

      {/* 筛查任务列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">筛查任务列表</h4>
          <button className="bg-secondary text-white px-4 py-2 rounded-md hover:bg-secondary/90 flex items-center gap-2" onClick={() => showSuccess('新建任务表单已打开')}>
            <Plus size={16} />
            <span>新建任务</span>
          </button>
        </div>
        <div className="space-y-4">
          {screeningTasks.map(task => (
            <div key={task.id} className="p-4 border border-gray-200 rounded-lg hover:border-secondary transition-colors cursor-pointer" onClick={() => showSuccess(`${task.name}任务详情已打开`)}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h5 className="font-medium text-gray-800">{task.name}</h5>
                    <span className={`px-2 py-0.5 rounded text-xs ${task.status === '已完成' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span>目标人群: {task.targetPopulation}</span>
                    <span>应完成: {task.total}</span>
                    <span>已完成: <span className="text-green-600 font-medium">{task.completed}</span></span>
                    <span>风险人数: <span className="text-yellow-600 font-medium">{task.riskCount}</span></span>
                    <span>高风险: <span className="text-red-600 font-medium">{task.highRiskCount}</span></span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={(e) => {
                    e.stopPropagation();
                    showSuccess('任务详情已查看');
                  }}><Eye size={18} /></button>
                  <button className="text-green-600 hover:text-green-800" onClick={(e) => {
                    e.stopPropagation();
                    showSuccess('任务已标记为完成');
                  }}><FileCheck size={18} /></button>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">完成进度</span>
                  <span className="text-gray-800 font-medium">{task.progress}%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className={`rounded-full h-2 ${task.status === '已完成' ? 'bg-green-500' : 'bg-secondary'}`}
                    style={{ width: `${task.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 高风险名单 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">高风险名单</h4>
          <button className="text-secondary text-sm hover:underline" onClick={() => showSuccess('一键上报成功！已提交至延庆区精神病医院')}>一键上报医生端</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">年龄</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">性别</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">所属乡镇</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">筛查得分</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">风险等级</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {highRiskList.map((person, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800 font-medium">{person.name}</td>
                  <td className="py-3 px-4 text-gray-800">{person.age}</td>
                  <td className="py-3 px-4 text-gray-800">{person.gender}</td>
                  <td className="py-3 px-4 text-gray-800">{person.town}</td>
                  <td className="py-3 px-4 text-gray-800">{person.score}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">{person.level}风险</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm" onClick={() => showSuccess('上报成功！已提交至延庆区精神病医院')}>上报</button>
                      <button className="text-secondary hover:text-secondary/80 text-sm" onClick={() => showSuccess('随访任务已创建')}>随访</button>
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
};

export default GrassrootsScreening;

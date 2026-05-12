import { Phone, Share2, Clock, Plus, Video, AlertCircle, ChevronRight } from 'lucide-react';
import type { TownData, TownCase } from '../../types';
import { doctorDashboardData, doctorTasks, doctorAlerts } from '../../data/doctor';

interface Props {
  townsData: TownData[];
  townCases: Record<string, TownCase[]>;
  timeFilter: string;
  metricFilter: string;
  selectedTown: string | null;
  onTimeFilterChange: (t: string) => void;
  onMetricFilterChange: (m: string) => void;
  onTownSelect: (t: string) => void;
  onTabChange: (tab: string) => void;
}

const DoctorDashboard = ({
  townsData, townCases, timeFilter, metricFilter, selectedTown,
  onTimeFilterChange, onMetricFilterChange, onTownSelect, onTabChange,
}: Props) => (
  <div className="space-y-6">
    {/* 统计概览 */}
    <div className="grid grid-cols-4 gap-6">
      <div className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer" onClick={() => onTabChange('profiles')}>
        <div className="text-gray-500 text-sm">总居民数</div>
        <div className="text-2xl font-semibold text-gray-800 mt-2">{doctorDashboardData.totalResidents}</div>
        <div className="text-xs text-green-600 mt-1">+2.5% 较上月</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer" onClick={() => onTabChange('crisis')}>
        <div className="text-gray-500 text-sm">高风险案例</div>
        <div className="text-2xl font-semibold text-red-600 mt-2">{doctorDashboardData.highRiskCases}</div>
        <div className="text-xs text-red-600 mt-1">+3 较昨日</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer" onClick={() => onTabChange('followUp')}>
        <div className="text-gray-500 text-sm">中风险案例</div>
        <div className="text-2xl font-semibold text-yellow-600 mt-2">{doctorDashboardData.mediumRiskCases}</div>
        <div className="text-xs text-gray-600 mt-1">无变化</div>
      </div>
      <div className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer" onClick={() => onTabChange('assessment')}>
        <div className="text-gray-500 text-sm">低风险案例</div>
        <div className="text-2xl font-semibold text-blue-600 mt-2">{doctorDashboardData.lowRiskCases}</div>
        <div className="text-xs text-green-600 mt-1">+8 较昨日</div>
      </div>
    </div>

    {/* 今日待办与预警 */}
    <div className="grid grid-cols-3 gap-6">
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">今日待办</h4>
          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">{doctorDashboardData.pendingTasks}</span>
        </div>
        <div className="space-y-3">
          {doctorTasks.map(task => (
            <div key={task.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" onClick={() => onTabChange(task.type === '随访' ? 'followUp' : task.type === '转介' ? 'referral' : task.type === '热线' ? 'crisis' : 'assessment')}>
              <div className={`w-2 h-2 rounded-full ${task.priority === '高' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
              <div className="flex-1">
                <div className="text-sm font-medium">{task.type} - {task.patient}</div>
                <div className="text-xs text-gray-500">{task.time}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${task.status === '待处理' ? 'bg-red-100 text-red-800' : task.status === '处理中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">高危预警</h4>
          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">{doctorAlerts.length}</span>
        </div>
        <div className="space-y-3">
          {doctorAlerts.map(alert => (
            <div key={alert.id} className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg cursor-pointer hover:bg-red-100" onClick={() => onTabChange('crisis')}>
              <AlertCircle size={16} className="text-red-500 mt-1" />
              <div className="flex-1">
                <div className="text-sm font-medium">{alert.patient} - {alert.risk}风险</div>
                <div className="text-xs text-gray-600 mt-1">{alert.reason}</div>
                <div className="text-xs text-gray-500 mt-1">{alert.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">待处理事项</h4>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100" onClick={() => onTabChange('crisis')}>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Phone size={16} className="text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-medium">热线求助</div>
                <div className="text-xs text-gray-500">{doctorDashboardData.hotlineTasks} 个待处理</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100" onClick={() => onTabChange('referral')}>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Share2 size={16} className="text-purple-600" />
              </div>
              <div>
                <div className="text-sm font-medium">待处理转介</div>
                <div className="text-xs text-gray-500">{doctorDashboardData.referralTasks} 个待处理</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100" onClick={() => onTabChange('followUp')}>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Clock size={16} className="text-green-600" />
              </div>
              <div>
                <div className="text-sm font-medium">待随访对象</div>
                <div className="text-xs text-gray-500">{doctorDashboardData.followUpTasks} 个待处理</div>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
        </div>
      </div>
    </div>

    {/* 风险趋势概览 */}
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">风险趋势概览</h4>
      <div className="h-64 bg-gray-50 rounded-md p-4">
        <div className="flex items-end justify-around h-full">
          {[12, 15, 18, 14, 16, 12, 10].map((value, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-6 bg-primary rounded-t-md" style={{ height: `${value * 4}px` }}></div>
              <span className="text-xs text-gray-500 mt-2">{index + 1}周</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* 快捷入口 */}
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">快捷入口</h4>
      <div className="grid grid-cols-4 gap-4">
        <button className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => onTabChange('assessment')}>
          <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-2">
            <Plus size={20} className="text-primary" />
          </div>
          <span className="text-sm text-gray-700">新增评估</span>
        </button>
        <button className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => onTabChange('crisis')}>
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
            <Phone size={20} className="text-blue-600" />
          </div>
          <span className="text-sm text-gray-700">接入热线</span>
        </button>
        <button className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => onTabChange('referral')}>
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
            <Share2 size={20} className="text-green-600" />
          </div>
          <span className="text-sm text-gray-700">发起转介</span>
        </button>
        <button className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" onClick={() => onTabChange('teleconsult')}>
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2">
            <Video size={20} className="text-purple-600" />
          </div>
          <span className="text-sm text-gray-700">远程会诊</span>
        </button>
      </div>
    </div>

    {/* 乡镇心理风险热力图 */}
    <div className="bg-white rounded-lg shadow-card p-4">
      <h4 className="text-md font-medium text-gray-800 mb-4">乡镇心理风险热力图</h4>
      <div className="flex flex-wrap gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">时间范围</label>
          <div className="flex space-x-2">
            {['7天', '30天', '本季度'].map(time => (
              <button
                key={time}
                className={`px-3 py-1 rounded-md ${timeFilter === time ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => onTimeFilterChange(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">指标选择</label>
          <div className="flex space-x-2">
            {[
              { value: 'risk', label: '风险指数' },
              { value: 'highRisk', label: '高危个案数' },
              { value: 'hotline', label: '热线来电量' },
              { value: 'referral', label: '转介量' },
              { value: 'coverage', label: '服务覆盖率' }
            ].map(metric => (
              <button
                key={metric.value}
                className={`px-3 py-1 rounded-md ${metricFilter === metric.value ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                onClick={() => onMetricFilterChange(metric.value)}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="h-80 bg-gray-100 rounded-md p-4">
            <div className="grid grid-cols-6 gap-2 h-full">
              {townsData.map(town => {
                let value = 0;
                switch(metricFilter) {
                  case 'risk': value = town.riskIndex; break;
                  case 'highRisk': value = town.highRiskCount; break;
                  case 'hotline': value = town.hotlineCount; break;
                  case 'referral': value = town.referralCount; break;
                  case 'coverage': value = town.followUpRate; break;
                }
                let color = 'bg-blue-100';
                if (value > 70) color = 'bg-red-500';
                else if (value > 60) color = 'bg-orange-400';
                else if (value > 50) color = 'bg-yellow-300';
                else color = 'bg-green-200';
                return (
                  <div
                    key={town.id}
                    className={`${color} rounded-md flex items-center justify-center cursor-pointer transition-all hover:scale-105 ${selectedTown === town.name ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                    onClick={() => onTownSelect(town.name)}
                  >
                    <span className="text-xs font-medium text-gray-800 text-center">{town.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="bg-gray-50 rounded-md p-4 h-80 overflow-y-auto">
            {selectedTown ? (
              <div className="space-y-4">
                <h5 className="font-medium text-gray-800">{selectedTown}详情</h5>
                <div>
                  <h6 className="text-sm font-medium text-gray-600 mb-2">重点个案</h6>
                  <div className="space-y-2">
                    {townCases[selectedTown]?.map(caseItem => (
                      <div key={caseItem.id} className="bg-white p-2 rounded-md">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{caseItem.name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${caseItem.riskLevel === '高' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {caseItem.riskLevel}风险
                          </span>
                        </div>
                        <div className="text-xs text-gray-600 mt-1">{caseItem.issue}</div>
                        <div className="text-xs text-gray-500 mt-1">{caseItem.lastUpdate}</div>
                      </div>
                    )) || <div className="text-sm text-gray-500">暂无数据</div>}
                  </div>
                </div>
                <div>
                  <h6 className="text-sm font-medium text-gray-600 mb-2">风险趋势</h6>
                  <div className="h-24 bg-white rounded-md flex items-end justify-around p-2">
                    {[65, 70, 68, 72, 75, 78].map((value, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <div className="w-4 bg-primary rounded-t-md" style={{ height: `${value}px` }}></div>
                        <span className="text-xs text-gray-500 mt-1">{index + 1}月</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                点击热力图中的乡镇查看详情
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h5 className="font-medium text-gray-800 mb-2">乡镇风险排名</h5>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">排名</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">乡镇</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">风险指数</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">高风险人数</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">热线求助</th>
                <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">随访完成率</th>
              </tr>
            </thead>
            <tbody>
              {[...townsData].sort((a, b) => b.riskIndex - a.riskIndex).map((town, index) => (
                <tr key={town.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => onTownSelect(town.name)}>
                  <td className="py-2 px-4 text-sm text-gray-800">{index + 1}</td>
                  <td className="py-2 px-4 text-sm text-gray-800">{town.name}</td>
                  <td className="py-2 px-4 text-sm">
                    <span className={`font-medium ${town.riskIndex > 70 ? 'text-red-600' : town.riskIndex > 60 ? 'text-orange-600' : 'text-green-600'}`}>
                      {town.riskIndex}
                    </span>
                  </td>
                  <td className="py-2 px-4 text-sm text-gray-800">{town.highRiskCount}</td>
                  <td className="py-2 px-4 text-sm text-gray-800">{town.hotlineCount}</td>
                  <td className="py-2 px-4 text-sm text-gray-800">{town.followUpRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export default DoctorDashboard;

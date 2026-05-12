import React from 'react';
import type { TownData } from '../../types';

interface Props {
  townsData: TownData[];
  timeFilter: string;
  setTimeFilter: (filter: string) => void;
  metricFilter: string;
  setMetricFilter: (filter: string) => void;
  selectedTown: string | null;
  setSelectedTown: (town: string | null) => void;
  onShowSuccess: (message: string) => void;
}

const metrics = [
  { label: '风险指数', value: 'risk' },
  { label: '高风险人数', value: 'highRisk' },
  { label: '热线求助', value: 'hotline' },
  { label: '转介数量', value: 'referral' },
  { label: '随访覆盖率', value: 'coverage' }
];

const DoctorStatistics: React.FC<Props> = ({
  townsData,
  timeFilter,
  setTimeFilter,
  metricFilter,
  setMetricFilter,
  selectedTown,
  setSelectedTown,
  onShowSuccess,
}) => {
  return (
    <div className="space-y-4">
      {/* 统计概览 */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="text-gray-500 text-sm">高风险人群</div>
          <div className="text-2xl font-semibold text-red-600 mt-2">23</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="text-gray-500 text-sm">中风险人群</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">156</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="text-gray-500 text-sm">低风险人群</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">892</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="text-gray-500 text-sm">总筛查人数</div>
          <div className="text-2xl font-semibold text-gray-800 mt-2">1071</div>
        </div>
      </div>

      {/* 乡镇心理风险热力图 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">乡镇心理风险热力图</h4>
          <div className="flex space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">时间范围</label>
              <div className="flex space-x-2">
                {['7天', '30天', '本季度'].map(time => (
                  <button
                    key={time}
                    className={`px-3 py-1 rounded-md ${timeFilter === time ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                    onClick={() => setTimeFilter(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">指标</label>
              <div className="flex space-x-2">
                {metrics.map(metric => (
                  <button
                    key={metric.value}
                    className={`px-3 py-1 rounded-md ${metricFilter === metric.value ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'}`}
                    onClick={() => setMetricFilter(metric.value)}
                  >
                    {metric.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* 热力图主体 */}
          <div className="col-span-2">
            <div className="h-80 bg-gray-100 rounded-md p-4">
              <div className="grid grid-cols-6 gap-2 h-full">
                {townsData.map(town => {
                  let value = 0;
                  switch(metricFilter) {
                    case 'risk':
                      value = town.riskIndex;
                      break;
                    case 'highRisk':
                      value = town.highRiskCount;
                      break;
                    case 'hotline':
                      value = town.hotlineCount;
                      break;
                    case 'referral':
                      value = town.referralCount;
                      break;
                    case 'coverage':
                      value = town.followUpRate;
                      break;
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
                      onClick={() => setSelectedTown(town.name)}
                    >
                      <span className="text-xs font-medium text-gray-800 text-center">{town.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 右侧详情 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 h-80 overflow-y-auto">
              <h5 className="text-sm font-medium text-gray-800 mb-3">{selectedTown || '请选择乡镇'}详情</h5>
              {selectedTown && (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>风险指数</span>
                      <span className="font-medium">75</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white p-2 rounded-md">
                      <div className="text-xs text-gray-500">本月筛查人数</div>
                      <div className="text-sm font-medium">128</div>
                    </div>
                    <div className="bg-white p-2 rounded-md">
                      <div className="text-xs text-gray-500">高风险人数</div>
                      <div className="text-sm font-medium">8</div>
                    </div>
                    <div className="bg-white p-2 rounded-md">
                      <div className="text-xs text-gray-500">热线求助次数</div>
                      <div className="text-sm font-medium">15</div>
                    </div>
                    <div className="bg-white p-2 rounded-md">
                      <div className="text-xs text-gray-500">转介数量</div>
                      <div className="text-sm font-medium">5</div>
                    </div>
                    <div className="bg-white p-2 rounded-md">
                      <div className="text-xs text-gray-500">随访完成率</div>
                      <div className="text-sm font-medium">85%</div>
                    </div>
                    <div className="bg-white p-2 rounded-md">
                      <div className="text-xs text-gray-500">群众满意度</div>
                      <div className="text-sm font-medium">92%</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 乡镇风险排名表 */}
        <div className="mt-4">
          <h5 className="text-sm font-medium text-gray-800 mb-3">乡镇风险排名</h5>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">排名</th>
                  <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">乡镇</th>
                  <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">风险指数</th>
                  <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">高风险人数</th>
                  <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">热线求助</th>
                  <th className="text-left py-2 px-4 text-sm font-medium text-gray-600">转介数量</th>
                </tr>
              </thead>
              <tbody>
                {townsData.sort((a, b) => b.riskIndex - a.riskIndex).slice(0, 10).map((town, index) => (
                  <tr key={town.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-4 text-sm text-gray-800">{index + 1}</td>
                    <td className="py-2 px-4 text-sm text-gray-800">{town.name}</td>
                    <td className="py-2 px-4 text-sm text-gray-800">{town.riskIndex}</td>
                    <td className="py-2 px-4 text-sm text-gray-800">{town.highRiskCount}</td>
                    <td className="py-2 px-4 text-sm text-gray-800">{town.hotlineCount}</td>
                    <td className="py-2 px-4 text-sm text-gray-800">{town.referralCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 数据统计图表 */}
      <div className="grid grid-cols-2 gap-6">
        {/* 风险人群分布 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">风险人群分布</h4>
          <div className="h-64 bg-gray-100 rounded-md flex items-center justify-center">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mb-2">
                  <span className="text-xl font-semibold">2.1%</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm">高风险 (23)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">中风险 (156)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">低风险 (892)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 转介效率 */}
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">转介效率</h4>
          <div className="h-64 bg-gray-100 rounded-md flex items-center justify-center">
            <div className="w-full h-full flex items-end justify-around p-4">
              {[85, 78, 92, 88, 95, 90].map((value, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-8 bg-primary rounded-t-md" style={{ height: `${value * 0.6}px` }}></div>
                  <span className="text-xs text-gray-500 mt-2">{index + 1}月</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 其他统计信息 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">随访完成率</h4>
          <div className="h-48 bg-gray-100 rounded-md flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">87%</div>
              <div className="text-sm text-gray-500 mt-2">较上月提升3%</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">重点人群覆盖率</h4>
          <div className="h-48 bg-gray-100 rounded-md flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">78%</div>
              <div className="text-sm text-gray-500 mt-2">较上月提升5%</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4">
          <h4 className="text-md font-medium text-gray-800 mb-4">高校协作任务完成情况</h4>
          <div className="h-48 bg-gray-100 rounded-md flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">92%</div>
              <div className="text-sm text-gray-500 mt-2">已完成18/20项任务</div>
            </div>
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex justify-end space-x-3">
        <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50" onClick={() => onShowSuccess('数据导出成功')}>
          导出数据
        </button>
        <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90" onClick={() => {
          onShowSuccess('生成月报功能已打开');
        }}>
          生成月报
        </button>
      </div>
    </div>
  );
};

export default DoctorStatistics;

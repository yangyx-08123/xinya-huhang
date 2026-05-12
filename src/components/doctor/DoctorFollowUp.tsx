import React from 'react';
import { Eye, Edit, Bell, Calendar } from 'lucide-react';

interface Props {
  onShowSuccess: (message: string) => void;
}

const DoctorFollowUp: React.FC<Props> = ({
  onShowSuccess,
}) => {
  return (
    <div className="space-y-4">
      {/* 随访统计 */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('筛选今日待随访');
        }}>
          <div className="text-gray-500 text-sm">今日待随访</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">5</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('筛选本周计划');
        }}>
          <div className="text-gray-500 text-sm">本周计划</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">12</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看已完成随访');
        }}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">35</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看异常预警');
        }}>
          <div className="text-gray-500 text-sm">异常预警</div>
          <div className="text-2xl font-semibold text-red-600 mt-2">2</div>
        </div>
      </div>

      {/* 随访计划 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">随访计划</h4>
        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：随访计划详情 */}
          <div className="col-span-2">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">居民姓名</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="张三" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">风险等级</label>
                  <span className="inline-block px-3 py-1 rounded-full text-sm bg-red-100 text-red-800">高风险</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">随访类型</label>
                  <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>电话随访</option>
                    <option>上门随访</option>
                    <option>视频随访</option>
                    <option>门诊随访</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">随访周期</label>
                  <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>每周1次</option>
                    <option>每2周1次</option>
                    <option>每月1次</option>
                    <option>每3个月1次</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">随访目标</label>
                <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={2} placeholder="请输入随访目标">监测患者情绪变化，评估自杀风险，督促按时服药</textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">随访计划</label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="text-primary" checked />
                    <span className="text-sm">第1周：情绪评估与危机干预</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="text-primary" />
                    <span className="text-sm">第2周：药物依从性评估</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="text-primary" />
                    <span className="text-sm">第3周：社会功能评估</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="text-primary" />
                    <span className="text-sm">第4周：综合评估与计划调整</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：节点提醒 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">节点提醒</h5>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Bell size={16} className="text-yellow-600" />
                      <span className="text-sm font-medium">今日随访</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">患者：张三</div>
                    <div className="text-xs text-gray-500 mt-1">时间：14:30-15:00</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-blue-600" />
                      <span className="text-sm font-medium">明日随访</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">患者：李四</div>
                    <div className="text-xs text-gray-500 mt-1">时间：09:00-09:30</div>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">服药打卡</h5>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">今日服药</span>
                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">已完成</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">患者：张三</div>
                  <div className="text-xs text-gray-500 mt-1">时间：08:30</div>
                </div>
              </div>
              <div className="space-y-2">
                <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90" onClick={() => onShowSuccess('随访计划保存成功')}>
                  保存随访计划
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-50" onClick={() => {
                  onShowSuccess('发起随访功能已打开');
                }}>
                  发起随访
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 随访记录 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">随访记录</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">居民姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">随访日期</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">随访类型</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">随访人员</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-800">1</td>
                <td className="py-3 px-4 text-gray-800">张三</td>
                <td className="py-3 px-4 text-gray-800">2025-01-09</td>
                <td className="py-3 px-4 text-gray-800">电话随访</td>
                <td className="py-3 px-4 text-gray-800">张医生</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">已完成</span>
                </td>
                <td className="py-3 px-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => onShowSuccess('查看随访详情')}><Eye size={16} /></button>
                  <button className="text-green-600 hover:text-green-800" onClick={() => onShowSuccess('编辑随访记录')}><Edit size={16} /></button>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-800">2</td>
                <td className="py-3 px-4 text-gray-800">李四</td>
                <td className="py-3 px-4 text-gray-800">2025-01-08</td>
                <td className="py-3 px-4 text-gray-800">上门随访</td>
                <td className="py-3 px-4 text-gray-800">王护士</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">已完成</span>
                </td>
                <td className="py-3 px-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => onShowSuccess('查看随访详情')}><Eye size={16} /></button>
                  <button className="text-green-600 hover:text-green-800" onClick={() => onShowSuccess('编辑随访记录')}><Edit size={16} /></button>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-800">3</td>
                <td className="py-3 px-4 text-gray-800">王五</td>
                <td className="py-3 px-4 text-gray-800">2025-01-10</td>
                <td className="py-3 px-4 text-gray-800">视频随访</td>
                <td className="py-3 px-4 text-gray-800">李医生</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">待执行</span>
                </td>
                <td className="py-3 px-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => onShowSuccess('查看随访详情')}><Eye size={16} /></button>
                  <button className="text-green-600 hover:text-green-800" onClick={() => onShowSuccess('编辑随访记录')}><Edit size={16} /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorFollowUp;

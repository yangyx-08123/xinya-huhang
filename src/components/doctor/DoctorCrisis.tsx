import React from 'react';
import { Plus, Eye, Edit } from 'lucide-react';
import type { DoctorHotline } from '../../types';

interface Props {
  hotlineRecords: DoctorHotline[];
  onShowSuccess: (message: string) => void;
  setShowCrisisForm: (show: boolean) => void;
  onAddRecord?: () => void;
}

const DoctorCrisis: React.FC<Props> = ({
  hotlineRecords,
  onShowSuccess,
  setShowCrisisForm,
}) => {
  return (
    <div className="space-y-4">
      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('筛选今日求助');
        }}>
          <div className="text-gray-500 text-sm">今日求助</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">15</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看高危预警');
        }}>
          <div className="text-gray-500 text-sm">高危预警</div>
          <div className="text-2xl font-semibold text-red-600 mt-2">3</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看已处理预警');
        }}>
          <div className="text-gray-500 text-sm">已处理</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">28</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看待处理预警');
        }}>
          <div className="text-gray-500 text-sm">待处理</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">7</div>
        </div>
      </div>

      {/* 危机预警详情 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">危机预警详情</h4>
        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：SOS记录 */}
          <div className="col-span-1">
            <div className="bg-red-50 rounded-lg p-4 space-y-4">
              <h5 className="text-sm font-medium text-gray-800 mb-2">SOS记录</h5>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
                  onShowSuccess('查看SOS详情：一级危机-张三');
                }}>
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">2025-01-10 14:30</div>
                    <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">一级危机</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">来电人：张三</div>
                  <div className="text-sm text-gray-600 mt-1">内容：有自杀倾向，需要紧急干预</div>
                </div>
                <div className="p-3 bg-white rounded-lg cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
                  onShowSuccess('查看SOS详情：二级危机-李四');
                }}>
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">2025-01-09 09:15</div>
                    <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">二级危机</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">来电人：李四</div>
                  <div className="text-sm text-gray-600 mt-1">内容：情绪极度不稳定，有自残行为</div>
                </div>
              </div>
            </div>
          </div>

          {/* 中间：热线记录 */}
          <div className="col-span-1">
            <div className="bg-blue-50 rounded-lg p-4 space-y-4">
              <h5 className="text-sm font-medium text-gray-800 mb-2">热线记录</h5>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg">
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">2025-01-10 10:20</div>
                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">已处理</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">来电人：王五</div>
                  <div className="text-sm text-gray-600 mt-1">内容：长期失眠，情绪低落</div>
                </div>
                <div className="p-3 bg-white rounded-lg">
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">2025-01-10 08:45</div>
                    <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">待处理</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">来电人：赵六</div>
                  <div className="text-sm text-gray-600 mt-1">内容：家庭矛盾导致情绪崩溃</div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：危机处理 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <h5 className="text-sm font-medium text-gray-800 mb-2">危机处理</h5>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">危机级别</label>
                  <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option value="一级">一级（紧急）</option>
                    <option value="二级">二级（高危）</option>
                    <option value="三级">三级（中危）</option>
                    <option value="四级">四级（低危）</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">处置措施</label>
                  <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={3} placeholder="请输入处置措施"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">是否转诊</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="referral" className="text-primary" checked />
                      <span className="text-sm">是</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="referral" className="text-primary" />
                      <span className="text-sm">否</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">是否纳入重点跟踪</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="track" className="text-primary" checked />
                      <span className="text-sm">是</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="radio" name="track" className="text-primary" />
                      <span className="text-sm">否</span>
                    </label>
                  </div>
                </div>
                <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90" onClick={() => onShowSuccess('处置方案提交成功')}>
                  提交处置方案
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 热线记录列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">热线求助记录</h4>
          <div className="flex space-x-2">
            <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => {
              setShowCrisisForm(true);
              onShowSuccess('打开新增危机记录');
            }}>
              <Plus size={16} />
              <span>新增记录</span>
            </button>
            <select className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
              <option>全部</option>
              <option>待处理</option>
              <option>处理中</option>
              <option>已处理</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">来电时间</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">来电人</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">联系电话</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">求助内容</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">危机级别</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {hotlineRecords.map((record, index) => (
                <tr key={record.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-800">{record.time}</td>
                  <td className="py-3 px-4 text-gray-800">{record.caller}</td>
                  <td className="py-3 px-4 text-gray-800">{record.phone}</td>
                  <td className="py-3 px-4 text-gray-800">{record.content}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${record.level === '一级' ? 'bg-red-100 text-red-800' : record.level === '二级' ? 'bg-orange-100 text-orange-800' : record.level === '三级' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                      {record.level}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${record.status === '待处理' ? 'bg-yellow-100 text-yellow-800' : record.status === '处理中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800" onClick={() => alert('查看热线记录详情')}><Eye size={16} /></button>
                    <button className="text-green-600 hover:text-green-800" onClick={() => alert('编辑热线记录')}><Edit size={16} /></button>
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

export default DoctorCrisis;

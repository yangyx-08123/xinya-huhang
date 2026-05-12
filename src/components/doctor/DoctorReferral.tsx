import React from 'react';
import { Plus, Eye, Edit, CheckCircle, Clock } from 'lucide-react';
import type { DoctorReferral as DoctorReferralType } from '../../types';

interface Props {
  referrals: DoctorReferralType[];
  onShowSuccess: (message: string) => void;
  setShowReferralForm: (show: boolean) => void;
  onNewReferral?: () => void;
}

const DoctorReferral: React.FC<Props> = ({
  referrals,
  onShowSuccess,
  setShowReferralForm,
}) => {
  return (
    <div className="space-y-4">
      {/* 转介统计 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('筛选待接收转介');
        }}>
          <div className="text-gray-500 text-sm">待接收</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">3</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看处理中转介');
        }}>
          <div className="text-gray-500 text-sm">处理中</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">5</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看已完成转介');
        }}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">12</div>
        </div>
      </div>

      {/* 电子转介单 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">电子转介单</h4>
        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：转介信息 */}
          <div className="col-span-2">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">居民姓名</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="张三" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">联系电话</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="138****8888" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">转介来源</label>
                  <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>基层社区</option>
                    <option>高校心理中心</option>
                    <option>乡镇卫生院</option>
                    <option>其他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">转介去向</label>
                  <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>延庆区精神病医院</option>
                    <option>首都医科大学附属北京安定医院</option>
                    <option>北京大学第六医院</option>
                    <option>北京回龙观医院</option>
                    <option>其他</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">转介原因</label>
                <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={3} placeholder="请输入转介原因">患者存在严重抑郁症状，有自杀倾向，需要专业精神科治疗</textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">附加信息</label>
                <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={2} placeholder="请输入附加信息">患者曾有自残行为，家属已知情并配合治疗</textarea>
              </div>
            </div>
          </div>

          {/* 右侧：状态与操作 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">转介状态</h5>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-yellow-600" />
                    <span className="text-sm font-medium">待接收</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">转介时间：2025-01-10 10:00</div>
                  <div className="text-xs text-gray-500 mt-1">预计完成时间：2025-01-12 10:00</div>
                </div>
              </div>
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">派发信息</h5>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">下发单位：</span>
                    <span className="text-gray-800">延庆区精神病医院</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">派发人：</span>
                    <span className="text-gray-800">张医生</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">派发时间：</span>
                    <span className="text-gray-800">2025-01-10 10:00</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90" onClick={() => onShowSuccess('转介提交成功')}>
                  提交转介
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-50">
                  保存草稿
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 转介协同列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-md font-medium text-gray-800">转介协同列表</h4>
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 flex items-center space-x-2" onClick={() => {
            setShowReferralForm(true);
            onShowSuccess('打开新增转介表单');
          }}>
            <Plus size={16} />
            <span>新增转介</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">居民姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">转介来源</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">转介去向</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">转介原因</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">转介时间</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((referral, index) => (
                <tr key={referral.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-800">{index + 1}</td>
                  <td className="py-3 px-4 text-gray-800">{referral.patient}</td>
                  <td className="py-3 px-4 text-gray-800">{referral.from}</td>
                  <td className="py-3 px-4 text-gray-800">{referral.to}</td>
                  <td className="py-3 px-4 text-gray-800">{referral.reason}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${referral.status === '待接收' ? 'bg-yellow-100 text-yellow-800' : referral.status === '已接收' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                      {referral.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-800">{referral.time}</td>
                  <td className="py-3 px-4 flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800" onClick={() => alert('查看转介详情')}><Eye size={16} /></button>
                    <button className="text-green-600 hover:text-green-800" onClick={() => alert('编辑转介记录')}><Edit size={16} /></button>
                    <button className="text-purple-600 hover:text-purple-800" onClick={() => onShowSuccess('转介完成确认成功')}><CheckCircle size={16} /></button>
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

export default DoctorReferral;

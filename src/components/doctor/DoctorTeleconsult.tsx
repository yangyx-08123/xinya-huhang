import React from 'react';
import { Eye, CheckCircle, XCircle, User } from 'lucide-react';

interface Props {
  onShowSuccess: (message: string) => void;
}

const DoctorTeleconsult: React.FC<Props> = ({
  onShowSuccess,
}) => {
  return (
    <div className="space-y-4">
      {/* 会诊统计 */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('筛选待审核申请');
        }}>
          <div className="text-gray-500 text-sm">待审核</div>
          <div className="text-2xl font-semibold text-yellow-600 mt-2">3</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('筛选待会诊申请');
        }}>
          <div className="text-gray-500 text-sm">待会诊</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">5</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看已完成会诊');
        }}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">12</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
          onShowSuccess('查看全部申请');
        }}>
          <div className="text-gray-500 text-sm">总申请数</div>
          <div className="text-2xl font-semibold text-gray-800 mt-2">20</div>
        </div>
      </div>

      {/* 会诊申请 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">会诊申请</h4>
        <div className="grid grid-cols-3 gap-6">
          {/* 左侧：申请信息 */}
          <div className="col-span-2">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">患者姓名</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="张三" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">性别</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="男" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">年龄</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="32" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">联系电话</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" value="138****8888" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">会诊原因</label>
                <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={3} placeholder="请输入会诊原因">患者存在严重抑郁症状，有自杀倾向，需要专家远程会诊</textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">病情描述</label>
                <textarea className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={3} placeholder="请输入病情描述">患者近3个月情绪持续低落，失眠，食欲减退，曾有自残行为，家属反映患者有轻生念头</textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">上传病历</label>
                <div className="border border-dashed border-gray-300 rounded-md p-4 text-center">
                  <div className="text-gray-500">点击或拖拽文件到此处上传</div>
                  <div className="text-xs text-gray-400 mt-1">支持 PDF、图片等格式</div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：专家选择 */}
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">选择专家</h5>
                <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>请选择专家</option>
                  <option>王教授 - 抑郁症专家</option>
                  <option>李主任 - 焦虑症专家</option>
                  <option>张医生 - 青少年心理专家</option>
                </select>
              </div>
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">会诊时间</h5>
                <input type="date" className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <h5 className="text-sm font-medium text-gray-600 mb-2">会诊方式</h5>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="consultType" className="text-primary" checked />
                    <span className="text-sm">视频会诊</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="consultType" className="text-primary" />
                    <span className="text-sm">电话会诊</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="consultType" className="text-primary" />
                    <span className="text-sm">图文会诊</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90">
                  提交申请
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-50">
                  保存草稿
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 待审核列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">待审核列表</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">序号</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">患者姓名</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">申请科室</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">申请医生</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">申请时间</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-800">1</td>
                <td className="py-3 px-4 text-gray-800">张三</td>
                <td className="py-3 px-4 text-gray-800">精神科</td>
                <td className="py-3 px-4 text-gray-800">张医生</td>
                <td className="py-3 px-4 text-gray-800">2025-01-10 09:00</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">待审核</span>
                </td>
                <td className="py-3 px-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => onShowSuccess('查看会诊详情')}><Eye size={16} /></button>
                  <button className="text-green-600 hover:text-green-800" onClick={() => onShowSuccess('审核通过')}><CheckCircle size={16} /></button>
                  <button className="text-red-600 hover:text-red-800" onClick={() => onShowSuccess('审核拒绝')}><XCircle size={16} /></button>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-800">2</td>
                <td className="py-3 px-4 text-gray-800">李四</td>
                <td className="py-3 px-4 text-gray-800">心理科</td>
                <td className="py-3 px-4 text-gray-800">李医生</td>
                <td className="py-3 px-4 text-gray-800">2025-01-09 14:30</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">待审核</span>
                </td>
                <td className="py-3 px-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800" onClick={() => onShowSuccess('查看会诊详情')}><Eye size={16} /></button>
                  <button className="text-green-600 hover:text-green-800" onClick={() => onShowSuccess('审核通过')}><CheckCircle size={16} /></button>
                  <button className="text-red-600 hover:text-red-800" onClick={() => onShowSuccess('审核拒绝')}><XCircle size={16} /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 专家排班 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <h4 className="text-md font-medium text-gray-800 mb-4">专家排班</h4>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <h5 className="text-sm font-medium text-gray-600 mb-2">选择专家</h5>
              <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option>王教授 - 抑郁症专家</option>
                <option>李主任 - 焦虑症专家</option>
                <option>张医生 - 青少年心理专家</option>
              </select>
              <h5 className="text-sm font-medium text-gray-600 mb-2">2025年1月排班</h5>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-white rounded-md">
                  <span className="text-sm">1月10日</span>
                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">可预约</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded-md">
                  <span className="text-sm">1月12日</span>
                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">可预约</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded-md">
                  <span className="text-sm">1月15日</span>
                  <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">已约满</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-white rounded-md">
                  <span className="text-sm">1月18日</span>
                  <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">可预约</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-2">
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <h5 className="text-sm font-medium text-gray-800 mb-2">专家信息</h5>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                  <User size={32} className="text-gray-600" />
                </div>
                <div>
                  <div className="text-lg font-medium">王教授</div>
                  <div className="text-sm text-gray-600">抑郁症专家</div>
                  <div className="text-sm text-gray-600">首都医科大学附属北京安定医院</div>
                  <div className="text-sm text-gray-600 mt-1">擅长：抑郁症、焦虑症、双相情感障碍</div>
                </div>
              </div>
              <div>
                <h5 className="text-sm font-medium text-gray-800 mb-2">会诊费用</h5>
                <div className="p-3 bg-white rounded-md">
                  <div className="flex justify-between text-sm">
                    <span>视频会诊</span>
                    <span>¥500/次</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>电话会诊</span>
                    <span>¥300/次</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>图文会诊</span>
                    <span>¥200/次</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary/90">
                预约会诊
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorTeleconsult;

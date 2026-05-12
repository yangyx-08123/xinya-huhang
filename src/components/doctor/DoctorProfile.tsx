import React from 'react';
import { MapPin, Phone, CheckCircle } from 'lucide-react';

interface Props {
  onShowSuccess: (message: string) => void;
}

const DoctorProfile: React.FC<Props> = ({
  onShowSuccess,
}) => {
  return (
    <div className="space-y-6">
      {/* 个人信息 */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-start space-x-6">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-2xl font-bold">张</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800">张医生</h2>
            <p className="text-gray-600 mt-1">副主任医师 | 精神心理科</p>
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center space-x-1 text-gray-600">
                <MapPin size={16} />
                <span>北京市延庆区精神病医院</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-600">
                <Phone size={16} />
                <span>010-12345678</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 专业信息 */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">专业信息</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="text-md font-medium text-gray-700 mb-2">专业方向</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>抑郁与焦虑障碍</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>儿童青少年精神心理问题</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>临床心理与心理治疗</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>睡眠与情绪问题</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>老年精神障碍</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-md font-medium text-gray-700 mb-2">擅长领域</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>抑郁症诊断与治疗</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>焦虑障碍认知行为治疗</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>青少年心理危机干预</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>睡眠障碍评估与管理</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 工作统计 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => onShowSuccess('查看本周待办任务')}>
          <div className="text-gray-500 text-sm">本周待办</div>
          <div className="text-2xl font-semibold text-primary mt-2">8</div>
          <div className="text-xs text-gray-500 mt-1">3项随访，5项评估</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => onShowSuccess('查看本月随访记录')}>
          <div className="text-gray-500 text-sm">本月随访数</div>
          <div className="text-2xl font-semibold text-green-600 mt-2">24</div>
          <div className="text-xs text-gray-500 mt-1">较上月 +3</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={() => onShowSuccess('查看对接基层单位')}>
          <div className="text-gray-500 text-sm">当前对接基层单位</div>
          <div className="text-2xl font-semibold text-blue-600 mt-2">6</div>
          <div className="text-xs text-gray-500 mt-1">3个乡镇，3个社区</div>
        </div>
      </div>

      {/* 值班安排 */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">值班/出诊安排</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
            <div>
              <div className="font-medium text-gray-800">周一</div>
              <div className="text-sm text-gray-600">08:00 - 17:00</div>
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              门诊
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
            <div>
              <div className="font-medium text-gray-800">周三</div>
              <div className="text-sm text-gray-600">08:00 - 17:00</div>
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              门诊
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
            <div>
              <div className="font-medium text-gray-800">周五</div>
              <div className="text-sm text-gray-600">08:00 - 17:00</div>
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              门诊
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
            <div>
              <div className="font-medium text-gray-800">本周六</div>
              <div className="text-sm text-gray-600">09:00 - 12:00</div>
            </div>
            <div className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
              急诊值班
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;

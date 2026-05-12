import { useState } from 'react';
import { ChevronRight, CheckCircle, User } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  activityList,
  activityFormData,
  activitySuccessData,
} from '../../data/service';

type ActivitySubPage = 'main' | string;

const ServiceActivity = ({ isElderMode, setCurrentPage }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<ActivitySubPage>('main');
  const [selectedActivityId, setSelectedActivityId] = useState<string>('1');

  // 活动报名主页面
  const renderMainPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setCurrentPage('home')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>活动报名</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>近期活动</h2>
          <div className="space-y-3">
            {activityList.map((activity) => (
              <div
                key={activity.id}
                className="border border-gray-200 rounded-lg p-3"
              >
                <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'} mb-2`}>{activity.name}</h3>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'} mb-1`}>{activity.date} {activity.time}</p>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{activity.location}</p>
                <button
                  className="mt-2 w-full bg-primary text-white py-2 rounded-lg text-sm"
                  onClick={() => {
                    setSelectedActivityId(String(activity.id));
                    setSubPage('form');
                  }}
                >
                  立即报名
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  // 活动报名表单页面
  const renderFormPage = () => {
    const activity = activityFormData[selectedActivityId] || activityFormData['1'];

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setSubPage('main')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>活动报名</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
            <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>{activity.name}</h2>
            <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'} mb-4`}>{activity.date} {activity.time} · {activity.location}</p>

            <h3 className={`font-medium mb-3 ${isElderMode ? 'text-base' : 'text-sm'}`}>填写报名信息</h3>
            <div className="space-y-4">
              <div>
                <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>姓名</label>
                <input
                  type="text"
                  placeholder="请输入姓名"
                  className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
                />
              </div>

              <div>
                <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>联系电话</label>
                <input
                  type="tel"
                  placeholder="请输入联系电话"
                  className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
                />
              </div>

              <div>
                <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>参与人数</label>
                <select className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}>
                  <option value="1">1人</option>
                  <option value="2">2人</option>
                  <option value="3">3人</option>
                  <option value="4">4人</option>
                </select>
              </div>

              <div>
                <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>备注</label>
                <textarea
                  placeholder="请输入备注信息"
                  rows={3}
                  className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
                ></textarea>
              </div>
            </div>
          </div>

          <button
            className="w-full bg-primary text-white py-4 rounded-lg font-medium"
            onClick={() => setSubPage('success')}
          >
            提交报名
          </button>
        </main>
      </div>
    );
  };

  // 活动报名成功页面
  const renderSuccessPage = () => {
    const activity = activitySuccessData[selectedActivityId] || activitySuccessData['1'];

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setSubPage('main')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>报名成功</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                <CheckCircle size={isElderMode ? 40 : 24} className="text-green-500" />
              </div>
              <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'}`}>报名提交成功</h2>
              <p className={`text-gray-500 ${isElderMode ? 'text-base' : 'text-sm'} mt-2`}>我们会通过短信通知您活动详情</p>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-4">
              <h3 className={`font-medium mb-3 ${isElderMode ? 'text-base' : 'text-sm'}`}>活动信息</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>活动名称</span>
                  <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{activity.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>活动时间</span>
                  <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{activity.date} {activity.time}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setCurrentPage('my')}
              >
                <User size={isElderMode ? 20 : 16} className="mr-2" />
                查看我的报名
              </button>
              <button
                className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setSubPage('main')}
              >
                查看更多活动
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };

  if (subPage === 'form') return renderFormPage();
  if (subPage === 'success') return renderSuccessPage();
  return renderMainPage();
};

export default ServiceActivity;

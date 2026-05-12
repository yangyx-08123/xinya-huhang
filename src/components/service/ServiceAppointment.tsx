import { useState } from 'react';
import { ChevronRight, User, CheckCircle } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  appointmentTypes,
  appointmentTimeOptions,
} from '../../data/service';

type ApptSubPage = 'main' | 'form' | 'success';

const ServiceAppointment = ({ isElderMode, setCurrentPage }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<ApptSubPage>('main');

  // 预约主页面
  const renderMainPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setCurrentPage('home')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>服务预约</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>预约类型</h2>
          <div className="space-y-3">
            {appointmentTypes.map((type) => (
              <div
                key={type.id}
                className="border border-gray-200 rounded-lg p-3 flex justify-between items-center"
                onClick={() => setSubPage('form')}
              >
                <div>
                  <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{type.name}</h3>
                  <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{type.desc}</p>
                </div>
                <ChevronRight size={isElderMode ? 20 : 16} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  // 预约表单页面
  const renderFormPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>预约心理咨询</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>预约信息</h2>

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
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>预约日期</label>
              <input
                type="date"
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              />
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>预约时间</label>
              <select className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}>
                <option value="">请选择时间</option>
                {appointmentTimeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>咨询问题</label>
              <textarea
                placeholder="请简要描述您的咨询问题"
                rows={4}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              ></textarea>
            </div>
          </div>
        </div>

        <button
          className="w-full bg-primary text-white py-4 rounded-lg font-medium"
          onClick={() => setSubPage('success')}
        >
          提交预约
        </button>
      </main>
    </div>
  );

  // 预约成功页面
  const renderSuccessPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>预约成功</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle size={isElderMode ? 40 : 24} className="text-green-500" />
            </div>
            <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'}`}>预约提交成功</h2>
            <p className={`text-gray-500 ${isElderMode ? 'text-base' : 'text-sm'} mt-2`}>我们会在24小时内与您联系确认</p>
          </div>

          <div className="border-t border-gray-200 pt-4 mb-4">
            <h3 className={`font-medium mb-3 ${isElderMode ? 'text-base' : 'text-sm'}`}>预约信息</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>服务类型</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>心理咨询</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>预约日期</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>2024-01-20</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>预约时间</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>10:00-11:00</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>联系电话</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>138****1234</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('my')}
            >
              <User size={isElderMode ? 20 : 16} className="mr-2" />
              查看预约记录
            </button>
            <button
              className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('home')}
            >
              返回首页
            </button>
          </div>
        </div>
      </main>
    </div>
  );

  if (subPage === 'form') return renderFormPage();
  if (subPage === 'success') return renderSuccessPage();
  return renderMainPage();
};

export default ServiceAppointment;

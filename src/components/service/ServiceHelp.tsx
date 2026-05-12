import { useState } from 'react';
import { ChevronRight, AlertCircle, Phone, MessageSquare, MapPin, CheckCircle, User, Calendar, Clock } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  clinicInfo,
  helpMessageTypeOptions,
} from '../../data/service';

type HelpSubPage = 'main' | 'message' | 'message-success' | 'clinic';

const ServiceHelp = ({ isElderMode, setCurrentPage }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<HelpSubPage>('main');

  // 一键求助主页面
  const renderMainPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setCurrentPage('home')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>一键求助</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-red-50 rounded-lg p-4 mb-4 border border-red-200">
          <div className="flex items-center mb-3">
            <AlertCircle size={isElderMode ? 24 : 20} className="text-red-500 mr-2" />
            <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'} text-red-500`}>紧急求助</h2>
          </div>
          <p className={`text-gray-600 ${isElderMode ? 'text-base' : 'text-sm'}`}>如果您或身边的人正在经历心理危机，请立即寻求帮助。</p>
        </div>

        <div className="space-y-4">
          <button className="w-full bg-red-500 text-white py-4 rounded-lg font-medium flex items-center justify-center">
            <Phone size={isElderMode ? 24 : 20} className="mr-2" />
            拨打心理援助热线
          </button>
          <button
            className="w-full bg-blue-500 text-white py-4 rounded-lg font-medium flex items-center justify-center"
            onClick={() => setSubPage('message')}
          >
            <MessageSquare size={isElderMode ? 24 : 20} className="mr-2" />
            在线留言求助
          </button>
          <button
            className="w-full bg-green-500 text-white py-4 rounded-lg font-medium flex items-center justify-center"
            onClick={() => setSubPage('clinic')}
          >
            <MapPin size={isElderMode ? 24 : 20} className="mr-2" />
            查看门诊信息
          </button>
        </div>
      </main>
    </div>
  );

  // 在线留言页面
  const renderMessagePage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>在线留言求助</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>留言信息</h2>

          <div className="space-y-4">
            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>姓名</label>
              <input
                type="text"
                placeholder="请输入您的姓名"
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              />
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>联系电话</label>
              <input
                type="tel"
                placeholder="请输入您的联系电话"
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              />
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>求助类型</label>
              <select className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}>
                <option value="">请选择求助类型</option>
                {helpMessageTypeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>留言内容</label>
              <textarea
                placeholder="请详细描述您的问题"
                rows={6}
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              ></textarea>
            </div>
          </div>
        </div>

        <button
          className="w-full bg-primary text-white py-4 rounded-lg font-medium"
          onClick={() => setSubPage('message-success')}
        >
          提交留言
        </button>
      </main>
    </div>
  );

  // 留言成功页面
  const renderMessageSuccessPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>留言成功</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle size={isElderMode ? 40 : 24} className="text-green-500" />
            </div>
            <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'}`}>留言提交成功</h2>
            <p className={`text-gray-500 ${isElderMode ? 'text-base' : 'text-sm'} mt-2`}>我们会在24小时内与您联系</p>
          </div>

          <div className="space-y-3">
            <button
              className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('my')}
            >
              <User size={isElderMode ? 20 : 16} className="mr-2" />
              查看服务进度
            </button>
            <button
              className="w-full bg-white border border-primary text-primary py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('appointment')}
            >
              <Calendar size={isElderMode ? 20 : 16} className="mr-2" />
              预约门诊
            </button>
            <button
              className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('family')}
            >
              <User size={isElderMode ? 20 : 16} className="mr-2" />
              联系家属代办
            </button>
          </div>
        </div>
      </main>
    </div>
  );

  // 门诊信息页面
  const renderClinicPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>门诊信息</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>{clinicInfo.name}</h2>

          <div className="space-y-3">
            <div className="flex items-start">
              <MapPin size={isElderMode ? 20 : 16} className="text-primary mr-2 mt-1 flex-shrink-0" />
              <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{clinicInfo.address}</span>
            </div>
            <div className="flex items-start">
              <Phone size={isElderMode ? 20 : 16} className="text-primary mr-2 mt-1 flex-shrink-0" />
              <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{clinicInfo.phone}</span>
            </div>
            <div className="flex items-start">
              <Clock size={isElderMode ? 20 : 16} className="text-primary mr-2 mt-1 flex-shrink-0" />
              <div className={`${isElderMode ? 'text-base' : 'text-sm'}`}>
                <p>{clinicInfo.hours[0]}</p>
                <p>{clinicInfo.hours[1]}</p>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h3 className={`font-medium mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>交通指南</h3>
            <p className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{clinicInfo.transport}</p>
          </div>

          <div className="mt-6 space-y-3">
            <button
              className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('appointment')}
            >
              <Calendar size={isElderMode ? 20 : 16} className="mr-2" />
              预约门诊
            </button>
            <button
              className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setSubPage('main')}
            >
              返回求助
            </button>
          </div>
        </div>
      </main>
    </div>
  );

  if (subPage === 'message') return renderMessagePage();
  if (subPage === 'message-success') return renderMessageSuccessPage();
  if (subPage === 'clinic') return renderClinicPage();
  return renderMainPage();
};

export default ServiceHelp;

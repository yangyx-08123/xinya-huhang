import { useState } from 'react';
import { ChevronRight, Heart, Clock, Star, CheckCircle, BookOpen, Phone, Calendar } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  checkinEmotions,
  checkinSleepQualityOptions,
  checkinHistoryData,
} from '../../data/service';

type CheckinSubPage = 'main' | 'emotion' | 'sleep' | 'success' | 'history';

const ServiceCheckIn = ({ isElderMode, setCurrentPage }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<CheckinSubPage>('main');

  // 情绪打卡首页
  const renderMainPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setCurrentPage('home')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>情绪打卡</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="space-y-4">
          <button
            className="w-full bg-white rounded-lg p-4 shadow-sm flex items-center justify-between"
            onClick={() => setSubPage('emotion')}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <Heart size={isElderMode ? 24 : 20} className="text-blue-500" />
              </div>
              <div>
                <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>今日情绪记录</h3>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>记录您今天的情绪状态</p>
              </div>
            </div>
            <ChevronRight size={isElderMode ? 20 : 16} />
          </button>

          <button
            className="w-full bg-white rounded-lg p-4 shadow-sm flex items-center justify-between"
            onClick={() => setSubPage('sleep')}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                <Clock size={isElderMode ? 24 : 20} className="text-purple-500" />
              </div>
              <div>
                <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>睡眠记录</h3>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>记录您的睡眠质量</p>
              </div>
            </div>
            <ChevronRight size={isElderMode ? 20 : 16} />
          </button>

          <button
            className="w-full bg-white rounded-lg p-4 shadow-sm flex items-center justify-between"
            onClick={() => setSubPage('history')}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <Star size={isElderMode ? 24 : 20} className="text-green-500" />
              </div>
              <div>
                <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>历史趋势</h3>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>查看情绪变化趋势</p>
              </div>
            </div>
            <ChevronRight size={isElderMode ? 20 : 16} />
          </button>
        </div>
      </main>
    </div>
  );

  // 今日情绪记录页面
  const renderEmotionPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>今日情绪记录</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>您今天的情绪如何？</h2>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {checkinEmotions.map((emotion, index) => (
              <div
                key={index}
                className={`${emotion.color} rounded-lg p-4 flex flex-col items-center cursor-pointer`}
              >
                <span className="text-3xl mb-2">{emotion.emoji}</span>
                <span className={`${isElderMode ? 'text-sm' : 'text-xs'}`}>{emotion.name}</span>
              </div>
            ))}
          </div>

          <div>
            <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>情绪描述（可选）</label>
            <textarea
              placeholder="请简要描述您今天的情绪状态"
              rows={4}
              className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
            ></textarea>
          </div>
        </div>

        <button
          className="w-full bg-primary text-white py-4 rounded-lg font-medium"
          onClick={() => setSubPage('success')}
        >
          提交记录
        </button>
      </main>
    </div>
  );

  // 睡眠记录页面
  const renderSleepPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>睡眠记录</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>您昨晚的睡眠如何？</h2>

          <div className="space-y-4">
            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>入睡时间</label>
              <input
                type="time"
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              />
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>起床时间</label>
              <input
                type="time"
                className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}
              />
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>睡眠质量</label>
              <select className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${isElderMode ? 'text-lg' : 'text-sm'}`}>
                <option value="">请选择睡眠质量</option>
                {checkinSleepQualityOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>备注（可选）</label>
              <textarea
                placeholder="请简要描述您的睡眠情况"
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
          提交记录
        </button>
      </main>
    </div>
  );

  // 打卡成功页面
  const renderSuccessPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>记录成功</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle size={isElderMode ? 40 : 24} className="text-green-500" />
            </div>
            <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'}`}>记录提交成功</h2>
            <p className={`text-gray-500 ${isElderMode ? 'text-base' : 'text-sm'} mt-2`}>感谢您的记录，坚持打卡有助于了解自己的情绪变化</p>
          </div>

          <div className="space-y-3">
            <button
              className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setSubPage('history')}
            >
              <Star size={isElderMode ? 20 : 16} className="mr-2" />
              查看历史记录
            </button>
            <button
              className="w-full bg-white border border-primary text-primary py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('screening')}
            >
              <Heart size={isElderMode ? 20 : 16} className="mr-2" />
              去筛查
            </button>
            <button
              className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setSubPage('main')}
            >
              返回打卡
            </button>
          </div>
        </div>
      </main>
    </div>
  );

  // 历史趋势页面
  const renderHistoryPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>历史趋势</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>情绪趋势</h2>

          <div className="h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
            <p className={`text-gray-500 ${isElderMode ? 'text-base' : 'text-sm'}`}>情绪趋势图表</p>
          </div>

          <div className="space-y-3">
            {checkinHistoryData.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className={`${isElderMode ? 'text-sm' : 'text-xs'} text-gray-500`}>{item.date}</span>
                  <span className={`${isElderMode ? 'text-sm' : 'text-xs'} font-medium`}>{item.emotion}</span>
                </div>
                <p className={`${isElderMode ? 'text-sm' : 'text-xs'} text-gray-600`}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <button
            className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
            onClick={() => setCurrentPage('screening')}
          >
            <Heart size={isElderMode ? 20 : 16} className="mr-2" />
            自助筛查
          </button>
          <button
            className="w-full bg-white border border-primary text-primary py-3 rounded-lg font-medium flex items-center justify-center"
            onClick={() => setCurrentPage('science')}
          >
            <BookOpen size={isElderMode ? 20 : 16} className="mr-2" />
            科普内容
          </button>
          <button
            className="w-full bg-white border border-orange-500 text-orange-500 py-3 rounded-lg font-medium flex items-center justify-center"
            onClick={() => setCurrentPage('help')}
          >
            <Phone size={isElderMode ? 20 : 16} className="mr-2" />
            一键求助
          </button>
          <button
            className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
            onClick={() => setCurrentPage('appointment')}
          >
            <Calendar size={isElderMode ? 20 : 16} className="mr-2" />
            服务预约
          </button>
        </div>
      </main>
    </div>
  );

  if (subPage === 'emotion') return renderEmotionPage();
  if (subPage === 'sleep') return renderSleepPage();
  if (subPage === 'success') return renderSuccessPage();
  if (subPage === 'history') return renderHistoryPage();
  return renderMainPage();
};

export default ServiceCheckIn;

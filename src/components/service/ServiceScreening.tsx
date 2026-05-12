import { useState } from 'react';
import { ChevronRight, Heart, Phone, Calendar } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  screeningTypes,
  screeningResultData,
} from '../../data/service';

type ScreeningSubPage = 'main' | 'question' | 'result';

const ServiceScreening = ({ isElderMode, setCurrentPage }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<ScreeningSubPage>('main');

  // 筛查主页面
  const renderMainPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setCurrentPage('home')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>心理健康自助筛查</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>筛查类型</h2>
          <div className="space-y-3">
            {screeningTypes.map((type) => (
              <div
                key={type.id}
                className="border border-gray-200 rounded-lg p-3 flex justify-between items-center"
                onClick={() => setSubPage('question')}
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

  // 筛查问题页面
  const renderQuestionPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>情绪状态筛查</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        {/* 进度条 */}
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className={`${isElderMode ? 'text-sm' : 'text-xs'} text-gray-500`}>1/5</span>
            <span className={`${isElderMode ? 'text-sm' : 'text-xs'} text-gray-500`}>20%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '20%' }}></div>
          </div>
        </div>

        {/* 问题 */}
        <div className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <h3 className={`font-medium mb-4 ${isElderMode ? 'text-base' : 'text-sm'}`}>1. 最近两周内，您是否经常感到情绪低落、沮丧或绝望？</h3>
          <div className="space-y-3">
            {['完全没有', '有几天', '一半以上时间', '几乎每天'].map((option, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-3 flex items-center justify-between"
              >
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{option}</span>
                <input type="radio" name="q1" className="w-5 h-5" />
              </div>
            ))}
          </div>
        </div>

        {/* 导航按钮 */}
        <div className="flex space-x-4">
          <button
            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium"
            onClick={() => setSubPage('main')}
          >
            上一题
          </button>
          <button
            className="flex-1 bg-primary text-white py-3 rounded-lg font-medium"
            onClick={() => setSubPage('result')}
          >
            下一题
          </button>
        </div>
      </main>
    </div>
  );

  // 筛查结果页面
  const renderResultPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>筛查结果</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-4">
              <Heart size={isElderMode ? 48 : 32} className="text-blue-500" />
            </div>
            <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'} mb-2`}>情绪状态评估结果</h2>
            <p className={`text-gray-500 ${isElderMode ? 'text-base' : 'text-sm'}`}>您的情绪状态{screeningResultData.level}</p>
          </div>

          <div className="mb-4">
            <h3 className={`font-medium mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>评估得分</h3>
            <div className="flex items-center">
              <div className="flex-1 bg-gray-200 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <span className={`ml-3 ${isElderMode ? 'text-base' : 'text-sm'}`}>{screeningResultData.score}/100</span>
            </div>
          </div>

          <div className="mb-4">
            <h3 className={`font-medium mb-2 ${isElderMode ? 'text-base' : 'text-sm'}`}>结果分析</h3>
            <p className={`text-gray-600 ${isElderMode ? 'text-base' : 'text-sm'}`}>{screeningResultData.analysis}</p>
          </div>

          <div className="space-y-3">
            <button
              className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('help')}
            >
              <Phone size={isElderMode ? 20 : 16} className="mr-2" />
              寻求专业帮助
            </button>
            <button
              className="w-full bg-white border border-primary text-primary py-3 rounded-lg font-medium flex items-center justify-center"
              onClick={() => setCurrentPage('appointment')}
            >
              <Calendar size={isElderMode ? 20 : 16} className="mr-2" />
              预约咨询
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

  if (subPage === 'question') return renderQuestionPage();
  if (subPage === 'result') return renderResultPage();
  return renderMainPage();
};

export default ServiceScreening;

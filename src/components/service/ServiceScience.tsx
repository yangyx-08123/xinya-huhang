import { useState } from 'react';
import { ChevronRight, Heart, Phone, Calendar, CheckCircle } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  scienceCategories,
  scienceDetailCategories,
  scienceRecommendedArticles,
} from '../../data/service';

type ScienceSubPage = 'main' | string;

const ServiceScience = ({ isElderMode, setCurrentPage }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<ScienceSubPage>('main');
  const [selectedCategory, setSelectedCategory] = useState<string>('student');

  // 科普主页面
  const renderMainPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setCurrentPage('home')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>心理资源中心</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>资源分类</h2>
          <div className="space-y-3">
            {scienceCategories.map((type) => (
              <div
                key={type.id}
                className="border border-gray-200 rounded-lg p-3 flex justify-between items-center cursor-pointer"
                onClick={() => {
                  setSelectedCategory(type.id);
                  setSubPage('detail');
                }}
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${type.color} rounded-full flex items-center justify-center mr-3`}>
                    <span className="text-lg">{type.icon}</span>
                  </div>
                  <div>
                    <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{type.name}</h3>
                    <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{type.desc}</p>
                  </div>
                </div>
                <ChevronRight size={isElderMode ? 20 : 16} />
              </div>
            ))}
          </div>
        </div>

        {/* 推荐阅读 */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>推荐阅读</h2>
          <div className="space-y-3">
            {scienceRecommendedArticles.map((article, idx) => (
              <div
                key={idx}
                className="border border-gray-100 rounded-lg p-3 cursor-pointer"
                onClick={() => {
                  setSelectedCategory('student');
                  setSubPage('detail');
                }}
              >
                <h3 className={`font-medium ${isElderMode ? 'text-sm' : 'text-xs'} mb-2`}>{article.title}</h3>
                <div className="flex items-center">
                  <span className={`${isElderMode ? 'text-xs' : 'text-[10px]'} text-teal-600 bg-teal-50 px-2 py-0.5 rounded`}>{article.tag}</span>
                  <span className={`text-gray-400 ${isElderMode ? 'text-xs' : 'text-[10px]'} ml-2`}>{article.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  // 科普详情页面
  const renderDetailPage = () => {
    const category = scienceDetailCategories[selectedCategory] || scienceDetailCategories.student;

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setSubPage('main')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>{category.title}</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
            <div className="prose max-w-none">
              {category.content.split('\n').map((paragraph, index) => (
                <p key={index} className={`${isElderMode ? 'text-base' : 'text-sm'} mb-3`}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6">
              <h3 className={`font-medium mb-3 ${isElderMode ? 'text-base' : 'text-sm'}`}>小贴士</h3>
              <ul className="space-y-2">
                {category.tips.map((tip, index) => (
                  <li key={index} className={`${isElderMode ? 'text-base' : 'text-sm'} flex items-start`}>
                    <CheckCircle size={isElderMode ? 20 : 16} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-3">
              <button
                className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setCurrentPage('screening')}
              >
                <Heart size={isElderMode ? 20 : 16} className="mr-2" />
                去筛查
              </button>
              <button
                className="w-full bg-white border border-primary text-primary py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setCurrentPage('help')}
              >
                <Phone size={isElderMode ? 20 : 16} className="mr-2" />
                去求助
              </button>
              <button
                className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setCurrentPage('appointment')}
              >
                <Calendar size={isElderMode ? 20 : 16} className="mr-2" />
                去预约
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };

  if (subPage === 'detail') return renderDetailPage();
  return renderMainPage();
};

export default ServiceScience;

import { useState } from 'react';
import { ChevronRight, Calendar, Heart, Clock, User, Menu } from 'lucide-react';
import type { ServicePageProps } from '../../data/service';
import {
  myPageMenuItems,
  myAppointmentsData,
  appointmentDetailData,
  myScreeningsData,
  screeningDetailData,
  myFamilyData,
  familyDetailData,
} from '../../data/service';

type MySubPage = 'main' | 'appointments' | 'appointment-detail' | 'screenings' | 'screening-detail' | 'family' | 'family-detail' | 'settings';

const ServiceMy = ({ isElderMode, setCurrentPage, toggleElderMode }: ServicePageProps) => {
  const [subPage, setSubPage] = useState<MySubPage>('main');
  const [selectedDetailId, setSelectedDetailId] = useState<string>('1');

  // 我的服务主页面
  const renderMainPage = () => {
    // Map menu item IDs to icon components
    const getIcon = (id: string, size: number) => {
      switch (id) {
        case 'appointments': return <Calendar size={size} />;
        case 'screenings': return <Heart size={size} />;
        case 'followups': return <Clock size={size} />;
        case 'family': return <User size={size} />;
        case 'settings': return <Menu size={size} />;
        default: return <User size={size} />;
      }
    };

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setCurrentPage('home')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>我的服务</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                <User size={isElderMode ? 32 : 24} className="text-gray-400" />
              </div>
              <div>
                <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'}`}>未登录</h2>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>登录后查看个人服务</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {myPageMenuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg p-4 shadow-sm flex items-center justify-between cursor-pointer"
                onClick={() => {
                  if (item.id === 'appointments') setSubPage('appointments');
                  else if (item.id === 'screenings') setSubPage('screenings');
                  else if (item.id === 'followups') setCurrentPage('followup');
                  else if (item.id === 'family') setSubPage('family');
                  else if (item.id === 'settings') setSubPage('settings');
                }}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                    {getIcon(item.id, isElderMode ? 20 : 16)}
                  </div>
                  <span className={isElderMode ? 'text-base' : 'text-sm'}>{item.name}</span>
                </div>
                <ChevronRight size={isElderMode ? 20 : 16} />
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  };

  // 我的预约页面
  const renderAppointmentsPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>我的预约</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>预约记录</h2>
          <div className="space-y-3">
            {myAppointmentsData.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-3 cursor-pointer"
                onClick={() => {
                  setSelectedDetailId(String(item.id));
                  setSubPage('appointment-detail');
                }}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.type}</h3>
                  <span className={`${isElderMode ? 'text-sm' : 'text-xs'} ${item.status === '已预约' ? 'text-blue-500' : 'text-green-500'}`}>{item.status}</span>
                </div>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{item.date} {item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  // 预约详情页面
  const renderAppointmentDetailPage = () => {
    const data = appointmentDetailData[selectedDetailId] || appointmentDetailData['1'];

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setSubPage('appointments')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>预约详情</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
            <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>{data.type}</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>预约日期</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.date}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>预约时间</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.time}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>医生</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.doctor}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>地点</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.location}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>状态</span>
                <span className={`${isElderMode ? 'text-sm' : 'text-xs'} ${data.status === '已预约' ? 'text-blue-500' : 'text-green-500'}`}>{data.status}</span>
              </div>
            </div>

            {data.status === '已预约' && (
              <div className="mt-6 space-y-3">
                <button
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
                  onClick={() => setCurrentPage('appointment')}
                >
                  <Calendar size={isElderMode ? 20 : 16} className="mr-2" />
                  修改预约
                </button>
                <button
                  className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
                  onClick={() => setSubPage('appointments')}
                >
                  返回列表
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  };

  // 我的筛查记录页面
  const renderScreeningsPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>筛查记录</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>历史筛查</h2>
          <div className="space-y-3">
            {myScreeningsData.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-3 cursor-pointer"
                onClick={() => {
                  setSelectedDetailId(String(item.id));
                  setSubPage('screening-detail');
                }}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.type}</h3>
                  <span className={`${isElderMode ? 'text-sm' : 'text-xs'} text-green-500`}>{item.result}</span>
                </div>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  // 筛查详情页面
  const renderScreeningDetailPage = () => {
    const data = screeningDetailData[selectedDetailId] || screeningDetailData['1'];

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setSubPage('screenings')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>筛查详情</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
            <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>{data.type}</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>筛查日期</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.date}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>得分</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.score}/100</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>结果</span>
                <span className={`${isElderMode ? 'text-sm' : 'text-xs'} text-green-500`}>{data.result}</span>
              </div>
              <div className="pt-3 border-t border-gray-200">
                <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'} mb-2`}>建议</h3>
                <p className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.advice}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                className="w-full bg-primary text-white py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setCurrentPage('screening')}
              >
                <Heart size={isElderMode ? 20 : 16} className="mr-2" />
                再次筛查
              </button>
              <button
                className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setSubPage('screenings')}
              >
                返回列表
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // 我的家属代办页面
  const renderFamilyPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>家属代办</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>代办记录</h2>
          <div className="space-y-3">
            {myFamilyData.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-3 cursor-pointer"
                onClick={() => {
                  setSelectedDetailId(String(item.id));
                  setSubPage('family-detail');
                }}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.type}</h3>
                  <span className={`${isElderMode ? 'text-sm' : 'text-xs'} ${item.status === '处理中' ? 'text-blue-500' : 'text-green-500'}`}>{item.status}</span>
                </div>
                <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );

  // 家属代办详情页面
  const renderFamilyDetailPage = () => {
    const data = familyDetailData[selectedDetailId] || familyDetailData['1'];

    return (
      <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="flex items-center px-4 py-3">
            <button onClick={() => setSubPage('family')} className="mr-4">
              <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
            </button>
            <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>代办详情</h1>
            <div className="w-8"></div>
          </div>
        </header>

        <main className="px-4 py-3">
          <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
            <h2 className={`font-semibold mb-4 ${isElderMode ? 'text-lg' : 'text-base'}`}>{data.type}</h2>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>提交日期</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.date}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>状态</span>
                <span className={`${isElderMode ? 'text-sm' : 'text-xs'} ${data.status === '处理中' ? 'text-blue-500' : 'text-green-500'}`}>{data.status}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>代办人</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.name}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>被代办人</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.patient}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>关系</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.relation}</span>
              </div>
              <div className="flex justify-between">
                <span className={`${isElderMode ? 'text-base' : 'text-sm'} text-gray-500`}>联系电话</span>
                <span className={`${isElderMode ? 'text-base' : 'text-sm'}`}>{data.phone}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                className="w-full bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-medium flex items-center justify-center"
                onClick={() => setSubPage('family')}
              >
                返回列表
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // 设置页面
  const renderSettingsPage = () => (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center px-4 py-3">
          <button onClick={() => setSubPage('main')} className="mr-4">
            <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
          </button>
          <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>设置</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="px-4 py-3">
        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>适老化模式</h3>
            <button
              onClick={toggleElderMode}
              className={`w-12 h-6 rounded-full flex items-center ${isElderMode ? 'bg-primary justify-end' : 'bg-gray-200 justify-start'}`}
            >
              <div className="w-4 h-4 bg-white rounded-full mx-1"></div>
            </button>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'} mb-3`}>关于</h3>
            <p className={`${isElderMode ? 'text-sm' : 'text-xs'} text-gray-500`}>延心平台 v1.0.0</p>
            <p className={`${isElderMode ? 'text-sm' : 'text-xs'} text-gray-500 mt-1`}>延庆区精神病医院</p>
          </div>
        </div>
      </main>
    </div>
  );

  if (subPage === 'appointments') return renderAppointmentsPage();
  if (subPage === 'appointment-detail') return renderAppointmentDetailPage();
  if (subPage === 'screenings') return renderScreeningsPage();
  if (subPage === 'screening-detail') return renderScreeningDetailPage();
  if (subPage === 'family') return renderFamilyPage();
  if (subPage === 'family-detail') return renderFamilyDetailPage();
  if (subPage === 'settings') return renderSettingsPage();
  return renderMainPage();
};

export default ServiceMy;

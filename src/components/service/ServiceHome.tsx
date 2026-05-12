import { Search, Heart, User, AlertCircle, Star, Briefcase } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { ServiceHomePageProps } from '../../data/service';
import {
  bannerData,
  identityEntries,
  coreFunctions,
  keyGroups,
  servicePackages,
  keyGroupColors,
  keyGroupIconColors,
} from '../../data/service';

const ServiceHome = ({
  isElderMode,
  setCurrentPage,
  toggleElderMode,
  isSearching,
  setIsSearching,
  searchText,
  setSearchText,
}: ServiceHomePageProps) => {
  const resolveIcon = (iconName: string, size: number) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComp = (Icons as any)[iconName];
    return IconComp ? <IconComp size={size} /> : null;
  };

  const handleIdentityClick = (identity: string) => {
    switch (identity) {
      case 'student':
        setCurrentPage('group-youth');
        break;
      case 'parent':
        setCurrentPage('group-family');
        break;
      case 'elderly':
        toggleElderMode();
        break;
      case 'family':
        setCurrentPage('group-high-risk');
        break;
      case 'help':
        setCurrentPage('quick-help');
        break;
      default:
        setCurrentPage('home');
    }
  };

  const handleFunctionClick = (func: string) => {
    setCurrentPage(func);
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
      {/* 顶部标题区 */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mr-3">
              <span className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'} text-teal-700`}>LOGO</span>
            </div>
            <div>
              <h1 className={`font-bold ${isElderMode ? 'text-lg' : 'text-base'}`}>心芽护航</h1>
              <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>服务对象端</p>
            </div>
          </div>
          <button
            onClick={() => setIsSearching(!isSearching)}
            className="p-2"
          >
            <Search size={isElderMode ? 24 : 20} />
          </button>
        </div>

        {/* 搜索框 */}
        {isSearching && (
          <div className="px-4 py-2 bg-white border-t">
            <div className="relative">
              <Search size={isElderMode ? 20 : 16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={isElderMode ? "搜索服务或资源" : "搜索服务、资源"}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className={`w-full pl-10 pr-20 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-600 ${isElderMode ? 'text-lg' : 'text-sm'}`}
              />
              <button
                onClick={() => {
                  setIsSearching(false);
                  setCurrentPage('search-result');
                }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-teal-600 text-white py-1 px-4 rounded-full font-medium"
              >
                搜索
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="px-4 py-3">
        {/* 轮播图 */}
        <div className="rounded-lg overflow-hidden mb-4">
          <div
            className="relative h-40 bg-gradient-to-r from-blue-100 to-purple-100 cursor-pointer"
            onClick={() => {
              if (bannerData[0].link === 'screening') {
                setCurrentPage('screening');
              } else if (bannerData[0].link === 'counseling') {
                setCurrentPage('appointment');
              } else if (bannerData[0].link === 'family') {
                setCurrentPage('group-family');
              }
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{bannerData[0].title}</h3>
              <p className="text-gray-600">关注心理健康，构建美好人生</p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/20 to-transparent p-3">
            </div>
          </div>
        </div>

        {/* 紧急帮助入口条 - 仅在普通模式下显示 */}
        {!isElderMode && (
          <div className="bg-red-50 rounded-lg p-3 mb-6 border border-red-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertCircle size={16} className="text-red-500 mr-2" />
                <h3 className="font-medium text-sm text-red-500">紧急帮助</h3>
              </div>
              <button
                className="bg-red-500 text-white py-1 px-3 rounded-full text-xs font-medium"
                onClick={() => setCurrentPage('help')}
              >
                一键求助
              </button>
            </div>
          </div>
        )}

        {/* 身份快捷入口 */}
        <div className="mb-6">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>身份快捷入口</h2>
          <div className="grid grid-cols-5 gap-2">
            {identityEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col items-center"
                onClick={() => handleIdentityClick(entry.id)}
              >
                <div className={`w-14 h-14 ${entry.color.split(' ')[0]} rounded-full flex items-center justify-center shadow-sm mb-1`}>
                  <div className={entry.color.split(' ')[1]}>{resolveIcon(entry.icon, 20)}</div>
                </div>
                <span className={`${isElderMode ? 'text-sm' : 'text-xs'} text-center`}>{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 核心功能入口 */}
        <div className="mb-6">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>核心服务</h2>
          <div className="grid grid-cols-3 gap-3">
            {coreFunctions.map((func) => {
              // 根据卡片颜色选择对应的图标颜色
              const iconColor = func.color.includes('teal') ? 'text-teal-500' :
                               func.color.includes('blue') ? 'text-blue-500' :
                               func.color.includes('orange') ? 'text-orange-500' :
                               func.color.includes('green') ? 'text-green-500' :
                               func.color.includes('purple') ? 'text-purple-500' :
                               func.color.includes('amber') ? 'text-amber-500' :
                               func.color.includes('indigo') ? 'text-indigo-500' :
                               func.color.includes('rose') ? 'text-rose-500' :
                               'text-slate-500';
              return (
                <div
                  key={func.id}
                  className={`${func.color} rounded-lg p-4 flex flex-col items-center cursor-pointer hover:shadow-sm transition-shadow`}
                  onClick={() => handleFunctionClick(func.id)}
                >
                  <div className={`w-12 h-12 bg-white/80 rounded-full flex items-center justify-center shadow-sm mb-3`}>
                    <div className={iconColor}>{resolveIcon(func.icon, 20)}</div>
                  </div>
                  <h3 className={`font-medium ${isElderMode ? 'text-sm' : 'text-xs'} text-center text-gray-800 mb-1`}>{func.name}</h3>
                  <p className={`${isElderMode ? 'text-xs' : 'text-[10px]'} text-center text-gray-500`}>{func.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 重点人群专区 */}
        <div className="mb-6">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>重点人群专区</h2>
          <div className="grid grid-cols-2 gap-3">
            {keyGroups.map((group) => {
              const icons: Record<string, React.ReactNode> = {
                youth: <Heart size={24} className={keyGroupIconColors[group.id as keyof typeof keyGroupIconColors] || 'text-gray-500'} />,
                family: <User size={24} className={keyGroupIconColors[group.id as keyof typeof keyGroupIconColors] || 'text-gray-500'} />,
                elderly: <User size={24} className={keyGroupIconColors[group.id as keyof typeof keyGroupIconColors] || 'text-gray-500'} />,
                'high-risk': <AlertCircle size={24} className={keyGroupIconColors[group.id as keyof typeof keyGroupIconColors] || 'text-gray-500'} />,
                professional: <Briefcase size={24} className={keyGroupIconColors[group.id as keyof typeof keyGroupIconColors] || 'text-gray-500'} />,
                special: <Star size={24} className={keyGroupIconColors[group.id as keyof typeof keyGroupIconColors] || 'text-gray-500'} />
              };
              return (
                <div
                  key={group.id}
                  className="rounded-lg overflow-hidden shadow-sm bg-white"
                  onClick={() => setCurrentPage(`group-${group.id}`)}
                >
                  <div className={`h-32 ${keyGroupColors[group.id as keyof typeof keyGroupColors] || 'bg-gray-100'} flex items-center justify-center`}>
                    <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center shadow-sm">
                      {icons[group.id as keyof typeof icons] || <User size={24} className="text-gray-500" />}
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{group.name}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 专题服务包 */}
        <div className="mb-6">
          <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>专题服务包</h2>
          <div className="grid grid-cols-2 gap-3">
            {servicePackages.map((pkg) => {
              // 根据卡片颜色选择对应的图标颜色
              const iconColor = pkg.color.includes('blue') ? 'text-blue-500' :
                               pkg.color.includes('green') ? 'text-green-500' :
                               pkg.color.includes('amber') ? 'text-amber-500' :
                               pkg.color.includes('purple') ? 'text-purple-500' :
                               'text-gray-500';
              return (
                <div
                  key={pkg.id}
                  className="bg-white rounded-lg p-3 shadow-sm flex items-center cursor-pointer"
                  onClick={() => {
                    if (pkg.id === 'sleep') {
                      setCurrentPage('science');
                    } else if (pkg.id === 'stress') {
                      setCurrentPage('screening');
                    } else if (pkg.id === 'emotion') {
                      setCurrentPage('screening');
                    } else if (pkg.id === 'communication') {
                      setCurrentPage('group-family');
                    }
                  }}
                >
                  <div className={`${pkg.color} p-2 rounded-full mr-3`}>
                    <div className={iconColor}>{resolveIcon(pkg.icon, 20)}</div>
                  </div>
                  <div>
                    <h3 className={`font-medium ${isElderMode ? 'text-sm' : 'text-xs'}`}>{pkg.name}</h3>
                    <p className={`text-gray-500 ${isElderMode ? 'text-xs' : 'text-[10px]'}`}>{pkg.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 适老化入口 */}
        <div className="mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm flex justify-between items-center">
            <div>
              <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>适老化模式</h3>
              <p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>
                {isElderMode ? '已开启，文字更大，操作更简单' : '开启后文字更大，操作更简单'}
              </p>
            </div>
            <button
              onClick={toggleElderMode}
              className={`w-12 h-6 rounded-full flex items-center ${isElderMode ? 'bg-primary justify-end' : 'bg-gray-200 justify-start'}`}
            >
              <div className="w-4 h-4 bg-white rounded-full mx-1"></div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ServiceHome;

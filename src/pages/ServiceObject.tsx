import { useState } from 'react';
import { ChevronRight, Phone, Calendar, User, AlertCircle, Heart, Clock, BookOpen, MessageSquare } from 'lucide-react';
import ServiceHome from '../components/service/ServiceHome';
import ServiceScreening from '../components/service/ServiceScreening';
import ServiceAppointment from '../components/service/ServiceAppointment';
import ServiceHelp from '../components/service/ServiceHelp';
import ServiceCheckIn from '../components/service/ServiceCheckIn';
import ServiceFamily from '../components/service/ServiceFamily';
import ServiceScience from '../components/service/ServiceScience';
import ServiceActivity from '../components/service/ServiceActivity';
import ServiceMy from '../components/service/ServiceMy';

type PageName = string;

interface GroupPageProps {
  isElderMode: boolean;
  setCurrentPage: (page: string) => void;
}

// ====== 6 group page components ======

const YouthGroupPage = ({ isElderMode, setCurrentPage }: GroupPageProps) => (
  <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center px-4 py-3">
        <button onClick={() => setCurrentPage('home')} className="mr-4">
          <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
        </button>
        <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>青少年支持</h1>
        <div className="w-8"></div>
      </div>
    </header>
    <main className="px-4 py-3">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4 mb-4">
        <h2 className={`font-bold mb-2 ${isElderMode ? 'text-lg' : 'text-base'}`}>学生心理困扰自测</h2>
        <p className={`${isElderMode ? 'text-sm' : 'text-xs'} mb-3 opacity-90`}>评估学业压力、情绪波动、人际关系、网络使用等</p>
        <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-medium" onClick={() => setCurrentPage('screening')}>立即开始自测</button>
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>常见困扰</h2>
      <div className="space-y-3 mb-6">
        {[
          { name: '考前焦虑', desc: '考试前紧张不安、失眠' },
          { name: '学习效率下降', desc: '注意力不集中、记忆力差' },
          { name: '同伴关系困扰', desc: '被孤立、校园人际压力' },
          { name: '亲子冲突', desc: '和父母沟通困难、矛盾多' },
          { name: '网络依赖预警', desc: '沉迷网络、影响生活学习' },
          { name: '情绪波动', desc: '时而低落、时而暴躁' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.name}</h3>
            <p className={`text-gray-500 ${isElderMode ? 'text-xs' : 'text-[10px]'}`}>{item.desc}</p>
          </div>
        ))}
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>需要帮助时</h2>
      <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
        <button className="w-full flex items-center justify-between p-3 bg-red-50 rounded-lg" onClick={() => setCurrentPage('help')}>
          <div className="flex items-center"><Phone size={20} className="text-red-500 mr-2" /><span className="font-medium">紧急求助热线</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg" onClick={() => setCurrentPage('appointment')}>
          <div className="flex items-center"><Calendar size={20} className="text-blue-500 mr-2" /><span className="font-medium">预约心理咨询</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-green-50 rounded-lg" onClick={() => setCurrentPage('family-proxy')}>
          <div className="flex items-center"><User size={20} className="text-green-500 mr-2" /><span className="font-medium">让家人知道/协助</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
      </div>
    </main>
  </div>
);

const FamilyGroupPage = ({ isElderMode, setCurrentPage }: GroupPageProps) => (
  <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center px-4 py-3">
        <button onClick={() => setCurrentPage('home')} className="mr-4">
          <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
        </button>
        <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>家庭/家长支持</h1>
        <div className="w-8"></div>
      </div>
    </header>
    <main className="px-4 py-3">
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4 mb-4">
        <h2 className={`font-bold mb-2 ${isElderMode ? 'text-lg' : 'text-base'}`}>家长压力与状态自测</h2>
        <p className={`${isElderMode ? 'text-sm' : 'text-xs'} mb-3 opacity-90`}>评估您的压力水平、亲子沟通状态、家庭氛围</p>
        <button className="w-full bg-white text-green-600 py-2 rounded-lg font-medium" onClick={() => setCurrentPage('screening')}>立即开始自测</button>
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>常见困扰</h2>
      <div className="space-y-3 mb-6">
        {[
          { name: '孩子不愿沟通', desc: '孩子沉默不语、拒绝交流' },
          { name: '行为变化注意', desc: '孩子作息紊乱、成绩下降' },
          { name: '考试压力支持', desc: '面对考试家长能做什么' },
          { name: '家庭冲突修复', desc: '冲突后如何与孩子和好' },
          { name: '学习监督与支持', desc: '如何帮助孩子提高学习效率' },
          { name: '网络使用管理', desc: '孩子沉迷网络怎么办' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.name}</h3>
            <p className={`text-gray-500 ${isElderMode ? 'text-xs' : 'text-[10px]'}`}>{item.desc}</p>
          </div>
        ))}
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>家长服务</h2>
      <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
        <button className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg" onClick={() => setCurrentPage('science')}>
          <div className="flex items-center"><Calendar size={20} className="text-blue-500 mr-2" /><span className="font-medium">亲职教育微课</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-green-50 rounded-lg" onClick={() => setCurrentPage('family-proxy')}>
          <div className="flex items-center"><User size={20} className="text-green-500 mr-2" /><span className="font-medium">家长辅导申请</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-purple-50 rounded-lg" onClick={() => setCurrentPage('family-proxy')}>
          <div className="flex items-center"><MessageSquare size={20} className="text-purple-500 mr-2" /><span className="font-medium">家属代办服务</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
      </div>
    </main>
  </div>
);

const ElderlyGroupPage = ({ isElderMode, setCurrentPage }: GroupPageProps) => (
  <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center px-4 py-3">
        <button onClick={() => setCurrentPage('home')} className="mr-4">
          <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
        </button>
        <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>老年关怀</h1>
        <div className="w-8"></div>
      </div>
    </header>
    <main className="px-4 py-3">
      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg p-4 mb-4">
        <h2 className={`font-bold mb-2 ${isElderMode ? 'text-lg' : 'text-base'}`}>需要帮助时</h2>
        <p className={`${isElderMode ? 'text-sm' : 'text-xs'} mb-3 opacity-90`}>如果感到不适或有紧急需要，请立即求助</p>
        <button className="w-full bg-white text-red-600 py-3 rounded-lg font-medium flex items-center justify-center" onClick={() => setCurrentPage('help')}>
          <Phone size={20} className="mr-2" />一键求助
        </button>
      </div>
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-4 mb-4">
        <h2 className={`font-bold mb-2 ${isElderMode ? 'text-lg' : 'text-base'}`}>老年情绪筛查</h2>
        <p className={`${isElderMode ? 'text-sm' : 'text-xs'} mb-3 opacity-90`}>评估情绪状态、睡眠质量、认知功能</p>
        <button className="w-full bg-white text-purple-600 py-2 rounded-lg font-medium" onClick={() => setCurrentPage('screening')}>立即开始筛查</button>
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>常见困扰</h2>
      <div className="space-y-3 mb-6">
        {[
          { name: '长期心情低落', desc: '孤独感、失落感怎么办' },
          { name: '睡眠问题', desc: '睡不好和情绪的关系' },
          { name: '独居关注', desc: '独居老人需要关注什么' },
          { name: '记忆力下降', desc: '这是正常的吗' },
          { name: '慢性病与情绪', desc: '身体不适影响心情' },
          { name: '家庭陪伴', desc: '如何与家人沟通' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.name}</h3>
            <p className={`text-gray-500 ${isElderMode ? 'text-xs' : 'text-[10px]'}`}>{item.desc}</p>
          </div>
        ))}
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>服务入口</h2>
      <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
        <button className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg" onClick={() => setCurrentPage('appointment')}>
          <div className="flex items-center"><Calendar size={20} className="text-blue-500 mr-2" /><span className="font-medium">门诊预约</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-purple-50 rounded-lg" onClick={() => setCurrentPage('family-proxy')}>
          <div className="flex items-center"><User size={20} className="text-purple-500 mr-2" /><span className="font-medium">家属代办</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-yellow-50 rounded-lg" onClick={() => setCurrentPage('followup')}>
          <div className="flex items-center"><Clock size={20} className="text-yellow-500 mr-2" /><span className="font-medium">复诊提醒</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
      </div>
    </main>
  </div>
);

const HighRiskGroupPage = ({ isElderMode, setCurrentPage }: GroupPageProps) => (
  <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center px-4 py-3">
        <button onClick={() => setCurrentPage('home')} className="mr-4">
          <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
        </button>
        <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>家属支持</h1>
        <div className="w-8"></div>
      </div>
    </header>
    <main className="px-4 py-3">
      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg p-4 mb-4">
        <h2 className={`font-bold mb-2 ${isElderMode ? 'text-lg' : 'text-base'}`}>紧急情况</h2>
        <p className={`${isElderMode ? 'text-sm' : 'text-xs'} mb-3 opacity-90`}>如果您的家人正在经历心理危机，请立即求助</p>
        <button className="w-full bg-white text-red-600 py-3 rounded-lg font-medium flex items-center justify-center" onClick={() => setCurrentPage('help')}>
          <Phone size={20} className="mr-2" />紧急求助热线
        </button>
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>家属常见问题</h2>
      <div className="space-y-3 mb-6">
        {[
          { name: '帮家人预约', desc: '如何帮家人预约门诊' },
          { name: '帮家人补充信息', desc: '如何完善家人的健康档案' },
          { name: '如何与家人沟通', desc: '和情绪低落的家人沟通技巧' },
          { name: '复诊前准备', desc: '陪家人复诊需要注意什么' },
          { name: '随访配合', desc: '如何配合医院的随访工作' },
          { name: '危机信号识别', desc: '哪些表现需要警惕' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-lg p-3 shadow-sm">
            <h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.name}</h3>
            <p className={`text-gray-500 ${isElderMode ? 'text-xs' : 'text-[10px]'}`}>{item.desc}</p>
          </div>
        ))}
      </div>
      <h2 className={`font-semibold mb-3 ${isElderMode ? 'text-lg' : 'text-base'}`}>服务入口</h2>
      <div className="bg-white rounded-lg p-4 shadow-sm space-y-3">
        <button className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg" onClick={() => setCurrentPage('family-proxy')}>
          <div className="flex items-center"><Calendar size={20} className="text-blue-500 mr-2" /><span className="font-medium">家属代办</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-green-50 rounded-lg" onClick={() => setCurrentPage('followup')}>
          <div className="flex items-center"><Clock size={20} className="text-green-500 mr-2" /><span className="font-medium">随访配合</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-purple-50 rounded-lg" onClick={() => setCurrentPage('my')}>
          <div className="flex items-center"><User size={20} className="text-purple-500 mr-2" /><span className="font-medium">服务进度查询</span></div>
          <ChevronRight size={16} className="text-gray-400" />
        </button>
      </div>
    </main>
  </div>
);

const ProfessionalGroupPage = ({ isElderMode, setCurrentPage }: GroupPageProps) => (
  <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center px-4 py-3">
        <button onClick={() => setCurrentPage('home')} className="mr-4">
          <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
        </button>
        <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>职业压力支持</h1>
        <div className="w-8"></div>
      </div>
    </header>
    <main className="px-4 py-3">
      <div className="bg-blue-50 rounded-lg p-4 mb-4 border border-blue-200">
        <div className="flex items-center mb-3">
          <AlertCircle size={isElderMode ? 24 : 20} className="text-blue-500 mr-2" />
          <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'} text-blue-500`}>风险提示</h2>
        </div>
        <p className={`text-gray-600 ${isElderMode ? 'text-base' : 'text-sm'}`}>长期高负荷、强责任、强情绪劳动的职业人群容易出现职业倦怠、情绪耗竭等问题，需要及时关注和调节。</p>
      </div>
      <div className="space-y-4">
        {[
          { label: '压力识别', desc: '评估职业压力水平', color: 'red', action: 'screening' },
          { label: '睡眠支持', desc: '改善睡眠质量', color: 'blue', action: 'science' },
          { label: '情绪调节', desc: '缓解工作压力', color: 'green', action: 'science' },
          { label: '倦怠预警', desc: '识别职业倦怠信号', color: 'yellow', action: 'science' },
          { label: '快速求助路径', desc: '获取专业支持', color: 'orange', action: 'help' },
          { label: '碎片化微课程', desc: '学习压力管理技巧', color: 'purple', action: 'science' }
        ].map((item, i) => (
          <button key={i} className="w-full bg-white rounded-lg p-4 shadow-sm flex items-center justify-between" onClick={() => setCurrentPage(item.action)}>
            <div className="flex items-center">
              <div className={`w-10 h-10 bg-${item.color === 'yellow' ? 'yellow' : item.color}-100 rounded-full flex items-center justify-center mr-3`}>
                {item.color === 'red' ? <Heart size={isElderMode ? 20 : 16} className="text-red-500" /> :
                 item.color === 'orange' ? <Phone size={isElderMode ? 20 : 16} className="text-orange-500" /> :
                 item.color === 'yellow' ? <AlertCircle size={isElderMode ? 20 : 16} className="text-yellow-500" /> :
                 item.color === 'purple' ? <BookOpen size={isElderMode ? 20 : 16} className="text-purple-500" /> :
                 <Clock size={isElderMode ? 20 : 16} className={`text-${item.color}-500`} />}
              </div>
              <div><h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.label}</h3><p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{item.desc}</p></div>
            </div>
            <ChevronRight size={isElderMode ? 20 : 16} />
          </button>
        ))}
      </div>
    </main>
  </div>
);

const SpecialGroupPage = ({ isElderMode, setCurrentPage }: GroupPageProps) => (
  <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="flex items-center px-4 py-3">
        <button onClick={() => setCurrentPage('home')} className="mr-4">
          <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
        </button>
        <h1 className={`font-bold flex-1 text-center ${isElderMode ? 'text-xl' : 'text-lg'}`}>特殊支持</h1>
        <div className="w-8"></div>
      </div>
    </header>
    <main className="px-4 py-3">
      <div className="bg-indigo-50 rounded-lg p-4 mb-4 border border-indigo-200">
        <div className="flex items-center mb-3">
          <Heart size={isElderMode ? 24 : 20} className="text-indigo-500 mr-2" />
          <h2 className={`font-semibold ${isElderMode ? 'text-lg' : 'text-base'} text-indigo-500`}>特殊关怀说明</h2>
        </div>
        <p className={`text-gray-600 ${isElderMode ? 'text-base' : 'text-sm'}`}>针对处于特殊脆弱状态的人群（如创伤后、重大丧失后、长期照护者等），提供针对性心理支持和资源对接。</p>
      </div>
      <div className="space-y-4">
        {[
          { label: '心理危机干预', desc: '紧急心理援助', color: 'red', icon: AlertCircle },
          { label: '长期照护支持', desc: '照护者心理支持', color: 'blue', icon: User },
          { label: '创伤后支持', desc: '创伤后心理康复', color: 'purple', icon: Heart },
          { label: '重大丧失支持', desc: '哀伤辅导与支持', color: 'indigo', icon: Heart },
          { label: '资源对接', desc: '社会资源与福利', color: 'green', icon: Calendar },
          { label: '自助工具', desc: '自我调节工具', color: 'orange', icon: BookOpen }
        ].map((item, i) => (
          <div key={i} className="w-full bg-white rounded-lg p-4 shadow-sm flex items-center justify-between cursor-pointer" onClick={() => setCurrentPage('science')}>
            <div className="flex items-center">
              <div className={`w-10 h-10 bg-${item.color}-100 rounded-full flex items-center justify-center mr-3`}>
                <item.icon size={isElderMode ? 20 : 16} className={`text-${item.color}-500`} />
              </div>
              <div><h3 className={`font-medium ${isElderMode ? 'text-base' : 'text-sm'}`}>{item.label}</h3><p className={`text-gray-500 ${isElderMode ? 'text-sm' : 'text-xs'}`}>{item.desc}</p></div>
            </div>
            <ChevronRight size={isElderMode ? 20 : 16} />
          </div>
        ))}
      </div>
    </main>
  </div>
);

// ====== Main ServiceObject shell ======

const ServiceObject = () => {
  const [currentPage, setCurrentPage] = useState<PageName>('home');
  const [isElderMode, setIsElderMode] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchText, setSearchText] = useState('');

  const toggleElderMode = () => setIsElderMode(!isElderMode);

  const isPage = (prefix: string) => currentPage === prefix || currentPage.startsWith(prefix + '-');

  return (
    <>
      {currentPage === 'home' && (
        <ServiceHome
          isElderMode={isElderMode}
          setCurrentPage={setCurrentPage}
          toggleElderMode={toggleElderMode}
          isSearching={isSearching}
          setIsSearching={setIsSearching}
          searchText={searchText}
          setSearchText={setSearchText}
        />
      )}
      {isPage('screening') && (
        <ServiceScreening isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('appointment') && (
        <ServiceAppointment isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('help') && (
        <ServiceHelp isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('checkin') && (
        <ServiceCheckIn isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('family') && (
        <ServiceFamily isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('science') && (
        <ServiceScience isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('activity') && (
        <ServiceActivity isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('my') && (
        <ServiceMy isElderMode={isElderMode} setCurrentPage={setCurrentPage} toggleElderMode={toggleElderMode} />
      )}
      {isPage('group-youth') && <YouthGroupPage isElderMode={isElderMode} setCurrentPage={setCurrentPage} />}
      {isPage('group-family') && <FamilyGroupPage isElderMode={isElderMode} setCurrentPage={setCurrentPage} />}
      {isPage('group-elderly') && <ElderlyGroupPage isElderMode={isElderMode} setCurrentPage={setCurrentPage} />}
      {isPage('group-high-risk') && <HighRiskGroupPage isElderMode={isElderMode} setCurrentPage={setCurrentPage} />}
      {isPage('group-professional') && <ProfessionalGroupPage isElderMode={isElderMode} setCurrentPage={setCurrentPage} />}
      {isPage('group-special') && <SpecialGroupPage isElderMode={isElderMode} setCurrentPage={setCurrentPage} />}
      {currentPage === 'search-result' && (
        <div className={`min-h-screen bg-gray-50 ${isElderMode ? 'text-xl' : 'text-base'}`}>
          <header className="bg-white shadow-sm sticky top-0 z-10">
            <div className="flex items-center px-4 py-3">
              <button onClick={() => setCurrentPage('home')} className="mr-4">
                <ChevronRight size={isElderMode ? 24 : 20} className="transform rotate-180" />
              </button>
              <h1 className={`font-bold flex-1 ${isElderMode ? 'text-xl' : 'text-lg'}`}>搜索结果</h1>
              <div className="w-8"></div>
            </div>
          </header>
          <main className="px-4 py-3">
            <p className="text-center text-gray-500 py-8">搜索功能建设中，请稍后再试</p>
          </main>
        </div>
      )}
    </>
  );
};

export default ServiceObject;

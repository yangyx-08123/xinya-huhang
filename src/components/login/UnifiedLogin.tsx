import { useState } from 'react';
import { Eye, EyeOff, Phone, MessageSquare } from 'lucide-react';

interface LoginConfig {
  role: 'doctor' | 'grassroots' | 'university' | 'service' | 'school' | 'hospital' | 'community';
  gradient: string;
  brandTitle: string;
  brandSubtitle: string;
  features: string[];
  portLabel: string;
  portDescription: string;
  accentColor: string;
  accentLight: string;
  focusRing: string;
}

const loginConfigs: Record<string, LoginConfig> = {
  doctor: {
    role: 'doctor',
    gradient: 'from-teal-500 to-blue-600',
    brandTitle: '专业协同，精准服务',
    brandSubtitle: '面向区域精神心理健康服务的统一管理与协同平台',
    features: ['专业支持', '数据分析', '守护感'],
    portLabel: '医生管理端',
    portDescription: '进入医生管理端，开展专业服务与协同管理',
    accentColor: 'bg-teal-500',
    accentLight: 'bg-teal-500',
    focusRing: 'focus:ring-primary',
  },
  grassroots: {
    role: 'grassroots',
    gradient: 'from-blue-400 to-green-500',
    brandTitle: '基层联动，高效协同',
    brandSubtitle: '服务社区、乡镇与网格场景的心理健康协同工作平台',
    features: ['社区服务', '网格协同', '任务闭环'],
    portLabel: '基层协同端',
    portDescription: '进入基层协同端，开展社区与乡镇协同工作',
    accentColor: 'bg-blue-500',
    accentLight: 'bg-blue-500',
    focusRing: 'focus:ring-blue-500',
  },
  university: {
    role: 'university',
    gradient: 'from-blue-300 to-cyan-400',
    brandTitle: '青春同行，协力护心',
    brandSubtitle: '高校心理志愿服务与专业陪伴支持平台',
    features: ['心理志愿服务', '专业教师指导', '科普活动', '辅助支持'],
    portLabel: '高校端',
    portDescription: '进入高校端，参与心理志愿服务与专业陪伴支持',
    accentColor: 'bg-cyan-500',
    accentLight: 'bg-cyan-500',
    focusRing: 'focus:ring-cyan-500',
  },
  service: {
    role: 'service',
    gradient: '',
    brandTitle: '',
    brandSubtitle: '',
    features: [],
    portLabel: '服务对象端',
    portDescription: '',
    accentColor: 'bg-primary',
    accentLight: 'bg-primary/90',
    focusRing: 'focus:ring-primary',
  },
  school: {
    role: 'school',
    gradient: 'from-blue-500 to-indigo-600',
    brandTitle: '智慧校园，用心守护',
    brandSubtitle: '面向学校的心理健康数字化管理与协同平台',
    features: ['标准化上报', '一人一档', '风险分级', 'AI辅助'],
    portLabel: '学校端',
    portDescription: '进入学校端，开展学生心理健康管理与协同服务',
    accentColor: 'bg-blue-600',
    accentLight: 'bg-blue-500',
    focusRing: 'focus:ring-blue-500',
  },
  hospital: {
    role: 'hospital',
    gradient: 'from-teal-500 to-green-600',
    brandTitle: '专业协同，规范转介',
    brandSubtitle: '面向合作医院的专业转介与危机协同工作平台',
    features: ['专业转介', '个案会商', '危机协同', '规范授权'],
    portLabel: '医院端',
    portDescription: '进入医院端，开展专业转介与协同服务',
    accentColor: 'bg-teal-600',
    accentLight: 'bg-teal-500',
    focusRing: 'focus:ring-teal-500',
  },
  community: {
    role: 'community',
    gradient: 'from-green-500 to-emerald-600',
    brandTitle: '属地支持，家庭连接',
    brandSubtitle: '面向社区的心理健康属地跟进与家庭资源链接平台',
    features: ['属地跟进', '家庭联系', '社区资源', '持续随访'],
    portLabel: '社区端',
    portDescription: '进入社区端，开展属地跟进与家庭支持服务',
    accentColor: 'bg-green-600',
    accentLight: 'bg-green-500',
    focusRing: 'focus:ring-green-500',
  },
};

function UnifiedLogin({ role, onLogin, availableRoles, onRoleChange }: {
  role: string;
  onLogin: () => void;
  availableRoles?: string[];
  onRoleChange?: (role: string) => void;
}) {
  const config = loginConfigs[role] || loginConfigs.school;
  const [isPasswordLogin, setIsPasswordLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '', verificationCode: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  if (role === 'service') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="text-center mb-8">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-primary/10 border border-primary/30 rounded-md flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-xl">心芽</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">心芽护航</h1>
            <p className="text-lg text-gray-600">心芽护航</p>
          </div>
        </div>

        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">服务对象端登录</h2>

          <div className="flex mb-6 rounded-lg overflow-hidden border border-gray-200">
            <button
              className={`flex-1 py-2 ${isPasswordLogin ? 'bg-primary text-white' : 'bg-white text-gray-600'}`}
              onClick={() => setIsPasswordLogin(true)}
            >
              账号密码登录
            </button>
            <button
              className={`flex-1 py-2 ${!isPasswordLogin ? 'bg-primary text-white' : 'bg-white text-gray-600'}`}
              onClick={() => setIsPasswordLogin(false)}
            >
              验证码登录
            </button>
          </div>

          {isPasswordLogin ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">账号</label>
                <input
                  type="text" name="username" placeholder="请输入账号"
                  value={formData.username} onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'} name="password" placeholder="请输入密码"
                    value={formData.password} onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-400">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="text-primary" />
                  <span className="text-sm text-gray-600">记住登录状态</span>
                </label>
                <a href="#" className="text-sm text-primary hover:underline">忘记密码？</a>
              </div>
              <button onClick={handleSubmit} className="w-full py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition-colors">
                登录
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">手机号</label>
                <div className="relative">
                  <input type="text" placeholder="请输入手机号" className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                  <Phone size={18} className="absolute left-3 top-2.5 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">验证码</label>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <input type="text" placeholder="请输入验证码" className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
                    <MessageSquare size={18} className="absolute left-3 top-2.5 text-gray-400" />
                  </div>
                  <button type="button" className="px-4 py-2 bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors">获取验证码</button>
                </div>
              </div>
              <button onClick={handleSubmit} className="w-full py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition-colors">
                登录
              </button>
            </div>
          )}

          <div className="relative flex items-center justify-center my-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">其他登录方式</span></div>
          </div>
          <div className="flex space-x-4 justify-center">
            <button type="button" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors">微信登录</button>
            <button type="button" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">支付宝登录</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-6xl flex rounded-lg overflow-hidden shadow-2xl">
        <div className={`w-1/2 bg-gradient-to-br ${config.gradient} p-12 flex flex-col justify-center`}>
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-12 w-12 bg-white/20 rounded-md flex items-center justify-center">
              <span className="text-white font-bold">心芽</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">心芽护航</h1>
              <p className="text-white/80">{config.portLabel}</p>
            </div>
          </div>
          <div className="text-white space-y-4">
            <h2 className="text-3xl font-bold">{config.brandTitle}</h2>
            <p className="text-white/80 text-lg">{config.brandSubtitle}</p>
            <div className="mt-12 space-y-2">
              {config.features.map((f) => (
                <p key={f} className="text-white/60">{f}</p>
              ))}
            </div>
          </div>
          <div className="mt-auto pt-8">
            <p className="text-white/60 text-sm">心芽护航项目团队</p>
          </div>
        </div>

        <div className="w-1/2 bg-white p-12 flex flex-col justify-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">欢迎登录</h2>
              <p className="text-gray-600">{config.portDescription}</p>
            </div>

            {availableRoles && availableRoles.length > 1 && onRoleChange && (
              <div className="flex rounded-lg overflow-hidden border border-gray-200">
                {availableRoles.map((r) => {
                  const rConfig = loginConfigs[r];
                  const isActive = role === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      className={`flex-1 py-2 text-sm font-medium transition-colors ${
                        isActive ? `${rConfig.accentColor} text-white` : 'bg-white text-gray-600 hover:bg-gray-50'
                      }`}
                      onClick={() => onRoleChange(r)}
                    >
                      {rConfig.portLabel}
                    </button>
                  );
                })}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex space-x-2 mb-4">
                <button
                  type="button"
                  className={`flex-1 py-2 rounded-md ${isPasswordLogin ? `${config.accentColor} text-white` : 'bg-gray-200 text-gray-700'}`}
                  onClick={() => setIsPasswordLogin(true)}
                >
                  账号密码登录
                </button>
                <button
                  type="button"
                  className={`flex-1 py-2 rounded-md ${!isPasswordLogin ? `${config.accentColor} text-white` : 'bg-gray-200 text-gray-700'}`}
                  onClick={() => setIsPasswordLogin(false)}
                >
                  验证码登录
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">账号</label>
                <input
                  type="text" name="username" value={formData.username} onChange={handleInputChange}
                  className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 ${config.focusRing}`}
                  placeholder="请输入账号"
                />
              </div>

              {isPasswordLogin ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
                  <input
                    type="password" name="password" value={formData.password} onChange={handleInputChange}
                    className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 ${config.focusRing}`}
                    placeholder="请输入密码"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">验证码</label>
                  <div className="flex space-x-2">
                    <input
                      type="text" name="verificationCode" value={formData.verificationCode} onChange={handleInputChange}
                      className={`flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 ${config.focusRing}`}
                      placeholder="请输入验证码"
                    />
                    <button type="button" className="px-4 py-2 bg-gray-200 rounded-md text-gray-700">获取验证码</button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input type="checkbox" id="remember" className="mr-2" />
                  <label htmlFor="remember" className="text-sm text-gray-600">记住登录状态</label>
                </div>
                <a href="#" className="text-sm hover:underline text-primary">
                  忘记密码？
                </a>
              </div>

              <button
                type="submit"
                className={`w-full py-3 ${config.accentColor} text-white rounded-md font-medium hover:opacity-90 transition-colors`}
              >
                登录
              </button>

              <div className="relative flex items-center justify-center my-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
                <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">其他登录方式</span></div>
              </div>
              <div className="flex space-x-4 justify-center">
                <button type="button" className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors">微信登录</button>
                <button type="button" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">支付宝登录</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UnifiedLogin;

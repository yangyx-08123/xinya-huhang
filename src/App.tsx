import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore } from './store/auth';
import UnifiedLogin from './components/login/UnifiedLogin';
import SchoolManagement from './pages/SchoolManagement';
import HospitalManagement from './pages/HospitalManagement';
import CommunityService from './pages/CommunityService';
import UniversityService from './pages/UniversityService';
import ServiceObject from './pages/ServiceObject';

const allPortRoles = ['school', 'hospital', 'community', 'university'];

function LoginPage({ initialRole = 'school' }: { initialRole?: string }) {
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const navigate = useNavigate();

  const handleLogin = () => {
    useAuthStore.getState().login(selectedRole);
    const routeMap: Record<string, string> = {
      school: '/school', hospital: '/hospital', community: '/community', university: '/university',
    };
    navigate(routeMap[selectedRole] || '/school');
  };

  const handleRoleChange = (newRole: string) => {
    setSelectedRole(newRole);
    navigate(`/login/${newRole}`, { replace: true });
  };

  return (
    <UnifiedLogin
      role={selectedRole}
      onLogin={handleLogin}
      availableRoles={allPortRoles}
      onRoleChange={handleRoleChange}
    />
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <main className="flex-1 flex">
        {children}
      </main>
      <footer className="bg-white shadow-inner py-3 flex-shrink-0">
        <div className="text-center text-gray-500 text-sm">
          <p>© 2026 心芽护航项目团队. 保留所有权利.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  const { isLoggedIn } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (role: string) => {
    useAuthStore.getState().login(role);
    const routeMap: Record<string, string> = {
      school: '/school',
      hospital: '/hospital',
      community: '/community',
      university: '/university',
      service: '/service',
    };
    navigate(routeMap[role] || '/school');
  };

  return (
    <Routes>
      {/* 登录页 — 主入口带角色切换 */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/login/school" element={<LoginPage initialRole="school" />} />
      <Route path="/login/hospital" element={<LoginPage initialRole="hospital" />} />
      <Route path="/login/community" element={<LoginPage initialRole="community" />} />
      <Route path="/login/university" element={<LoginPage initialRole="university" />} />
      <Route path="/login/service" element={<UnifiedLogin role="service" onLogin={() => handleLogin('service')} />} />

      {/* 学校端 */}
      <Route path="/school" element={
        isLoggedIn ? <AppLayout><SchoolManagement /></AppLayout> : <Navigate to="/login/school" />
      } />
      <Route path="/school/:role" element={
        isLoggedIn ? <AppLayout><SchoolManagement /></AppLayout> : <Navigate to="/login/school" />
      } />

      {/* 医院端 */}
      <Route path="/hospital" element={
        isLoggedIn ? <AppLayout><HospitalManagement /></AppLayout> : <Navigate to="/login/hospital" />
      } />

      {/* 社区端 */}
      <Route path="/community" element={
        isLoggedIn ? <AppLayout><CommunityService /></AppLayout> : <Navigate to="/login/community" />
      } />

      {/* 高校端 */}
      <Route path="/university" element={
        isLoggedIn ? <AppLayout><UniversityService /></AppLayout> : <Navigate to="/login/university" />
      } />

      {/* 服务对象端 — 独立布局 */}
      <Route path="/service" element={
        isLoggedIn ? <ServiceObject /> : <Navigate to="/login/service" />
      } />

      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;

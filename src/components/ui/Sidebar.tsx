import { LogOut } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { SidebarMenuItem } from '../../types';

interface SidebarProps {
  items: SidebarMenuItem[];
  activeTab: string;
  onTabChange: (key: string) => void;
  portLabel: string;
  onLogout?: () => void;
}

const Sidebar = ({ items, activeTab, onTabChange, portLabel, onLogout }: SidebarProps) => {
  const getIcon = (iconName: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent size={18} /> : null;
  };

  return (
    <aside className="w-60 bg-white shadow-md flex flex-col h-screen sticky top-0">
      <div className="p-4 border-b flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-primary font-bold text-sm">心芽</span>
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-gray-800 truncate">心芽护航</h2>
            <p className="text-xs text-gray-500 truncate">{portLabel}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.key}>
              <button
                className={`w-full flex items-center space-x-3 p-3 rounded-md ${
                  activeTab === item.key
                    ? 'bg-primary bg-opacity-10 text-primary'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => onTabChange(item.key)}
              >
                {getIcon(item.icon)}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t">
        <button
          className="w-full flex items-center space-x-3 p-3 rounded-md text-gray-700 hover:bg-gray-100"
          onClick={onLogout}
        >
          <LogOut size={20} />
          <span>退出登录</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

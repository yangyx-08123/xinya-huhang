import { Search } from 'lucide-react';

interface HeaderProps {
  title: string;
  userName?: string;
  extra?: React.ReactNode;
}

const Header = ({ title, userName = '张医生', extra }: HeaderProps) => (
  <div className="bg-white shadow-sm p-4 flex justify-between items-center">
    <h3 className="text-lg font-medium text-gray-800">{title}</h3>
    <div className="flex items-center space-x-4">
      {extra}
      <div className="relative">
        <input
          type="text"
          placeholder="搜索居民、任务..."
          className="pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-gray-600">{userName}</span>
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white font-medium">{userName.charAt(0)}</span>
        </div>
      </div>
    </div>
  </div>
);

export default Header;

import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="bg-dark-800/95 backdrop-blur-xl border-b border-dark-700/50 px-4 py-4 lg:px-6">
      <div className="flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-dark-700/50 transition-colors"
          >
            <Menu className="h-5 w-5 text-dark-400" />
          </button>
          
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-400" />
              <input
                type="text"
                placeholder="グループやイベントを検索..."
                className="pl-10 pr-4 py-2 w-80 bg-dark-700/50 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-dark-700/50 transition-colors">
            <Bell className="h-5 w-5 text-dark-400" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* User avatar */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-secondary-400 to-secondary-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-sm font-semibold">田</span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-white">田中 太郎</p>
              <p className="text-xs text-dark-400">管理者</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
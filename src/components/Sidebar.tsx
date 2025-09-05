import React from 'react';
import { Home, Calendar, MessageSquare, Users, Bell, User, Menu, X } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const navItems = [
    { id: 'dashboard', name: 'ダッシュボード', icon: Home },
    { id: 'schedule', name: 'スケジュール', icon: Calendar },
    { id: 'feed', name: 'フィード', icon: Bell },
    { id: 'messages', name: 'メッセージ', icon: MessageSquare },
    { id: 'groups', name: 'グループ', icon: Users },
    { id: 'profile', name: 'プロフィール', icon: User },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-30
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
        transition-transform duration-300 ease-in-out
        w-64 bg-dark-800/95 backdrop-blur-xl border-r border-dark-700/50 flex flex-col
      `}>
        {/* Header */}
        <div className="p-6 border-b border-dark-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">SH</span>
              </div>
              <h1 className="text-xl font-bold text-white">Smart Hub</h1>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-dark-700/50 transition-colors"
            >
              <X className="h-5 w-5 text-dark-400" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left
                  transition-all duration-200 ease-in-out
                  ${isActive 
                    ? 'bg-gradient-to-r from-primary-500/20 to-secondary-500/20 text-primary-400 shadow-sm border-l-4 border-primary-500' 
                    : 'text-dark-400 hover:bg-dark-700/50 hover:text-white'
                  }
                `}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-primary-400' : 'text-dark-500'}`} />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700/50">
          <div className="text-xs text-dark-500 text-center">
            Smart Hub v1.0
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
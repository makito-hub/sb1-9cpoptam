import React, { useState } from 'react';
import { Users, Plus, Settings, Search, Calendar, MessageSquare, Crown, UserPlus } from 'lucide-react';

const Groups: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const groups = [
    {
      id: 1,
      name: 'サッカー部A',
      description: '高校サッカー部の活動グループです。練習や試合の情報を共有します。',
      members: 25,
      role: 'admin',
      avatar: 'サ',
      lastActivity: '2時間前',
      upcomingEvents: 3,
      unreadMessages: 5,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: '配車グループ',
      description: '遠征時の配車調整を行うグループです。',
      members: 8,
      role: 'member',
      avatar: '配',
      lastActivity: '昨日',
      upcomingEvents: 1,
      unreadMessages: 1,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'バレー部B',
      description: 'バレーボール部の保護者会グループです。',
      members: 15,
      role: 'member',
      avatar: 'バ',
      lastActivity: '3日前',
      upcomingEvents: 2,
      unreadMessages: 0,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const getRoleName = (role: string) => {
    switch (role) {
      case 'admin':
        return '管理者';
      case 'moderator':
        return 'モデレーター';
      case 'member':
        return 'メンバー';
      default:
        return 'メンバー';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-700';
      case 'moderator':
        return 'bg-orange-100 text-orange-700';
      case 'member':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">グループ管理</h1>
          <p className="text-gray-600 mt-1">参加しているグループの管理と新規作成</p>
        </div>
        
        <button 
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>グループ作成</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="グループを検索..."
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {groups.map((group) => (
          <div key={group.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            {/* Group Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${group.color} rounded-xl flex items-center justify-center`}>
                  <span className="text-white font-bold text-lg">{group.avatar}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{group.name}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(group.role)}`}>
                      {group.role === 'admin' && <Crown className="h-3 w-3 inline mr-1" />}
                      {getRoleName(group.role)}
                    </span>
                  </div>
                </div>
              </div>
              
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* Group Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{group.description}</p>

            {/* Group Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Users className="h-4 w-4 text-gray-400" />
                </div>
                <p className="text-lg font-semibold text-gray-900">{group.members}</p>
                <p className="text-xs text-gray-500">メンバー</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <Calendar className="h-4 w-4 text-gray-400" />
                </div>
                <p className="text-lg font-semibold text-gray-900">{group.upcomingEvents}</p>
                <p className="text-xs text-gray-500">予定</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <MessageSquare className="h-4 w-4 text-gray-400" />
                  {group.unreadMessages > 0 && (
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </div>
                <p className="text-lg font-semibold text-gray-900">{group.unreadMessages}</p>
                <p className="text-xs text-gray-500">未読</p>
              </div>
            </div>

            {/* Last Activity */}
            <div className="text-center mb-4">
              <p className="text-xs text-gray-500">最終更新: {group.lastActivity}</p>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                開く
              </button>
              {group.role === 'admin' && (
                <button className="px-3 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <UserPlus className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Join Group Card */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-dashed border-gray-300 p-6 flex items-center justify-center hover:border-gray-400 transition-colors">
          <div className="text-center">
            <UserPlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">グループに参加</h3>
            <p className="text-gray-600 text-sm mb-4">招待コードでグループに参加できます</p>
            <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
              招待コードで参加
            </button>
          </div>
        </div>
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">新しいグループを作成</h2>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">グループ名</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="例：サッカー部A"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">カテゴリ</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>スポーツ</option>
                    <option>趣味・サークル</option>
                    <option>学校・教育</option>
                    <option>仕事・プロジェクト</option>
                    <option>その他</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">説明</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="グループの目的や活動内容を入力..."
                ></textarea>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">公開設定</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>公開（誰でも参加可能）</option>
                    <option>招待制（招待された人のみ）</option>
                    <option>非公開（承認制）</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">最大メンバー数</label>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="50"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">機能設定</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                    <span className="text-sm text-gray-700">スケジュール管理</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                    <span className="text-sm text-gray-700">メッセージ機能</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm text-gray-700">配車管理</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm text-gray-700">会費管理</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                作成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Groups;
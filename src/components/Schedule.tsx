import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Plus, Filter, Search } from 'lucide-react';

const Schedule: React.FC = () => {
  const [view, setView] = useState<'month' | 'week' | 'list'>('list');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const events = [
    {
      id: 1,
      title: '練習試合 vs B高校',
      date: '2025年1月18日',
      time: '14:00-17:00',
      location: '市民体育館',
      group: 'サッカー部A',
      participants: 15,
      maxParticipants: 20,
      status: 'confirmed',
      type: 'game',
      needsTransport: true
    },
    {
      id: 2,
      title: '定期練習',
      date: '2025年1月20日',
      time: '19:00-21:00',
      location: 'グラウンドA',
      group: 'サッカー部A',
      participants: 22,
      maxParticipants: 25,
      status: 'confirmed',
      type: 'practice',
      needsTransport: false
    },
    {
      id: 3,
      title: '合同練習会',
      date: '2025年1月25日',
      time: '10:00-12:00',
      location: '総合体育館',
      group: 'サッカー部A',
      participants: 8,
      maxParticipants: 15,
      status: 'pending',
      type: 'training',
      needsTransport: true
    },
    {
      id: 4,
      title: 'チーム会食',
      date: '2025年1月28日',
      time: '18:00-20:00',
      location: 'レストラン花心',
      group: 'サッカー部A',
      participants: 12,
      maxParticipants: 20,
      status: 'confirmed',
      type: 'social',
      needsTransport: false
    }
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'game': return 'bg-red-100 text-red-700 border-red-200';
      case 'practice': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'training': return 'bg-green-100 text-green-700 border-green-200';
      case 'social': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getEventTypeName = (type: string) => {
    switch (type) {
      case 'game': return '試合';
      case 'practice': return '練習';
      case 'training': return '合同練習';
      case 'social': return '懇親会';
      default: return 'イベント';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">スケジュール</h1>
          <p className="text-dark-300 mt-1">チームのイベントとスケジュールを管理</p>
        </div>
        
        <button 
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg"
        >
          <Plus className="h-5 w-5" />
          <span>イベント作成</span>
        </button>
      </div>

      {/* Controls */}
      <div className="bg-dark-800/50 backdrop-blur-xl rounded-xl border border-dark-700/50 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-400" />
            <input
              type="text"
              placeholder="イベントを検索..."
              className="pl-10 pr-4 py-2 w-full bg-dark-700/50 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>

          <div className="flex items-center space-x-4">
            {/* Filter */}
            <button className="flex items-center space-x-2 px-4 py-2 border border-dark-600 text-dark-300 rounded-lg hover:bg-dark-700/50 hover:text-white transition-colors">
              <Filter className="h-4 w-4" />
              <span>フィルター</span>
            </button>

            {/* View toggle */}
            <div className="flex items-center bg-dark-700/50 rounded-lg p-1">
              {['list', 'week', 'month'].map((viewType) => (
                <button
                  key={viewType}
                  onClick={() => setView(viewType as 'month' | 'week' | 'list')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    view === viewType 
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-sm' 
                      : 'text-dark-400 hover:text-white'
                  }`}
                >
                  {viewType === 'list' ? 'リスト' : viewType === 'week' ? '週' : '月'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="bg-dark-800/50 backdrop-blur-xl rounded-xl border border-dark-700/50">
        <div className="p-6 border-b border-dark-700/50">
          <h2 className="text-lg font-semibold text-white">今後のイベント</h2>
        </div>
        
        <div className="divide-y divide-dark-700/50">
          {events.map((event) => (
            <div key={event.id} className="p-6 hover:bg-dark-700/30 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white">{event.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getEventTypeColor(event.type)}`}>
                          {getEventTypeName(event.type)}
                        </span>
                        {event.needsTransport && (
                          <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-medium">
                            配車必要
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-dark-300 mb-3">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>{event.participants}/{event.maxParticipants}名</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-sm text-dark-300">{event.group}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === 'confirmed' 
                            ? 'bg-secondary-500/20 text-secondary-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {event.status === 'confirmed' ? '確定' : '調整中'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-24 bg-dark-600 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors text-sm font-medium">
                      参加
                    </button>
                    <button className="px-4 py-2 border border-dark-600 text-dark-300 rounded-lg hover:bg-dark-700/50 hover:text-white transition-colors text-sm font-medium">
                      詳細
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-dark-800 rounded-xl max-w-2xl w-full max-h-screen overflow-y-auto border border-dark-700">
            <div className="p-6 border-b border-dark-700">
              <h2 className="text-xl font-bold text-white">新しいイベントを作成</h2>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">イベント名</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="例：定期練習"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">イベント種別</label>
                  <select className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    <option>練習</option>
                    <option>試合</option>
                    <option>合同練習</option>
                    <option>懇親会</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">日付</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">時間</label>
                  <input
                    type="time"
                    className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">場所</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="例：市民体育館"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">詳細説明</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="イベントの詳細を入力..."
                ></textarea>
              </div>
              
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded border-dark-600 bg-dark-700 text-primary-500 focus:ring-primary-500" />
                  <span className="text-sm text-dark-300">配車が必要</span>
                </label>
              </div>
            </div>
            
            <div className="p-6 border-t border-dark-700 flex justify-end space-x-3">
              <button 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-dark-600 text-dark-300 rounded-lg hover:bg-dark-700 hover:text-white transition-colors"
              >
                キャンセル
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-colors">
                作成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;
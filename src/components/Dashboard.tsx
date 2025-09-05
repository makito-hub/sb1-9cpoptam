import React from 'react';
import { Calendar, Users, MessageSquare, TrendingUp, Plus, Clock, MapPin } from 'lucide-react';

const Dashboard: React.FC = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: '練習試合 vs B高校',
      date: '2025年1月18日',
      time: '14:00',
      location: '市民体育館',
      participants: 15,
      status: 'confirmed'
    },
    {
      id: 2,
      title: '定期練習',
      date: '2025年1月20日',
      time: '19:00',
      location: 'グラウンドA',
      participants: 22,
      status: 'confirmed'
    },
    {
      id: 3,
      title: '合同練習会',
      date: '2025年1月25日',
      time: '10:00',
      location: '総合体育館',
      participants: 8,
      status: 'pending'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      user: '佐藤コーチ',
      action: '新しいスケジュールを追加しました',
      target: '1月18日の練習試合',
      time: '2時間前',
      avatar: '佐'
    },
    {
      id: 2,
      user: '山田 花子',
      action: 'イベントに参加表明しました',
      target: '定期練習',
      time: '4時間前',
      avatar: '山'
    },
    {
      id: 3,
      user: '鈴木 一郎',
      action: 'グループにメッセージを投稿しました',
      target: 'サッカー部A',
      time: '6時間前',
      avatar: '鈴'
    }
  ];

  const stats = [
    {
      title: '参加グループ',
      value: '3',
      change: '+1 今月',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: '今月のイベント',
      value: '8',
      change: '+2 先月比',
      icon: Calendar,
      color: 'bg-green-500'
    },
    {
      title: 'メッセージ',
      value: '24',
      change: '未読 5件',
      icon: MessageSquare,
      color: 'bg-orange-500'
    },
    {
      title: '参加率',
      value: '87%',
      change: '+5% 向上',
      icon: TrendingUp,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">おかえりなさい、田中さん！</h1>
            <p className="text-primary-100 text-lg">今日も素晴らしい一日にしましょう。新しいイベントが3件あります。</p>
          </div>
          <div className="hidden lg:block">
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-xl flex items-center space-x-2 transition-all">
              <Plus className="h-5 w-5" />
              <span>新規作成</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-dark-800/50 backdrop-blur-xl rounded-xl p-6 border border-dark-700/50 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-dark-300 mb-1">{stat.title}</p>
                <p className="text-xs text-secondary-400 font-medium">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Upcoming Events */}
        <div className="xl:col-span-2 bg-dark-800/50 backdrop-blur-xl rounded-xl border border-dark-700/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">今後のイベント</h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
              すべて表示
            </button>
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border border-dark-700/50 bg-dark-700/30 rounded-xl p-4 hover:shadow-lg hover:bg-dark-700/50 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white mb-2">{event.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-dark-300 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-dark-300">{event.participants}名参加</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.status === 'confirmed' 
                          ? 'bg-secondary-500/20 text-secondary-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {event.status === 'confirmed' ? '確定' : '調整中'}
                      </span>
                    </div>
                  </div>
                  <button className="ml-4 px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors text-sm font-medium">
                    詳細
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-dark-800/50 backdrop-blur-xl rounded-xl border border-dark-700/50 p-6">
          <h2 className="text-xl font-bold text-white mb-6">最近のアクティビティ</h2>
          
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-dark-700/30 transition-colors">
                <div className="w-8 h-8 bg-gradient-to-r from-dark-500 to-dark-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-semibold">{activity.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">
                    <span className="font-medium">{activity.user}</span>
                    <span className="mx-1">が</span>
                    <span>{activity.action}</span>
                  </p>
                  <p className="text-sm text-primary-400 font-medium mt-1">{activity.target}</p>
                  <p className="text-xs text-dark-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
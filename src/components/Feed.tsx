import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Calendar, MapPin, Users } from 'lucide-react';

const Feed: React.FC = () => {
  const [posts] = useState([
    {
      id: 1,
      author: '佐藤コーチ',
      avatar: '佐',
      group: 'サッカー部A',
      time: '2時間前',
      type: 'announcement',
      content: '明日の練習試合について、集合時間を13:30に変更します。遅れないよう注意してください。また、雨天の場合は室内練習に変更となります。',
      likes: 12,
      comments: 3,
      shares: 1
    },
    {
      id: 2,
      author: '山田 花子',
      avatar: '山',
      group: 'サッカー部A',
      time: '4時間前',
      type: 'event',
      content: '来月の合宿の詳細が決まりました！',
      event: {
        title: '春季合宿',
        date: '2025年3月15日-17日',
        location: '山梨県河口湖',
        participants: 18
      },
      likes: 25,
      comments: 8,
      shares: 5
    },
    {
      id: 3,
      author: '鈴木 一郎',
      avatar: '鈴',
      group: 'サッカー部A',
      time: '6時間前',
      type: 'discussion',
      content: '今度の試合に向けて、新しい戦術を試してみませんか？前回の反省点を踏まえて、より攻撃的なフォーメーションを考えています。皆さんの意見を聞かせてください。',
      likes: 18,
      comments: 12,
      shares: 2
    },
    {
      id: 4,
      author: '田中 美咲',
      avatar: '田',
      group: 'バレー部B',
      time: '8時間前',
      type: 'celebration',
      content: '昨日の大会で準優勝できました！🏆 チーム一丸となって頑張った結果です。応援してくださった皆様、ありがとうございました！',
      likes: 45,
      comments: 15,
      shares: 8
    }
  ]);

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'announcement':
        return '📢';
      case 'event':
        return '📅';
      case 'discussion':
        return '💭';
      case 'celebration':
        return '🎉';
      default:
        return '📝';
    }
  };

  const getPostTypeName = (type: string) => {
    switch (type) {
      case 'announcement':
        return 'お知らせ';
      case 'event':
        return 'イベント';
      case 'discussion':
        return 'ディスカッション';
      case 'celebration':
        return 'お祝い';
      default:
        return '投稿';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">アクティビティフィード</h1>
        <p className="text-gray-600">参加グループの最新情報をチェック</p>
      </div>

      {/* Create Post */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-semibold">田</span>
          </div>
          <div className="flex-1">
            <textarea
              placeholder="今日の活動を共有しましょう..."
              className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>📝 投稿</span>
                <span>📅 イベント</span>
                <span>📷 写真</span>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                投稿
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed Posts */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            {/* Post Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">{post.avatar}</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-gray-900">{post.author}</p>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      {post.group}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{getPostTypeIcon(post.type)} {getPostTypeName(post.type)}</span>
                    <span>•</span>
                    <span>{post.time}</span>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <MoreHorizontal className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* Post Content */}
            <div className="mb-4">
              <p className="text-gray-900 leading-relaxed">{post.content}</p>
              
              {/* Event Card */}
              {post.event && (
                <div className="mt-4 border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <h4 className="font-semibold text-gray-900 mb-3">{post.event.title}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{post.event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{post.event.participants}名参加</span>
                    </div>
                  </div>
                  <button className="mt-3 px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors">
                    詳細を見る
                  </button>
                </div>
              )}
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-6">
                <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
                  <Share2 className="h-5 w-5" />
                  <span className="text-sm">{post.shares}</span>
                </button>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                コメント
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
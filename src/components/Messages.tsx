import React, { useState } from 'react';
import { Search, MessageCircle, Users, Send, Phone, Video, MoreVertical } from 'lucide-react';

const Messages: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState('');

  const chats = [
    {
      id: 1,
      type: 'group',
      name: 'サッカー部A',
      lastMessage: '明日の練習について確認です',
      time: '10:30',
      unread: 3,
      avatar: 'サ',
      members: 25,
      online: true
    },
    {
      id: 2,
      type: 'direct',
      name: '佐藤コーチ',
      lastMessage: 'お疲れ様でした！',
      time: '昨日',
      unread: 0,
      avatar: '佐',
      online: true
    },
    {
      id: 3,
      type: 'group',
      name: '配車グループ',
      lastMessage: '今度の試合の配車お願いします',
      time: '昨日',
      unread: 1,
      avatar: '配',
      members: 8,
      online: false
    },
    {
      id: 4,
      type: 'direct',
      name: '山田 花子',
      lastMessage: 'ありがとうございます！',
      time: '2日前',
      unread: 0,
      avatar: '山',
      online: false
    }
  ];

  const messages = [
    {
      id: 1,
      sender: '佐藤コーチ',
      content: '皆さん、明日の練習について確認です。',
      time: '10:25',
      isMe: false,
      avatar: '佐'
    },
    {
      id: 2,
      sender: '佐藤コーチ',
      content: '集合時間は13:30、場所は市民体育館です。',
      time: '10:26',
      isMe: false,
      avatar: '佐'
    },
    {
      id: 3,
      sender: '田中 太郎',
      content: '承知いたしました！',
      time: '10:28',
      isMe: true,
      avatar: '田'
    },
    {
      id: 4,
      sender: '山田 花子',
      content: '参加します。よろしくお願いします🏃‍♀️',
      time: '10:29',
      isMe: false,
      avatar: '山'
    },
    {
      id: 5,
      sender: '田中 太郎',
      content: 'ユニフォームは持参でしょうか？',
      time: '10:30',
      isMe: true,
      avatar: '田'
    }
  ];

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would normally send the message
      setNewMessage('');
    }
  };

  return (
    <div className="h-[calc(100vh-12rem)] bg-white rounded-xl border border-gray-200 flex">
      {/* Chat List */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">メッセージ</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="チャットを検索..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                selectedChat === chat.id ? 'bg-blue-50 border-blue-200' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                    chat.type === 'group' ? 'bg-gradient-to-r from-purple-500 to-purple-600' : 'bg-gradient-to-r from-blue-500 to-blue-600'
                  }`}>
                    <span>{chat.avatar}</span>
                  </div>
                  {chat.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                    <span className="text-xs text-gray-500">{chat.time}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    <div className="flex items-center space-x-2">
                      {chat.type === 'group' && (
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-400">{chat.members}</span>
                        </div>
                      )}
                      {chat.unread > 0 && (
                        <div className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                          {chat.unread}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedChat ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                selectedChatData?.type === 'group' ? 'bg-gradient-to-r from-purple-500 to-purple-600' : 'bg-gradient-to-r from-blue-500 to-blue-600'
              }`}>
                <span>{selectedChatData?.avatar}</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{selectedChatData?.name}</h3>
                {selectedChatData?.type === 'group' ? (
                  <p className="text-sm text-gray-500">{selectedChatData.members}名のメンバー</p>
                ) : (
                  <p className="text-sm text-gray-500">{selectedChatData?.online ? 'オンライン' : '最後のアクセス: 2時間前'}</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Phone className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Video className="h-5 w-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex items-end space-x-2 ${message.isMe ? 'flex-row-reverse space-x-reverse' : ''}`}>
                {!message.isMe && (
                  <div className="w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-semibold">{message.avatar}</span>
                  </div>
                )}
                
                <div className={`max-w-xs lg:max-w-md ${message.isMe ? 'ml-auto' : ''}`}>
                  {!message.isMe && (
                    <p className="text-xs text-gray-500 mb-1 ml-2">{message.sender}</p>
                  )}
                  <div className={`px-4 py-2 rounded-2xl ${
                    message.isMe 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p>{message.content}</p>
                  </div>
                  <p className={`text-xs text-gray-500 mt-1 ${message.isMe ? 'text-right mr-2' : 'ml-2'}`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="メッセージを入力..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Send className="h-4 w-4" />
                <span>送信</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <MessageCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">チャットを選択してください</h3>
            <p className="text-gray-500">左側からチャットを選んで会話を始めましょう</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;
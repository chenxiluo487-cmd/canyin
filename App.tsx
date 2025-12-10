import React, { useState } from 'react';
import { BookOpen, LayoutTemplate, Hand, MessageSquare } from 'lucide-react';
import LectureContent from './components/LectureContent';
import KitchenDesigner from './components/KitchenDesigner';
import HygieneGame from './components/HygieneGame';
import AiTutor from './components/AiTutor';

enum Tab {
  LEARN = 'learn',
  DESIGN = 'design',
  HYGIENE = 'hygiene',
  AI = 'ai'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.LEARN);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">食</span>
              </div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight">餐饮加工 <span className="text-emerald-600">安全卫士</span></h1>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex-1 flex flex-col">
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-1 rounded-xl shadow-sm border border-gray-200 self-center">
          <button
            onClick={() => setActiveTab(Tab.LEARN)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === Tab.LEARN ? 'bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-200' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            核心知识
          </button>
          <button
            onClick={() => setActiveTab(Tab.DESIGN)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === Tab.DESIGN ? 'bg-orange-50 text-orange-700 shadow-sm ring-1 ring-orange-200' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <LayoutTemplate className="w-4 h-4" />
            牛排店设计师
          </button>
           <button
            onClick={() => setActiveTab(Tab.HYGIENE)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === Tab.HYGIENE ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-200' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Hand className="w-4 h-4" />
            卫生小卫士
          </button>
          <button
            onClick={() => setActiveTab(Tab.AI)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === Tab.AI ? 'bg-purple-50 text-purple-700 shadow-sm ring-1 ring-purple-200' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            AI 助教
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full animate-in fade-in duration-300">
          {activeTab === Tab.LEARN && <LectureContent />}
          {activeTab === Tab.DESIGN && <KitchenDesigner />}
          {activeTab === Tab.HYGIENE && <HygieneGame />}
          {activeTab === Tab.AI && <AiTutor />}
        </div>
      </div>

      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          基于《餐饮加工环境安全控制》课件 • 仅供教学模拟使用
        </div>
      </footer>
    </div>
  );
};

export default App;
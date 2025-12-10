import React, { useState } from 'react';
import { ChefHat, ShieldCheck, Droplets, Layout, AlertTriangle, Thermometer } from 'lucide-react';
import { ZoneType } from '../types';

const LectureContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('zoning');

  const renderZoning = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-emerald-500">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Layout className="text-emerald-500" />
          三大功能区 (考试重点)
        </h3>
        <p className="text-gray-600 mt-2">
          食品处理区必须严格分区，以防止交叉污染。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-50 p-4 rounded-lg border border-red-100">
          <div className="bg-red-100 w-10 h-10 rounded-full flex items-center justify-center mb-3">
            <span className="text-red-600 font-bold">1</span>
          </div>
          <h4 className="font-bold text-red-800">{ZoneType.CLEAN}</h4>
          <p className="text-sm text-red-600 mt-2">卫生要求最高。</p>
          <ul className="text-sm text-gray-600 mt-2 list-disc list-inside">
            <li>凉菜间 (专间)</li>
            <li>裱花间 (专间)</li>
            <li>备餐间 (专间)</li>
          </ul>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
          <div className="bg-yellow-100 w-10 h-10 rounded-full flex items-center justify-center mb-3">
            <span className="text-yellow-700 font-bold">2</span>
          </div>
          <h4 className="font-bold text-yellow-800">{ZoneType.QUASI}</h4>
          <p className="text-sm text-yellow-700 mt-2">卫生要求次之。</p>
          <ul className="text-sm text-gray-600 mt-2 list-disc list-inside">
            <li>烹饪场所 (热厨)</li>
            <li>餐用具保洁场所</li>
          </ul>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mb-3">
            <span className="text-blue-700 font-bold">3</span>
          </div>
          <h4 className="font-bold text-blue-800">{ZoneType.GENERAL}</h4>
          <p className="text-sm text-blue-700 mt-2">一般卫生要求。</p>
          <ul className="text-sm text-gray-600 mt-2 list-disc list-inside">
            <li>粗加工场所</li>
            <li>切配场所</li>
            <li>餐用具清洗消毒场所</li>
            <li>食品库房</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderFacilities = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
       <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <ShieldCheck className="text-blue-500" />
          设施与硬件要求 (硬指标)
        </h3>
        <p className="text-gray-600 mt-2">
          请记住这些关键数字，它们是合规的基础。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
          <h4 className="font-semibold text-gray-700 mb-2">墙壁与地面</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 text-sm">墙裙高度</span>
              <span className="font-bold text-emerald-600">≥ 1.5m</span>
            </div>
             <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 text-sm">室内窗台坡度</span>
              <span className="font-bold text-emerald-600">45度 (防尘)</span>
            </div>
             <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 text-sm">地面排水坡度</span>
              <span className="font-bold text-emerald-600">≥ 1.5%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
          <h4 className="font-semibold text-gray-700 mb-2">环境照明与存储</h4>
           <div className="space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 text-sm">工作面照度</span>
              <span className="font-bold text-emerald-600">≥ 220 lux</span>
            </div>
             <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 text-sm">一般场所照度</span>
              <span className="font-bold text-emerald-600">≥ 110 lux</span>
            </div>
             <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 text-sm">物品离地离墙</span>
              <span className="font-bold text-emerald-600">≥ 10cm</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDisinfection = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Droplets className="text-purple-500" />
          清洗、消毒与保洁
        </h3>
        <p className="text-gray-600 mt-2">
          确保杀灭病原菌，切断交叉污染。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
          <h4 className="text-lg font-bold text-orange-800 mb-4 flex items-center gap-2">
            <Thermometer className="w-5 h-5" /> 物理消毒 (热力)
          </h4>
          <ul className="space-y-2 text-sm text-orange-800">
            <li className="flex items-start gap-2">
              <span className="font-bold min-w-[70px]">煮沸/蒸汽:</span> 
              <span>100°C 保持 ≥ 10 分钟</span>
            </li>
             <li className="flex items-start gap-2">
              <span className="font-bold min-w-[70px]">红外线:</span> 
              <span>120°C 保持 ≥ 10 分钟</span>
            </li>
             <li className="flex items-start gap-2">
              <span className="font-bold min-w-[70px]">洗碗机:</span> 
              <span>水温 ≥ 85°C，冲洗 ≥ 40秒</span>
            </li>
          </ul>
        </div>

        <div className="bg-cyan-50 p-6 rounded-xl border border-cyan-100">
          <h4 className="text-lg font-bold text-cyan-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> 化学消毒
          </h4>
           <ul className="space-y-2 text-sm text-cyan-800">
            <li className="flex items-start gap-2">
              <span className="font-bold min-w-[70px]">含氯消毒液:</span> 
              <span>浓度 ≥ 250 mg/L (ppm)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold min-w-[70px]">浸泡时间:</span> 
              <span>≥ 5 分钟</span>
            </li>
             <li className="flex items-start gap-2">
              <span className="font-bold min-w-[70px]">冲洗:</span> 
              <span>消毒后必须用净水冲去残留</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        <button
          onClick={() => setActiveSection('zoning')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            activeSection === 'zoning' 
              ? 'bg-emerald-600 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-emerald-50'
          }`}
        >
          区域管理
        </button>
        <button
          onClick={() => setActiveSection('facilities')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            activeSection === 'facilities' 
              ? 'bg-emerald-600 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-emerald-50'
          }`}
        >
          设施指标
        </button>
        <button
          onClick={() => setActiveSection('disinfection')}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            activeSection === 'disinfection' 
              ? 'bg-emerald-600 text-white shadow-lg' 
              : 'bg-white text-gray-600 hover:bg-emerald-50'
          }`}
        >
          消毒与保洁
        </button>
      </div>

      <div className="min-h-[400px]">
        {activeSection === 'zoning' && renderZoning()}
        {activeSection === 'facilities' && renderFacilities()}
        {activeSection === 'disinfection' && renderDisinfection()}
      </div>
    </div>
  );
};

export default LectureContent;
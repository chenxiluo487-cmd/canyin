import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

const KitchenDesigner: React.FC = () => {
  // 目标：按照“生进熟出”的单一流向排列
  // 原料进入 -> 粗加工 -> 切配 -> 烹饪 -> 备餐/凉菜 -> 出餐
  
  const ROOMS = [
    { id: 'storage', label: '原料/冷藏库房', correctIndex: 0 },
    { id: 'rough', label: '粗加工间', correctIndex: 1 },
    { id: 'cutting', label: '切配间', correctIndex: 2 },
    { id: 'cooking', label: '烹饪间 (热厨)', correctIndex: 3 },
    { id: 'cold', label: '备餐/凉菜专间', correctIndex: 4 },
    { id: 'serving', label: '出菜/售卖区', correctIndex: 5 },
  ];

  const [availableRooms, setAvailableRooms] = useState(ROOMS);
  const [placedRooms, setPlacedRooms] = useState<(typeof ROOMS[0] | null)[]>([null, null, null, null, null, null]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const handlePlaceRoom = (room: typeof ROOMS[0], index: number) => {
    const newPlaced = [...placedRooms];
    // 如果插槽已被占用，将原物品放回清单
    if (newPlaced[index]) {
      setAvailableRooms([...availableRooms, newPlaced[index]!]);
    }
    newPlaced[index] = room;
    setPlacedRooms(newPlaced);
    setAvailableRooms(availableRooms.filter(r => r.id !== room.id));
    setIsError(false);
  };

  const handleRemoveRoom = (index: number) => {
    const room = placedRooms[index];
    if (room) {
      setAvailableRooms([...availableRooms, room]);
      const newPlaced = [...placedRooms];
      newPlaced[index] = null;
      setPlacedRooms(newPlaced);
      setIsSuccess(false);
      setIsError(false);
    }
  };

  const checkDesign = () => {
    const allPlaced = placedRooms.every(r => r !== null);
    if (!allPlaced) {
      alert("请先填满所有插槽！");
      return;
    }

    // 检查严格顺序
    const isCorrect = placedRooms.every((room, index) => room?.correctIndex === index);

    if (isCorrect) {
      setIsSuccess(true);
      setIsError(false);
    } else {
      setIsError(true);
      setIsSuccess(false);
    }
  };

  const resetGame = () => {
    setAvailableRooms(ROOMS);
    setPlacedRooms([null, null, null, null, null, null]);
    setIsSuccess(false);
    setIsError(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">牛排店布局挑战</h2>
            <p className="text-gray-600">课上任务 (第19页)：请画出加工经营场所布局图。要求：遵循“单一流向”，防止交叉污染。</p>
          </div>
          <button 
            onClick={resetGame}
            className="p-2 text-gray-500 hover:text-emerald-600 transition-colors"
            title="重置布局"
          >
            <RotateCcw />
          </button>
        </div>

        {/* 流程图区域 */}
        <div className="bg-slate-100 p-8 rounded-xl border-2 border-dashed border-slate-300 mb-8 overflow-x-auto">
          <div className="flex items-center gap-4 min-w-[800px]">
            {placedRooms.map((room, index) => (
              <React.Fragment key={index}>
                <div 
                  className={`
                    w-40 h-32 rounded-lg border-2 flex flex-col items-center justify-center p-2 text-center cursor-pointer transition-all
                    ${room ? 'bg-white border-emerald-500 shadow-md' : 'bg-slate-200 border-slate-300 hover:bg-slate-300'}
                    ${isSuccess && room ? 'bg-emerald-100 border-emerald-600' : ''}
                    ${isError && room && room.correctIndex !== index ? 'bg-red-100 border-red-400' : ''}
                  `}
                  onClick={() => handleRemoveRoom(index)}
                >
                  {room ? (
                    <>
                      <span className="font-bold text-sm">{room.label}</span>
                      <span className="text-xs text-gray-400 mt-2">(点击移除)</span>
                    </>
                  ) : (
                    <span className="text-gray-400 font-medium text-sm">区域 {index + 1}</span>
                  )}
                </div>
                {index < placedRooms.length - 1 && (
                  <ArrowRight className="text-slate-400 w-8 h-8 flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 控制区 */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-3">可用房间 (点击添加到下一个空位)</h3>
            <div className="flex flex-wrap gap-2">
              {availableRooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => {
                    const firstEmptyIndex = placedRooms.findIndex(r => r === null);
                    if (firstEmptyIndex !== -1) {
                      handlePlaceRoom(room, firstEmptyIndex);
                    } else {
                      alert("没有空位了！请先移除一个房间。");
                    }
                  }}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-emerald-50 hover:border-emerald-300 text-sm font-medium transition-colors"
                >
                  {room.label}
                </button>
              ))}
              {availableRooms.length === 0 && (
                <span className="text-sm text-gray-400 italic">所有房间已放置，请检查您的设计！</span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center items-center w-full md:w-1/4 gap-4">
             <button
              onClick={checkDesign}
              className={`w-full py-3 rounded-lg font-bold text-white shadow-md transition-transform active:scale-95 ${
                isSuccess ? 'bg-emerald-500' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {isSuccess ? '设计完美！' : '提交设计'}
            </button>
            
            {isSuccess && (
              <div className="flex items-center gap-2 text-emerald-600 font-bold animate-pulse">
                <CheckCircle /> 符合单一流向原则！
              </div>
            )}
            
            {isError && (
              <div className="flex items-center gap-2 text-red-500 font-bold">
                <XCircle /> 存在交叉污染风险！请重试。
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KitchenDesigner;
import React, { useState } from 'react';
import { Hand, Droplets, Check, X } from 'lucide-react';

// Steps based on PDF Page 70
const STEPS = [
  { id: 1, text: "流水浸湿双手" },
  { id: 2, text: "取适量洗手液" },
  { id: 3, text: "揉搓手掌、手背、指缝、指尖" },
  { id: 4, text: "用流水彻底冲洗" },
  { id: 5, text: "用一次性纸巾擦干" },
  { id: 6, text: "关闭水龙头 (使用纸巾或肘部)" }
];

const HygieneGame: React.FC = () => {
  // Shuffle steps initially
  const [availableSteps, setAvailableSteps] = useState([...STEPS].sort(() => Math.random() - 0.5));
  const [userSequence, setUserSequence] = useState<typeof STEPS>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelectStep = (step: typeof STEPS[0]) => {
    setUserSequence([...userSequence, step]);
    setAvailableSteps(availableSteps.filter(s => s.id !== step.id));
  };

  const handleReset = () => {
    setAvailableSteps([...STEPS].sort(() => Math.random() - 0.5));
    setUserSequence([]);
    setIsSubmitted(false);
  };

  const checkAnswer = () => {
    setIsSubmitted(true);
  };

  const calculateScore = () => {
    let correct = 0;
    userSequence.forEach((step, index) => {
      if (step.id === index + 1) correct++;
    });
    return correct;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-blue-500 p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Hand className="w-8 h-8" /> 卫生小卫士
            </h2>
            <p className="opacity-90">请将标准的洗手步骤按正确顺序排列。</p>
          </div>
          <div className="bg-blue-600 px-4 py-2 rounded-lg font-mono">
            步骤 {userSequence.length} / 6
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Source */}
            <div className="bg-gray-50 p-4 rounded-xl border-2 border-dashed border-gray-300 min-h-[300px]">
              <h3 className="text-gray-500 font-bold mb-4 uppercase text-sm tracking-wider">可选步骤</h3>
              <div className="space-y-2">
                {availableSteps.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => handleSelectStep(step)}
                    disabled={isSubmitted}
                    className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-400 transition-all text-gray-700 font-medium"
                  >
                    {step.text}
                  </button>
                ))}
                {availableSteps.length === 0 && (
                  <p className="text-center text-gray-400 mt-10">已全部选择</p>
                )}
              </div>
            </div>

            {/* Target */}
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 min-h-[300px]">
               <h3 className="text-blue-500 font-bold mb-4 uppercase text-sm tracking-wider">你的顺序</h3>
               <div className="space-y-2">
                 {userSequence.map((step, index) => {
                   const isCorrect = step.id === index + 1;
                   return (
                    <div 
                      key={step.id}
                      className={`
                        p-3 rounded-lg shadow-sm flex items-center justify-between border
                        ${isSubmitted 
                          ? (isCorrect ? 'bg-green-100 border-green-300 text-green-800' : 'bg-red-100 border-red-300 text-red-800') 
                          : 'bg-white border-blue-200 text-gray-800'}
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm bg-white/50 w-6 h-6 rounded-full flex items-center justify-center">
                          {index + 1}
                        </span>
                        <span>{step.text}</span>
                      </div>
                      {isSubmitted && (
                        isCorrect ? <Check className="w-5 h-5 text-green-600" /> : <X className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                   );
                 })}
                 {userSequence.length === 0 && (
                   <div className="h-full flex flex-col items-center justify-center text-blue-300 mt-10">
                     <Droplets className="w-12 h-12 mb-2 opacity-50" />
                     <p>请点击左侧步骤进行排序</p>
                   </div>
                 )}
               </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end gap-4">
            <button
              onClick={handleReset}
              className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
            >
              重置
            </button>
            {!isSubmitted ? (
               <button
               onClick={checkAnswer}
               disabled={userSequence.length !== 6}
               className="px-8 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all"
             >
               提交检查
             </button>
            ) : (
              <div className="px-6 py-2 font-bold text-xl">
                得分: {calculateScore()} / 6
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HygieneGame;
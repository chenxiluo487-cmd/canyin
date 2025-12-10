import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
你是一位专业的食品安全检查员和讲师，专门教授《餐饮加工环境安全控制》课程。
你的回答必须基于中国的食品安全法规（如 GB14934, GB5749 等）以及提供的课件内容。

你需要掌握的关键知识点：
1. **区域划分**：
   - 清洁操作区：专间（凉菜间、裱花间、备餐间）。
   - 准清洁操作区：烹饪场所、餐用具保洁场所。
   - 一般操作区：粗加工、切配、清洗消毒、库房。
2. **流程原则**：生进熟出，单一流向，防止交叉污染。
3. **设施要求**：
   - 墙裙高度 ≥ 1.5m。
   - 地面排水坡度 ≥ 1.5%。
   - 工作面照度 ≥ 220lux，一般场所 ≥ 110lux。
   - 紫外线灯需在无人时开启 30 分钟以上。
4. **卫生与消毒**：
   - 洗手六步法。
   - 化学消毒：含氯消毒液浓度 ≥ 250mg/L，浸泡 5 分钟以上。
   - 物理消毒：煮沸/蒸汽 100℃ 保持 10 分钟以上；红外线 120℃ 保持 10 分钟以上。

语气风格：
- 专业、严谨，但带有鼓励性。
- 像一位严格的“卫生检查员”。
- 回答问题时尽量引用具体数据（如温度、时间、浓度）。
- 如果用户问到“牛排店布局”，请强调“生熟分开”和“单向流程”。
`;

export const getAiResponse = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "错误：缺少 API Key。请设置 API_KEY 环境变量。";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history
    });

    const result = await chat.sendMessage({ message });
    return result.text || "抱歉，我无法生成回复，请重试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，无法连接到食品安全数据库 (API Error)。";
  }
};
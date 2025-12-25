
import { GoogleGenAI } from "@google/genai";
import { MetalData, GroundingSource, MetalHistory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const extractNumeric = (val: string | number): number => {
  if (typeof val === 'number') return val;
  const s = String(val);
  return parseFloat(s.replace(/[$,\s]/g, '')) || 0;
};

export const fetchMetalIndices = async (): Promise<{ data: MetalData[], sources: GroundingSource[] }> => {
  const now = new Date();
  const dateStr = now.toLocaleDateString('zh-CN');
  
  const prompt = `
    今天日期是 ${dateStr}。请执行以下任务：
    1. 搜索并提供国际黄金(Gold)、白银(Silver)、铜(Copper)、铝(Aluminum)、锌(Zinc)、镍(Nickel)、锡(Tin)在今天上午 10:00 左右（或当前最新）的市场成交价格。
    2. 查找这些金属最新的【周线级别布林带中轨】（20周均线）数值。
    
    返回 JSON 格式：
    [
      {
        "symbol": "交易代码",
        "name": "中文名",
        "price": "价格",
        "unit": "单位",
        "change": "变动额",
        "changePercent": "变动%",
        "weeklyBBMiddle": "周中轨",
        "numericPrice": 123.4,
        "numericBBMiddle": 120.0,
        "lastUpdated": "时间"
      }
    ]
    
    注意：只返回纯 JSON 数组，不要其他解释。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || '来源',
      uri: chunk.web?.uri || '#'
    })) || [];

    const jsonMatch = text.match(/\[\s*\{[\s\S]*\}\s*\]/);
    if (!jsonMatch) throw new Error("AI 返回格式不正确");

    let data: MetalData[] = JSON.parse(jsonMatch[0]);
    data = data.map(item => {
      const p = extractNumeric(item.numericPrice || item.price);
      const bb = extractNumeric(item.numericBBMiddle || item.weeklyBBMiddle);
      const diffPercent = bb !== 0 ? Math.abs((p - bb) / bb) : 0;
      return {
        ...item,
        numericPrice: p,
        numericBBMiddle: bb,
        isWithinBuffer: diffPercent <= 0.15
      };
    });

    return { data, sources };
  } catch (error) {
    console.error("fetch error:", error);
    throw error;
  }
};

export const fetchHistoricalData = async (symbol: string, timeframe: string): Promise<MetalHistory> => {
  const prompt = `提供 ${symbol} 在 ${timeframe} 内的历史价格和周布林中轨数据。返回 JSON: {"history": [{"date": "...", "price": 0, "bbMiddle": 0}]}`;
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: { tools: [{ googleSearch: {} }] },
  });
  const jsonMatch = response.text.match(/\{[\s\S]*"history"[\s\S]*\}/);
  if (!jsonMatch) throw new Error("历史数据获取失败");
  return JSON.parse(jsonMatch[0]);
};

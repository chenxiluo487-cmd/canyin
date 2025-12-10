export enum ZoneType {
  CLEAN = '清洁操作区',
  QUASI = '准清洁操作区',
  GENERAL = '一般操作区',
  NON_FOOD = '非食品处理区'
}

export interface KitchenRoom {
  id: string;
  name: string;
  type: ZoneType;
  description: string;
}

export interface HandwashStep {
  id: number;
  text: string;
  correctOrder: number;
  imageIcon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
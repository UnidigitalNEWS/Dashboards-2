
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface RoiData {
  name: string;
  roi: number;
}

export interface ProductivityData {
  department: string;
  before: number;
  after: number;
}

export interface AutomationData {
  name: string;
  value: number;
}

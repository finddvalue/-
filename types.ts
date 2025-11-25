export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppTab {
  CHAT = 'CHAT',
  DIAGNOSTICS = 'DIAGNOSTICS',
  COMMON_FIXES = 'COMMON_FIXES'
}

export interface SystemInfo {
  browser: string;
  online: boolean;
  screenResolution: string;
  cookiesEnabled: boolean;
  userAgent: string;
  platform: string;
  language: string;
}

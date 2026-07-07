export interface DevConfig {
  name: string;
  contact: {
    phone: string;
    whatsapp: string;
  };
  community: {
    name: string;
    website: string;
    discord: string;
  };
  website: {
    portfolio: string;
  };
}

export interface ServerInfo {
  ip: string;
  port: number;
  versi: string;
  status: 'Online' | 'Offline';
  platform: string;
}

export interface RuleItem {
  id: number;
  text: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

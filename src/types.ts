export interface Task {
  id: string;
  title: string;
  score: number;
  priority: 'urgent' | 'high' | 'can-postpone';
  estimatedTime: string;
  dueText: string;
  completed: boolean;
  category: 'Work' | 'Personal' | 'Study';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time?: string;
  strategicPlan?: {
    title: string;
    items: Array<{
      time: string;
      label: string;
      description: string;
      color: string;
    }>;
  };
}

export interface CalendarEvent {
  id: string;
  title: string;
  timeRange: string;
  color: 'primary' | 'secondary' | 'tertiary' | 'error';
  isRescue?: boolean;
  day: number; // 23 to 29
}

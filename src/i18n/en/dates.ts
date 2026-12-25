import type { dates as reference } from '../it/dates';
import type { Message } from '../types';

export const dates: Record<keyof typeof reference, Message> = {
  'date.yesterday': 'Yesterday',
  'date.yesterdayAt': 'Yesterday at {time}',
  'date.dayAt': '{day} at {time}',
};

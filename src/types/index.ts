export type EnergyRating = 1 | 2 | 3 | 4 | 5;

export interface Session {
  id: string;
  date: string; // 'YYYY-MM-DD'
  durationMinutes: number;
  focusTags: string[];
  pieceIds: string[];
  energyRating: EnergyRating;
  notes: string;
  createdAt: string; // ISO timestamp
}

export interface Piece {
  id: string;
  title: string;
  composer: string;
  status: string; // column ID
  notes: string;
  createdAt: string;
}

export interface RepertoireColumn {
  id: string;
  label: string;
  order: number;
}

export interface FocusTag {
  id: string;
  label: string;
  color: string; // hex e.g. '#7c3aed'
}

export interface Badge {
  id: string;
  unlockedAt: string; // ISO timestamp
}

export interface AppSettings {
  displayName: string;
  instrumentName: string;
  accentColor: string;
  theme: 'light' | 'dark' | 'system';
  dailyMinimumMinutes: number;
  weeklyGoalHours: number;
  graceDays: 0 | 1 | 2;
  semesterEndDate: string | null;
  semesterGoalHours: number | null;
  fontSize: 'sm' | 'md' | 'lg';
  avatarColor: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  displayName: 'My Practice Log',
  instrumentName: 'Instrument',
  accentColor: '#7c3aed',
  theme: 'system',
  dailyMinimumMinutes: 1,
  weeklyGoalHours: 10,
  graceDays: 1,
  semesterEndDate: null,
  semesterGoalHours: null,
  fontSize: 'md',
  avatarColor: '#7c3aed',
}

export const DEFAULT_COLUMNS: RepertoireColumn[] = [
  { id: 'backlog', label: 'Backlog', order: 0 },
  { id: 'learning', label: 'Learning', order: 1 },
  { id: 'polishing', label: 'Polishing', order: 2 },
  { id: 'performance-ready', label: 'Performance Ready', order: 3 },
]

export const DEFAULT_TAGS: FocusTag[] = [
  { id: 'scales', label: 'Scales', color: '#3b82f6' },
  { id: 'sight-reading', label: 'Sight Reading', color: '#10b981' },
  { id: 'technique', label: 'Technique', color: '#f59e0b' },
  { id: 'repertoire', label: 'Repertoire', color: '#ec4899' },
  { id: 'ear-training', label: 'Ear Training', color: '#8b5cf6' },
]

export const BADGE_DEFINITIONS = [
  { id: 'first-session', label: 'First Note', description: 'Logged your first practice session', emoji: '🎵' },
  { id: 'streak-7', label: 'Week Warrior', description: '7-day practice streak', emoji: '🔥' },
  { id: 'streak-30', label: 'Monthly Master', description: '30-day practice streak', emoji: '💪' },
  { id: 'streak-100', label: 'Century Streak', description: '100-day practice streak', emoji: '🏆' },
  { id: 'hours-10', label: 'Ten Hours', description: '10 total practice hours', emoji: '⏱️' },
  { id: 'hours-50', label: 'Fifty Hours', description: '50 total practice hours', emoji: '🌟' },
  { id: 'hours-100', label: 'Century Hours', description: '100 total practice hours', emoji: '💎' },
  { id: 'hours-500', label: 'Elite Practitioner', description: '500 total practice hours', emoji: '👑' },
  { id: 'first-performance-ready', label: 'Stage Ready', description: 'First piece moved to Performance Ready', emoji: '🎭' },
  { id: 'repertoire-5', label: 'Repertoire Builder', description: '5 pieces in repertoire', emoji: '📚' },
] as const;

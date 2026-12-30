export interface UserSettings {
  userId: number;
  theme: 'light' | 'dark';
  measurementSystem: 'metric' | 'imperial';
  dateFormat: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
  timeFormat: '12h' | '24h';
}

// Povezava z User preko userId

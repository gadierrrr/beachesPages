
export interface QuickFact {
  label: string;
  value: string;
  icon: string;
}

export interface WeatherData {
  temp: number;
  condition: string;
  sunrise: string;
  sunset: string;
  forecast: Array<{ day: string; temp: number; icon: string; date: string }>;
}

export interface Highlight {
  title: string;
  description: string;
  icon: string;
  isStaffPick?: boolean;
}

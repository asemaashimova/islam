export interface PrayerTime {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface DailyPrayerTimes {
  timings: PrayerTime;
  date: string;
  hijriDate: string;
  location?: Location;
}

export interface Location {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface PrayerSettings {
  method: number;
  notifications: boolean;
  soundEnabled: boolean;
}

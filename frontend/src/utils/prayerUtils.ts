import { PrayerTime, DailyPrayerTimes } from '../types/prayer';

export const getPrayerTimes = async (latitude: number, longitude: number): Promise<DailyPrayerTimes | null> => {
  try {
    const response = await fetch(
      `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=2`
    );
    const data = await response.json();
    
    if (data.code === 200) {
      const timings = data.data.timings;
      const date = data.data.date;
      return {
        timings: {
          Fajr: timings.Fajr,
          Sunrise: timings.Sunrise,
          Dhuhr: timings.Dhuhr,
          Asr: timings.Asr,
          Maghrib: timings.Maghrib,
          Isha: timings.Isha,
        },
        date: date.gregorian.date,
        hijriDate: date.hijri.date,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching prayer times:', error);
    return null;
  }
};

export const getPrayerTimesByCity = async (city: string, country: string = 'Kyrgyzstan'): Promise<DailyPrayerTimes | null> => {
  try {
    const response = await fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=2`
    );
    const data = await response.json();
    
    if (data.code === 200) {
      const timings = data.data.timings;
      const date = data.data.date;
      return {
        timings: {
          Fajr: timings.Fajr,
          Sunrise: timings.Sunrise,
          Dhuhr: timings.Dhuhr,
          Asr: timings.Asr,
          Maghrib: timings.Maghrib,
          Isha: timings.Isha,
        },
        date: date.gregorian.date,
        hijriDate: date.hijri.date,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching prayer times by city:', error);
    return null;
  }
};

export const getPrayerTimesByCoordinates = async (latitude: number, longitude: number): Promise<DailyPrayerTimes | null> => {
  try {
    const response = await fetch(
      `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=2`
    );
    const data = await response.json();
    
    if (data.code === 200) {
      const timings = data.data.timings;
      const date = data.data.date;
      return {
        timings: {
          Fajr: timings.Fajr,
          Sunrise: timings.Sunrise,
          Dhuhr: timings.Dhuhr,
          Asr: timings.Asr,
          Maghrib: timings.Maghrib,
          Isha: timings.Isha,
        },
        date: date.gregorian.date,
        hijriDate: date.hijri.date,
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching prayer times by coordinates:', error);
    return null;
  }
};

export const getUserLocation = (): Promise<{ latitude: number; longitude: number }> => {
  return new Promise((resolve, reject) => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
          // Default to Bishkek, Kyrgyzstan
          resolve({ latitude: 42.8746, longitude: 74.5698 });
        }
      );
    } else {
      // Default to Bishkek, Kyrgyzstan
      resolve({ latitude: 42.8746, longitude: 74.5698 });
    }
  });
};

export const formatTime = (time: string): string => {
  return time;
};

export const getNextPrayer = (timings: PrayerTime): string | null => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const prayerOrder: (keyof PrayerTime)[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  for (const prayerName of prayerOrder) {
    const time = timings[prayerName];
    const [hours, minutes] = time.split(':').map(Number);
    const prayerTime = hours * 60 + minutes;
    
    if (prayerTime > currentTime) {
      return prayerName;
    }
  }
  
  return 'Fajr'; // Return first prayer of next day
};

export const getTimeUntilNextPrayer = (time: string): string => {
  if (!time) return '';
  
  const now = new Date();
  const [hours, minutes] = time.split(':').map(Number);
  
  const prayerDate = new Date();
  prayerDate.setHours(hours, minutes, 0, 0);
  
  if (prayerDate < now) {
    prayerDate.setDate(prayerDate.getDate() + 1);
  }
  
  const diff = prayerDate.getTime() - now.getTime();
  const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
  const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${hoursLeft}с ${minutesLeft}м`;
};

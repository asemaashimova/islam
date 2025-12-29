export const kyrgyzstanCities = [
  { name: 'Бишкек', nameEn: 'Bishkek' },
  { name: 'Ош', nameEn: 'Osh' },
  { name: 'Жалал-Абад', nameEn: 'Jalal-Abad' },
  { name: 'Каракол', nameEn: 'Karakol' },
  { name: 'Токмок', nameEn: 'Tokmok' },
  { name: 'Узген', nameEn: 'Uzgen' },
  { name: 'Нарын', nameEn: 'Naryn' },
  { name: 'Талас', nameEn: 'Talas' },
  { name: 'Баткен', nameEn: 'Batken' },
  { name: 'Кара-Балта', nameEn: 'Kara-Balta' }
];

export const prayerNames = {
  Fajr: {
    kg: 'Багымдат',
    en: 'Fajr',
    ar: 'الفجر'
  },
  Sunrise: {
    kg: 'Күн чыгуу',
    en: 'Sunrise',
    ar: 'الشروق'
  },
  Dhuhr: {
    kg: 'Бешим',
    en: 'Dhuhr',
    ar: 'الظهر'
  },
  Asr: {
    kg: 'Аср',
    en: 'Asr',
    ar: 'العصر'
  },
  Maghrib: {
    kg: 'Шам',
    en: 'Maghrib',
    ar: 'المغرب'
  },
  Isha: {
    kg: 'Куптан',
    en: 'Isha',
    ar: 'العشاء'
  }
};

export const CALCULATION_METHODS = {
  MWL: 3,
  ISNA: 2,
  EGYPT: 5,
  MAKKAH: 4,
  KARACHI: 1,
  TEHRAN: 7,
  JAFARI: 0
};

export const API_BASE_URL = 'https://api.aladhan.com/v1';

#!/usr/bin/env python
"""
Test маалыматтарды database'ге толтуруу скрипти
Колдонуу: python populate_test_data.py
"""

import os
import sys
import django

# Django setup
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import (
    Surah, Prophet, AllahName, PrayerTime, 
    VideoContent, ImageGallery, Story, Hadith
)


def create_surahs():
    """Суралар жаратуу"""
    print("🔹 Сүрөлөрдү жараткам...")
    
    surahs_data = [
        {
            'number': 1,
            'name': 'Ал-Фатиха',
            'name_arabic': 'الفاتحة',
            'name_translation': 'Китептин ачкычы',
            'revelation_place': 'Makkah',
            'total_verses': 7,
            'description': 'Коръандын эң биринчи сүрөсү. Намаздын милдеттүү бөлүгү.',
            'main_theme': 'Аллахка мактоо жана жардам тилөө'
        },
        {
            'number': 2,
            'name': 'Ал-Бакара',
            'name_arabic': 'البقرة',
            'name_translation': 'Уй',
            'revelation_place': 'Madinah',
            'total_verses': 286,
            'description': 'Коръандагы эң узун сүрө. Ислам мыйзамдары жөнүндө.',
            'main_theme': 'Иман, шарият, тарых'
        },
        {
            'number': 112,
            'name': 'Ал-Ихлас',
            'name_arabic': 'الإخلاص',
            'name_translation': 'Таза иман',
            'revelation_place': 'Makkah',
            'total_verses': 4,
            'description': 'Аллахтын бирдигин жарыялоочу кыска сүрө.',
            'main_theme': 'Тоухид - Аллахтын бирдиги'
        },
    ]
    
    for data in surahs_data:
        surah, created = Surah.objects.get_or_create(
            number=data['number'],
            defaults=data
        )
        if created:
            print(f"  ✅ {surah.number}. {surah.name} түзүлдү")


def create_prophets():
    """Пайгамбарларды жаратуу"""
    print("🔹 Пайгамбарларды жараткам...")
    
    prophets_data = [
        {
            'name': 'Адам (а.с.)',
            'name_arabic': 'آدم',
            'title': 'Биринчи инсан жана пайгамбар',
            'era': 'Башталышы',
            'place_of_birth': 'Бейиш',
            'story': 'Адам алейхиссалам - биринчи инсан жана биринчи пайгамбар. Аллах аны өз колу менен жараткан.',
            'key_lessons': 'Тобо кылуу, кечирим сурашуу, Аллахка буйсунуу',
            'mentioned_in_quran': 'Бакара, Араф, Та-Ха',
            'order': 1
        },
        {
            'name': 'Нух (а.с.)',
            'name_arabic': 'نوح',
            'title': 'Чоң топондун пайгамбары',
            'era': 'Байыркы мезгил',
            'place_of_birth': 'Ирак аймагы',
            'story': 'Нух алейхиссалам 950 жыл элине даават кылган. Топондон кийин жаңы доор башталды.',
            'key_lessons': 'Сабырдуулук, чыдамкайлык, Аллахка ишенүү',
            'mentioned_in_quran': 'Нух, Худ, Ал-Анбия',
            'order': 2
        },
        {
            'name': 'Мухаммад (с.а.в.)',
            'name_arabic': 'محمد',
            'title': 'Акыркы пайгамбар',
            'era': '570-632 ж.',
            'place_of_birth': 'Мекке',
            'story': 'Мухаммад саллаллаху алейхи ва саллам - акыркы пайгамбар. Коръанды түшүргөн.',
            'key_lessons': 'Адилеттүүлүк, мээримдүүлүк, чыныгылык',
            'mentioned_in_quran': 'Мухаммад, Ахзаб, Фатх',
            'order': 25
        },
    ]
    
    for data in prophets_data:
        prophet, created = Prophet.objects.get_or_create(
            name=data['name'],
            defaults=data
        )
        if created:
            print(f"  ✅ {prophet.name} түзүлдү")


def create_allah_names():
    """Аллахтын 99 ысымы"""
    print("🔹 Аллахтын ысымдарын жараткам...")
    
    names_data = [
        {
            'number': 1,
            'name_arabic': 'الرَّحْمَنُ',
            'name_transliteration': 'Ар-Рахман',
            'name_translation': 'Аябай Мээримдүү',
            'meaning': 'Бардык жаратылышка мээримдүү',
            'explanation': 'Бүт дүйнөгө чексиз мээримин төгүүчү',
            'order': 1
        },
        {
            'number': 2,
            'name_arabic': 'الرَّحِيمُ',
            'name_transliteration': 'Ар-Рахим',
            'name_translation': 'Өтө Мээримдүү',
            'meaning': 'Момундарга өзгөчө мээримдүү',
            'explanation': 'Акыретте момундарга мээримин көрсөтүүчү',
            'order': 2
        },
        {
            'number': 3,
            'name_arabic': 'الْمَلِكُ',
            'name_transliteration': 'Ал-Малик',
            'name_translation': 'Падыша',
            'meaning': 'Бардык ааламдын Ээси',
            'explanation': 'Чексиз бийликтин ээси',
            'order': 3
        },
    ]
    
    for data in names_data:
        name, created = AllahName.objects.get_or_create(
            number=data['number'],
            defaults=data
        )
        if created:
            print(f"  ✅ {name.number}. {name.name_transliteration} түзүлдү")


def create_prayer_times():
    """Намаз убактылары"""
    print("🔹 Намаз убактыларын жараткам...")
    
    prayers_data = [
        {
            'name': 'fajr',
            'name_arabic': 'الفجر',
            'description': 'Таң атканда. Күндүн башталышын Аллахка жолуктуруу',
            'rakats': 2,
            'significance': 'Эң шыпаалуу намаз. Периштелер көрүшөт.',
            'best_practices': 'Уйкудан туруп, тазалануу. Сүннөттү окуу.',
            'order': 1
        },
        {
            'name': 'dhuhr',
            'name_arabic': 'الظهر',
            'description': 'Түштө. Күндүн ортосунда Аллахты эстөө',
            'rakats': 4,
            'significance': 'Иштин ортосунда Аллахты унутпоо',
            'best_practices': 'Иш-аракеттерди токтотуп, жамааттык окуу.',
            'order': 2
        },
        {
            'name': 'asr',
            'name_arabic': 'العصر',
            'description': 'Күн жылына чейин. Күндүн соңуна карай шүгүр',
            'rakats': 4,
            'significance': 'Күндүн аягына жакындагандыгын эстетүү',
            'best_practices': 'Убакытында окуу абдан маанилүү.',
            'order': 3
        },
        {
            'name': 'maghrib',
            'name_arabic': 'المغرب',
            'description': 'Күн батканда. Күндүн аяктоосу менен дуба',
            'rakats': 3,
            'significance': 'Берилген күнгө шүгүр кылуу',
            'best_practices': 'Сүннөттү окуп, дуба кылуу.',
            'order': 4
        },
        {
            'name': 'isha',
            'name_arabic': 'العشاء',
            'description': 'Түн кирип. Түндүн баштоосу, уйкудан мурун',
            'rakats': 4,
            'significance': 'Күндү Аллахка жолуктуруп бүтүрүү',
            'best_practices': 'Витр намазын окуу, Коръан окуу.',
            'order': 5
        },
    ]
    
    for data in prayers_data:
        prayer, created = PrayerTime.objects.get_or_create(
            name=data['name'],
            defaults=data
        )
        if created:
            print(f"  ✅ {prayer.name_arabic} ({prayer.name}) түзүлдү")


def create_videos():
    """Видеолор"""
    print("🔹 Видеолорду жараткам...")
    
    videos_data = [
        {
            'title': 'Намаз кылууну үйрөнүү',
            'description': 'Намаздын ар бир аракетин туура үйрөнүү',
            'youtube_url': 'https://www.youtube.com/watch?v=example1',
            'duration': 930,  # 15:30 минут = 930 секунд
            'category': 'educational',
            'is_featured': True,
            'order': 1
        },
        {
            'title': 'Коръан окууну үйрөнүү',
            'description': 'Араб тилинде Коръан окууну баштагандар үчүн',
            'youtube_url': 'https://www.youtube.com/watch?v=example2',
            'duration': 1245,  # 20:45
            'category': 'quran',
            'is_featured': True,
            'order': 2
        },
        {
            'title': 'Пайгамбарыбыздын тарыхы',
            'description': 'Мухаммад саллаллаху алейхи ва салламдын жашоосу',
            'youtube_url': 'https://www.youtube.com/watch?v=example3',
            'duration': 2700,  # 45:00
            'category': 'educational',
            'order': 3
        },
    ]
    
    for data in videos_data:
        video, created = VideoContent.objects.get_or_create(
            title=data['title'],
            defaults=data
        )
        if created:
            print(f"  ✅ {video.title} түзүлдү")


def create_images():
    """Сүрөттөр галереясы"""
    print("🔹 Сүрөт галереясын жараткам...")
    
    images_data = [
        {
            'title': 'Кааба',
            'description': 'Мекке шаарындагы Кааба',
            'category': 'mosques',
            'order': 1
        },
        {
            'title': 'Набавий мечити',
            'description': 'Мадинадагы Пайгамбар мечити',
            'category': 'mosques',
            'order': 2
        },
        {
            'title': 'Исламдык каллиграфия',
            'description': 'Араб жазуусунун сулуулугу',
            'category': 'art',
            'order': 3
        },
    ]
    
    for data in images_data:
        image, created = ImageGallery.objects.get_or_create(
            title=data['title'],
            defaults=data
        )
        if created:
            print(f"  ✅ {image.title} түзүлдү")


def create_hadiths():
    """Хадистер"""
    print("🔹 Хадистерди жараткам...")
    
    hadiths_data = [
        {
            'text_arabic': 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
            'text_translation': 'Иштер ниеттер менен',
            'narrator': 'Умар ибн Хаттаб',
            'source': 'Сахих Бухарий',
            'reference': '1:1',
            'authenticity': 'sahih',
            'topic': 'Ниет',
            'context': 'Кылган иштериңдин сыйлыгы ниетиңе жараша болот. Чын дилден ниет кылуу зарыл.'
        },
        {
            'text_arabic': 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
            'text_translation': 'Чыныгы мусулман - башкалар анын тилинен жана колунан коопсуз болгон адам',
            'narrator': 'Абдуллах ибн Амр',
            'source': 'Сахих Бухарий',
            'reference': '10:10',
            'authenticity': 'sahih',
            'topic': 'Мусулмандык',
            'context': 'Адамдарга жамандык кылбоо - чыныгы ийманчылык белгиси'
        },
        {
            'text_arabic': 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
            'text_translation': 'Аллахка жана акыркы күнгө ишенгендер жакшы сөз сүйлөсүн же унчукпасын',
            'narrator': 'Абу Хурайра',
            'source': 'Сахих Бухарий',
            'reference': '78:114',
            'authenticity': 'sahih',
            'topic': 'Тил адабы',
            'context': 'Жаман сөздөн качуу жана жакшы сөз сүйлөө мусулмандын касиети'
        },
    ]
    
    for data in hadiths_data:
        hadith, created = Hadith.objects.get_or_create(
            text_arabic=data['text_arabic'],
            defaults=data
        )
        if created:
            print(f"  ✅ {hadith.topic} - {hadith.source} түзүлдү")


def main():
    """Бардык маалыматтарды жаратуу"""
    print("\n" + "="*60)
    print("📚 TEST МААЛЫМАТТАРДЫ ЖАРАТКАМ...")
    print("="*60 + "\n")
    
    create_surahs()
    create_prophets()
    create_allah_names()
    create_prayer_times()
    create_videos()
    create_images()
    create_hadiths()
    
    print("\n" + "="*60)
    print("✅ БАРДЫК МААЛЫМАТТАР ИЙГИЛИКТҮҮ ТҮЗҮЛДҮ!")
    print("="*60 + "\n")
    
    # Статистика
    print("📊 СТАТИСТИКА:")
    print(f"  Сүрөлөр: {Surah.objects.count()}")
    print(f"  Пайгамбарлар: {Prophet.objects.count()}")
    print(f"  Аллахтын ысымдары: {AllahName.objects.count()}")
    print(f"  Намаз убактылары: {PrayerTime.objects.count()}")
    print(f"  Видеолор: {VideoContent.objects.count()}")
    print(f"  Сүрөттөр: {ImageGallery.objects.count()}")
    print(f"  Хадистер: {Hadith.objects.count()}")
    print()


if __name__ == '__main__':
    main()

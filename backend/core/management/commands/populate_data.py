"""
Django management command to populate database with initial data
"""

from django.core.management.base import BaseCommand
from core.models import (
    Surah, Prophet, Quiz, Question, Hadith,
    AllahName, PrayerTime, Story, IslamicBasic,
    HeroSection, TeamMember, VideoContent, ImageGallery,
    SiteSettings, MotivationalQuote
)


class Command(BaseCommand):
    help = 'Populate database with initial Islamic content data'

    def handle(self, *args, **options):
        self.stdout.write('Starting data population...')
        
        # Populate Surahs
        self.populate_surahs()
        
        # Populate Prophets
        self.populate_prophets()
        
        # Populate Allah Names
        self.populate_allah_names()
        
        # Populate Prayers
        self.populate_prayers()
        
        # Populate Hadiths
        self.populate_hadiths()
        
        # Populate Quizzes
        self.populate_quizzes()
        
        # Populate Hero Section
        self.populate_hero()
        
        # Populate Site Settings
        self.populate_settings()
        
        self.stdout.write(self.style.SUCCESS('Successfully populated database!'))

    def populate_surahs(self):
        """Populate Quran Surahs"""
        self.stdout.write('Populating Surahs...')
        
        surahs_data = [
            {
                'number': 1,
                'name': 'Аль-Фатиха',
                'name_arabic': 'الفاتحة',
                'name_translation': 'Al-Fatihah (The Opening)',
                'revelation_place': 'Makkah',
                'total_verses': 7,
                'description': 'Бул курандын ачкычы болгон улуу сүрө. Ал – даарек, мактоо, ыйман, насаат жана туура жолго дуба суроо тууралуу.',
                'main_theme': 'Opening chapter of the Quran, prayer and guidance'
            },
            {
                'number': 2,
                'name': 'Аль-Бакара',
                'name_arabic': 'البقرة',
                'name_translation': 'Al-Baqarah (The Cow)',
                'revelation_place': 'Madinah',
                'total_verses': 286,
                'description': 'Курандагы эң узун сүрө. Адам баласы, акыйда, ибадат, нике, мурас, адеп-ахлак жана коомдук мыйзамдар камтылган.',
                'main_theme': 'Faith, worship, laws, and social regulations'
            },
            {
                'number': 3,
                'name': 'Али-Имран',
                'name_arabic': 'آل عمران',
                'name_translation': "Ali 'Imran (Family of Imran)",
                'revelation_place': 'Madinah',
                'total_verses': 200,
                'description': 'Имран үй-бүлөсү, Мариам, Ыйса (а.с) жана чыныгы ыйман жолундагы бекемдик жөнүндө баяндайт.',
                'main_theme': 'Family of Imran, faith, and steadfastness'
            },
            {
                'number': 4,
                'name': 'Ан-Ниса',
                'name_arabic': 'النساء',
                'name_translation': 'An-Nisa (The Women)',
                'revelation_place': 'Madinah',
                'total_verses': 282,
                'description': 'Аялдардын укуктары, үй-бүлөлүк мыйзамдар жана коомдук адилеттүүлүк жөнүндө.',
                'main_theme': "Women's rights, family law, and social justice"
            },
            {
                'number': 5,
                'name': 'Аль-Маида',
                'name_arabic': 'المائدة',
                'name_translation': 'Al-Maidah (The Table Spread)',
                'revelation_place': 'Madinah',
                'total_verses': 120,
                'description': 'Келишимдер, адилеттүүлүк жана азыктар жөнүндө.',
                'main_theme': 'Covenants, justice, and dietary laws'
            },
        ]
        
        for surah_data in surahs_data:
            Surah.objects.get_or_create(
                number=surah_data['number'],
                defaults=surah_data
            )
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(surahs_data)} Surahs'))

    def populate_prophets(self):
        """Populate Prophets"""
        self.stdout.write('Populating Prophets...')
        
        prophets_data = [
            {
                'name': 'Адам',
                'name_arabic': 'آدم',
                'title': 'Биринчи пайгамбар жана адам',
                'era': 'Жаратылыштын башы',
                'place_of_birth': 'Бейиш',
                'story': 'Адам (а.с) - биринчи инсан жана биринчи пайгамбар. Аллах аны өз колу менен жаратты жана периштелерге ага сажда кылууну буйрутту.',
                'key_lessons': 'Тообо кылуу, Аллахка багынуу, жоопкерчилик',
                'mentioned_in_quran': 'Сура Аль-Бакара (2:30-39)',
                'order': 1
            },
            {
                'name': 'Нух',
                'name_arabic': 'نوح',
                'title': 'Топондун пайгамбары',
                'era': 'Байыркы заман',
                'place_of_birth': 'Ирак',
                'story': 'Нух (а.с) 950 жыл өз элин Аллахка даават кылды. Топон учурунда Аллах ага кеме жасоону буйруп, ыймандууларды куткарды.',
                'key_lessons': 'Сабырдуулук, үзгүлтүксүз даават, Аллахка ишенүү',
                'mentioned_in_quran': 'Сура Нух (71), Сура Худ (11:25-49)',
                'order': 2
            },
            {
                'name': 'Ибрахим',
                'name_arabic': 'إبراهيم',
                'title': 'Ыймандын атасы',
                'era': 'Б.з.ч. 2000 жыл',
                'place_of_birth': 'Ур, Ирак',
                'story': 'Ибрахим (а.с) - монотеизмдин улуу пайгамбары. Ал өз элин буттарга сыйынуудан токтотууга чакырды жана Каабаны курду.',
                'key_lessons': 'Бир Аллахка ышаныч, курмандык, туруктуулук',
                'mentioned_in_quran': 'Сура Ибрахим (14), Сура Аль-Анам (6:74-83)',
                'order': 3
            },
            {
                'name': 'Муса',
                'name_arabic': 'موسى',
                'title': 'Таврат пайгамбары',
                'era': 'Б.з.ч. 1400 жыл',
                'place_of_birth': 'Мисир',
                'story': 'Муса (а.с) Фараондон качып, Синай тоосунда Аллах менен сүйлөшүп, Таврат алды. Израил уулдарын Мисирден алып чыкты.',
                'key_lessons': 'Адилеттүүлүк, эрдик, Аллахка таянуу',
                'mentioned_in_quran': 'Сура Та-Ха (20), Сура Аль-Касас (28)',
                'order': 4
            },
            {
                'name': 'Ыйса',
                'name_arabic': 'عيسى',
                'title': 'Инжил пайгамбары',
                'era': 'Б.з. 1-кылым',
                'place_of_birth': 'Вифлеем, Палестина',
                'story': 'Ыйса (а.с) Мариямдан кереметтүү жол менен туулду. Көптөгөн моъжүзаларды көрсөттү жана Инжил менен ыбадат кылды.',
                'key_lessons': 'Мээрим, кечирим, Аллахка чын ыйман',
                'mentioned_in_quran': 'Сура Марьям (19), Сура Али-Имран (3:45-59)',
                'order': 5
            },
            {
                'name': 'Мухаммед',
                'name_arabic': 'محمد',
                'title': 'Акыркы пайгамбар',
                'era': '570-632 ж.',
                'place_of_birth': 'Мекке, Саудия Арабия',
                'story': 'Мухаммед (с.а.в) - Аллахтын акыркы пайгамбары. 40 жашында вахий алып, 23 жыл бою Исламды жайды.',
                'key_lessons': 'Адеп, жөнөкөйлүк, мээрим, адилеттүүлүк',
                'mentioned_in_quran': 'Сура Мухаммад (47), Сура Аль-Ахзаб (33:40)',
                'order': 6
            },
        ]
        
        for prophet_data in prophets_data:
            Prophet.objects.get_or_create(
                name=prophet_data['name'],
                defaults=prophet_data
            )
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(prophets_data)} Prophets'))

    def populate_allah_names(self):
        """Populate 99 Names of Allah"""
        self.stdout.write('Populating Allah Names...')
        
        names_data = [
            {'number': 1, 'name_arabic': 'الرَّحْمَنُ', 'name_transliteration': 'Ar-Rahman', 'name_translation': 'The Most Merciful', 'meaning': 'Эң Мээримдүү', 'explanation': 'Бардык жаратылышка мээрим көрсөткүчү'},
            {'number': 2, 'name_arabic': 'الرَّحِيمُ', 'name_transliteration': 'Ar-Rahim', 'name_translation': 'The Most Compassionate', 'meaning': 'Эң Ырайымдуу', 'explanation': 'Ыймандууларга өзгөчө мээрим көрсөткүчү'},
            {'number': 3, 'name_arabic': 'الْمَلِكُ', 'name_transliteration': 'Al-Malik', 'name_translation': 'The King', 'meaning': 'Падыша', 'explanation': 'Бардык ааламдын ээси'},
            {'number': 4, 'name_arabic': 'الْقُدُّوسُ', 'name_transliteration': 'Al-Quddus', 'name_translation': 'The Most Holy', 'meaning': 'Эң Ариу', 'explanation': 'Бардык кемчиликтерден тазаланган'},
            {'number': 5, 'name_arabic': 'السَّلَامُ', 'name_transliteration': 'As-Salam', 'name_translation': 'The Source of Peace', 'meaning': 'Тынчтык булагы', 'explanation': 'Тынчтыкты жана коопсуздукту берүүчү'},
        ]
        
        for name_data in names_data:
            AllahName.objects.get_or_create(
                number=name_data['number'],
                defaults=name_data
            )
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(names_data)} Allah Names'))

    def populate_prayers(self):
        """Populate Prayer Times"""
        self.stdout.write('Populating Prayers...')
        
        prayers_data = [
            {
                'name': 'fajr',
                'name_arabic': 'الفجر',
                'description': 'Таң намазы - күндүн биринчи намазы',
                'rakats': 2,
                'significance': 'Күнүн Аллахты эстөө менен баштоо',
                'best_practices': 'Таңкы уйку менен күрөшүп, бул намазды окуу - чоң ибадат',
                'order': 1
            },
            {
                'name': 'dhuhr',
                'name_arabic': 'الظهر',
                'description': 'Бешим намазы - күндүзгү намаз',
                'rakats': 4,
                'significance': 'Күндүн ортосунда Аллахты эстөө',
                'best_practices': 'Иш-аракеттин ортосунда Аллахка багынуу',
                'order': 2
            },
            {
                'name': 'asr',
                'name_arabic': 'العصر',
                'description': 'Аср намазы - түштөн кийинки намаз',
                'rakats': 4,
                'significance': 'Күндүн аягында ыбадат',
                'best_practices': 'Убакытында окуу өтө маанилүү',
                'order': 3
            },
            {
                'name': 'maghrib',
                'name_arabic': 'المغرب',
                'description': 'Шам намазы - күн батканда окулат',
                'rakats': 3,
                'significance': 'Күндү Аллахка шүгүр менен аяктоо',
                'best_practices': 'Үй-бүлө менен чогуу окуу сунналуу',
                'order': 4
            },
            {
                'name': 'isha',
                'name_arabic': 'العشاء',
                'description': 'Куптан намазы - түнкү акыркы намаз',
                'rakats': 4,
                'significance': 'Күндү ыбадат менен аяктоо',
                'best_practices': 'Витр намазын кошуп окуу сунна',
                'order': 5
            },
        ]
        
        for prayer_data in prayers_data:
            PrayerTime.objects.get_or_create(
                name=prayer_data['name'],
                defaults=prayer_data
            )
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(prayers_data)} Prayers'))

    def populate_hadiths(self):
        """Populate Hadiths"""
        self.stdout.write('Populating Hadiths...')
        
        hadiths_data = [
            {
                'text_arabic': 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
                'text_translation': 'Амалдар ниет менен (баалуулануучу)',
                'narrator': 'Умар ибн аль-Хаттаб',
                'source': 'Сахих аль-Бухари',
                'reference': 'Китеб 1, Хадис 1',
                'authenticity': 'sahih',
                'topic': 'Ниет',
                'context': 'Бул хадис - Исламдагы эң маанилүү хадистердин бири. Ар бир амалдын кабыл болушу ниетке көз каранды экенин билдирет.'
            },
            {
                'text_arabic': 'الدِّينُ النَّصِيحَةُ',
                'text_translation': 'Дин - насааттоо',
                'narrator': 'Тамим ад-Дари',
                'source': 'Сахих Муслим',
                'reference': 'Китеб 1, Хадис 55',
                'authenticity': 'sahih',
                'topic': 'Насаат',
                'context': 'Динибиздин негизи - Аллахка, Анын Элчисине, мусулман жетекчилерине жана бардык мусулмандарга жакшылык каалоо.'
            },
        ]
        
        for hadith_data in hadiths_data:
            Hadith.objects.get_or_create(
                text_arabic=hadith_data['text_arabic'],
                defaults=hadith_data
            )
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(hadiths_data)} Hadiths'))

    def populate_quizzes(self):
        """Populate Quizzes"""
        self.stdout.write('Populating Quizzes...')
        
        quiz = Quiz.objects.create(
            title='Ислам Негиздери',
            category='islamic_basics',
            difficulty='easy',
            description='Исламдын негизги түшүнүктөрү боюнча тест'
        )
        
        questions_data = [
            {
                'question_text': 'Исламдын канча мамызы бар?',
                'option_a': '3',
                'option_b': '5',
                'option_c': '7',
                'option_d': '10',
                'correct_answer': 'B',
                'explanation': 'Исламдын беш мамызы бар: шахада, намаз, ороза, зекет жана ажылык',
                'order': 1
            },
            {
                'question_text': 'Курандын биринчи сүрөсү кайсы?',
                'option_a': 'Аль-Бакара',
                'option_b': 'Аль-Фатиха',
                'option_c': 'Аль-Ихлас',
                'option_d': 'Аль-Кадр',
                'correct_answer': 'B',
                'explanation': 'Аль-Фатиха - Курандын биринчи сүрөсү',
                'order': 2
            },
        ]
        
        for q_data in questions_data:
            Question.objects.create(quiz=quiz, **q_data)
        
        self.stdout.write(self.style.SUCCESS('Created Quiz with questions'))

    def populate_hero(self):
        """Populate Hero Section"""
        self.stdout.write('Populating Hero Section...')
        
        HeroSection.objects.get_or_create(
            title='Ыйман Нуру',
            defaults={
                'subtitle': 'Ислам илиминин жарыгы',
                'description': 'Курандын түшүнүгү, пайгамбарлардын өмүр баяны, намаз жана башка ибадаттар жөнүндө билүү',
                'button_text': 'Баштоо',
                'is_active': True
            }
        )
        
        self.stdout.write(self.style.SUCCESS('Created Hero Section'))

    def populate_settings(self):
        """Populate Site Settings"""
        self.stdout.write('Populating Site Settings...')
        
        if not SiteSettings.objects.exists():
            SiteSettings.objects.create(
                site_name='Ыйман Нуру',
                site_tagline='Ислам илиминин жарыгы',
                site_description='Ислам дининин негиздерин үйрөнүү үчүн платформа',
                contact_email='info@yiman-nuru.kg',
                footer_text='Ислам - жашоонун жолу',
                copyright_text='© 2025 Ыйман Нуру. Бардык укуктар корголгон.'
            )
        
        self.stdout.write(self.style.SUCCESS('Created Site Settings'))

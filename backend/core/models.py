"""
Core Models for Islamic Spiritual Design Backend
All data is managed via Django Admin and exposed through REST API
"""

from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.contrib.auth.models import User


class UserProfile(models.Model):
    """Extended User Profile for Islamic Learning Platform"""
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    full_name = models.CharField(max_length=200)
    bio = models.TextField(blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    
    # Progress tracking
    completed_surahs = models.IntegerField(default=0)
    completed_quizzes = models.IntegerField(default=0)
    prayer_streak = models.IntegerField(default=0)
    total_points = models.IntegerField(default=0)
    
    # Preferences
    preferred_language = models.CharField(
        max_length=10, 
        choices=[('ky', 'Kyrgyz'), ('ru', 'Russian'), ('en', 'English')],
        default='ky'
    )
    notification_enabled = models.BooleanField(default=True)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'User Profile'
        verbose_name_plural = 'User Profiles'
    
    def __str__(self):
        return f"{self.full_name} (@{self.user.username})"


class Surah(models.Model):
    """Quran Surahs with full information"""
    
    number = models.PositiveIntegerField(unique=True, validators=[MinValueValidator(1), MaxValueValidator(114)])
    name = models.CharField(max_length=100)
    name_arabic = models.CharField(max_length=100)
    name_translation = models.CharField(max_length=200)
    revelation_place = models.CharField(max_length=20, choices=[('Makkah', 'Makkah'), ('Madinah', 'Madinah')])
    total_verses = models.PositiveIntegerField()
    description = models.TextField()
    main_theme = models.TextField()
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['number']
        verbose_name = 'Surah'
        verbose_name_plural = 'Surahs'
    
    def __str__(self):
        return f"{self.number}. {self.name} ({self.name_arabic})"


class Prophet(models.Model):
    """Prophets in Islam with their stories"""
    
    name = models.CharField(max_length=100)
    name_arabic = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    era = models.CharField(max_length=200)
    place_of_birth = models.CharField(max_length=200, blank=True)
    
    # Story sections
    story = models.TextField(help_text="Full story of the prophet")
    key_lessons = models.TextField(help_text="Key lessons from their life")
    mentioned_in_quran = models.TextField(help_text="Quran references")
    
    # Media
    image = models.ImageField(upload_to='prophets/', blank=True, null=True)
    
    # Display order
    order = models.PositiveIntegerField(default=0, help_text="Display order")
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Prophet'
        verbose_name_plural = 'Prophets'
    
    def __str__(self):
        return f"{self.name} ({self.name_arabic})"


class Quiz(models.Model):
    """Islamic Knowledge Quizzes"""
    
    DIFFICULTY_CHOICES = [
        ('easy', 'Easy'),
        ('medium', 'Medium'),
        ('hard', 'Hard'),
    ]
    
    CATEGORY_CHOICES = [
        ('quran', 'Quran'),
        ('prophets', 'Prophets'),
        ('islamic_basics', 'Islamic Basics'),
        ('general', 'General Knowledge'),
    ]
    
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES, default='medium')
    description = models.TextField(blank=True)
    
    # Metadata
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Quiz'
        verbose_name_plural = 'Quizzes'
    
    def __str__(self):
        return f"{self.title} ({self.difficulty})"


class Question(models.Model):
    """Quiz Questions"""
    
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE, related_name='questions')
    question_text = models.TextField()
    
    # Options
    option_a = models.CharField(max_length=300)
    option_b = models.CharField(max_length=300)
    option_c = models.CharField(max_length=300)
    option_d = models.CharField(max_length=300)
    
    # Correct answer
    correct_answer = models.CharField(max_length=1, choices=[('A', 'A'), ('B', 'B'), ('C', 'C'), ('D', 'D')])
    explanation = models.TextField(blank=True, help_text="Explain why this is the correct answer")
    
    # Display order
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['quiz', 'order']
        verbose_name = 'Question'
        verbose_name_plural = 'Questions'
    
    def __str__(self):
        return f"{self.quiz.title} - Q{self.order}"


class Hadith(models.Model):
    """Collection of Hadiths"""
    
    AUTHENTICITY_CHOICES = [
        ('sahih', 'Sahih (Authentic)'),
        ('hasan', 'Hasan (Good)'),
        ('daif', 'Daif (Weak)'),
    ]
    
    text_arabic = models.TextField()
    text_translation = models.TextField()
    narrator = models.CharField(max_length=200)
    source = models.CharField(max_length=200, help_text="e.g., Sahih Bukhari, Sahih Muslim")
    reference = models.CharField(max_length=100, help_text="Book and Hadith number")
    authenticity = models.CharField(max_length=20, choices=AUTHENTICITY_CHOICES, default='sahih')
    
    # Context
    topic = models.CharField(max_length=200)
    context = models.TextField(blank=True, help_text="Background/context of the hadith")
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Hadith'
        verbose_name_plural = 'Hadiths'
    
    def __str__(self):
        return f"{self.topic} - {self.source}"


class AllahName(models.Model):
    """99 Names of Allah (Asma ul Husna)"""
    
    number = models.PositiveIntegerField(unique=True, validators=[MinValueValidator(1), MaxValueValidator(99)])
    name_arabic = models.CharField(max_length=100)
    name_transliteration = models.CharField(max_length=100)
    name_translation = models.CharField(max_length=200)
    meaning = models.TextField()
    explanation = models.TextField()
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['number']
        verbose_name = "Allah's Name"
        verbose_name_plural = "99 Names of Allah"
    
    def __str__(self):
        return f"{self.number}. {self.name_transliteration} - {self.name_translation}"


class PrayerTime(models.Model):
    """Prayer times and information"""
    
    PRAYER_CHOICES = [
        ('fajr', 'Fajr'),
        ('dhuhr', 'Dhuhr'),
        ('asr', 'Asr'),
        ('maghrib', 'Maghrib'),
        ('isha', 'Isha'),
    ]
    
    name = models.CharField(max_length=20, choices=PRAYER_CHOICES, unique=True)
    name_arabic = models.CharField(max_length=50)
    description = models.TextField()
    rakats = models.PositiveIntegerField()
    
    # Additional info
    significance = models.TextField()
    best_practices = models.TextField(blank=True)
    
    # Display order
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Prayer'
        verbose_name_plural = 'Prayers'
    
    def __str__(self):
        return f"{self.name} ({self.name_arabic})"


class Story(models.Model):
    """Islamic Stories for Kids"""
    
    CATEGORY_CHOICES = [
        ('prophets', 'Prophet Stories'),
        ('companions', 'Companions of Prophet'),
        ('moral', 'Moral Stories'),
        ('quran', 'Stories from Quran'),
    ]
    
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    summary = models.TextField()
    full_story = models.TextField()
    moral_lesson = models.TextField()
    
    # Media
    image = models.ImageField(upload_to='stories/', blank=True, null=True)
    
    # Age appropriateness
    recommended_age = models.CharField(max_length=50, default="5-12 years")
    
    # Metadata
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', '-created_at']
        verbose_name = 'Story'
        verbose_name_plural = 'Stories'
    
    def __str__(self):
        return self.title


class IslamicBasic(models.Model):
    """Basic Islamic Knowledge (Pillars, Articles of Faith, etc.)"""
    
    CATEGORY_CHOICES = [
        ('pillars', 'Five Pillars of Islam'),
        ('faith', 'Six Articles of Faith'),
        ('practices', 'Daily Practices'),
        ('etiquette', 'Islamic Etiquette'),
    ]
    
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    title = models.CharField(max_length=200)
    title_arabic = models.CharField(max_length=200, blank=True)
    description = models.TextField()
    details = models.TextField()
    
    # Display order
    order = models.PositiveIntegerField(default=0)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['category', 'order']
        verbose_name = 'Islamic Basic'
        verbose_name_plural = 'Islamic Basics'
    
    def __str__(self):
        return f"{self.category}: {self.title}"


class HeroSection(models.Model):
    """Hero Section Content (Main landing page)"""
    
    title = models.CharField(max_length=200, default="Ыйман Нуру")
    subtitle = models.CharField(max_length=300)
    description = models.TextField()
    button_text = models.CharField(max_length=100, default="Баштоо")
    background_image = models.ImageField(upload_to='hero/', blank=True, null=True)
    background_video = models.FileField(upload_to='hero/videos/', blank=True, null=True)
    
    # Only one hero section should be active
    is_active = models.BooleanField(default=True)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Hero Section'
        verbose_name_plural = 'Hero Section'
    
    def __str__(self):
        return self.title
    
    def save(self, *args, **kwargs):
        """Ensure only one active hero section"""
        if self.is_active:
            HeroSection.objects.filter(is_active=True).exclude(id=self.id).update(is_active=False)
        super().save(*args, **kwargs)


class TeamMember(models.Model):
    """Team Members / About Team"""
    
    name = models.CharField(max_length=200)
    role = models.CharField(max_length=200)
    bio = models.TextField()
    photo = models.ImageField(upload_to='team/', blank=True, null=True)
    email = models.EmailField(blank=True)
    
    # Social media
    linkedin = models.URLField(blank=True)
    twitter = models.URLField(blank=True)
    github = models.URLField(blank=True)
    
    # Display order
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Team Member'
        verbose_name_plural = 'Team Members'
    
    def __str__(self):
        return f"{self.name} - {self.role}"


class VideoContent(models.Model):
    """Videos for different sections"""
    
    CATEGORY_CHOICES = [
        ('educational', 'Educational'),
        ('quran', 'Quran Recitation'),
        ('kids', 'Kids Content'),
        ('motivation', 'Motivational'),
        ('general', 'General'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    
    # Video source (YouTube, Vimeo, or upload)
    youtube_url = models.URLField(blank=True, help_text="YouTube video URL")
    vimeo_url = models.URLField(blank=True, help_text="Vimeo video URL")
    video_file = models.FileField(upload_to='videos/', blank=True, null=True, help_text="Upload video file")
    
    # Thumbnail
    thumbnail = models.ImageField(upload_to='video_thumbnails/', blank=True, null=True)
    
    # Duration in seconds
    duration = models.PositiveIntegerField(blank=True, null=True, help_text="Duration in seconds")
    
    # Display settings
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', 'order', '-created_at']
        verbose_name = 'Video Content'
        verbose_name_plural = 'Video Content'
    
    def __str__(self):
        return f"{self.title} ({self.category})"


class ImageGallery(models.Model):
    """Image Gallery for various sections"""
    
    CATEGORY_CHOICES = [
        ('quran', 'Quran'),
        ('mosque', 'Mosque'),
        ('islamic_art', 'Islamic Art'),
        ('kids', 'Kids'),
        ('general', 'General'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    image = models.ImageField(upload_to='gallery/')
    
    # Alt text for accessibility
    alt_text = models.CharField(max_length=200)
    
    # Display settings
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', 'order', '-created_at']
        verbose_name = 'Image'
        verbose_name_plural = 'Image Gallery'
    
    def __str__(self):
        return self.title


class SiteSettings(models.Model):
    """Global Site Settings"""
    
    # Site info
    site_name = models.CharField(max_length=200, default="Ыйман Нуру")
    site_tagline = models.CharField(max_length=300)
    site_description = models.TextField()
    
    # Contact info
    contact_email = models.EmailField()
    contact_phone = models.CharField(max_length=50, blank=True)
    
    # Social media
    facebook = models.URLField(blank=True)
    twitter = models.URLField(blank=True)
    instagram = models.URLField(blank=True)
    youtube = models.URLField(blank=True)
    
    # Logo and favicon
    logo = models.ImageField(upload_to='site/', blank=True, null=True)
    favicon = models.ImageField(upload_to='site/', blank=True, null=True)
    
    # Footer text
    footer_text = models.TextField(blank=True)
    copyright_text = models.CharField(max_length=200, default="© 2025 Ыйман Нуру. Бардык укуктар корголгон.")
    
    # Metadata
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'
    
    def __str__(self):
        return self.site_name
    
    def save(self, *args, **kwargs):
        """Ensure only one settings instance"""
        if not self.pk and SiteSettings.objects.exists():
            raise ValueError('Only one SiteSettings instance is allowed')
        super().save(*args, **kwargs)


class MotivationalQuote(models.Model):
    """Motivational Quotes / Daily Wisdom"""
    
    quote = models.TextField()
    author = models.CharField(max_length=200)
    source = models.CharField(max_length=200, blank=True, help_text="e.g., Quran 2:286")
    
    # Translation if quote is in Arabic
    translation = models.TextField(blank=True)
    
    # Category
    category = models.CharField(max_length=100, blank=True)
    
    # Display settings
    is_active = models.BooleanField(default=True)
    
    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Motivational Quote'
        verbose_name_plural = 'Motivational Quotes'
    
    def __str__(self):
        return f"{self.quote[:50]}... - {self.author}"

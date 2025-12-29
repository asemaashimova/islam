"""
Django Admin Configuration
Full CRUD interface for managing all content
"""

from django.contrib import admin
from .models import (
    UserProfile,
    Surah, Prophet, Quiz, Question, Hadith,
    AllahName, PrayerTime, Story, IslamicBasic,
    HeroSection, TeamMember, VideoContent, ImageGallery,
    SiteSettings, MotivationalQuote
)


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    """Admin interface for User Profiles"""
    
    list_display = ['full_name', 'user', 'total_points', 'prayer_streak', 'preferred_language', 'created_at']
    list_filter = ['preferred_language', 'notification_enabled', 'created_at']
    search_fields = ['full_name', 'user__username', 'user__email']
    ordering = ['-created_at']
    
    fieldsets = (
        ('User Information', {
            'fields': ('user', 'full_name', 'bio', 'avatar', 'phone_number')
        }),
        ('Progress & Stats', {
            'fields': ('completed_surahs', 'completed_quizzes', 'prayer_streak', 'total_points')
        }),
        ('Preferences', {
            'fields': ('preferred_language', 'notification_enabled')
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']


@admin.register(Surah)
class SurahAdmin(admin.ModelAdmin):
    """Admin interface for Surahs"""
    
    list_display = ['number', 'name', 'name_arabic', 'revelation_place', 'total_verses']
    list_filter = ['revelation_place']
    search_fields = ['name', 'name_arabic', 'name_translation']
    ordering = ['number']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('number', 'name', 'name_arabic', 'name_translation')
        }),
        ('Details', {
            'fields': ('revelation_place', 'total_verses', 'description', 'main_theme')
        }),
    )


@admin.register(Prophet)
class ProphetAdmin(admin.ModelAdmin):
    """Admin interface for Prophets"""
    
    list_display = ['name', 'name_arabic', 'title', 'era', 'order']
    list_editable = ['order']
    search_fields = ['name', 'name_arabic', 'title']
    ordering = ['order', 'name']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'name_arabic', 'title', 'era', 'place_of_birth', 'order')
        }),
        ('Story & Lessons', {
            'fields': ('story', 'key_lessons', 'mentioned_in_quran')
        }),
        ('Media', {
            'fields': ('image',)
        }),
    )


class QuestionInline(admin.TabularInline):
    """Inline Questions for Quiz"""
    model = Question
    extra = 1
    fields = ['question_text', 'option_a', 'option_b', 'option_c', 'option_d', 'correct_answer', 'order']


@admin.register(Quiz)
class QuizAdmin(admin.ModelAdmin):
    """Admin interface for Quizzes"""
    
    list_display = ['title', 'category', 'difficulty', 'is_active', 'question_count', 'created_at']
    list_filter = ['category', 'difficulty', 'is_active']
    search_fields = ['title', 'description']
    list_editable = ['is_active']
    inlines = [QuestionInline]
    
    def question_count(self, obj):
        return obj.questions.count()
    question_count.short_description = 'Questions'


@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    """Admin interface for Questions"""
    
    list_display = ['quiz', 'question_text_short', 'correct_answer', 'order']
    list_filter = ['quiz', 'correct_answer']
    search_fields = ['question_text', 'quiz__title']
    ordering = ['quiz', 'order']
    
    def question_text_short(self, obj):
        return obj.question_text[:50] + '...' if len(obj.question_text) > 50 else obj.question_text
    question_text_short.short_description = 'Question'


@admin.register(Hadith)
class HadithAdmin(admin.ModelAdmin):
    """Admin interface for Hadiths"""
    
    list_display = ['topic', 'source', 'reference', 'authenticity', 'narrator']
    list_filter = ['authenticity', 'source']
    search_fields = ['topic', 'text_translation', 'narrator', 'source']
    
    fieldsets = (
        ('Classification', {
            'fields': ('topic', 'source', 'reference', 'authenticity')
        }),
        ('Content', {
            'fields': ('text_arabic', 'text_translation', 'narrator')
        }),
        ('Context', {
            'fields': ('context',)
        }),
    )


@admin.register(AllahName)
class AllahNameAdmin(admin.ModelAdmin):
    """Admin interface for Allah's Names"""
    
    list_display = ['number', 'name_transliteration', 'name_arabic', 'name_translation']
    search_fields = ['name_transliteration', 'name_translation', 'meaning']
    ordering = ['number']
    
    fieldsets = (
        ('Name', {
            'fields': ('number', 'name_arabic', 'name_transliteration', 'name_translation')
        }),
        ('Explanation', {
            'fields': ('meaning', 'explanation')
        }),
    )


@admin.register(PrayerTime)
class PrayerTimeAdmin(admin.ModelAdmin):
    """Admin interface for Prayers"""
    
    list_display = ['name', 'name_arabic', 'rakats', 'order']
    list_editable = ['order']
    ordering = ['order']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'name_arabic', 'rakats', 'order')
        }),
        ('Details', {
            'fields': ('description', 'significance', 'best_practices')
        }),
    )


@admin.register(Story)
class StoryAdmin(admin.ModelAdmin):
    """Admin interface for Stories"""
    
    list_display = ['title', 'category', 'recommended_age', 'is_featured', 'created_at']
    list_filter = ['category', 'is_featured']
    search_fields = ['title', 'summary']
    list_editable = ['is_featured']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'category', 'recommended_age')
        }),
        ('Content', {
            'fields': ('summary', 'full_story', 'moral_lesson')
        }),
        ('Media', {
            'fields': ('image',)
        }),
        ('Settings', {
            'fields': ('is_featured',)
        }),
    )


@admin.register(IslamicBasic)
class IslamicBasicAdmin(admin.ModelAdmin):
    """Admin interface for Islamic Basics"""
    
    list_display = ['category', 'title', 'title_arabic', 'order']
    list_filter = ['category']
    search_fields = ['title', 'title_arabic', 'description']
    list_editable = ['order']
    ordering = ['category', 'order']
    
    fieldsets = (
        ('Classification', {
            'fields': ('category', 'order')
        }),
        ('Content', {
            'fields': ('title', 'title_arabic', 'description', 'details')
        }),
    )


@admin.register(HeroSection)
class HeroSectionAdmin(admin.ModelAdmin):
    """Admin interface for Hero Section"""
    
    list_display = ['title', 'subtitle', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['title', 'subtitle', 'description']
    list_editable = ['is_active']
    
    fieldsets = (
        ('Content', {
            'fields': ('title', 'subtitle', 'description', 'button_text')
        }),
        ('Media', {
            'fields': ('background_image', 'background_video')
        }),
        ('Settings', {
            'fields': ('is_active',)
        }),
    )


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    """Admin interface for Team Members"""
    
    list_display = ['name', 'role', 'email', 'order', 'is_active']
    list_filter = ['is_active']
    search_fields = ['name', 'role', 'email']
    list_editable = ['order', 'is_active']
    ordering = ['order']
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'role', 'bio', 'photo', 'email')
        }),
        ('Social Media', {
            'fields': ('linkedin', 'twitter', 'github')
        }),
        ('Settings', {
            'fields': ('order', 'is_active')
        }),
    )


@admin.register(VideoContent)
class VideoContentAdmin(admin.ModelAdmin):
    """Admin interface for Video Content"""
    
    list_display = ['title', 'category', 'duration', 'is_featured', 'order', 'created_at']
    list_filter = ['category', 'is_featured']
    search_fields = ['title', 'description']
    list_editable = ['is_featured', 'order']
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'category')
        }),
        ('Video Source', {
            'fields': ('youtube_url', 'vimeo_url', 'video_file', 'thumbnail'),
            'description': 'Choose one: YouTube URL, Vimeo URL, or upload video file'
        }),
        ('Details', {
            'fields': ('duration',)
        }),
        ('Display Settings', {
            'fields': ('is_featured', 'order')
        }),
    )


@admin.register(ImageGallery)
class ImageGalleryAdmin(admin.ModelAdmin):
    """Admin interface for Image Gallery"""
    
    list_display = ['title', 'category', 'is_featured', 'order', 'created_at']
    list_filter = ['category', 'is_featured']
    search_fields = ['title', 'description', 'alt_text']
    list_editable = ['is_featured', 'order']
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'category')
        }),
        ('Image', {
            'fields': ('image', 'alt_text')
        }),
        ('Display Settings', {
            'fields': ('is_featured', 'order')
        }),
    )


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    """Admin interface for Site Settings"""
    
    list_display = ['site_name', 'contact_email', 'updated_at']
    
    fieldsets = (
        ('Site Information', {
            'fields': ('site_name', 'site_tagline', 'site_description')
        }),
        ('Contact', {
            'fields': ('contact_email', 'contact_phone')
        }),
        ('Social Media', {
            'fields': ('facebook', 'twitter', 'instagram', 'youtube')
        }),
        ('Branding', {
            'fields': ('logo', 'favicon')
        }),
        ('Footer', {
            'fields': ('footer_text', 'copyright_text')
        }),
    )
    
    def has_add_permission(self, request):
        """Only allow one SiteSettings instance"""
        return not SiteSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        """Prevent deletion of SiteSettings"""
        return False


@admin.register(MotivationalQuote)
class MotivationalQuoteAdmin(admin.ModelAdmin):
    """Admin interface for Motivational Quotes"""
    
    list_display = ['quote_short', 'author', 'source', 'category', 'is_active', 'created_at']
    list_filter = ['is_active', 'category']
    search_fields = ['quote', 'author', 'source', 'category']
    list_editable = ['is_active']
    
    fieldsets = (
        ('Quote', {
            'fields': ('quote', 'translation')
        }),
        ('Attribution', {
            'fields': ('author', 'source', 'category')
        }),
        ('Settings', {
            'fields': ('is_active',)
        }),
    )
    
    def quote_short(self, obj):
        return obj.quote[:60] + '...' if len(obj.quote) > 60 else obj.quote
    quote_short.short_description = 'Quote'


# Customize admin site headers
admin.site.site_header = 'Islamic Spiritual Design Admin'
admin.site.site_title = 'Islamic Admin Portal'
admin.site.index_title = 'Welcome to Islamic Content Management'

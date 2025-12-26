"""
DRF Serializers for Core Models
Read-only serializers for frontend consumption
"""

from rest_framework import serializers
from .models import (
    Surah, Prophet, Quiz, Question, Hadith, 
    AllahName, PrayerTime, Story, IslamicBasic,
    HeroSection, TeamMember, VideoContent, ImageGallery,
    SiteSettings, MotivationalQuote
)


class SurahSerializer(serializers.ModelSerializer):
    """Serializer for Quran Surahs"""
    
    class Meta:
        model = Surah
        fields = [
            'id', 'number', 'name', 'name_arabic', 'name_translation',
            'revelation_place', 'total_verses', 'description', 'main_theme'
        ]
        read_only_fields = fields


class ProphetSerializer(serializers.ModelSerializer):
    """Serializer for Prophets"""
    
    class Meta:
        model = Prophet
        fields = [
            'id', 'name', 'name_arabic', 'title', 'era', 'place_of_birth',
            'story', 'key_lessons', 'mentioned_in_quran', 'image', 'order'
        ]
        read_only_fields = fields


class QuestionSerializer(serializers.ModelSerializer):
    """Serializer for Quiz Questions"""
    
    class Meta:
        model = Question
        fields = [
            'id', 'question_text', 'option_a', 'option_b', 
            'option_c', 'option_d', 'correct_answer', 'explanation', 'order'
        ]
        read_only_fields = fields


class QuizSerializer(serializers.ModelSerializer):
    """Serializer for Quizzes with nested questions"""
    
    questions = QuestionSerializer(many=True, read_only=True)
    question_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Quiz
        fields = [
            'id', 'title', 'category', 'difficulty', 'description',
            'is_active', 'question_count', 'questions'
        ]
        read_only_fields = fields
    
    def get_question_count(self, obj):
        return obj.questions.count()


class QuizListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for quiz listing (without questions)"""
    
    question_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Quiz
        fields = ['id', 'title', 'category', 'difficulty', 'description', 'question_count']
        read_only_fields = fields
    
    def get_question_count(self, obj):
        return obj.questions.count()


class HadithSerializer(serializers.ModelSerializer):
    """Serializer for Hadiths"""
    
    class Meta:
        model = Hadith
        fields = [
            'id', 'text_arabic', 'text_translation', 'narrator',
            'source', 'reference', 'authenticity', 'topic', 'context'
        ]
        read_only_fields = fields


class AllahNameSerializer(serializers.ModelSerializer):
    """Serializer for 99 Names of Allah"""
    
    class Meta:
        model = AllahName
        fields = [
            'id', 'number', 'name_arabic', 'name_transliteration',
            'name_translation', 'meaning', 'explanation'
        ]
        read_only_fields = fields


class PrayerTimeSerializer(serializers.ModelSerializer):
    """Serializer for Prayer Times"""
    
    class Meta:
        model = PrayerTime
        fields = [
            'id', 'name', 'name_arabic', 'description',
            'rakats', 'significance', 'best_practices', 'order'
        ]
        read_only_fields = fields


class StorySerializer(serializers.ModelSerializer):
    """Serializer for Islamic Stories"""
    
    class Meta:
        model = Story
        fields = [
            'id', 'title', 'category', 'summary', 'full_story',
            'moral_lesson', 'image', 'recommended_age', 'is_featured'
        ]
        read_only_fields = fields


class IslamicBasicSerializer(serializers.ModelSerializer):
    """Serializer for Islamic Basics"""
    
    class Meta:
        model = IslamicBasic
        fields = [
            'id', 'category', 'title', 'title_arabic',
            'description', 'details', 'order'
        ]
        read_only_fields = fields


class HeroSectionSerializer(serializers.ModelSerializer):
    """Serializer for Hero Section"""
    
    class Meta:
        model = HeroSection
        fields = [
            'id', 'title', 'subtitle', 'description', 'button_text',
            'background_image', 'background_video', 'is_active'
        ]
        read_only_fields = fields


class TeamMemberSerializer(serializers.ModelSerializer):
    """Serializer for Team Members"""
    
    class Meta:
        model = TeamMember
        fields = [
            'id', 'name', 'role', 'bio', 'photo', 'email',
            'linkedin', 'twitter', 'github', 'order', 'is_active'
        ]
        read_only_fields = fields


class VideoContentSerializer(serializers.ModelSerializer):
    """Serializer for Video Content"""
    
    class Meta:
        model = VideoContent
        fields = [
            'id', 'title', 'description', 'category',
            'youtube_url', 'vimeo_url', 'video_file', 'thumbnail',
            'duration', 'is_featured', 'order'
        ]
        read_only_fields = fields


class ImageGallerySerializer(serializers.ModelSerializer):
    """Serializer for Image Gallery"""
    
    class Meta:
        model = ImageGallery
        fields = [
            'id', 'title', 'description', 'category', 'image',
            'alt_text', 'is_featured', 'order'
        ]
        read_only_fields = fields


class SiteSettingsSerializer(serializers.ModelSerializer):
    """Serializer for Site Settings"""
    
    class Meta:
        model = SiteSettings
        fields = [
            'id', 'site_name', 'site_tagline', 'site_description',
            'contact_email', 'contact_phone',
            'facebook', 'twitter', 'instagram', 'youtube',
            'logo', 'favicon', 'footer_text', 'copyright_text'
        ]
        read_only_fields = fields


class MotivationalQuoteSerializer(serializers.ModelSerializer):
    """Serializer for Motivational Quotes"""
    
    class Meta:
        model = MotivationalQuote
        fields = [
            'id', 'quote', 'author', 'source', 'translation',
            'category', 'is_active'
        ]
        read_only_fields = fields

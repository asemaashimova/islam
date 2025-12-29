"""
API URL Configuration
RESTful routing for all endpoints
"""

from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    UserProfileViewSet,
    SurahViewSet, ProphetViewSet, QuizViewSet, HadithViewSet,
    AllahNameViewSet, PrayerTimeViewSet, StoryViewSet, IslamicBasicViewSet,
    HeroSectionViewSet, TeamMemberViewSet, VideoContentViewSet,
    ImageGalleryViewSet, SiteSettingsViewSet, MotivationalQuoteViewSet
)

# Create router and register viewsets
router = DefaultRouter()

# User Management
router.register(r'profiles', UserProfileViewSet, basename='profile')

# Islamic Content
router.register(r'surahs', SurahViewSet, basename='surah')
router.register(r'prophets', ProphetViewSet, basename='prophet')
router.register(r'quizzes', QuizViewSet, basename='quiz')
router.register(r'hadiths', HadithViewSet, basename='hadith')
router.register(r'allah-names', AllahNameViewSet, basename='allah-name')
router.register(r'prayers', PrayerTimeViewSet, basename='prayer')
router.register(r'stories', StoryViewSet, basename='story')
router.register(r'basics', IslamicBasicViewSet, basename='basic')

# Content Management endpoints
router.register(r'hero', HeroSectionViewSet, basename='hero')
router.register(r'team', TeamMemberViewSet, basename='team')
router.register(r'videos', VideoContentViewSet, basename='video')
router.register(r'images', ImageGalleryViewSet, basename='image')
router.register(r'settings', SiteSettingsViewSet, basename='settings')
router.register(r'quotes', MotivationalQuoteViewSet, basename='quote')

urlpatterns = [
    path('', include(router.urls)),
]

